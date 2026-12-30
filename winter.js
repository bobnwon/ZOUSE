const plushNames=['눈토끼','딸기곰','민트 고양이','귤 병아리','라벤더 강아지'];
const cream='#fffae5',ruby='#c34454',ink='#502f41',sun='#ffce66';
function pixels(g){
 return (x,y,w,h,c=ink)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)}
}
function plush(g,x,y,id){
 const r=pixels(g),color=[cream,'#ff9fb2','#81d7c5',sun,'#bbb1ea'][id];
 function round(a,b,w,h,c){
 r(a+1,b,w-2,h);r(a,b+1,w,h-2);r(a+1,b+1,w-2,h-2,c)
 }
 for(let d of [-1,1]){
 let a=x+4*d-2;
 if(id===0){round(a,y-10,5,10,color);r(a+2,y-8,1,5,'#ffacaa')}
 if(id===1)round(a,y-7,5,5,color);
 if(id===2){round(a,y-7,5,6,color);r(a+2,y-8,1,1)}
 if(id===4)round(x+7*d-2,y-3,5,9,'#8973ba')
 }
 if(id===3){r(x-1,y-7,2,4);r(x+1,y-6,2,2)}
 round(x-5,y+3,11,7,color);
 round(x-7,y-5,15,11,color);
 for(let d of [-1,1]){
 r(x+3*d,y-1,1,2);r(x+5*d-1,y+1,2,1,'#fa817a');round(x+4*d-2,y+7,5,4,color)
 }
 r(x-1,y+1,3,1,id===3?'#ef7137':ink);r(x-3,y+5,7,2,id===1?'#218674':ruby)
}
function cabinet(g,x,y){
 let r=pixels(g);
 r(x,y,39,67);r(x+1,y+1,37,65,ruby);r(x+2,y+2,35,7,sun);
 for(let a=4;a<37;a+=6)r(x+a,y+4,3,3,cream);
 r(x+2,y+10,35,34);r(x+3,y+11,33,32,'#385274');
 g.save();g.translate(x+3,y+36);g.scale(.54,.54);
 for(let i=0;i<3;i++)plush(g,10+20*i,i===1?-4:1,[1,0,2][i]);g.restore();
 r(x+1,y+44,37,7,'#ff9ca5');r(x+8,y+42,2,6);r(x+6,y+41,6,4,sun);r(x+26,y+46,7,3,ruby);
 r(x+9,y+54,21,10);r(x+11,y+55,17,3,'#904255')
}
let baseRoom,activeRoom,clock=0;
function roomMotion(c,n,t){
 let g=c.getContext('2d'),r=pixels(g);
 if(c!==activeRoom){
 activeRoom=c;baseRoom=document.createElement('canvas');baseRoom.width=240;baseRoom.height=162;baseRoom.getContext('2d').drawImage(c,0,0)
 }
 g.drawImage(baseRoom,0,0);
 for(let i=5;i<240;i+=10){
 let y=9+Math.round(7*Math.abs(Math.sin(i*Math.PI/60)));
 if(Math.sin(t*2+i*.09)>.42)r(i-1,y,3,3,'#ffef9b')
 }
 if(n!==1){
 const [a,b]=[[176,19],[],[104,22],[102,19]][n];
 for(let i=0;i<22;i++){
 let x=3+Math.floor((i*13+1.8*Math.sin(i+t))%36),y=3+Math.floor((i*17+t*(3+i%5))%30);
 if(x>=3&&x<39&&(x<20||x>21)&&(y<16||y>17)&&!(n===2&&y<8))r(a+x,b+y,1,1,'white')
 }
 let [tx,ty]=[[143,98],[],[217,97],[173,100]][n];
 if(n!==2)for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){
 if(Math.sin(t*2+i+j*3)>.6)r(tx+i*(4+j)-1,ty-41+j*12-Math.abs(i)*2,2,2,'#fffbc2')
 }
 }else{
 r(76,46,39,18,'#1f354b');
 let count=Math.floor(t*11)%54;
 for(let j=0;j<4;j++){
 let z=Math.max(0,Math.min([9,12,8,6][j],count-j*12));
 for(let a=0;a<z;a++)r(78+a*2,48+j*4,1,1+a%2,[sun,'#76ddbd',cream,'#fe9999'][j]);
 if(count>=j*12&&count<(j+1)*12&&t%1<.65)r(78+z*2,48+j*4,1,2,cream)
 }
 r(135,46,28,18,'#1f354b');
 for(let i=0;i<8;i++){let h=3+Math.round(5+5*Math.sin(i*.9+t*3));r(137+i*3,62-h,2,h,i%2?sun:'#72d3b2')}
 }
 if(n===2){
 g.save();g.translate(27,0);r(136,69,10,8);r(137,70,8,6,cream);r(138,70,6,1,'#80543d');r(146,71,3,4);r(146,72,2,2,cream);
 for(let i=0;i<2;i++)for(let j=0;j<8;j++){let u=(t*5+j+i*3)%10;r(139+i*4+Math.sin(u*.8+i),67-u,1,1,'rgba(255,255,255,'+(.85-u*.07)+')')}
 g.restore();
 }
 if(n===3){
 {if(Math.sin(t*3)>0){r(89,47,1,5,cream);r(87,49,5,1,cream)}}
 let a=33+Math.round(Math.sin(t*1.5)*10);
 r(a,41,1,9,cream);r(a-3,49,7,3,sun);for(let d of [-1,1]){r(a+d*4,52,1,4,cream);r(a+d*3,56,1,1,cream)}
 }
 const [px,py,nap,mirror]=[[197,122,true,true],[50,127,false,false],[68,116,true,false],[149,129,false,true]][n]
 puppy(g,px,py,t,nap,mirror)
 if(n===3&&Math.abs(walk?.[0]-149)<42&&Math.abs(walk?.[1]-134)<28){
 const y=98+Math.round(1.5*Math.sin(t*3))
 r(141,y,3,1,ruby);r(145,y,3,1,ruby);r(141,y+1,7,2,ruby);r(142,y+3,5,1,ruby);r(143,y+4,3,1,ruby);r(144,y+5,1,1,ruby);r(142,y+1,1,1,cream)
 }
}
 
function breathe(now){
 requestAnimationFrame(breathe);
 if(quietWinter.matches||document.hidden||now-clock<55)return;
 clock=now;let t=now/1000;
 snowfield(t);if(document.querySelector("#main .lodge"))drawHouse(t);
 let c=document.querySelector('#main .scene>canvas');if(c&&!panel)roomMotion(c,roomIndex,t)
}
requestAnimationFrame(breathe);
const arcadeView='<div class="arcade"><canvas width="180" height="136" aria-label="집게를 움직여 인형을 뽑아 보세요"></canvas><div class="controls"><button aria-label="왼쪽">◀</button><button class="drop">뽑기</button><button aria-label="오른쪽">▶</button></div><p aria-live="polite">인형 위로 집게를 옮긴 뒤 뽑기를 눌러 주세요.</p><small></small></div>';
function playClaw(){
 const area=document.querySelector('.arcade'),c=area.querySelector('canvas'),g=c.getContext('2d'),r=pixels(g);
 const [left,drop,right]=area.querySelectorAll('button'),say=area.querySelector('p'),counter=area.querySelector('small');
 let collection={},storage='jiwon-plush-2027';
 try{collection=JSON.parse(localStorage.getItem(storage))||{}}catch{}
 let toys=[0,1,2,3,4].map((id,i)=>({id,x:44+i*28,y:90-i%2*4}));
 let x=86,round=null,prize=null;
 function stats(){counter.textContent='내 인형  '+Object.keys(collection).length+' / 5  ·  '+Object.keys(collection).map(i=>plushNames[i]+' × '+collection[i]).join('  ') }
 stats();
 const shift=d=>{if(!round)x=Math.min(160,Math.max(36,x+d))};
 left.onclick=()=>shift(-7);right.onclick=()=>shift(7);
 c.onclick=e=>{if(!round)shift(Math.round((e.clientX-c.getBoundingClientRect().left)*180/c.getBoundingClientRect().width)-x)};
 function grab(){
 if(round)return;
 const toy=toys.find(o=>Math.abs(o.x-x)<=7);
 round={x,toy,start:performance.now()};prize=null;
 say.textContent='집게가 내려가고 있어요…';
 for(let b of [left,drop,right])b.setAttribute('aria-disabled','true')
 }
 drop.onclick=grab;
 area.closest('.sheet').addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();shift(e.key==='ArrowLeft'?-7:7)}
 if(e.code==='Space'&&!e.target.matches('.close')){e.preventDefault();if(!e.repeat)grab()}
 });
 const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
 function frame(time){
 if(!c.isConnected)return;
 let a=x,b=29,closed=false,carried=null;
 if(round){
 let {toy,start}=round,t=(time-start)/(quietWinter.matches?180:1000),bottom=(toy?.y||91)-12;
 b+=(bottom-b)*(ease(t/.72)-ease((t-.94)/.72));
 closed=t>.72&&t<2.4;
 if(toy){
 a+=(19-x)*ease((t-1.66)/.74);
 if(t>.76){carried=toy;plushPosition(toy,a,b+12+76*ease((t-2.4)/.48))}
 }
 if(t>(toy?2.9:1.7)){
 if(toy){
 prize=toy.id;collection[prize]=(collection[prize]||0)+1;
 try{localStorage.setItem(storage,JSON.stringify(collection))}catch{}
 say.textContent=plushNames[prize]+' 뽑기 성공!';stats();
 let missing=toys.findIndex(v=>v===toy);
 toys.splice(missing,1);
 if(!toys.length)toys=[2,0,4,1,3].map((id,i)=>({id,x:44+i*28,y:90-i%2*4}));
 }else say.textContent='아쉬워요! 집게를 인형 가운데에 맞춰 보세요.';
 round=null;x=a=86;carried=null;
 for(let el of [left,drop,right])el.removeAttribute('aria-disabled')
 }
 }
 r(0,0,180,136,ink);r(2,2,176,132,ruby);r(5,4,170,11,'#ff9a95');
 for(let i=0;i<14;i++)r(10+12*i,7,4,4,Math.sin(i+time*.004)>0||quietWinter.matches?cream:sun);
 r(5,16,170,90);r(7,18,166,86,'#243853');
 for(let j=0;j<7;j++)r(7,45+8*j,166,8,'hsl(215 35% '+(27+j*4)+'%)');
 for(let i=0;i<44;i++)r(9+i*63%159,23+i*17%68,1,1,cream);
 r(8,20,164,2,'#b4c2d3');
 for(let i=0;i<33;i++)r(33+i*4,98+i%3,6,5,i%2?'#fababb':'#fbd4b5');
 for(let o of toys)if(o!==carried)plush(g,o.x,o.y,o.id);
 r(7,91,24,14);r(29,81,4,24,sun);r(7,89,22,3,sun);
 if(carried)plush(g,carried.ax,carried.ay,carried.id);
 r(3,105,174,28,ruby);r(5,106,170,2,'#ffafa7');
 r(6,109,27,24);if(prize!==null)plush(g,19,121,prize);
 for(let i=0;i<5;i++){
 g.save();g.translate(56+i*25,120);g.scale(.85,.85);g.globalAlpha=collection[i]?1:.34;plush(g,0,0,i);g.restore()
 }
 r(a-5,18,11,6);r(a-4,19,9,4,sun);r(a-1,23,3,b-22);r(a,23,1,b-22,cream);
 r(a-5,b-2,11,6);r(a-4,b-1,9,4,sun);
 for(let d of [-1,1])for(let j=0;j<13;j++){
 let gap=5+Math.min(j,5)-(closed?Math.max(j-6,0):0);
 r(a+d*gap-1,b+2+j,3,2,'#dae9ec')
 }
 requestAnimationFrame(frame)
 }
 function plushPosition(o,a,b){o.ax=a;o.ay=b}
 requestAnimationFrame(frame)
}

// A little village mutt in a pine-green scarf.
function puppy(g,x,y,t,sleep,flip=false,small=false){
 g.save();g.translate(x,y);if(flip)g.scale(-1,1)
 const r=pixels(g),k='#382335',w='#efac50',ear='#d98133',brown='#85442a',milk='#fff9df'
 function oval(x,y,a,b,c){
 for(let j=-b;j<=b;j++){let d=Math.round(a*Math.sqrt(1-(j/(b+.25))**2));r(x-d,y+j,2*d+1,1,c)}
 }
 const puff=(x,y,a,b,c)=>{oval(x,y,a,b,k);oval(x,y,a-1,b-1,c)}
 const bob=Math.round(Math.sin(t*(sleep?2:3))*.65)
 if(small){
 puff(0,-5,6,6,w);r(-5,-5,11,2,'#1e7259')
 }else{
 oval(sleep?-4:0,0,sleep?16:10,2,'#73382d63')
 if(sleep){
 puff(-8,-5+bob,10,6,ear);puff(-12,-3,6,3,w)
 }else{
 let dy=Math.round(2.6*Math.sin(t*7))
 puff(-8,-5+dy,4,3,ear);puff(-11,-6+dy,2,2,milk)
 puff(0,-7,7,8,w);oval(0,-5,4,5,milk)
 for(let i of [-4,4])puff(i,-1,3,2,milk)
 r(-6,-11+bob,13,3,'#195747');r(-6,-11+bob,12,1,'#49a37b');r(3,-10+bob,3,5,'#195747');r(4,-9+bob,1,2,sun)
 }
 }
 const a=small?0:sleep?2:0,b=small?-11:sleep?-7+bob:-17+bob
 // One ear stands up, the other tips forward.
 const tip=(!sleep&&t%5>4.7)?1:0
 for(let j=0;j<10;j++){
 const width=1+Math.floor(j*.42)
 r(a-7-width+1,b-11+j+tip,width*2+1,1,k)
 if(j>0)r(a-7-width+2,b-11+j+tip,width*2-1,1,j>3?'#ec9072':ear)
 }
 puff(a,b,9,7,w)
 oval(a,b+3,6,3,milk)
 for(let i=0;i<3;i++)r(a-4+i*2,b-6-(i%2),2,2,w)
 for(let j=0;j<8;j++){
 const width=4-Math.floor(j/2)
 r(a+7-width,b-7+j,2*width+1,1,k)
 if(j>0&&j<7)r(a+8-width,b-7+j,2*width-1,1,ear)
 }
 r(a+4,b-7,5,1,k);r(a+7,b-5,3,1,'#ffba65')
 for(let d of [-1,1]){
 r(a+4*d-1,b-3,2,1,milk)
 if(sleep||t%4.5<.15&&!small)r(a+4*d-1,b,3,1,k)
 else r(a+4*d,b-1,2,2,k)
 r(a+6*d-1,b+2,2,1,'#ec8466')
 if(sleep)puff(a+d*5,-1,3,2,milk)
 }
 r(a-1,b+1,3,1,k);r(a,b+2,1,1,k)
 r(a-2,b+4,2,1,brown)
 // A wobbly drip turns into a little sleep bubble.
 const wave=(1+Math.sin(t*(sleep?2:3.6)))/2
 const cx=a+1+Math.round(wave),cy=b+5+Math.round(wave*2)
 r(a+1,b+2,1,cy-b-1,'#548aa5')
 r(a+1,b+3,1,cy-b-2,'#bfefff')
 const radius=sleep?2+Math.round(wave*1.5):2
 oval(cx,cy,radius,radius,'#4381a0')
 oval(cx,cy,radius-1,radius-1,'#90def5')
 r(cx-1,cy-1,1,1,'#fff')
 if(sleep){
 for(let i=0;i<2;i++){let phase=(t*.45+i*.5)%1;g.globalAlpha=1-phase;let u=9+Math.round(phase*6),v=-16-Math.round(phase*10);r(u,v,3,1,milk);r(u+1,v+1,1,1,milk);r(u,v+2,3,1,milk)}
 }
 g.restore()
}
