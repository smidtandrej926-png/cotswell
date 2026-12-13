const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');toggle.textContent=open?'ЗАКРЫТЬ −':'МЕНЮ +';nav.classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true')toggle.click()});
document.querySelectorAll('.demo-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const result=form.querySelector('.form-result');result.replaceChildren();const title=document.createElement('h3');title.textContent='Предварительный просмотр';const note=document.createElement('p');note.textContent='Это демонстрация. Обращение не отправлено. Рабочий канал связи ещё не подключён.';const list=document.createElement('dl');for(const label of form.querySelectorAll('.fields label')){const input=label.querySelector('input,textarea,select');if(!input.value.trim())continue;const dt=document.createElement('dt');dt.textContent=label.firstChild.textContent;const dd=document.createElement('dd');dd.textContent=input.value;list.append(dt,dd)}result.append(title,note,list);result.hidden=false;result.focus();}));
document.querySelectorAll('.demo-form button[type="submit"]').forEach(button=>button.disabled=false);
document.querySelectorAll('[data-map-city]').forEach(button=>button.addEventListener('click',()=>{const map=button.closest('.geography-map');map.querySelectorAll('[data-map-city]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));map.querySelectorAll('[data-city]').forEach(point=>point.classList.toggle('active',point.dataset.city===button.dataset.mapCity));map.querySelector('.map-selection').textContent=button.textContent.replace(/^\d+/, '').trim();}));
// Disable the former manager contact on cached and current pages.
(()=>{const selector='a[href*="t.me/myangelbusy"],a[href*="telegram.me/myangelbusy"]';document.querySelectorAll(selector).forEach(el=>{el.removeAttribute('href');el.removeAttribute('target');el.setAttribute('aria-disabled','true');el.style.pointerEvents='none';el.style.cursor='default';});for(const event of ['click','auxclick'])document.addEventListener(event,e=>{if(e.target.closest(selector)){e.preventDefault();e.stopImmediatePropagation();}},true);})();


/* Progressive scroll motion: content remains visible without JavaScript. */
(()=> {
  if (!('IntersectionObserver' in window) || !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('cw-revealed');
    }
  }, {threshold: 0.12});
  document.querySelectorAll('main .section-head, main .cards article, main .catalog-item, main .steps li, main .timeline article, main .visual-tile').forEach(el => {
    if (el.getBoundingClientRect().top > window.innerHeight) observer.observe(el);
  });
})();
