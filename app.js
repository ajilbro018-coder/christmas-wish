'use strict';
const $=id=>document.getElementById(id);
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Place your authorized soundtrack at assets/christmas.mp3.
const DEFAULT_SOUNDTRACK = './assets/christmas.mp3?v=2';
const chapters=[
{icon:'🎄',name:'The Christmas plan',scenes:[
{img:'plan',title:'The Santa application',narration:'It was Christmas Eve. Chathan found a Santa costume and immediately appointed himself Chief Christmas Officer. Pretham was not convinced.',who:'Chathan',line:'“Pretham, innu njan Santa Claus aanu!”'},
{img:'tree',title:'Operation Christmas tree',narration:'Chathan climbed a stool to place the star. His wings were apparently unavailable for technical reasons.',who:'Pretham',line:'“Da, wings undallo… pinne stool enthina?”',choices:[['Help with the star','Pretham floated up and fixed it in two seconds. Santa was impressed.'],['Let Santa work','Chathan used three stools. Not one was necessary.']]},
{img:'lights',title:'The Christmas light trap',narration:'The tree was finally decorated. Chathan had also somehow become the brightest ornament in the cabin.',who:'Chathan',line:'“Ithu limited edition Santa lighting aanu!”'}]},
{icon:'🍪',name:'The cookie catastrophe',scenes:[
{img:'chef',title:'MasterChef Christmas',narration:'Chathan announced that he was about to bake the best Christmas cookies in the entire North Pole. Pretham measured the ingredients twice.',who:'Chathan',line:'“Recipe venda! Talent mathi.”'},
{img:'cookies',title:'Indoor snowfall',narration:'One enthusiastic flour toss later, the kitchen looked like a snow-covered mountain. Pretham could barely see Chathan.',who:'Pretham',line:'“Kitchen aano Kashmir aano?”',choices:[['Clean up first','Pretham found the broom. Chathan found a suspicious amount of flour in his hat.'],['Save the cookies!','The cookies made it to the oven. A tiny Christmas miracle.']]},
{img:'burnt',title:'Extra crispy cookies',narration:'The first batch came out a little dark. Chathan insisted the recipe was gourmet extra-crisp Christmas cookies.',who:'Chathan',line:'“Burnt alla. Smoky flavour aanu!”'}]},
{icon:'🎁',name:'The present problem',scenes:[
{img:'wrap',title:'Santa’s secret workshop',narration:'While Pretham arranged the ribbons, Chathan went searching for the perfect wrapping paper. The gift was still nowhere to be found.',who:'Pretham',line:'“Gift evide poyi, Santa?”'},
{img:'gift',title:'Unexpected delivery',narration:'A gift box under the tree started shaking. Pretham opened it and discovered the reason the real gift was missing.',who:'Chathan',line:'“Njan thanne premium gift alle?”',choices:[['Close the box','Chathan declared himself return-to-sender resistant and popped back out.'],['Accept the gift','Pretham accepted one very loud and completely free Christmas delivery.']]},
{img:'cocoa',title:'Cocoa break',narration:'They took a break with enormous mugs of hot chocolate. One marshmallow landed directly on Pretham’s nose.',who:'Chathan',line:'“Pretham alla, marshmallow Claus!”'}]},
{icon:'⛄',name:'A snowy happy ending',scenes:[
{img:'roll',title:'The snowball plan',narration:'Outside, they decided to make the world’s biggest snowman. Pretham rolled a snowball bigger than both of them while Chathan cheered.',who:'Chathan',line:'“Control undu… control undu… okay, control illa!”',choices:[['Help Chathan','Pretham pushed from the other side. Teamwork saved the snowball.'],['Watch the chaos','Chathan made a dramatic victory pose when the ball finally stopped.']]},
{img:'sled',title:'The great sled escape',narration:'They hopped onto a little sled and flew down the hill in a cloud of snow. Santa’s driving skills needed some serious improvement.',who:'Pretham',line:'“License undo ninakku?”'},
{img:'snowman',title:'The third mascot',narration:'At sunset, they finished the silliest snowman in the village. The cookies were imperfect, the tree was crooked, and it was the happiest Christmas chaos ever.',who:'Chathan',line:'“Merry Christmas, Pretham!”'}]}
];
let chapter=0,scene=0,autoplay=null,storyDone=false;
const allScenes=chapters.flatMap(c=>c.scenes);
function renderStory(){const c=chapters[chapter],s=c.scenes[scene];const img=$('storyImage');img.src='assets/'+s.img+'.webp';img.alt=s.title;img.style.animation='none';void img.offsetWidth;img.style.animation='';$('sceneLabel').textContent='CHAPTER '+(chapter+1)+' · SCENE '+(scene+1)+' / 3';$('speaker').textContent=s.who;$('dialogue').textContent=s.line;$('chapterLabel').textContent=c.name;$('chapterTitle').textContent=s.title;$('chapterText').textContent=s.narration;$('choices').replaceChildren();$('choiceFeedback').textContent='';
 if(s.choices)s.choices.forEach(([label,feedback])=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{[...$('choices').children].forEach(x=>x.classList.remove('chosen'));b.classList.add('chosen');$('choiceFeedback').textContent=feedback;burst(25);stopAuto()};$('choices').append(b)});
 $('chapterNav').replaceChildren(...chapters.map((c,i)=>{const b=document.createElement('button');b.className=chapter===i?'active':'';const icon=document.createElement('span');icon.textContent=c.icon;b.append(icon,document.createTextNode(c.name));b.onclick=()=>{chapter=i;scene=0;storyDone=false;stopAuto();renderStory()};return b}));
 $('sceneThumbs').replaceChildren(...c.scenes.map((f,i)=>{const b=document.createElement('button');b.className=scene===i?'active':'';b.setAttribute('aria-label',f.title);const im=document.createElement('img');im.src='assets/'+f.img+'.webp';im.alt='';const sp=document.createElement('span');sp.textContent='Scene '+(i+1);b.append(im,sp);b.onclick=()=>{scene=i;stopAuto();renderStory()};return b}));
 let n=chapter*3+scene+1;$('progressBar').style.width=n/allScenes.length*100+'%';$('progressText').textContent=n+' of '+allScenes.length+' scenes';$('prevScene').disabled=n===1;$('sceneLeft').disabled=n===1;$('nextScene').textContent=n===allScenes.length?'Celebrate!':'Next scene ›';$('sceneRight').setAttribute('aria-label',n===allScenes.length?'Finish the story':'Next scene')}
function next(){if(scene<2)scene++;else if(chapter<3){chapter++;scene=0}else{stopAuto();storyDone=true;burst(170);toast('The adventure is complete! Visit the North Pole.');$('magic').scrollIntoView({behavior:REDUCED?'auto':'smooth'});return}renderStory()}
function prev(){if(scene>0)scene--;else if(chapter>0){chapter--;scene=2}renderStory()}
function stopAuto(){if(autoplay)clearInterval(autoplay);autoplay=null;$('autoPlay').textContent='▶';$('autoPlay').setAttribute('aria-label','Play story automatically')}
$('prevScene').onclick=$('sceneLeft').onclick=()=>{stopAuto();prev()};$('nextScene').onclick=$('sceneRight').onclick=()=>{stopAuto();next()};$('autoPlay').onclick=()=>{if(autoplay){stopAuto();return}$('autoPlay').textContent='Ⅱ';$('autoPlay').setAttribute('aria-label','Pause story');autoplay=setInterval(next,6500)};
$('fullFilm').onclick=async()=>{try{if(document.fullscreenElement===$('film'))await document.exitFullscreen();else if($('film').requestFullscreen)await $('film').requestFullscreen();else toast('Fullscreen not available on this device.')}catch{toast('Fullscreen not available.')}};
$('film').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){stopAuto();next()}else if(e.key==='ArrowLeft'){stopAuto();prev()}});renderStory();
const photos=[
{img:'selfie',title:'Christmas DP loading',caption:'Normal photo edukkaan paranjatha. Antler vechu full combo!',tags:['snow','funny']},
{img:'candy',title:'Candy cane conspiracy',caption:'Stocking-il fit aavilla ennu paranjittum Santa full confidence.',tags:['cabin','funny']},
{img:'cocoa',title:'Marshmallow moustache',caption:'Hot chocolate kudikkaan vannatha. Pretham-inu marshmallow nose free aayi.',tags:['cabin','funny']},
{img:'sled',title:'Driving test failed',caption:'Chathan vandi odikkum. Brake evide ennu Pretham chodikkum.',tags:['snow','funny']},
{img:'burnt',title:'Extra crispy edition',caption:'Cookie kurachu karinjatha. Chef parayunnu premium smoky flavour.',tags:['cabin','funny']},
{img:'snowman',title:'New member unlocked',caption:'Snowman-um Chathan-um thammil vyathyasam kandupidikko.',tags:['snow','funny']},
{img:'gift',title:'Santa, delivered',caption:'Gift order cheythatha. Chathan thanne parcel aayi vannu.',tags:['cabin','funny']},
{img:'lights',title:'Serial light Santa',caption:'Tree decorate cheyyan poyappo avan thanne tree aayi.',tags:['cabin','funny']},
{img:'roll',title:'Gym day, North Pole',caption:'Pretham snowball roll cheyyunnu. Chathan motivation kodukkunnu.',tags:['snow']},
{img:'cookies',title:'Kashmir in the kitchen',caption:'Cake undaakkan nokki. Kitchen-il snow fall aayi.',tags:['cabin']}
];let filtered=photos,photoIndex=0;
function renderAlbum(filter='all'){filtered=filter==='all'?photos:photos.filter(p=>p.tags.includes(filter));$('albumGrid').replaceChildren(...filtered.map((p,i)=>{const b=document.createElement('button');b.className='photo';const wrap=document.createElement('div');wrap.className='photo-img';const im=document.createElement('img');im.src='assets/'+p.img+'.webp';im.alt=p.title;im.loading='lazy';const zoom=document.createElement('span');zoom.textContent='⛶';wrap.append(im,zoom);const cap=document.createElement('div');cap.className='photo-caption';const h=document.createElement('h3');h.textContent=p.title;const pa=document.createElement('p');pa.textContent=p.caption;cap.append(h,pa);b.append(wrap,cap);b.onclick=()=>showPhoto(i);return b}))}
$('albumFilters').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('albumFilters').querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));renderAlbum(b.dataset.filter)});
function showPhoto(i){photoIndex=(i+filtered.length)%filtered.length;const p=filtered[photoIndex];$('photoLarge').src='assets/'+p.img+'.webp';$('photoLarge').alt=p.title;$('photoTitle').textContent=p.title;$('photoCaption').textContent=p.caption;$('photoIndex').textContent='MEMORY '+(photoIndex+1)+' / '+filtered.length;if(!$('photoDialog').open)$('photoDialog').showModal()}
$('photoPrev').onclick=()=>showPhoto(photoIndex-1);$('photoNext').onclick=()=>showPhoto(photoIndex+1);$('photoDialog').addEventListener('keydown',e=>{if(e.key==='ArrowRight')showPhoto(photoIndex+1);else if(e.key==='ArrowLeft')showPhoto(photoIndex-1)});renderAlbum();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
let letterOpen=false;$('openLetter').onclick=()=>{if(letterOpen)return;letterOpen=true;$('envelope').classList.add('open');$('openLetter').disabled=true;$('openLetter').textContent='Letter opened';setTimeout(()=>{$('letterPaper').hidden=false;$('letterPaper').scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});burst(75)},REDUCED?0:650)};$('foldLetter').onclick=()=>{letterOpen=false;$('envelope').classList.remove('open');$('letterPaper').hidden=true;$('openLetter').textContent='Break the wax seal';$('openLetter').disabled=false;$('envelope').scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'center'})};
function globeFlakes(n){$('globeFlakes').replaceChildren(...Array.from({length:n},()=>{const f=document.createElement('i');f.style.setProperty('--l',Math.random()*100+'%');f.style.setProperty('--s',2+Math.random()*4+'px');f.style.setProperty('--d',2+Math.random()*4+'s');f.style.setProperty('--delay',-Math.random()*5+'s');return f}))}globeFlakes(23);let globeTimer;$('shakeGlobe').onclick=()=>{clearTimeout(globeTimer);$('globeWrap').classList.remove('shaking');void $('globeWrap').offsetWidth;$('globeWrap').classList.add('shaking');globeFlakes(85);stormUntil=Date.now()+5500;$('globeStatus').textContent='A tiny Christmas snowstorm!';globeTimer=setTimeout(()=>{globeFlakes(23);$('globeWrap').classList.remove('shaking');$('globeStatus').textContent='The snow has settled.'},5500)};
const gifts=['A cookie delivery voucher — redeemable for imaginary cookies, unlimited! 🍪','You are officially the Christmas Chaos Champion! ✨','A snowman-building certificate, signed by the unqualified Santa Chathan. ⛄'];let openedGifts=new Set();$('giftChoices').querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.gift);openedGifts.add(i);$('giftVisual').classList.remove('open');void $('giftVisual').offsetWidth;$('giftVisual').classList.add('open');$('giftResult').textContent=gifts[i]+(openedGifts.size===3?' All gifts discovered!':'');burst(110)});
let stars=0;const starButtons=[...document.querySelectorAll('.hidden-star')];starButtons.forEach(b=>b.onclick=()=>{if(b.classList.contains('found'))return;b.classList.add('found');stars++;$('starScore').textContent=stars+' / 3 stars';$('starResult').textContent=stars===3?'All three recovered! The tree is shining.':'Star collected!';burst(stars===3?130:20)});$('resetStars').onclick=()=>{stars=0;starButtons.forEach(b=>b.classList.remove('found'));$('starScore').textContent='0 / 3 stars';$('starResult').textContent='Find the three stars.'};
let first=null,matched=0,busy=false,memoryTimer;function resetMemory(){clearTimeout(memoryTimer);first=null;matched=0;busy=false;const deck=['🎄','🍪','🎁','⛄','🎄','🍪','🎁','⛄'];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}$('memoryBoard').replaceChildren(...deck.map((symbol,i)=>{const b=document.createElement('button');b.textContent='✧';b.dataset.symbol=symbol;b.setAttribute('aria-label','Reveal card '+(i+1));b.onclick=()=>{if(busy||b===first||b.classList.contains('matched'))return;b.textContent=symbol;b.classList.add('revealed');if(!first){first=b;return}const a=first;first=null;if(a.dataset.symbol===symbol){a.classList.add('matched');b.classList.add('matched');a.disabled=b.disabled=true;matched++;$('memoryStatus').textContent=matched===4?'All pairs matched! Cookie champion!':matched+' / 4 matched';if(matched===4)burst(130)}else{busy=true;memoryTimer=setTimeout(()=>{[a,b].forEach(x=>{x.classList.remove('revealed');x.textContent='✧'});busy=false},850)}};return b}));$('memoryStatus').textContent='0 / 4 matched'}$('resetMemory').onclick=resetMemory;resetMemory();
let attemptedWish=false,unlocked=false;
try{unlocked=sessionStorage.getItem('prethamWishUnlocked')==='yes'}catch{}
function unlockFinale(){unlocked=true;try{sessionStorage.setItem('prethamWishUnlocked','yes')}catch{}$('wishUnlocked').hidden=false;$('wishConfirm').hidden=true;$('finale').classList.remove('locked');$('lockedFinal').hidden=true;$('unlockedFinal').hidden=false}
if(unlocked)unlockFinale();
$('wishForm').onsubmit=e=>{e.preventDefault();const wish=$('wishInput').value.trim();if(!wish){$('wishError').textContent='Please write a Christmas wish first.';$('wishInput').focus();return}$('wishError').textContent='';attemptedWish=true;const message='Christmas wish from the Pretham & Chathan adventure:\n\n'+wish;const url='https://wa.me/917012490257?text='+encodeURIComponent(message);window.open(url,'_blank','noopener,noreferrer');$('wishConfirm').hidden=false;toast('Your wish is ready to send in WhatsApp.')};
$('confirmWish').onclick=()=>{if(!attemptedWish)return;unlockFinale();burst(160);$('finale').scrollIntoView({behavior:REDUCED?'auto':'smooth'})};
$('celebrate').onclick=()=>burst(260);$('saveCard').onclick=async()=>{if(!unlocked)return;const im=new Image();im.src='assets/finale.webp';try{await im.decode();const c=document.createElement('canvas');c.width=1440;c.height=960;const g=c.getContext('2d');const scale=Math.max(c.width/im.width,c.height/im.height);g.drawImage(im,(c.width-im.width*scale)/2,(c.height-im.height*scale)/2,im.width*scale,im.height*scale);const grad=g.createLinearGradient(0,0,0,c.height);grad.addColorStop(0,'#080d1e44');grad.addColorStop(.7,'#080d1e20');grad.addColorStop(1,'#080d1eea');g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);g.textAlign='center';g.shadowBlur=15;g.shadowColor='#070817';g.fillStyle='#ffe3a8';g.font='italic 86px Georgia';g.fillText('Merry Christmas, Pretham!',720,815);g.fillStyle='white';g.font='29px Georgia';g.fillText('From Santa Chathan · Christmas 2026',720,875);const a=document.createElement('a');a.download='Pretham_Christmas_Postcard.png';a.href=c.toDataURL('image/png');a.click();toast('Christmas postcard ready!')}catch{toast('Could not prepare the postcard. Try again.')}};
const bgMusic=$('audio'),musicToggle=$('musicToggle');
$('musicOpen').onclick=()=>$('musicDialog').showModal();
function syncMusicUI(){
  const playing=!bgMusic.paused;
  $('musicOpen').innerHTML=playing?'<span>♫</span><b>Playing</b>':'<span>♫</span><b>Music</b>';
  musicToggle.textContent=playing?'Pause music':'Play music';
}
function tryBackgroundMusic(){
  if(bgMusic.paused)bgMusic.play().catch(()=>{
    if(!bgMusic.error && bgMusic.paused)$('track').textContent='Tap Play or interact with the page to start music.';
  });
}
const musicRetryEvents=['click','touchend','keydown'];
function retryBackgroundMusic(event){
  if(event.target instanceof Node && musicToggle.contains(event.target))return;
  tryBackgroundMusic();
}
function stopMusicRetry(){musicRetryEvents.forEach(type=>document.removeEventListener(type,retryBackgroundMusic,true));}
bgMusic.addEventListener('play',()=>{stopMusicRetry();$('track').textContent='Christmas soundtrack';syncMusicUI();});
bgMusic.addEventListener('pause',syncMusicUI);
bgMusic.addEventListener('error',()=>{stopMusicRetry();$('track').textContent='Christmas soundtrack unavailable.';syncMusicUI();});
musicToggle.onclick=()=>{if(bgMusic.paused)tryBackgroundMusic();else bgMusic.pause();};
musicRetryEvents.forEach(type=>document.addEventListener(type,retryBackgroundMusic,true));
bgMusic.src=DEFAULT_SOUNDTRACK;
tryBackgroundMusic();
let toastTimer;function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2900)}
const canvas=$('snow'),ctx=canvas.getContext('2d');let W,H,flakes=[],sparks=[],stormUntil=0;function resize(){W=innerWidth;H=innerHeight;canvas.width=W;canvas.height=H;flakes=Array.from({length:Math.min(170,Math.floor(W/6.5))},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*2.8,v:.4+Math.random()*1.3,phase:Math.random()*7,alpha:.3+Math.random()*.6}))}resize();addEventListener('resize',resize);
function burst(n){if(REDUCED)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*8;sparks.push({x:W/2,y:H*.42,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,life:1,c:['#ffe5a0','#f7f1ff','#f583a2','#92c7ff'][i%4],s:1+Math.random()*4})}}
function animate(){ctx.clearRect(0,0,W,H);const storm=Date.now()<stormUntil;for(const f of flakes){f.y+=f.v*(storm?4.2:1);f.x+=Math.sin(f.phase+f.y*.013)*(storm?2.7:.6);if(f.y>H+5){f.y=-8;f.x=Math.random()*W}if(f.x>W+5)f.x=-5;if(f.x<-5)f.x=W+5;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle='rgba(235,245,255,'+f.alpha+')';ctx.fill()}
sparks=sparks.filter(s=>s.life>0);for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vy+=.065;s.life-=.011;ctx.globalAlpha=s.life;ctx.fillStyle=s.c;ctx.shadowBlur=9;ctx.shadowColor=s.c;ctx.beginPath();ctx.arc(s.x,s.y,s.s,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1}requestAnimationFrame(animate)}if(!REDUCED)animate();
if(!REDUCED&&matchMedia('(pointer:fine)').matches){$('hero').addEventListener('pointermove',e=>{const r=$('hero').getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;$('heroImage').style.transform='scale(1.04) translate('+(-x*20)+'px,'+(-y*15)+'px)'});$('hero').addEventListener('pointerleave',()=>$('heroImage').style.transform='scale(1.035)')};

// Whole website fullscreen. User activation is required by browsers.
const siteFullButton=$('siteFullscreen');
const refreshSiteFullscreen=()=>{
  const isFull=Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  siteFullButton.setAttribute('aria-label',isFull?'Exit fullscreen':'View entire website in fullscreen');
  siteFullButton.querySelector('b').textContent=isFull?'Exit fullscreen':'Fullscreen';
  siteFullButton.querySelector('span').textContent=isFull?'×':'⛶';
};
siteFullButton.onclick=async()=>{
  try{
    if(document.fullscreenElement || document.webkitFullscreenElement){
      const exit=document.exitFullscreen || document.webkitExitFullscreen;
      if(exit)await exit.call(document);
    }else{
      const root=document.documentElement;
      const enter=root.requestFullscreen || root.webkitRequestFullscreen;
      if(!enter)throw new Error('Fullscreen unsupported');
      await enter.call(root);
    }
  }catch{
    toast('For fullscreen, press F11 (Fn + F11 on some laptops).');
  }
  refreshSiteFullscreen();
};
document.addEventListener('fullscreenchange',refreshSiteFullscreen);
document.addEventListener('webkitfullscreenchange',refreshSiteFullscreen);
refreshSiteFullscreen();
