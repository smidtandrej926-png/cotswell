/* Small progressive enhancements: keyboard, touch and normal links keep native behavior. */
(() => {
  'use strict';
  if (!('CSSViewTransitionRule' in window)) document.querySelector('main')?.classList.add('cw-page-enter-fallback');
  const root = document.documentElement;
  const header = document.querySelector('body > header') || document.querySelector('main > header');
  const track = document.createElement('div');
  track.className = 'cw-scroll-progress';
  track.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('span');
  track.append(fill);
  document.body.append(track);
  let frame = 0;
  function refresh() {
    frame = 0;
    const scroller = document.scrollingElement || root;
    const max = Math.max(0, scroller.scrollHeight - root.clientHeight);
    const progress = max ? Math.min(1, Math.max(0, scroller.scrollTop / max)) : 1;
    fill.style.transform = 'scaleX(' + progress + ')';
    const bounds = header?.getBoundingClientRect();
    const left = bounds ? Math.max(0, bounds.left + 12) : 0;
    const right = bounds ? Math.min(root.clientWidth, bounds.right - 12) : root.clientWidth;
    track.style.left = left + 'px';
    track.style.width = Math.max(0, right - left) + 'px';
    track.style.top = (bounds ? Math.max(0, Math.min(root.clientHeight - 2, bounds.bottom - 1)) : 0) + 'px';
    track.classList.add('is-ready');
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(refresh);
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule, {passive:true});
  window.addEventListener('pageshow', schedule);
  window.addEventListener('load', schedule);
  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(schedule);
    ro.observe(document.body);
    if (header) ro.observe(header);
    const main = document.querySelector('main');
    if (main) ro.observe(main);
  }
  schedule();

  const capable = window.matchMedia('(hover:hover) and (pointer:fine)');
  if (!capable.matches) return;
  const halo = document.createElement('div');
  halo.className = 'cw-cursor-glow';
  halo.setAttribute('aria-hidden', 'true');
  document.body.append(halo);
  const interactive = 'a[href],button:not(:disabled),summary,[role="button"],input:not([type="hidden"]):not(:disabled),select:not(:disabled),textarea:not(:disabled),label[for]';
  let x=0,y=0, glowFrame=0;
  const hide = () => {
    if (glowFrame) cancelAnimationFrame(glowFrame);
    glowFrame=0;
    halo.classList.remove('is-visible');
  };
  document.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || !capable.matches || !(e.target instanceof Element) || !e.target.closest(interactive) || e.target.closest('[aria-disabled="true"]')) {
      hide(); return;
    }
    x=e.clientX;y=e.clientY;
    if (!glowFrame) glowFrame=requestAnimationFrame(() => {
      glowFrame=0;
      halo.style.transform='translate3d('+(x-19)+'px,'+(y-19)+'px,0)';
      halo.classList.add('is-visible');
    });
  }, {passive:true});
  document.addEventListener('pointerleave', hide);
  window.addEventListener('blur',hide);
  window.addEventListener('scroll',hide,{passive:true});
  window.addEventListener('pagehide',hide);
})();
