const root = document.documentElement;
const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* Reading works without storage. */ } }
};
const rubyToggle = document.querySelector('#ruby-toggle');
function setRuby(enabled) {
  root.classList.toggle('ruby-off', !enabled);
  rubyToggle.setAttribute('aria-pressed', String(enabled));
  rubyToggle.querySelector('span').textContent = enabled ? 'あり' : 'なし';
}
setRuby(storage.get('hironchi-ruby') !== 'off');
rubyToggle.addEventListener('click', () => {
  const enabled = rubyToggle.getAttribute('aria-pressed') !== 'true';
  setRuby(enabled);
  storage.set('hironchi-ruby', enabled ? 'on' : 'off');
});
const dialog = document.querySelector('#contents-dialog');
document.querySelector('#menu-open').addEventListener('click', () => dialog.showModal());
document.querySelector('#menu-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  const target = document.querySelector(link.getAttribute('href'));
  dialog.close();
  history.replaceState(null, '', link.getAttribute('href'));
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}));
let framePending = false;
function updateProgress() {
  const range = document.documentElement.scrollHeight - innerHeight;
  document.querySelector('.reading-progress span').style.width = `${range > 0 ? Math.min(100, Math.max(0, scrollY / range * 100)) : 0}%`;
  framePending = false;
}
addEventListener('scroll', () => {
  if (!framePending) { framePending = true; requestAnimationFrame(updateProgress); }
}, { passive: true });
addEventListener('resize', updateProgress);
updateProgress();
