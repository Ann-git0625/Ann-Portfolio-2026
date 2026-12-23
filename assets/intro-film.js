/* 1 分鐘介紹影片：點了才載入，依螢幕方向選橫式或直式。
   第一次來，播放鍵在線條雕塑中央；看完或跳過後帶到作品區，按鈕縮回標題下方。 */
(()=>{
const hero=document.querySelector('.hero-studio'),copy=hero?.querySelector('.hero-copy'),foot=hero?.querySelector('.hero-foot'),explorer=hero?.querySelector('.hero-explorer'),work=document.querySelector('#work');
if(!copy||!foot||!explorer||!work)return;
const KEY='ann-intro-film-seen',small=matchMedia('(max-width:780px)'),calm=matchMedia('(prefers-reduced-motion: reduce)');
let seen=false;try{seen=localStorage.getItem(KEY)==='1'}catch{}

const b=document.createElement('button');b.type='button';b.className='film-open';b.setAttribute('aria-haspopup','dialog');
b.innerHTML='<i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 1.2v13.6L14.4 8z"/></svg></i><span>1 分鐘了解我</span>';
const stage=document.createElement('div');stage.className='film-stage';stage.innerHTML='<a class="film-pass" href="#work">直接看作品 ↓</a>';

function place(){
  if(!seen){stage.prepend(b);explorer.append(stage)}
  else{stage.remove();(small.matches?foot:copy).append(b)}
  explorer.classList.toggle('has-film-stage',!seen);
  foot.toggleAttribute('data-film',seen);
  seen&&small.matches?foot.removeAttribute('aria-hidden'):foot.setAttribute('aria-hidden','true');
}
place();small.addEventListener('change',place);

/* 中央的大播放鍵縮小，移回標題下方 */
function shrink(){
  const dot=b.querySelector('i'),from=dot.getBoundingClientRect();
  seen=true;try{localStorage.setItem(KEY,'1')}catch{}
  place();
  if(calm.matches||!dot.animate)return;
  const to=dot.getBoundingClientRect(),x=from.x+from.width/2-to.x-to.width/2,y=from.y+from.height/2-to.y-to.height/2;
  dot.animate([{transform:`translate(${x}px,${y}px) scale(${from.width/to.width})`},{transform:'none'}],{duration:750,easing:'cubic-bezier(.6,0,.2,1)'});
  b.querySelector('span').animate([{opacity:0},{opacity:0,offset:.7},{opacity:1}],{duration:950});
}

let d,v,next;
function build(){
  d=document.createElement('dialog');d.className='film-dialog';d.setAttribute('aria-label','Ann 的 1 分鐘介紹影片');
  d.innerHTML='<div class="film-frame"><button type="button" class="film-close">跳過影片 →</button><video controls playsinline preload="none"></video><a class="film-next" href="#work" aria-label="往下看作品" hidden></a></div>';
  v=d.querySelector('video');next=d.querySelector('.film-next');document.body.append(d);
  d.querySelector('.film-close').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  next.addEventListener('click',e=>{e.preventDefault();d.close()});
  v.addEventListener('timeupdate',()=>{next.hidden=v.currentTime<55.9});
  v.addEventListener('ended',()=>{
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    else if(v.webkitDisplayingFullscreen)v.webkitExitFullscreen();
    d.close();
  });
  /* 跳過、播完、按 Esc 都會到這裡 */
  d.addEventListener('close',()=>{
    v.pause();
    if(!seen)shrink();
    work.tabIndex=-1;work.style.outline='none';work.focus({preventScroll:true});work.scrollIntoView();
  });
}
b.addEventListener('click',()=>{
  if(!d)build();
  const tall=innerWidth<innerHeight,n=tall?'mobile':'desktop';
  if(v.dataset.kind!==n){v.dataset.kind=n;v.poster=`assets/images-ann-intro-${n}-poster.jpg?v=2.00`;v.src=`assets/videos-ann-intro-${n}.mp4?v=2.00`}
  else if(v.ended)v.currentTime=0;
  d.classList.toggle('is-tall',tall);d.showModal();v.play().catch(()=>{});
});
})();
