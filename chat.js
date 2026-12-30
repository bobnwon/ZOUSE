let panel='',roomIndex=-1,point,walk,previous;
const paths=['profile','work','study','diary'],choices=['프로필','프로젝트','공부','일상 기록'];
const moon=()=>musicButton()+'<button class="moon" aria-label="화면 밝기 전환">'+art('theme',16,16)+'</button>';
function chatHome(){return houseView()}
function icons(){updateSound();if(main.querySelector(".lodge"))drawHouse();drawAll();if($('.face')){bunny($('.face canvas'));bunny($('.sticker canvas'),true);document.querySelectorAll('.answers canvas').forEach(picture)}}
function go(h,e){if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.querySelector('.previous-scene')?.remove();const old=document.createElement('div'),copy=main.cloneNode(true);old.className='previous-scene';old.append(copy);copy.removeAttribute('id');old.removeAttribute('id');old.inert=true;old.setAttribute('aria-hidden','true');copy.style.cssText='position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:'+getComputedStyle(main).padding+';height:'+main.getBoundingClientRect().height+'px;top:'+main.getBoundingClientRect().top+'px';
 const orig=main.querySelectorAll('canvas');old.querySelectorAll('canvas').forEach((el,i)=>el.getContext('2d').drawImage(orig[i],0,0));const backdrop=document.createElement('canvas'),sky=$('#landscape');backdrop.width=sky.width;backdrop.height=sky.height;backdrop.getContext('2d').drawImage(sky,0,0);backdrop.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:-1';old.prepend(backdrop);document.body.append(old);old.style.zIndex='2';main.style.zIndex='1';const x=e?.detail?e.clientX:innerWidth/2,y=(e?.detail?e.clientY:innerHeight/2);const size=Math.ceil(Math.hypot(innerWidth,innerHeight));old.style.maskImage='radial-gradient(circle at '+x+'px '+y+'px,transparent var(--radius), black calc(var(--radius) + 5px))';old.animate([{'--radius':'0px'},{'--radius':size+'px'}],{duration:630,easing:'cubic-bezier(.28,.65,.32,1)',fill:'forwards'}).onfinish=()=>old.remove();setTimeout(()=>old.remove(),750)
 }
 point=e?.detail?[e.clientX,e.clientY]:[innerWidth/2,innerHeight/2];location.hash=h}
function render(){
 panel='';walk=null;let [key,id]=location.hash.slice(1).split('/');if(key==='about')key='profile';roomIndex=paths.indexOf(key);
 if(roomIndex<0){main.innerHTML=chatHome();icons()}else{
 let [name,items]=rooms[roomIndex];
 main.innerHTML='<section class="room"><div class="roomtop"><h1>'+name+'</h1>'+moon()+'</div><div class="scene"><canvas width="240" height="162" aria-label="'+name+' 풍경"></canvas><div class="rabbit"><canvas width="37" height="38"></canvas></div>'+items.map(([k,x,y])=>{let [label,b,h]=objects[k];return '<button class="hit" data-obj="'+k+'" style="left:'+x/2.4+'%;top:'+y/1.62+'%;width:'+b/2.4+'%;height:'+h/1.62+'%" aria-label="'+label+'"></button>'}).join('')+'</div><p class="help">바닥을 눌러 이동하고, 금빛 테두리의 물건을 살펴보세요.</p></section>';
  paintRoom($('.scene>canvas'),roomIndex);bunny($('.rabbit canvas'));icons();move(120,133,true);roomMotion($(".scene>canvas"),roomIndex,0);if(id&&['work','diary','profile'].includes(key)){panel=key==='work'&&id==='ideas'?'ideas':key==='profile'?'mail':key+'/'+id;showPanel()}
 }
 point=null
}
window.addEventListener('hashchange',render);
function move(x,y,instant=false){
 const el=$('.rabbit');if(!el)return;let nx=Math.min(228,Math.max(12,x)),ny=Math.min(158,Math.max(112,y));let start=performance.now(),from=walk||[nx,ny],duration=instant||matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.min(1050,Math.hypot(nx-from[0],ny-from[1])*8);
 cancelAnimationFrame(el.frame);el.classList.add('walking');
 function step(now){let p=duration?Math.min(1,Math.max(0,(now-start)/duration)):1;if(!el.isConnected)return;walk=[from[0]+(nx-from[0])*p,from[1]+(ny-from[1])*p];el.style.left=walk[0]/2.4+'%';el.style.top=walk[1]/1.62+'%';if(p<1)el.frame=requestAnimationFrame(step);else el.classList.remove('walking')}step(start)
}
function closePanel(){$('.veil')?.remove();panel='';previous?.focus({preventScroll:true})}
const labels={social:'블로그 · SNS',ideas:'아이디어 보드',claw:'인형뽑기',rest:'쉬어가기',sketch:'스케치 · 아이디어',game:'별 모으기',profile:'기본 정보 · 이력서',career:'실적 · 이력',study:'공부 기록',mail:'방명록',diary:'일상 기록',work:'프로젝트',cert:'자격증'};
function showPanel(){
 let [key,id]=panel.split('/'),content='',p=data.profile;
 if(!panel)return;
 if(key==='profile')content='<h2>'+esc(p.name)+'</h2><p>'+esc(p.intro)+'</p><h3>소개</h3><p>'+esc(p.about)+'</p><h3>관심사</h3><p>'+esc(p.interests)+'</p><h3>이력서</h3><p>'+esc(p.resume||'등록된 이력이 없어요.')+'</p><p>'+esc(p.email)+'</p>';
 else if(['ideas','mail','social','diary'].includes(key))content='<div class="community">불러오는 중…</div>';else if(key==='work'){let o=data[key].find(x=>x.id===id);content=o?detail(key,o):list(key)}
 else if(key==='rest')content=restView();
 else if(key==='claw')content=arcadeView;
 else if(key==='game')content='<div class="game"><p>반짝이는 별을 모아 트리를 밝혀 주세요.</p><div class="gamebox"></div><p id="score" aria-live="polite"></p></div>';
 else content='<h2>'+esc(labels[key])+'</h2><p style="white-space:pre-line">'+esc(data[key]||'아직 공개된 기록이 없어요.')+'</p>';
  let veil=$('.veil');if(!veil){veil=document.createElement('div');veil.className='veil';main.append(veil)}
 veil.innerHTML='<section class="sheet" role="dialog" aria-modal="true" aria-label="'+labels[key]+'"><div class="sheettop"><strong>'+labels[key]+'</strong><button class="close">닫기</button></div>'+content+'</section>';drawAll();if(veil.querySelector('.community'))community(veil.querySelector('.community'),key,id);if(key==='rest')restInit();if(key==='claw')playClaw();if(key==='game')starGame();$('.close').focus({preventScroll:true})
}

let pressStart=null;
main.addEventListener('dragstart',e=>{if(e.target.closest('.room'))e.preventDefault()});
main.addEventListener('pointerdown',e=>{pressStart=e.target.closest('.scene')?[e.clientX,e.clientY]:null});
main.addEventListener('pointercancel',()=>{pressStart=null});
main.addEventListener('click',e=>{
 if(e.detail&&pressStart&&e.target.closest('.scene')&&Math.hypot(e.clientX-pressStart[0],e.clientY-pressStart[1])>9){pressStart=null;return}
 pressStart=null;
 let b=e.target.closest('button,a');
 if(e.target.matches('.veil')||b?.matches('.close'))return closePanel();
 if(b?.matches('.music')){toggleMusic();return}
 if(b?.matches('.moon')){let v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('jiwon-theme',v)}catch{}icons();return}
 if(b?.matches('.community a'))return; if(b?.matches('a')){e.preventDefault();if(b.closest('.veil')){panel=b.hash.slice(1);showPanel()}else {if(!musicChoice&&audioTrack.paused)playMusic();go(b.hash,e)};return}
 if(b?.dataset.obj){if(!musicChoice&&audioTrack.paused)playMusic();let k=b.dataset.obj,[,x]=rooms[roomIndex][1].find(a=>a[0]===k);if(k==='door')return go('home',e);move(x+objects[k][1]/2,115);previous=b;filter='All';panel=objects[k][3];showPanel();return}
 if(b?.dataset.open){panel=b.dataset.open;filter='All';showPanel()}


 if(!b&&e.target.closest('.scene')){let rect=$('.scene').getBoundingClientRect();if(e.clientY<rect.top+rect.height*.57)return;move((e.clientX-rect.left)*240/rect.width,(e.clientY-rect.top)*162/rect.height)}
});
document.addEventListener('keydown',e=>{if(panel){if(e.key==='Escape')closePanel();if(e.key==='Tab'){let a=[...document.querySelectorAll('.sheet :is(button,a,textarea,input,select)')];if(e.shiftKey&&document.activeElement===a[0]){e.preventDefault();a.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===a.at(-1)){e.preventDefault();a[0].focus()}}return}if(!walk)return;let v={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-7],ArrowDown:[0,7]}[e.key];if(v){e.preventDefault();move(walk[0]+v[0],walk[1]+v[1],true)}if(e.key==='Escape')go('home')})
const audioTrack=new Audio('winter.mp3');audioTrack.loop=true;audioTrack.volume=.38;let musicChoice='';try{musicChoice=localStorage.getItem('winter-sound')||''}catch{}
function musicButton(){return '<button type="button" class="music" aria-label="배경음악 켜기" title="배경음악 켜기" aria-pressed="'+!audioTrack.paused+'"><span aria-hidden="true">♫</span><i></i><i></i><i></i></button>'}
function updateSound(){document.querySelectorAll('.music').forEach(b=>{b.title=audioTrack.paused?'배경음악 켜기':'배경음악 끄기';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(!audioTrack.paused))})}
audioTrack.onplaying=audioTrack.onpause=updateSound;
function playMusic(){audioTrack.play().then(updateSound).catch(()=>{updateSound();toast('음표를 눌러 재생해 주세요.')})}
function toggleMusic(){musicChoice=audioTrack.paused?'':'off';if(audioTrack.paused)playMusic();else audioTrack.pause();try{localStorage.setItem('winter-sound',musicChoice)}catch{}updateSound()}
function restView(){return '<div class="rest"><div class="night"><canvas width="180" height="96" aria-label="눈 오는 밤, 이불 속 토끼"></canvas>'+Array.from({length:46},(_,i)=>'<i style="left:'+(i*47%100)+'%;animation-delay:-'+(i*.71)+'s;animation-duration:'+(4+i%6)+'s"></i>').join('')+'</div><p>잠시 쉬어가도 좋아요.</p><div class="resttools">'+musicButton()+'<button class="small" id="breath">1분 쉬기</button></div><output id="breathtext"></output></div>'}
function restInit(){
 let c=$('.night canvas'),g=c.getContext('2d'),r=(x,y,b,h,v)=>{g.fillStyle=v;g.fillRect(x,y,b,h)};
 r(0,0,180,96,'#24324e');r(135,12,15,15,'#fff1be');r(132,10,14,14,'#24324e');
 for(let j=0;j<18;j++)r(j*43%178,3+j*31%35,1,1,'#ffe7ad');
 for(let j=0;j<14;j++){let x=j*14,y=39+(j*19%15);r(x,y,13,30,'#394965');r(x,y,13,2,'#eef6f9');r(x+3,y+5,3,4,'#efbf79')}
 r(0,64,180,32,'#e4ebef');for(let x of [17,149,161])for(let i=0;i<28;i++)r(x-Math.floor(i/3),42+i,1+Math.floor(i/3)*2,1,i%7===0?'white':'#1d5045');
 r(41,61,99,21,'#834739');r(44,58,94,18,'#fff2d4');r(48,82,7,6,'#694539');r(129,82,7,6,'#694539');
 let b=document.createElement('canvas');b.width=37;b.height=38;bunny(b);g.drawImage(b,52,35);r(63,51,3,3,'white');r(74,51,3,3,'white');r(63,53,3,1,'#222');r(74,53,3,1,'#222');
 r(68,59,72,21,'#a63339');for(let x=74;x<140;x+=10)r(x,59,2,21,'#da6860');r(68,60,72,4,'#ffddc3');r(68,72,72,2,'#da6860');r(68,58,7,22,'#fff7dc');
 let button=$('#breath'),out=$('#breathtext'),timer;
 button.onclick=()=>{if(timer){clearInterval(timer);timer=0;button.textContent='1분 쉬기';out.textContent='';return}let start=Date.now();button.textContent='그만하기';function tick(){let t=60-Math.floor((Date.now()-start)/1000);if(t<=0||!out.isConnected){clearInterval(timer);timer=0;out.textContent='따뜻한 하루 보내세요.';button.textContent='다시 쉬기';return}out.textContent='남은 시간 '+t+'초'}timer=setInterval(tick,500);tick()};updateSound()
}
function starGame(){let area=$('.gamebox'),score=$('#score'),count=0;function paint(){area.innerHTML='<canvas width="160" height="94"></canvas>';let g=area.firstChild.getContext('2d');g.fillStyle='#213551';g.fillRect(0,0,160,94);g.fillStyle='#edc89e';g.fillRect(76,76,9,12);for(let i=0;i<66;i++){let w=Math.floor(i%22*.8+i*.25);g.fillStyle=i%22>18?'#235443':'#39765a';g.fillRect(80-w,12+i,1+w*2,1)}for(let i=0;i<count;i++){g.fillStyle=i%2?'#ffd369':'#ff786a';g.fillRect(76+Math.round(Math.sin(i*4)*(i+1)*1.7),21+i*7,4,4)}
score.textContent=count===8?'트리가 환해졌어요!':count+' / 8';let b=document.createElement('button');b.textContent=count===8?'다시 하기':'★';b.setAttribute('aria-label',count===8?'다시 하기':'별 모으기');b.style.left=count===8?'50%':(13+count*47%74)+'%';b.style.top=count===8?'50%':(16+count*31%68)+'%';if(count===8)b.className='replay';b.onclick=()=>{count=(count+1)%9;paint()};area.append(b)}paint()}
