// Light, dark, or follow the device. Kept in localStorage and on
// <html data-theme>; the inline script in <head> applies it before first
// paint, and a 'themechange' event tells the map to redraw its basemap.

const KEY = 'roomradar.theme';
export const THEMES = ['auto', 'light', 'dark'];
const LABEL = { auto: 'Auto', light: 'Light', dark: 'Dark' };
const BG = { light: '#f6f5f2', dark: '#07090c' };

export function savedTheme(storage = globalThis.localStorage) {
  try {
    const value = storage?.getItem(KEY);
    return THEMES.includes(value) ? value : 'auto';
  } catch {
    return 'auto';
  }
}

export function themeLabel(mode) {
  return `Theme: ${LABEL[mode] ?? LABEL.auto}`;
}

export function setTheme(mode) {
  const root = globalThis.document?.documentElement;
  if (!root) return;
  if (mode === 'light' || mode === 'dark') root.dataset.theme = mode;
  else delete root.dataset.theme;
  try { globalThis.localStorage?.setItem(KEY, mode); } catch { /* private mode */ }
  // The status bar colour follows the choice, not just the device.
  for (const meta of globalThis.document.querySelectorAll('meta[name="theme-color"]')) {
    const own = meta.getAttribute('media')?.includes('light') ? 'light' : 'dark';
    meta.setAttribute('content', BG[mode === 'auto' ? own : mode]);
  }
  globalThis.dispatchEvent?.(new Event('themechange'));
}

export function nextTheme(mode) {
  return THEMES[(THEMES.indexOf(mode) + 1) % THEMES.length];
}
