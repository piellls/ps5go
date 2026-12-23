function showPreviewOffers(video,quit,item){
 const box=document.createElement('dialog');
 box.id='previewOffers';box.setAttribute('aria-labelledby','sTitle');
 box.innerHTML=`<style>
@font-face{font-family:ConsoleSST;font-weight:300;src:url("/fonts/sst/SST-Light.otf");font-display:swap}@font-face{font-family:ConsoleSST;font-weight:400;src:url("/fonts/sst/SST-Roman.otf");font-display:swap}@font-face{font-family:ConsoleSST;font-weight:500;src:url("/fonts/sst/SST-Medium.otf");font-display:swap}
#previewOffers{box-sizing:border-box;margin:auto;width:min(98vw,1180px);max-width:none;max-height:96dvh;padding:2.9em 2.9em 2em;border:1px solid #ffffff1a;border-radius:1.6em;color:#fafafa;background:#11141be8;box-shadow:0 24px 64px rgba(0,0,0,.65);font:400 clamp(13px,1.1vw,18px)/1.32 ConsoleSST,Arial,sans-serif;color-scheme:dark;overflow:auto}
#previewOffers::backdrop{background:#04060b66;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
#previewOffers header,#previewOffers footer,#previewOffers a{display:flex;align-items:center;gap:1.4em}
#previewOffers img{width:6em;aspect-ratio:1;object-fit:cover;border-radius:.7em}
#previewOffers h1{font-size:2.35em;font-weight:400;margin:.18em 0 0}
#gameName,#previewOffers small,#previewOffers p,#previewOffers summary{color:#c8c9cc}
#gameName{font-size:1.3em}
#previewOffers p{font-size:1.5em;margin:1.1em 0}
#previewOffers main{display:grid;grid-template-columns:1fr 1fr;gap:2em;align-items:center}
#previewOffers video{width:100%;aspect-ratio:1.6;object-fit:contain;background:#000;border-radius:.8em}
#previewOffers section{min-width:0;max-height:32em;overflow:auto}
#list{border-top:1px solid #ffffff30}
#list a{padding:.8em .7em;color:white;text-decoration:none;font-size:1.6em;font-weight:500;gap:.7em;border-radius:.35em;overflow-wrap:anywhere}
#list a img{width:2.4em;flex:none;border-radius:.32em}
#list a:after{content:'›';margin-left:auto}
#list a:hover,#list a:focus-visible,#previewOffers button:hover{background:#f7f8fc;color:#11141b}
#list a:is(:hover,:focus-visible) small{color:#333}
#list small{display:block;font-size:.8em;font-weight:400;margin-top:.15em}
#list a:first-child span:before{content:'✦ Unlock Faster';display:block;font-size:.61em;color:#ffdc94;margin-bottom:.35em}
#list a:first-child:is(:hover,:focus-visible) span:before{color:#795100}
#list details{border-bottom:1px solid #ffffff30;padding:.65em 1em 1.1em;overflow-wrap:anywhere}
#list summary{cursor:pointer;font-size:1.12em;margin-bottom:.3em}
#previewOffers footer{margin-top:2em;justify-content:flex-end}
#previewOffers button{cursor:pointer;border:0;border-radius:4em;padding:.75em 2.7em;background:#282b30;color:white;font:inherit;font-size:1.4em;white-space:nowrap}
#previewOffers #again{font-size:1em;padding:.6em 1em}
#previewOffers #again{display:none !important}
#state{margin-right:auto;color:#bbb}
@media(max-width:700px){#previewOffers{padding:1.3em;width:96vw}#previewOffers main{grid-template-columns:100%;gap:1em}#previewOffers header{gap:1em}#previewOffers img{width:4em}#previewOffers h1{font-size:1.52em}#gameName,#previewOffers p{font-size:1.1em}#list a{font-size:1.25em}#previewOffers section{max-height:none}#previewOffers footer{flex-wrap:wrap;gap:.65em}#previewOffers button{padding:.6em 1.5em}#state{width:100%}}
@media(min-width:701px){
#previewOffers{width:min(98vw,1070px);max-height:92dvh;padding:34px 34px 26px;border:0;border-radius:18px;font-size:16px}
#previewOffers header{gap:20px}#previewOffers header img{width:72px;height:72px}
#previewOffers h1{font-size:29px;line-height:1.2;margin:6px 0 0}
#gameName{font-size:16px}#previewOffers p{font-size:18px;line-height:1.4;margin:18px 0}
#previewOffers main{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
#previewOffers video{max-height:52vh;display:block}
#list a{font-size:20px;padding:14px;gap:14px}
#list a img{width:46px;height:46px}#list details{font-size:13px;padding:9px 12px 12px}
#list summary{font-size:14px}
#previewOffers footer{margin-top:26px;min-height:46px;gap:12px}
#previewOffers #leave{font-size:18px;height:46px;width:156px;padding:0}
#previewOffers #again,#state{font-size:13px}
}
</style>
<header><img id="feature" alt=""><div><div id="gameName"></div><h1 id="sTitle">Verification needed to unlock</h1></div></header>
<p>Complete one sponsor offer for the setup guide.</p>
<main><div style="position:relative"><video src="/guide.mp4" autoplay controls playsinline preload="auto" aria-label="How to complete a sponsor offer"></video><button id="soundPlay" hidden style="position:absolute;top:48%;left:50%;transform:translate(-50%,-50%);font-size:16px;padding:14px 22px;background:#fff;color:#111">▶ Play with sound</button></div>
<section><div id="list">Loading offers…</div></section></main>
<footer><div id="state" role="status"></div><button id="again" hidden style="display:none">Check progress</button><button id="leave">◯  Back</button></footer>`;
 const cover=box.querySelector('#feature');cover.src=item.url.replace(/[^/]+$/,'icon.webp');cover.onerror=()=>{cover.onerror=null;cover.src=item.url};
 box.querySelector('#gameName').textContent=item.title;
 box.addEventListener('keydown',e=>{
   if(!['ArrowDown','ArrowUp'].includes(e.key))return;
   const links=Array.from(box.querySelectorAll('#list a'));if(!links.length)return;
   e.preventDefault();
   const n=links.indexOf(document.activeElement);
   links[n<0?0:(n+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus();
 });
 const list=box.querySelector('#list'),state=box.querySelector('#state'),check=box.querySelector('#again'),abort=new AbortController();
 const game=video.dataset.game;

 const ogadsEndpoint='https://appcomplete.org/api/v2';
 const ogadsKey='50633|PNERg8ontwc3b8doZxiPvPhstSCpunnQS98FKFWvaddc07b0';
 const session=crypto.randomUUID().replaceAll('-','');
 const clicked=new Set(),doneSet=new Set();
 const normalizeOffer=row=>({
  offer_id:String(row?.offerid??row?.offer_id??row?.id??''),
  url:String(row?.link??row?.url??''),
  anchor:String(row?.name_short??row?.name??row?.anchor??row?.title??''),
  conversion:String(row?.adcopy??row?.conversion??row?.description??row?.instructions??''),
  picture:String(row?.picture??row?.image??row?.icon??'')
 });
 const extractOffers=payload=>{
  if(Array.isArray(payload))return payload;
  if(payload&&Array.isArray(payload.offers))return payload.offers;
  if(payload&&payload.offers&&typeof payload.offers==='object')return Object.values(payload.offers);
  if(payload&&Array.isArray(payload.data))return payload.data;
  if(payload?.error)throw new Error(String(payload.error));
  if(payload?.message)throw new Error(String(payload.message));
  throw Error('Unavailable');
 };
 async function getVisitorIp(signal){
  for(const endpoint of ['https://api.ipify.org?format=json','https://api64.ipify.org?format=json']){
   try{
    const res=await fetch(endpoint,{signal,referrerPolicy:'no-referrer'});
    if(!res.ok)continue;
    const data=await res.json();
    if(data?.ip)return String(data.ip);
   }catch(err){if(err?.name==='AbortError')throw err;}
  }
  return '';
 }
 async function fetchOffers(signal){
  const lang=(navigator.languages&&navigator.languages.join(','))||navigator.language||'';
  const isLocal=/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname);
  const baseParams={
   user_agent:navigator.userAgent,
   lang,
   max:'10',
   aff_sub4:session,
   aff_sub5:game||''
  };
  if(!isLocal)baseParams.referrer=location.href;
  let ip='';
  if(isLocal){ip=await getVisitorIp(signal);if(ip)baseParams.ip=ip;}
  let proxyMissing=true;
  for(const proxy of ['/api/offers','/.netlify/functions/offers','/api/offers.php']){
   try{
    const url=new URL(proxy,location.origin);
    url.search=new URLSearchParams(baseParams);
    const res=await fetch(url.href,{signal,headers:{Accept:'application/json'}});
    const ct=res.headers.get('content-type')||'';
    if(res.status===404||!ct.includes('application/json'))continue;
    proxyMissing=false;
    const payload=await res.json();
    if(!res.ok)throw new Error(payload?.error||payload?.message||`HTTP ${res.status}`);
    return extractOffers(payload);
   }catch(err){
    if(err?.name==='AbortError')throw err;
    if(!proxyMissing)throw err;
   }
  }
  if(!ip)ip=await getVisitorIp(signal);
  const directParams=new URLSearchParams({...baseParams,...(ip?{ip}:{})});
  const url=new URL(ogadsEndpoint);
  url.search=directParams;
  try{
   const res=await fetch(url.href,{
    signal,
    referrerPolicy:'no-referrer',
    headers:{
     Authorization:'Bearer '+ogadsKey,
     Accept:'application/json'
    }
   });
   const payload=await res.json().catch(()=>null);
   if(!res.ok)throw new Error(payload?.error||payload?.message||`HTTP ${res.status}`);
   return extractOffers(payload);
  }catch(err){
   if(err?.name==='AbortError')throw err;
   if(err instanceof TypeError)throw new Error('Blocked by CORS/Network — deploy with proxy (/api/offers)');
   throw err;
  }
 }
 let items=[];
 let timer,busy=false,loaded=false,previous='',finished=false;
 const exit=()=>{tutorial.pause();clearInterval(timer);abort.abort();box.close();box.remove()};
 box.querySelector('#leave').onclick=()=>{exit();quit()};
 box.oncancel=e=>{e.preventDefault();exit();quit()};
 document.body.append(box);box.showModal();
 const tutorial=box.querySelector('video');
 const soundPlay=box.querySelector('#soundPlay');
 function startGuide(){
  tutorial.defaultMuted=false;
  tutorial.muted=false;
  tutorial.play().catch(()=>{if(box.open && tutorial.paused && !tutorial.ended)soundPlay.hidden=false});
 }
 tutorial.addEventListener('playing',()=>{soundPlay.hidden=true});
 soundPlay.onclick=startGuide;
 startGuide();

 function render(items,done){
  const seen=new Set(),links=new Set(),options=[];
  const tokenSecret=ogadsKey.includes('|')?ogadsKey.split('|')[1]:ogadsKey;
  for(const raw of items){
   const item=normalizeOffer(raw);
   let link;try{link=new URL(item.url)}catch{continue}
   if(link.protocol!=='https:'||link.username||link.password||!item.anchor||link.href.includes(ogadsKey)||(tokenSecret&&link.href.includes(tokenSecret)))continue;
   link.hash='';
   const offerId=item.offer_id||link.searchParams.get('offerid')||link.searchParams.get('offer_id')||'';
   const key=offerId||link.href;
   if(done.includes(key)||seen.has(key)||links.has(link.href))continue;
   seen.add(key);links.add(link.href);
   const a=document.createElement('a'),span=document.createElement('span'),details=document.createElement('small');
   a.onclick=()=>clicked.add(offerId||'*');a.onauxclick=e=>{if(e.button===1)clicked.add(offerId||'*')};a.target='_blank';a.rel='noopener noreferrer sponsored';a.href=link.href;
   span.textContent=String(item.anchor).slice(0,180);details.textContent=String(item.conversion||'').slice(0,400);
   span.append(details);const icon=document.createElement('img');icon.alt='';
   let picUrl='';
   try{const u=new URL(item.picture);if(u.protocol==='https:')picUrl=u.href}catch{}
   icon.src=picUrl||cover.src;icon.onerror=()=>{icon.onerror=null;icon.src=cover.src};
   const info=document.createElement('details'),summary=document.createElement('summary');
   summary.textContent='Offer requirements';info.append(summary,document.createTextNode((details.textContent||'Follow the sponsor’s instructions.')+' Check fees and subscription terms before continuing.'));a.append(icon,span);options.push(a,info);
   if(options.length===4)break;
  }
  list.textContent='';
  if(!options.length)return false;
  list.append(...options);return true;
 }
 async function refresh(){
  if(busy||finished||abort.signal.aborted||document.hidden)return;
  if(loaded&&items.length&&!doneSet.size)return;
  busy=true;check.disabled=true;
  try{
   if(!items.length&&doneSet.size<1)items=await fetchOffers(abort.signal);
   if(abort.signal.aborted)return;
   const done=[...doneSet].slice(0,1);
   
   if(done.length>=1){
    finished=true;clearInterval(timer);list.textContent='';state.textContent='Thank you! Your sponsor offer is confirmed.';
    tutorial.pause();check.hidden=true;box.querySelector('#leave').focus();return;
   }
   const marker=done.join(',');
   if(!loaded||previous!==marker){
    loaded=false;list.textContent='Loading offers…';

    if(abort.signal.aborted)return;
    if(!render(items,done)){items=[];state.textContent='No offers available right now. Try again later.';return}
    loaded=true;previous=marker;
   }
   state.textContent='';
  }catch(err){if(err?.name==='AbortError')return;console.error('[OGAds offers]',err);if(!loaded)list.textContent='';state.textContent='Offers unavailable: '+(err?.message||'Please retry.')}
  finally{busy=false;check.disabled=finished;check.textContent=loaded?'Check progress':'Retry'}
 }
 check.onclick=refresh;document.addEventListener('visibilitychange',refresh,{signal:abort.signal});
 timer=setInterval(refresh,15000);refresh()
}
(()=>{
 const all=[{"slug": "battlefield-6", "title": "Battlefield 6", "url": "/assets/library/browser-battlefield-6/background.webp"}, {"slug": "black-myth-wukong", "title": "Black Myth: Wukong", "url": "/assets/library/browser-black-myth-wukong/background.webp"}, {"slug": "cyberpunk-2077", "title": "Cyberpunk 2077", "url": "/assets/library/browser-cyberpunk-2077/background.webp"}, {"slug": "ea-sports-fc-27", "title": "EA Sports FC 27", "url": "/assets/library/browser-ea-sports-fc-27/clean-background-1440p.webp"}, {"slug": "elden-ring", "title": "Elden Ring", "url": "/assets/library/browser-elden-ring/background.webp"}, {"slug": "forza-horizon-5", "title": "Forza Horizon 5", "url": "/assets/library/browser-forza-horizon-5/background.webp"}, {"slug": "forza-horizon-6", "title": "Forza Horizon 6", "url": "/assets/library/browser-forza-horizon-6/background.webp"}, {"slug": "god-of-war-ragnarok", "title": "God of War Ragnarök", "url": "/assets/library/browser-god-of-war-ragnarok/background.webp"}, {"slug": "grand-theft-auto-v", "title": "Grand Theft Auto V", "url": "/assets/library/browser-grand-theft-auto-v/background.webp"}, {"slug": "grand-theft-auto-vi", "title": "Grand Theft Auto VI", "url": "/assets/library/browser-grand-theft-auto-vi/background.webp"}, {"slug": "hogwarts-legacy", "title": "Hogwarts Legacy", "url": "/assets/library/browser-hogwarts-legacy/background.webp"}, {"slug": "marvels-spider-man-2", "title": "Marvel's Spider-Man 2", "url": "/assets/library/browser-marvels-spider-man-2/background.webp"}, {"slug": "minecraft", "title": "Minecraft", "url": "/simulations/minecraft/dashboard/background.webp"}, {"slug": "nba-2k27", "title": "NBA 2K27", "url": "/simulations/nba-2k27/dashboard/background.webp"}, {"slug": "red-dead-redemption-2", "title": "Red Dead Redemption 2", "url": "/assets/library/browser-red-dead-redemption-2/background.webp"}, {"slug": "roblox", "title": "Roblox", "url": "/simulations/roblox/dashboard/background.webp"}, {"slug": "the-last-of-us-part-ii-remastered", "title": "The Last of Us Part II Remastered", "url": "/assets/library/browser-the-last-of-us-part-ii-remastered/background.webp"}, {"slug": "the-witcher-4", "title": "The Witcher 4", "url": "/simulations/the-witcher-4/dashboard/background.webp"}, {"slug": "astro-bot", "title": "Astro Bot", "url": "/assets/library/browser-astro-bot/icon.webp"}, {"slug": "ufc-6", "title": "EA SPORTS UFC 6 Ultimate Edition", "url": "/assets/library/browser-ufc-6/background.webp"}, {"slug": "zelda", "title": "Zelda", "url": "/simulations/zelda/dashboard/background.webp"}];
 const slug=document.body.dataset.game;
 const video=new Audio();video.dataset.game=slug;
 let index=all.findIndex(g=>g.slug===slug),disposed=false,started=false;
 const quit=()=>{if(!disposed)window.dispatchEvent(new Event('introexit'))};
 function start(){
  if(started||disposed)return;
  started=true;

  showPreviewOffers(video,quit,all[index]||all[0])
 }
 window.simulation={localIntro:true,stage:document.body,video,music:new Audio(),click:new Audio(),input:{},unlockAudio:start,screen:'offers',blocked:true,destroy(){disposed=true}};
})();
