/* 1 分鐘介紹影片：按鈕固定在標題下方（手機在三階段下方）。
   第一次來，影片視窗先開在線條雕塑的位置，問號的黃點就是播放鍵；看過或關掉後不再自動打開。
   影片點了才載入，依螢幕方向選橫式或直式。 */
(()=>{
const hero=document.querySelector('.hero-studio'),copy=hero?.querySelector('.hero-copy'),foot=hero?.querySelector('.hero-foot'),explorer=hero?.querySelector('.hero-explorer'),work=document.querySelector('#work');
if(!copy||!foot||!explorer||!work)return;
const KEY='ann-intro-film-seen',small=matchMedia('(max-width:780px)'),calm=matchMedia('(prefers-reduced-motion: reduce)'),PLAY='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1.2v13.6L14.4 8z"/></svg>';
const poster=n=>`assets/images-ann-intro-${n}-poster.jpg?v=2.00`;
let seen=false;try{seen=localStorage.getItem(KEY)==='1'}catch{}
const remember=()=>{try{localStorage.setItem(KEY,'1')}catch{}};

const b=document.createElement('button');b.type='button';b.className='film-open';b.setAttribute('aria-haspopup','dialog');
b.innerHTML=`<i aria-hidden="true">${PLAY}</i>1 分鐘了解我`;
const place=()=>{(small.matches?foot:copy).append(b);small.matches?foot.removeAttribute('aria-hidden'):foot.setAttribute('aria-hidden','true')};
place();small.addEventListener('change',place);

/* 第一次來：已經打開的影片視窗 */
let stage=null;
if(!seen){
  stage=document.createElement('div');stage.className='film-stage';
  stage.innerHTML=`<div class="film-card" role="region" aria-label="介紹影片"><button type="button" class="film-play" aria-haspopup="dialog" aria-label="播放 Ann 的 1 分鐘介紹影片"><picture><source media="(orientation:portrait)" srcset="${poster('mobile')}"><img src="${poster('desktop')}" alt=""></picture><i aria-hidden="true">${PLAY}</i></button><button type="button" class="film-dismiss" aria-label="關閉影片視窗">×</button></div>`;
  explorer.append(stage);
  stage.querySelector('.film-play').addEventListener('click',()=>open(stage.querySelector('.film-card').getBoundingClientRect()));
  stage.querySelector('.film-dismiss').addEventListener('click',()=>{dismiss();b.focus({preventScroll:true})});
  /* 想玩線條雕塑的人，切換階段時視窗自動收起 */
  explorer.querySelector('.sculpture-controls')?.addEventListener('click',dismiss);
}
function dismiss(){
  if(!stage)return;
  const old=stage,card=old.firstElementChild;stage=null;remember();
  if(calm.matches||!card.animate){old.remove();return}
  const from=card.getBoundingClientRect(),to=b.querySelector('i').getBoundingClientRect();
  old.inert=true;
  card.animate([{transform:'none',opacity:1},{opacity:1,offset:.55},{transform:`translate(${to.x+to.width/2-from.x-from.width/2}px,${to.y+to.height/2-from.y-from.height/2}px) scale(${to.width/from.width})`,opacity:0}],{duration:520,easing:'cubic-bezier(.6,0,.2,1)',fill:'forwards'}).finished.finally(()=>old.remove());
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
    work.tabIndex=-1;work.style.outline='none';work.focus({preventScroll:true});work.scrollIntoView();
  });
}
/* from：從已打開的視窗放大成播放畫面 */
function open(from){
  if(!d)build();
  const tall=innerWidth<innerHeight,n=tall?'mobile':'desktop';
  if(v.dataset.kind!==n){v.dataset.kind=n;v.poster=poster(n);v.src=`assets/videos-ann-intro-${n}.mp4?v=2.00`}
  else if(v.ended)v.currentTime=0;
  d.classList.toggle('is-tall',tall);d.showModal();v.play().catch(()=>{});
  if(stage){stage.remove();stage=null}
  remember();
  if(!from||calm.matches||!v.animate)return;
  const to=v.getBoundingClientRect();
  v.animate([{transform:`translate(${from.x+from.width/2-to.x-to.width/2}px,${from.y+from.height/2-to.y-to.height/2}px) scale(${from.width/to.width})`},{transform:'none'}],{duration:480,easing:'cubic-bezier(.3,0,.1,1)'});
}
b.addEventListener('click',()=>open());
})();
