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

/* A deliberate section/case link opens directly, without a full-screen intro. */
(()=>{const m=document.documentElement,v=matchMedia("(prefers-reduced-motion: reduce)");if(v.matches||(location.hash&&location.hash!=="#top"))return;m.classList.add("hero-intro");let u,l,g,h,p,i,f,E=!0,y=-1;const x=[],S=[],r=(e,t,o,n)=>{e.addEventListener(t,o,n),x.push(()=>e.removeEventListener(t,o,n))},a=(e,t,o)=>{const n=Math.max(0,Math.min(1,(e-t)/(o-t)));return n*n*n*(n*(n*6-15)+10)},s=(e,t)=>{S.includes(e)||S.push(e),m.style.setProperty(e,String(t))};function k(elapsed){const e=elapsed*5/6;const t=e<950?0:e<2100?1:2;t!==y&&(y=t,g.textContent=`0${y+1} / 03`,[...h.children].forEach((n,d)=>n.classList.toggle("is-current",d===y)));const o=a(e,3250,4600);s("--intro-art",a(e,0,650)),s("--intro-curtain",1-a(e,3500,4700)),s("--intro-caption",1-a(e,2850,3500)),s("--intro-identity",a(e,0,500)*(1-a(e,2800,3400))),s("--intro-entry",o),s("--intro-entry-offset",`${(1-o)*10}px`),s("--intro-chrome",a(e,3300,4700)),s("--intro-controls",a(e,4e3,4900)),s("--intro-skip",1-a(e,3700,4500)),s("--intro-progress",Math.min(1,e/5e3))}function c(){if(!E)return;E=!1,clearTimeout(f),m.classList.remove("hero-intro"),m.classList.add("hero-intro-complete"),S.forEach(t=>m.style.removeProperty(t)),x.forEach(t=>t());const e=document.activeElement===i;l?.remove(),p?.remove(),i?.remove();if(u?.dispatchEvent(new CustomEvent("hero:intro-finish")),e&&document.querySelector(".hero .text-link")?.focus({preventScroll:!0}),location.hash)try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:"instant"})}catch{}}f=setTimeout(c,7e3),r(window,"pagehide",c),r(v,"change",()=>{v.matches&&c()});const C=e=>{e.cancelable&&e.preventDefault()};r(window,"wheel",C,{passive:!1}),r(window,"touchmove",C,{passive:!1}),r(document,"keydown",e=>{if(e.key==="Escape"){c();return}!e.ctrlKey&&!e.metaKey&&!e.altKey&&[" ","ArrowDown","ArrowUp","PageDown","PageUp","Home","End"].includes(e.key)&&C(e)});function I(){if(!E)return;if(u=document.querySelector(".hero-explorer"),!u||u.dataset.sculptureReady!=="true"){c();return}document.querySelectorAll("main, .site-header, .skip-link, footer").forEach(d=>{const w=d.inert;d.inert=!0,x.push(()=>{d.inert=w})}),l=document.createElement("div"),l.className="hero-intro-caption",l.setAttribute("aria-hidden","true"),g=document.createElement("span"),h=document.createElement("em"),["Find the question.","Shape the logic.","Design the next."].forEach(d=>{const w=document.createElement("span");w.textContent=d,h.append(w)}),l.append(g,h),document.body.append(l),i=document.createElement("button"),i.type="button",i.className="intro-skip",i.textContent="\u7565\u904E\u958B\u5834 \u2197",i.setAttribute("aria-label","\u7565\u904E\u516D\u79D2\u958B\u5834\u52D5\u756B"),document.body.append(i),r(i,"click",c),p=document.createElement("div"),p.className="hero-intro-identity",p.setAttribute("aria-hidden","true");const e=document.createElement("b");e.textContent="ANN";const t=document.createElement("span");t.textContent="PRODUCT & BRAND PLANNER";const o=document.createElement("span");o.textContent="DESIGN THE NEXT STEP",o.className="intro-signature",p.append(e,t,o),document.body.append(p),r(u,"hero:intro-progress",d=>k(d.detail.elapsed)),r(u,"hero:intro-rendered",c);const n=()=>{E&&u.dispatchEvent(new CustomEvent("hero:intro-resize"))};r(window,"resize",n,{passive:!0}),window.visualViewport&&r(window.visualViewport,"resize",n,{passive:!0}),document.fonts?.ready.then(n),k(0),clearTimeout(f),f=setTimeout(c,8000),u.dispatchEvent(new CustomEvent("hero:intro-start",{detail:{duration:6000}}))}document.addEventListener("DOMContentLoaded",()=>{try{I()}catch{c()}},{once:!0})})();
