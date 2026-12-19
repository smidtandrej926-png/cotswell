/* Progressive enhancement: no hidden content, no scroll handlers, no layout changes. */
(() => {
  'use strict';
  if (!('IntersectionObserver' in window) ||
      !('matchMedia' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const selector = [
    'main .section-head', 'main .visual-story-head', 'main .premium-services > h2',
    'main .premium-facts > .fact-item', 'main .premium-service-grid > a',
    'main .visual-mosaic > *', 'main .cards > article', 'main .catalog > a',
    'main .reviews-grid > article', 'main .steps > li', 'main .timeline > article',
    'main .service-links > a', 'main .faq > details', 'main .page-group > h2',
    'main .page-directory-grid > a', 'main .split > :not(form)',
    'main .prose', 'main .table-scroll', 'main .geography-map',
    'main .service-photo', 'main .career-photo', 'main .form-banner',
    'main .section > .wrap > h2', 'main .layout section.panel',
    'main #learning article.panel'
  ].join(',');
  const candidates = Array.from(document.querySelectorAll(selector));
  const selected = new Set(candidates);
  const height = document.documentElement.clientHeight || window.innerHeight;
  const observer = new IntersectionObserver((entries, instance) => {
    // At most a small delay for siblings entering together.
    const groups = new Map();
    entries.filter(e => e.isIntersecting).sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top)
      .forEach(({target}) => {
        instance.unobserve(target);
        if (!target.matches(':focus-within,:target') &&
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const group = target.parentElement;
          const index = groups.get(group) || 0;
          groups.set(group, index + 1);
          target.style.setProperty('--cw-enter-delay', Math.min(index * 38, 76) + 'ms');
          target.classList.add('cw-scroll-enter');
          // Remove temporary animation styles afterwards; all existing hover effects remain intact.
          const clear = () => {
            target.classList.remove('cw-scroll-enter');
            target.style.removeProperty('--cw-enter-delay');
          };
          target.addEventListener('animationend', clear, {once:true});
          window.setTimeout(clear, 750);
        }
      });
  }, {rootMargin:'0px 0px 28px 0px',threshold:0});

  for (const element of candidates) {
    // Avoid nested effects, fixed chrome, inputs, and hidden test states.
    if (element.closest('form,[hidden],[aria-hidden="true"]')) continue;
    if (element.querySelector('form,input,textarea,select')) continue;
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.top <= height || rect.height > height * 1.65) continue;
    let parent = element.parentElement;
    let nested = false;
    while (parent && parent.tagName !== 'MAIN') {
      if (selected.has(parent)) {
        const box = parent.getBoundingClientRect();
        if (box.top > height && box.height <= height * 1.65 &&
            !parent.querySelector('form,input,textarea,select')) {
          nested = true;
          break;
        }
      }
      parent = parent.parentElement;
    }
    if (!nested) observer.observe(element);
  }
})();
