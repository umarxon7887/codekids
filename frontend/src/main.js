/** @file Entry point: tema, sozlamalar paneli, sessiyani tiklash, hash-router (rol bo'yicha), SW. */
import './styles/style.css';
import './styles/tokens.css';
import { auth } from './core/api.js';
import { getUser, getAccessToken } from './core/state.js';
import { disconnectSocket } from './core/socket.js';
import { initTheme, isLowPower, setLowPower } from './core/settings.js';
import { toast } from './core/toast.js';
import { BASE_URL } from './core/config.js';
import { t, getLang, setLang } from './i18n/index.js';
import { mountAuth } from './ui/auth.js';
import { html } from './utils/dom.js';

initTheme();
const app = document.getElementById('app');
let cleanup = () => {};
let seq = 0; // kechikkan render natijalarini bekor qilish

function mountSettings() {
  const bar = html(`<div id="settings">
    <button id="btn-lp" aria-label="${t('lowpower.toggle')}" title="${t('lowpower.toggle')}" aria-pressed="${isLowPower()}">🔋</button>
    <button id="btn-lang" class="lang-btn" aria-label="${t('lang.toggle')}" title="${t('lang.toggle')}">${getLang() === 'uz' ? 'RU' : 'UZ'}</button></div>`);
  document.body.appendChild(bar);
  bar.querySelector('#btn-lp').onclick = (e) => {
    const on = !isLowPower();
    setLowPower(on);
    e.currentTarget.setAttribute('aria-pressed', String(on));
    toast(t(on ? 'lowpower.on' : 'lowpower.off'));
  };
  bar.querySelector('#btn-lang').onclick = () => setLang(getLang() === 'uz' ? 'ru' : 'uz');
  // Ekranlardagi til tugmalari (data-lang-toggle)
  document.addEventListener('click', (e) => { if (e.target.closest('[data-lang-toggle]')) setLang(getLang() === 'uz' ? 'ru' : 'uz'); });
}

function parseHash() {
  const [path, qs] = (location.hash.slice(1) || '/').split('?');
  return { path, query: Object.fromEntries(new URLSearchParams(qs || '')) };
}

function home(root, user) {
  const teacher = user.role === 'teacher';
  const name = (user.nickname || t('app.friend')).replace(/[<>&"']/g, '');
  root.replaceChildren(html(`
    <section class="home">
      <h1>${t('home.hello', { name })}</h1>
      ${teacher ? `<a class="tile" href="#/teacher">👩‍🏫 ${t('home.teacherPanel')}</a>` : `
        <a class="tile" href="#/typing">⌨️ Typing Race</a>
        <div class="tile tile--form"><span>🧩 ${t('home.join')}</span>
          <input id="code" maxlength="6" inputmode="numeric" pattern="[0-9]*" placeholder="${t('home.codePh')}" aria-label="${t('home.codeLabel')}">
          <button id="join" class="btn">${t('home.enter')}</button></div>`}
      <button id="out" class="btn btn--ghost">${t('app.logout')}</button>
    </section>`));
  root.querySelector('#out').onclick = async () => { await auth.logout(); disconnectSocket(); route(); };
  root.querySelector('#join')?.addEventListener('click', () => {
    const c = root.querySelector('#code').value.trim().toUpperCase();
    if (c) location.hash = `#/room/${c}`;
  });
  return () => {};
}

async function render({ path, query }) {
  if (path === '/guest') return (await import('./games/typing/lobby.js')).mountTypingLobby(app, { guest: true });
  if (path === '/welcome' || path === '/about') return (await import('./ui/landing.js')).mountLanding(app);

  const user = getAccessToken() && getUser();
  if (!user) {
    if (path === '/login') return mountAuth(app, () => { location.hash = '#/'; route(); }, { mode: 'login' });
    if (path === '/register') return mountAuth(app, () => { location.hash = '#/'; route(); }, { mode: 'register' });
    return (await import('./ui/landing.js')).mountLanding(app);
  }
  if (path === '/login' || path === '/register') { location.hash = '#/'; return () => {}; }

  const teacherOnly = path === '/teacher' || path.startsWith('/host/');
  if (teacherOnly && user.role !== 'teacher') { location.hash = '#/'; return () => {}; }
  const adminOnly = path === '/admin' || path.startsWith('/admin/');
  if (adminOnly && user.role !== 'admin') { location.hash = '#/'; return () => {}; }
  if (adminOnly) return (await import('./admin/panel.js')).mountAdmin(app, path.slice('/admin'.length) || '/');

  if (path === '/typing') return (await import('./games/typing/lobby.js')).mountTypingLobby(app);
  if (path === '/typing-lessons') return (await import('./ui/tl/map.js')).mountTypingMap(app, query);
  const tl = path.match(/^\/typing-lessons\/(r?\d-[\dx])$/);
  if (tl) return (await import('./ui/tl/lesson.js')).mountTypingLesson(app, tl[1]);
  if (path === '/kod-labirint') return (await import('./games/kodlab/game.js')).mountKodLab(app);
  if (path === '/it') return (await import('./ui/it/path.js')).mountItPath(app, query);
  if (path === '/teacher') return (await import('./teacher/panel.js')).mountTeacher(app);

  let m = path.match(/^\/room\/([A-Za-z0-9]+)$/);
  const it = path.match(/^\/it\/lesson\/([0-9a-fA-F-]{36})$/);
  if (it) return (await import('./ui/it/lesson.js')).mountItLesson(app, it[1]);
  const hall = path.match(/^\/it\/section\/([0-9a-fA-F-]{36})$/);
  if (hall) return (await import('./ui/it/hall.js')).mountItHall(app, hall[1], query);
  if (m) return (await import('./ui/room.js')).mountRoom(app, m[1]);
  m = path.match(/^\/host\/([A-Za-z0-9]+)$/);
  if (m) return (await import('./teacher/host.js')).mountHost(app, { code: m[1], game: query.game || 'typing' });

  if (user.role === 'teacher') return (await import('./teacher/panel.js')).mountTeacher(app);
  if (user.role === 'admin') return (await import('./admin/panel.js')).mountAdmin(app, '/');
  return (await import('./ui/home.js')).mountHome(app, user, route);
}

async function route() {
  const mine = ++seq;
  cleanup();
  cleanup = () => {};
  app.replaceChildren(html('<div class="skeleton skeleton--page"></div>'));
  try {
    const c = (await render(parseHash())) || (() => {});
    if (mine !== seq) c(); else cleanup = c;
  } catch (e) { console.error(e); }
}

window.addEventListener('hashchange', route);
window.addEventListener('auth:expired', () => { disconnectSocket(); route(); });

mountSettings();
(async () => {
  await auth.restore(); // httpOnly cookie orqali (muvaffaqiyatsiz bo'lsa login ekrani)
  route();
})();

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register(`${BASE_URL}sw.js`).catch(() => {}));
}
