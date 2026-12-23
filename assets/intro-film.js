/* 1 分鐘介紹影片：點了才載入，依螢幕方向選橫式或直式 */
(()=>{const copy=document.querySelector('.hero-studio .hero-copy'),foot=document.querySelector('.hero-studio .hero-foot');if(!copy||!foot)return;
const small=matchMedia('(max-width:780px)'),b=document.createElement('button');b.type='button';b.className='film-open';b.setAttribute('aria-haspopup','dialog');
b.innerHTML='<i aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M2 1.2v13.6L14.4 8z"/></svg></i>1 分鐘了解我';
const place=()=>{(small.matches?foot:copy).append(b);small.matches?foot.removeAttribute('aria-hidden'):foot.setAttribute('aria-hidden','true')};place();small.addEventListener('change',place);
let d,v,next;const build=()=>{d=document.createElement('dialog');d.className='film-dialog';d.setAttribute('aria-label','Ann 的 1 分鐘介紹影片');
d.innerHTML='<div class="film-frame"><button type="button" class="film-close" aria-label="關閉影片">×</button><video controls playsinline preload="none"></video><a class="film-next" href="#work" aria-label="往下看作品" hidden></a></div>';
v=d.querySelector('video');next=d.querySelector('.film-next');document.body.append(d);
d.querySelector('.film-close').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>{v.pause();b.focus({preventScroll:true})});
v.addEventListener('timeupdate',()=>{next.hidden=v.currentTime<55.9});next.addEventListener('click',()=>d.close())};
b.addEventListener('click',()=>{if(!d)build();const tall=innerWidth<innerHeight,n=tall?'mobile':'desktop';if(v.dataset.kind!==n){v.dataset.kind=n;v.poster=`assets/images-ann-intro-${n}-poster.jpg?v=2.00`;v.src=`assets/videos-ann-intro-${n}.mp4?v=2.00`}d.classList.toggle('is-tall',tall);d.showModal();v.play().catch(()=>{})})})();
