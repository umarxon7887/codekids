/**
 * @file Typing o'yini. Rejimlar: solo | guest | room. WPM/aniqlik serverda hisoblanadi;
 * ekrandagi jonli WPM faqat ko'rsatish uchun. Sahifa yangilansa, sessiya (sessionStorage) tiklanadi.
 * Matn va kiritish maydoni birlashgan: matnga bosilganda yashirin input fokus oladi.
 *
 * Skroll qoidasi: matn har bosishda qayta qurilmaydi (belgi <span>lari bir marta yaratiladi, faqat class o'zgaradi),
 * sahifa faqat kursor ko'rinish oynasidan chiqib ketsa va faqat kerakli masofaga suriladi (markazga qaytarilmaydi).
 * Yashirin input 1px va fixed: brauzer o'zi "kursorni ko'rsat" deb sahifani sakratmasligi uchun.
 */
import { api } from '../../core/api.js';
import { connectSocket, emitAck } from '../../core/socket.js';
import { getUser } from '../../core/state.js';
import { PROGRESS_INTERVAL_MS } from '../../core/config.js';
import { sameChar } from '../../core/chars.js';
import { showError, toast, friendlyMessage } from '../../core/toast.js';
import { html, esc } from '../../utils/dom.js';
import { formatTime, round } from '../../utils/format.js';
import { t } from '../../i18n/index.js';
import { renderBoard } from './board.js';
import { ensurePicker, getMyCar } from './cars.js';
import { makeBots, botPos, raceResultHtml, levelName } from './botrace.js';
import { renderEndScreen, renderKicked, fromPlayers } from '../../ui/endscreen.js';

const RUN_KEY = 'ck_typing_run';
const TOP_PAD = 72;    // tepada qotib turgan sozlama tugmalari uchun joy (px)
const BOTTOM_PAD = 24; // klaviatura ustidagi zaxira (px)
// CSS dagi `.typing__input{inset:0;width:100%;height:100%}` ni bekor qiladi
const HIDDEN_INPUT_STYLE = 'position:fixed;top:0;left:0;right:auto;bottom:auto;width:1px;height:1px;opacity:0';
const ts = (v) => (v == null ? 0 : typeof v === 'number' ? v : Date.parse(v) || 0);
const loadRun = () => { try { return JSON.parse(sessionStorage.getItem(RUN_KEY)); } catch { return null; } };
const saveRun = (r) => { try { sessionStorage.setItem(RUN_KEY, JSON.stringify(r)); } catch { /* to'lgan/yopiq */ } };
const clearRun = () => { try { sessionStorage.removeItem(RUN_KEY); } catch { /* ignore */ } };

/**
 * Sahifa yangilanganda tugallanmagan mashqni topadi (lobbi shundan foydalanadi: til tanlatmasdan davom ettiradi).
 * Faqat shu rejimga (solo | guest) tegishli, muddati o'tmagan mashq qaytariladi.
 * @param {'solo'|'guest'} mode
 */
export function findResumable(mode) {
  const s = loadRun();
  if (!s || s.mode !== mode || !s.target || !s.language) return null;
  if (s.expiresAt && Date.now() >= s.expiresAt) return null;
  return s;
}

/**
 * @param {HTMLElement} root
 * @param {{mode?:'solo'|'guest'|'room', contentId?:string, language?:string, code?:string, race?:{level:number, again:(lv:number)=>void}}} [opts]
 *   race: botlar bilan poyga (mode 'solo'): 3-2-1 hisoblash, botlar, o'rin va coin (server hisoblaydi). Saqlanmaydi/tiklanmaydi.
 * @returns {Promise<()=>void>} cleanup
 */
export async function mountTyping(root, { mode = 'solo', contentId, language = 'uz', code, fresh = false, race = null } = {}) {
  root.replaceChildren(html(`
    <section class="game">
      <div class="game__bar"><a href="#/" class="btn btn--ghost" aria-label="${t('app.backShort')}">←</a><h2>Typing Race</h2></div>
      <div class="br-stage"><div id="t-board" class="board${race ? ' br-board' : ''}" ${mode === 'room' || race ? '' : 'hidden'}></div><div id="t-count" class="br-count" hidden></div></div>
      <div class="stats"><a href="#/" class="ty-back" aria-label="${t('app.backShort')}"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></a><span id="t-time">00:00</span><span id="t-wpm">0 WPM</span></div>
      <div id="t-msg" class="banner" hidden></div>
      <div id="t-pick" hidden></div>
      <label class="typing" id="t-wrap">
        <div id="t-text" class="typing__text"><div class="skeleton"></div></div>
        <input id="t-input" class="typing__input" style="${HIDDEN_INPUT_STYLE}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="${t('ty.inputLabel')}" disabled />
      </label>
      <div id="t-result" class="result" hidden></div>
      <div id="t-end" hidden></div>
      <div id="t-kick" hidden></div>
    </section>`));
  const $ = (s) => root.querySelector(s);
  if (mode === 'room') { const h = root.querySelector('.game__bar h2'); if (h) h.textContent = t('ty.raceRoom', { code }); }
  if (race) {
    window.scrollTo(0, 0); // lobbidan pastga surilgan bo'lsa, trek ko'rinsin
    const h = root.querySelector('.game__bar h2'); if (h) h.textContent = t('br.title');
    const st = root.querySelector('.stats');
    st.insertBefore(html(`<span class="br-lvchip">${levelName(race.level)}</span>`), st.children[1]);
  }
  const textEl = $('#t-text'), input = $('#t-input'), timeEl = $('#t-time'), wpmEl = $('#t-wpm'), msg = $('#t-msg'), resEl = $('#t-result');
  let serverCorrect = 0;
  let meId = null;
  const runKey = `${mode}:${code || ''}:${contentId || ''}:${language}`;
  const me = getUser();

  let target = '', session = null, guestToken = null, expiresAt = 0;
  let startTs = 0, startWall = 0, timer = 0, progressTimer = 0;
  let roundStarted = false, done = false, lastSent = -1, lastSnap = null, endShown = false, kickStop = () => {};
  const cleanups = [];

  // Matn belgilari: <span> lar bir marta quriladi, keyin faqat class yangilanadi
  let chars = [], chEls = [], builtFor = null;

  const correctCount = () => [...input.value].filter((c, i) => c === target[i]).length;

  function buildText() {
    chars = [...target];
    textEl.innerHTML = chars.map((ch) => `<span class="ch">${ch === ' ' ? ' ' : esc(ch)}</span>`).join('');
    chEls = [...textEl.children];
    builtFor = target;
  }

  /** Kursor ko'rinadigan oynadan chiqsagina sahifani kerakli masofaga suradi (klaviatura hisobga olinadi). */
  /** Matn o'z oynasi ichida suriladi: joriy qator doim 2-qatorda; oyna klaviaturadan yuqoridagi joyga sig'adi. */
  function keepCursorVisible() {
    const vv = window.visualViewport;
    const vTop = vv ? vv.offsetTop : 0;
    const vH = vv ? vv.height : window.innerHeight;
    const kb = vH < (window.screen?.height || window.innerHeight) * 0.7; // klaviatura ochiq
    const stats = root.querySelector('.stats');
    if (kb && stats) {
      const gap = textEl.getBoundingClientRect().top - stats.getBoundingClientRect().top;
      textEl.style.maxHeight = `${Math.max(120, vH - gap - BOTTOM_PAD - 8)}px`;
      const s = stats.getBoundingClientRect().top - vTop - 8;
      if (Math.abs(s) > 4) window.scrollBy({ top: s, behavior: 'instant' });
    } else {
      textEl.style.maxHeight = '';
    }
    const el = chEls[input.value.length] || chEls[chEls.length - 1];
    if (!el) return;
    const cs = getComputedStyle(textEl), lh = parseFloat(cs.lineHeight) || el.offsetHeight * 1.6;
    const want = Math.max(0, Math.floor(el.offsetTop - parseFloat(cs.paddingTop) - lh - (lh - el.offsetHeight) / 2));
    if (Math.abs(textEl.scrollTop - want) > 2) textEl.scrollTop = want;
  }

  function paint(typed) {
    // Matn tashqaridan tozalangan bo'lsa (masalan "xonaga ulandi" bosqichi) qayta quramiz
    if (builtFor !== target || !chEls[0]?.isConnected) buildText();
    for (let i = 0; i < chEls.length; i++) {
      let cls = 'ch';
      if (i < typed.length) cls += typed[i] === chars[i] ? ' ch--ok' : ' ch--bad';
      else if (i === typed.length) cls += ' ch--cur';
      if (chEls[i].className !== cls) chEls[i].className = cls;
    }
    keepCursorVisible();
  }

  // Klaviatura ochilib/yopilganda kursor yopilib qolmasin
  const vv = window.visualViewport;
  const onViewport = () => { if (roundStarted && !done) keepCursorVisible(); };
  vv?.addEventListener('resize', onViewport);
  cleanups.push(() => vv?.removeEventListener('resize', onViewport));

  // Input endi kichkina va fixed, shuning uchun matnga bosilganda fokusni o'zimiz beramiz (sahifani surmasdan)
  const wrap = $('#t-wrap');
  const focusInput = () => { if (!input.disabled) input.focus({ preventScroll: true }); };
  wrap.addEventListener('click', focusInput);
  cleanups.push(() => wrap.removeEventListener('click', focusInput));

  // mode/language/contentId/code ham saqlanadi: yangilangandan keyin lobbi mashqni shulardan tiklaydi
  const persist = () => race || saveRun({ key: runKey, mode, language, contentId, code, session, guestToken, target, typed: input.value, startWall, expiresAt });

  async function createRound() {
    if (mode === 'guest') {
      const g = await api.post('/guest/session', { ...(contentId ? { content_id: contentId } : {}), language }, { auth: false });
      guestToken = g.guest_token; target = g.target_text; expiresAt = Date.now() + (g.expires_in || 900) * 1000;
    } else {
      session = await api.post('/typing/sessions', { content_id: contentId, language, ...(code ? { room_code: code } : {}), ...(race ? { game_mode: 'race', level: race.level } : {}) });
      target = session.target_text; expiresAt = ts(session.expires_at);
    }
  }

  async function submit() {
    if (mode === 'guest') return (await api.post('/guest/results', { guest_token: guestToken, typed_text: input.value }, { auth: false })).result;
    return (await api.post('/typing/results', { session_id: session.session_id, typed_text: input.value })).result;
  }

  function sendProgress() {
    const c = correctCount();
    if (c === lastSent) return;
    lastSent = c;
    emitAck('room:progress', { code, correct: c }).catch((e) => {
      if (e.code === 'KICKED' || e.code === 'NOT_A_PARTICIPANT') showKicked();
      else if (e.code === 'ROOM_CLOSED' || e.code === 'ROOM_FINISHED') closedNow();
    });
  }

  function tick() {
    const elapsed = performance.now() - startTs;
    timeEl.textContent = formatTime(elapsed);
    wpmEl.textContent = `${round(correctCount() / 5 / Math.max(elapsed / 60000, 1 / 60))} WPM`; // faqat ko'rsatish
  }

  function startTimers(wall = Date.now()) {
    if (startTs) return;
    startWall = wall;
    startTs = performance.now() - (Date.now() - wall);
    timer = setInterval(tick, 200);
    if (mode === 'room') progressTimer = setInterval(sendProgress, PROGRESS_INTERVAL_MS);
  }

  // --- Botlar bilan poyga ---
  let bots = [], raceGo = false, raceTimer = 0, botMsgTimer = 0;
  const me4race = { id: 'me', nickname: me?.nickname || t('br.you'), car_id: getMyCar() || 1 };
  function raceSnap() {
    const now = performance.now(), sec = raceGo ? (now - startTs) / 1000 : 0, len = target.length;
    bots.forEach((b) => {
      if (b.finished) return;
      b.correct = botPos(b, sec, len);
      if (b.correct >= len) {
        b.finished = true;
        b.rank = 1 + bots.filter((x) => x.finished && x !== b).length + (done ? 1 : 0);
        if (!done) {
          msg.hidden = false; msg.textContent = t('br.botDone', { name: b.nickname, n: b.rank });
          clearTimeout(botMsgTimer); botMsgTimer = setTimeout(() => { msg.hidden = true; }, 1800);
        }
      }
    });
    const mine = { ...me4race, correct: correctCount(), finished: done, rank: done ? 1 + bots.filter((b) => b.finished && b.rank).length : undefined };
    renderBoard($('#t-board'), { targetLength: len, players: [mine, ...bots] }, { meId: 'me', compact: false });
  }
  async function countdown() {
    const box = $('#t-count');
    box.hidden = false;
    for (const n of ['3', '2', '1']) {
      box.innerHTML = `<b>${n}</b>`;
      await new Promise((r) => setTimeout(r, 1000));
      if (!box.isConnected) return;
    }
    box.innerHTML = `<b class="br-go">${t('br.go')}</b>`;
    setTimeout(() => { box.hidden = true; }, 600);
  }

  async function beginRound() {
    if (roundStarted) return;
    roundStarted = true;
    try {
      const saved = loadRun();
      const resume = !fresh && !race && saved && saved.key === runKey && saved.target && (!saved.expiresAt || Date.now() < saved.expiresAt) ? saved : null;
      if (resume) {
        target = resume.target; session = resume.session; guestToken = resume.guestToken; expiresAt = resume.expiresAt;
      } else {
        await createRound();
      }
      msg.hidden = true;
      root.querySelector('#t-pick')?.setAttribute('hidden', '');
      input.disabled = false;
      if (resume?.typed) { input.value = resume.typed; startTimers(resume.startWall); tick(); }
      paint(input.value);
      persist();
      input.focus({ preventScroll: true });
      if (race) {
        bots = makeBots(session.bots || [], target.length, race.level, me4race.car_id);
        raceSnap();
        await countdown();
        if (!wrap.isConnected) return;
        raceGo = true;
        startTimers();
        raceTimer = setInterval(raceSnap, 150);
        input.focus({ preventScroll: true });
      }
      // Oxirgi belgi yozilgan zahoti sahifa yangilangan bo'lsa, natija yuborilmay qolgan bo'ladi: yakunlaymiz
      if (resume && target && input.value.length >= target.length) finish();
    } catch (e) { roundStarted = false; showError(e); textEl.textContent = t('ty.startFail'); }
  }

  async function finish() {
    if (done || !roundStarted || !target) return;
    done = true;
    clearInterval(timer); clearInterval(progressTimer);
    input.disabled = true;
    if (race) { clearInterval(raceTimer); raceSnap(); }
    try {
      const r = await submit();
      clearRun();
      resEl.hidden = false;
      resEl.innerHTML = race && r.race ? raceResultHtml(r, { lv: race.level, me: me4race, bots, unlockedNext: true }) : resultHtml(r, mode);
      if (race) {
        msg.hidden = true;
        root.querySelector('.br-stage').hidden = true;
        resEl.querySelectorAll('[data-lv]').forEach((b) => { b.onclick = () => race.again(Number(b.dataset.lv)); });
      }
      if (mode !== 'room') {
        root.querySelector('.stats').hidden = true; wrap.hidden = true;
        root.querySelector('.game__bar').hidden = true; window.scrollTo(0, 0);
      }
      resEl.querySelector('[data-again]')?.addEventListener('click', () => window.dispatchEvent(new HashChangeEvent('hashchange')));
      toast(t('ty.accepted'), 'success');
      // Klaviatura yopilgach brauzer sahifani o'zi suradi: natijani ko'rsatish joyini o'zimiz belgilaymiz
      setTimeout(() => resEl.scrollIntoView({ block: 'nearest' }), 350);
    } catch (e) {
      showError(e);
      if (e.code === 'SESSION_USED' || e.code === 'TOKEN_USED') clearRun();
      else { done = false; input.disabled = false; }
    }
  }

  function showEnd(players, title) {
    if (endShown || mode !== 'room') return;
    endShown = true;
    ['#t-wrap', '#t-msg', '#t-pick', '#t-board'].forEach((s) => { const e = $(s); if (e) e.hidden = true; });
    root.querySelector('.stats')?.setAttribute('hidden', '');
    window.scrollTo(0, 0);
    renderEndScreen($('#t-end'), {
      title, players: fromPlayers(players || lastSnap?.players, 'correct'), meId: me?.id, meNick: me?.nickname,
      backHref: '#/', scoreLabel: t('score.letters'),
    });
  }
  function closedNow() { finish().finally(() => showEnd(lastSnap?.players, t('end.closed'))); }
  function showKicked() {
    if (endShown) return;
    endShown = true; done = true;
    clearInterval(timer); clearInterval(progressTimer); clearRun();
    input.disabled = true;
    kickStop = renderKicked($('#t-kick'));
  }

  const shake = () => {
    textEl.classList.remove('shake');
    void textEl.offsetWidth;
    textEl.classList.add('shake');
  };
  const onInput = () => {
    if (race && !raceGo) { input.value = ''; return; } // 3-2-1 tugaguncha yozib bo'lmaydi
    const v = input.value;
    let m = 0;
    while (m < v.length && m < target.length && sameChar(v[m], target[m])) m++;
    // Klaviatura bergan tire/apostrof turini matndagi belgi bilan almashtiramiz (server ham to'g'ri sanaydi)
    if (m < v.length) { input.value = target.slice(0, m); shake(); }
    else if (v !== target.slice(0, m)) input.value = target.slice(0, m);
    if (!startTs) startTimers();
    paint(input.value);
    persist();
    if (input.value.length >= target.length) finish();
  };
  input.addEventListener('input', onInput);

  if (mode === 'room') {
    const socket = connectSocket();
    const onSnap = (snap) => {
      lastSnap = snap;
      renderBoard($('#t-board'), snap, { meId: me?.id, meNick: me?.nickname, compact: true });
      if (snap.status === 'active') beginRound();
      else if (snap.status === 'finished') finish().finally(() => showEnd(snap.players));
      else if (!roundStarted) { msg.hidden = false; msg.textContent = t('ty.waitTeacher'); ensurePicker(root, (n) => emitAck('room:car', { code, car: n }).catch(() => {})); }
    };
    const onFinished = (d) => finish().finally(() => showEnd(d?.players));
    const onKicked = () => showKicked();
    socket.on('room:snapshot', onSnap);
    socket.on('room:finished', onFinished);
    socket.on('kicked', onKicked);
    cleanups.push(() => { socket.off('room:snapshot', onSnap); socket.off('room:finished', onFinished); socket.off('kicked', onKicked); });
    try {
      const j = await emitAck('room:join', { code });
      serverCorrect = Math.min(j?.you?.correct ?? 0, target.length || Infinity);
      if (roundStarted && serverCorrect > input.value.length) {
        input.value = target.slice(0, serverCorrect);
        paint(input.value);
        persist();
      }
    } catch (e) {
      showError(e);
      textEl.textContent = friendlyMessage(e.code);
      if (e.code === 'KICKED') showKicked();
      return () => cleanups.forEach((f) => f());
    }
    // Raund snapshot orqali join'dan oldin boshlangan bo'lsa, matn o'chib qolmasin
    if (roundStarted && target) paint(input.value);
    else textEl.textContent = '';
  } else {
    await beginRound();
  }

  // Bu funksiya faqat ilova ichida boshqa sahifaga o'tilganda chaqiriladi (←, boshqa marshrut).
  // Sahifa yangilanganda (F5) chaqirilmaydi, shuning uchun saqlangan mashq qoladi va tiklanadi.
  // Solo/guest mashqidan ataylab chiqilsa, eskisini tozalaymiz (lobbi qayta tiklab yubormasligi uchun).
  // Xona rejimida saqlanadi: o'quvchi xonaga qaytsa davom etadi.
  return () => {
    clearInterval(timer); clearInterval(progressTimer); clearInterval(raceTimer); clearTimeout(botMsgTimer); kickStop();
    input.removeEventListener('input', onInput); cleanups.forEach((f) => f());
    if (mode !== 'room') clearRun();
  };
}

/** Natija ekrani (solo/guest/room). Yulduzlar aniqlikka qarab: 95%+ = 3, 80%+ = 2, aks holda 1. */
function resultHtml(r, mode) {
  const n = r.accuracy >= 95 ? 3 : r.accuracy >= 80 ? 2 : 1;
  const star = (on, big) => `<svg aria-hidden="true" width="${big ? 52 : 40}" height="${big ? 52 : 40}" viewBox="0 0 24 24" fill="${on ? '#F4B400' : '#FFFFFF'}" stroke="#E0A800" stroke-width="1.2" stroke-linejoin="round"><path d="M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.5 5.5 21l2-7.5L2 9h7z"/></svg>`;
  const title = n === 3 ? t('ty.bravo') : n === 2 ? t('tl.good') : t('ty.niceTry');
  const saved = r.saved === false
    ? `<div class="tr-reg"><b>${t('ty.notSaved')}</b><span>${t('ty.regHint')}</span><a class="btn" href="#/">${t('au.register')}</a></div>`
    : mode === 'room' ? '' : `<div class="tr-ok">✓ ${t('ty.saved')}</div>`;
  return `<div class="tr">
    <div class="tr-hero">
      <div class="tr-stars" role="img" aria-label="${t('app.stars', { n })}">${star(n >= 1)}${star(n >= 2, true)}${star(n >= 3)}</div>
      <h1>${title}</h1><p>${t('ty.done')}</p>
      <div class="tr-big">${esc(r.wpm)}</div><div class="tr-u">WPM</div>
    </div>
    <div class="tr-two"><div><b>${esc(r.accuracy)}%</b><span>${t('ty.acc')}</span></div><div><b>${esc(round(r.time_sec, 1))} ${t('tl.sec')}</b><span>${t('ty.time')}</span></div></div>
    ${r.flagged ? `<div class="tr-warn">⚠️ ${t('ty.flagged')}</div>` : ''}
    ${saved}
    ${mode === 'room' ? '' : `<div class="tr-btns"><button class="btn" data-again>${t('ty.again')}</button><a class="btn btn--ghost" href="#/">${t('ty.home')}</a></div>`}
  </div>`;
}
