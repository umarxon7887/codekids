/** @file Foydalanuvchi sozlamalari: tema, past quvvat rejimi, harakatni kamaytirish, yosh rejimi (kids/teen). */
const KEY_LP = 'ck_lowpower';
const KEY_AGE = 'ck_age_mode';

const LIGHT = matchMedia('(prefers-color-scheme: light)');

/** Tema faqat qurilma rejimiga qarab: yorug' bo'lsa yorug', qorong'u bo'lsa qorong'u. */
export function initTheme() {
  const apply = () => { document.documentElement.dataset.theme = LIGHT.matches ? 'light' : 'dark'; };
  apply();
  LIGHT.addEventListener('change', apply);
  document.documentElement.dataset.ageMode = getAgeMode();
}

/** @returns {'kids'|'teen'} */
export function getAgeMode() {
  const v = localStorage.getItem(KEY_AGE);
  return v === 'teen' ? 'teen' : 'kids';
}

/** @param {'kids'|'teen'} mode */
export function setAgeMode(mode) {
  const m = mode === 'teen' ? 'teen' : 'kids';
  localStorage.setItem(KEY_AGE, m);
  document.documentElement.dataset.ageMode = m;
  window.dispatchEvent(new CustomEvent('ck:agemode', { detail: m }));
}

export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Foydalanuvchi tanlamagan bo'lsa, kuchsiz qurilmada avtomatik yoqiladi. */
export function isLowPower() {
  const v = localStorage.getItem(KEY_LP);
  if (v !== null) return v === '1';
  return (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 2;
}

/** @param {boolean} on */
export function setLowPower(on) {
  localStorage.setItem(KEY_LP, on ? '1' : '0');
  window.dispatchEvent(new CustomEvent('ck:lowpower', { detail: on }));
}
