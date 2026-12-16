/**
 * Scroll-reveal driver, inlined at the start of <body> so it runs before the page paints
 * and works before (and independently of) React hydration — important on slow mobile networks.
 *
 * It marks <html data-reveal-ready>, then watches every [data-reveal] element (including ones
 * added later by client navigation) and sets data-shown when it scrolls into view.
 * It uses data attributes, not classes, so React never overwrites them on re-render.
 * Skipped entirely for reduced-motion users and browsers without IntersectionObserver.
 */
const script = `(function(){
var d=document.documentElement;
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.setAttribute('data-reveal-ready','');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-shown','');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:0.12});
var seen=new WeakSet(),queued=false;
function scan(){queued=false;document.querySelectorAll('[data-reveal]:not([data-shown])').forEach(function(el){if(!seen.has(el)){seen.add(el);io.observe(el);}});}
function queue(){if(!queued){queued=true;requestAnimationFrame(scan);}}
new MutationObserver(queue).observe(d,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',scan);
})();`;

export function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
