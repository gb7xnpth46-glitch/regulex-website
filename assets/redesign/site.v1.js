(function(){var d=document,n=d.getElementById('nav'),b=d.querySelector('.mb');
if(n&&b){var set=function(o){n.classList.toggle('op',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Menu')};
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('op')){set(false);b.focus()}});
d.addEventListener('click',function(e){if(n.classList.contains('op')&&!e.target.closest('.hd'))set(false)});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)})}
var t=d.querySelector('.g-toc');if(!t)return;var x=t.querySelector('details'),mq=matchMedia('(min-width:1121px)');
function sync(){x.open=mq.matches;t.classList.toggle('is-rail',mq.matches)}sync();mq.addEventListener('change',sync);
if(!window.IntersectionObserver)return;var L={},c;[].forEach.call(t.querySelectorAll('a[href^="#"]'),function(a){L[a.hash.slice(1)]=a});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;if(c)c.removeAttribute('aria-current');c=L[e.target.id];c.setAttribute('aria-current','true')})},{rootMargin:'-96px 0px -70% 0px'});
Object.keys(L).forEach(function(k){var h=d.getElementById(k);if(h)io.observe(h)})})();
