/** A pattern alone on the page, without the docs site's styles: what you get when you paste it. */
import { StrictMode, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastProvider } from '../src';

const screens = import.meta.glob<{ default: ComponentType }>('./examples/patterns/*.tsx');

const theme = () => {
  let saved: string | null = null;
  try { saved = localStorage.getItem('ds-theme'); } catch { /* storage unavailable */ }
  document.documentElement.dataset.theme = saved ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
};
theme();
addEventListener('storage', theme);
document.body.style.margin = '0';
const font = document.createElement('style');
font.textContent = ':root { --ds-ref-font-family-sans: "Geist Variable", ui-sans-serif, system-ui, sans-serif; }';
document.head.append(font);

// Gallery thumbnails are pictures: they must never take focus from the page around them.
if (location.search === '?still') HTMLElement.prototype.focus = () => {};

const slug = location.pathname.split('/')[2]!;
const load = screens[`./examples/patterns/${slug}.tsx`];
const root = createRoot(document.getElementById('root')!);
if (!load) root.render(<p>No pattern called {slug}.</p>);
else load().then(({ default: Pattern }) => {
  document.title = `${slug} preview`;
  root.render(<StrictMode><ToastProvider><Pattern /></ToastProvider></StrictMode>);
});
