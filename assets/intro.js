/* Reset refreshes before the browser restores an old section or case fragment.
   Preserve the current document URL: this works at /2026/ and with local files. */
(() => {
  const navigation = performance.getEntriesByType('navigation')[0];
  if (navigation?.type !== 'reload') return;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  const home = new URL(location.href);
  home.hash = '';
  history.replaceState(history.state, '', home.href);

  const resetScroll = () => window.scrollTo({top: 0, left: 0, behavior: 'instant'});
  resetScroll();
  document.addEventListener('DOMContentLoaded', resetScroll, {once: true});
  window.addEventListener('load', resetScroll, {once: true});
  window.addEventListener('pageshow', () => {
    resetScroll();
    requestAnimationFrame(resetScroll);
  }, {once: true});
})();
