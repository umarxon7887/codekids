/** @file O'quvchi bosh sahifasi: Kids / Teen rejimi, Typing Race, Typing darslari, xonaga kirish, IT darslari, Kibi labirinti, Python o'yinlari. */
import '../styles/home.css';
import '../styles/landing.css';
import { auth, api } from '../core/api.js';
import { disconnectSocket } from '../core/socket.js';
import { getAgeMode, setAgeMode } from '../core/settings.js';
import { toast } from '../core/toast.js';
import { html, esc } from '../utils/dom.js';
import { coinSvg } from './tl/coin.js';
import { t, langButton, getLang } from '../i18n/index.js';
import { BASE_URL } from '../core/config.js';

const img = (p) => `${BASE_URL}${p}`;

const P = {
  logo: '<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  kb: '<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  maze: '<path d="M3 3h18v18H3zM8 3v8h8M16 21v-6M3 14h5"/>',
  term: '<path d="M4 17l6-5-6-5M12 19h8"/>',
  blocks: '<rect x="3" y="4" width="11" height="6" rx="2"/><rect x="7" y="14" width="14" height="6" rx="2"/><path d="M8 10v4"/>',
};
const svg = (k, s = 26, w = 2) => `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${P[k]}</svg>`;

/** Kibi labirinti progressi: serverdan kelgan nusxa (kalit games/kodlab/game.js bilan bir xil). */
function klText(user) {
  let best = {};
  try { best = JSON.parse(localStorage.getItem(`ck_kl_${user?.id ?? 'guest'}`) || '{}') || {}; } catch { /* */ }
  const done = Object.keys(best).length;
  const stars = Object.values(best).reduce((a, b) => a + (Number(b) || 0), 0);
  return done ? t('home.klProgress', { done, stars }) : t('home.klD');
}
function klNums(user) {
  let best = {};
  try { best = JSON.parse(localStorage.getItem(`ck_kl_${user?.id ?? 'guest'}`) || '{}') || {}; } catch { /* */ }
  return { done: Object.keys(best).length, stars: Object.values(best).reduce((a, b) => a + (Number(b) || 0), 0) };
}

export function mountHome(root, user, reroute) {
  const name = user.nickname || t('app.friend');
  let ageMode = getAgeMode();
  const view = html(`
    <section class="hm" data-mode="${ageMode}">
      <header class="hm-top">
        <div class="hm-brand">
          <span class="hm-logo">${svg('logo', 22, 2.2)}</span>CodeKids
          <a class="hm-about-link" href="#/welcome">${t('lp.aboutBtn')}</a>
        </div>
        <div class="hm-right">
          <div class="mode-switch" role="group" aria-label="${t('mode.switchLabel')}">
            <button type="button" data-mode="kids" aria-pressed="${ageMode === 'kids'}">🐣 ${t('mode.kidsShort')}</button>
            <button type="button" data-mode="teen" aria-pressed="${ageMode === 'teen'}">🚀 ${t('mode.teenShort')}</button>
          </div>
          ${langButton()}
          <a class="ck-coins hm-coins" href="#/typing-lessons" title="${t('home.coins')}" hidden>${coinSvg(22)}<b>0</b><span class="sr">coin</span></a>
          <button class="hm-me" id="me"><span class="hm-ava">${esc(name[0].toUpperCase())}</span>${esc(name)}</button>
          <button class="btn btn--ghost hm-out hm-out--top" data-out>${t('app.logout')}</button>
        </div>
      </header>
      <div class="hm-toprow">
        <div class="hm-hi">
          <div class="hm-hi-txt">
            <h1 id="hm-greeting">${ageMode === 'teen' ? t('home.teenHi', { name: esc(name) }) : t('home.hi', { name: esc(name) })}</h1>
            <p id="hm-sub">${ageMode === 'teen' ? t('home.pyLabSub') : t('home.today')}</p>
            <span class="hm-bubble" data-bubble hidden></span>
          </div>
          <img class="hm-hi-kibi" src="${img('it/kibi/salom.webp')}" alt="" loading="lazy">
        </div>
        <aside class="hm-stats" aria-label="${t('home.myStats')}">
          <h2>${t('home.myStats')}</h2>
          <a class="hm-st" href="#/typing-lessons">
            <span class="hm-st-ic" style="background:#FFF1C9">${coinSvg(30)}</span>
            <b>${t('home.coins')}</b><span class="hm-st-coins" data-st-coins>0</span>
            <small class="hm-st-sub">${t('home.coinsD')}</small>
          </a>
          <a class="hm-st" href="#/typing-lessons">
            <span class="hm-st-ic" style="background:var(--butter);color:#6B4E00">${svg('kb', 22)}</span>
            <b>${t('home.tl')}</b><small data-st-tl>0 / 30</small>
            <span class="hm-st-bar"><i data-st-tlbar style="width:0%"></i></span>
          </a>
          <a class="hm-st" href="#/kod-labirint">
            <span class="hm-st-ic" style="background:var(--peach)"><img src="${img('kl/kibi-head.webp')}" alt="" width="30" height="30"></span>
            <b>${t('home.kl')}</b><small data-st-kl>0 / 50 · ⭐ 0</small>
            <span class="hm-st-bar"><i data-st-klbar style="width:0%"></i></span>
          </a>
        </aside>
      </div>
      <div class="hm-teen-sec" id="teen-sec" ${ageMode === 'teen' ? '' : 'hidden'}>
        <div class="hm-teen-head">
          <h2>🐍 ${t('home.pyLabTitle')}</h2>
        </div>
        <div class="lp-tracks">
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#FFE4E6">🎯</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>1. ${t('lp.pyGame1')}</b><span class="lp-pill">${t('lp.readyTag')}</span></div>
              <span>${t('lp.pyGame1Topic')}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#E0F2FE">🏓</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>2. ${t('lp.pyGame2')}</b><span class="lp-pill lp-pill--soon">${t('lp.soonTag')}</span></div>
              <span>${t('lp.pyGame2Topic')}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#FEF3C7">🐦</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>3. ${t('lp.pyGame3')}</b><span class="lp-pill lp-pill--soon">${t('lp.soonTag')}</span></div>
              <span>${t('lp.pyGame3Topic')}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#DCFCE7">🐍</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>4. ${t('lp.pyGame4')}</b><span class="lp-pill lp-pill--soon">${t('lp.soonTag')}</span></div>
              <span>${t('lp.pyGame4Topic')}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#F3E8FF">🚗</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>5. ${t('lp.pyGame5')}</b><span class="lp-pill lp-pill--soon">${t('lp.soonTag')}</span></div>
              <span>${t('lp.pyGame5Topic')}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#E0E7FF">👾</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>6. ${t('lp.pyGame6')}</b><span class="lp-pill lp-pill--soon">${t('lp.soonTag')}</span></div>
              <span>${t('lp.pyGame6Topic')}</span>
            </div>
          </div>
          <div class="lp-track">
            <span class="lp-track-ic" style="background:#FFEDD5">🏰</span>
            <div class="lp-track-body">
              <div class="lp-track-top"><b>7. ${t('lp.pyGame7')}</b><span class="lp-pill lp-pill--soon">${t('lp.soonTag')}</span></div>
              <span>${t('lp.pyGame7Topic')}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="hm-cards">
        <a class="hm-card hm-c-race" href="#/typing" style="background:var(--sky)">
          <img class="hm-art" src="${img('cars/car-01.webp')}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-ic" style="color:#1F5C8A">${svg('kb')}</span>
            <b>Typing Race</b><span class="d" style="color:#3F5566">${t('home.raceD')}</span>
            <span class="hm-go">${t('home.start')}</span>
          </span>
        </a>
        <a class="hm-card hm-c-tl" href="#/typing-lessons" style="background:var(--butter)">
          <img class="hm-art" src="${img('coin/coin-256.webp')}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-row"><span class="hm-ic">${coinSvg(34)}</span><span class="hm-new" style="color:#7A5A00">${t('home.new')}</span></span>
            <b>${t('home.tl')}</b><span class="d" data-tl style="color:#6B4E00">${t('home.tlD')}</span>
            <span class="hm-mbar"><i data-tlbar style="width:0%"></i></span>
            <span class="hm-go">${t('home.toLessons')}</span>
          </span>
        </a>
        <form class="hm-card hm-c-join" id="join" style="background:var(--mint)" novalidate>
          <div class="hm-body">
            <span class="hm-ic" style="color:#1F5C41">${svg('maze')}</span>
            <b>${t('home.join')}</b><span class="d" style="color:#335646">${t('home.joinD')}</span>
            <div class="hm-join">
              <input id="code" maxlength="6" placeholder="${t('home.codePh')}" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="${t('home.codeLabel')}">
              <button class="btn" type="submit">${t('home.enter')}</button>
            </div>
          </div>
        </form>
        <a class="hm-card hm-c-kl" href="#/kod-labirint" style="background:var(--peach)">
          <img class="hm-art" src="${img('kl/kibi-front.webp')}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-row"><span class="hm-ic" style="color:#2F63C9">${svg('blocks')}</span><span class="hm-new" style="color:#2F63C9">${t('home.new')}</span></span>
            <b>${t('home.kl')}</b><span class="d" data-kl style="color:#3F5566">${klText(user)}</span>
            <span class="hm-go">${t('home.start')}</span>
          </span>
        </a>
        <button class="hm-card hm-c-it" id="it" style="background:var(--lav)">
          <img class="hm-art" src="${img('it/kibi/tushuntirish.webp')}" alt="" loading="lazy">
          <span class="hm-body">
            <span class="hm-row"><span class="hm-ic" style="color:#5B45B0">${svg('term')}</span><span class="hm-new">${t('home.new')}</span></span>
            <b>${t('home.it')}</b><span class="d" style="color:#4A3D80">${t('home.itD')}</span>
            <span class="hm-chips" data-it-chips></span>
            <span class="hm-go hm-go--desk">${t('home.start')}</span>
          </span>
        </button>
      </div>
      <button class="btn btn--ghost hm-out" data-out>${t('app.logout')}</button>
    </section>`);
  const $ = (s) => view.querySelector(s);
  const logout = async () => { await auth.logout(); disconnectSocket(); reroute(); };
  view.querySelectorAll('[data-out]').forEach((b) => { b.onclick = logout; });
  view.querySelectorAll('[data-mode]').forEach((b) => {
    b.onclick = () => {
      ageMode = b.dataset.mode;
      setAgeMode(ageMode);
      view.dataset.mode = ageMode;
      view.querySelectorAll('[data-mode]').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.mode === ageMode)));
      $('#teen-sec').hidden = ageMode !== 'teen';
      const curName = $('#me').textContent.slice(1) || name;
      $('#hm-greeting').textContent = ageMode === 'teen' ? t('home.teenHi', { name: curName }) : t('home.hi', { name: curName });
      $('#hm-sub').textContent = ageMode === 'teen' ? t('home.pyLabSub') : t('home.today');
    };
  });
  $('#join').onsubmit = (e) => {
    e.preventDefault();
    const c = $('#code').value.trim().toUpperCase();
    if (c.length !== 6) { toast(t('home.code6'), 'error'); $('#code').focus(); return; }
    location.hash = `#/room/${c}`;
  };
  $('#it').onclick = () => { location.hash = '#/it'; };
  $('#me').onclick = async () => {
    const { openProfile } = await import('./profile.js');
    openProfile({
      onLogout: logout,
      onChange: (u) => {
        const n = u.nickname || t('app.friend');
        $('#me').innerHTML = `<span class="hm-ava">${esc(n[0].toUpperCase())}</span>${esc(n)}`;
        $('.hm-hi h1').textContent = t('home.hi', { name: n });
      },
    });
  };
  const fillKl = () => {
    const k = klNums(user);
    $('[data-st-kl]').textContent = `${k.done} / 50 · ⭐ ${k.stars}`;
    $('[data-st-klbar]').style.width = `${Math.min(100, Math.round((k.done / 50) * 100))}%`;
  };
  fillKl();
  root.replaceChildren(view);
  // Coinlar va darslar holati (sahifa yuklanishini kutmasdan)
  api.get('/typing-lessons', { query: { lang: getLang() } }).then(({ stats }) => {
    const pill = $('.hm-coins');
    pill.querySelector('b').textContent = String(stats.coins);
    pill.hidden = false;
    $('[data-tl]').textContent = stats.done ? t('home.tlProgress', stats) : t('home.tlD');
    const total = Number(stats.total) || 0;
    const done = Number(stats.done) || 0;
    const pct = total ? Math.round((done / total) * 100) : 0;
    $('[data-st-coins]').textContent = String(stats.coins ?? 0);
    $('[data-st-tl]').textContent = `${done} / ${total}`;
    $('[data-st-tlbar]').style.width = `${pct}%`;
    $('[data-tlbar]').style.width = `${pct}%`;
    if (total && done < total) {
      const b = $('[data-bubble]');
      b.textContent = t('home.nextTl', { n: done + 1 });
      b.hidden = false;
    }
  }).catch(() => {});
  // Kibi labirinti progressi serverdan (o'yin ichidagi nusxa ham yangilanadi)
  api.get('/kodlab').then(({ progress }) => {
    try { localStorage.setItem(`ck_kl_${user?.id ?? 'guest'}`, JSON.stringify(progress)); } catch { /* */ }
    $('[data-kl]').textContent = klText(user);
    fillKl();
  }).catch(() => {});
  // IT darslari: bo'lim (eshik) nomlari chiplar sifatida
  api.get('/it/path').then(({ sections }) => {
    const box = $('[data-it-chips]');
    box.innerHTML = (sections || []).slice(0, 6).map((s) => `<span>${esc(s.title)}</span>`).join('');
  }).catch(() => {});
  return () => {};
}
