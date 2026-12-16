// The initial HTML shows a black intro layer before the animation bundle loads.
// Never leave the desktop blank if that bundle or its canvas initialization fails.
window.setTimeout(() => {
  const layer = document.querySelector('#intro-layer');
  if (!layer || layer.hidden) return;
  layer.hidden = true;
  document.querySelector('#app-shell')?.classList.add('intro-complete');
  const logo = document.querySelector('#header-logo');
  const name = document.querySelector('#header-wordmark');
  if (logo) logo.style.visibility = '';
  if (name) name.style.visibility = '';
}, 15000);
