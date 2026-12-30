function houseView(){
 return '<section class="lodge"><div class="tools">'+moon()+'</div><canvas class="cabin" width="240" height="226" aria-label="눈 덮인 지붕과 네 개의 창이 있는 집"></canvas><h1 aria-label="Jiwon’s House"><canvas width="240" height="23" class="sign"></canvas></h1><div class="wish">✦　HAPPY NEW YEAR 2027　✦</div>'+choices.map((label,i)=>'<a href="#'+paths[i]+'" class="pane" style="left:'+(i%2?55:20)+'%;top:'+(i<2?38.05:60.6)+'%"><span>'+label+'</span></a>').join('')+'<canvas class="host" width="37" height="38" aria-hidden="true"></canvas><div class="guide">어느 방으로 갈까요?</div></section>'
}
function lettering(c,night){
 const r=pixels(c.getContext('2d')),glyph={
 J:'00111 00010 00010 00010 00010 10010 01100',i:'1 0 1 1 1 1 1',w:'00000 00000 10001 10001 10101 10101 01010',o:'0000 0000 0110 1001 1001 1001 0110',n:'0000 0000 1110 1001 1001 1001 1001',"'":'11 01 10',s:'0000 0000 0111 1000 0110 0001 1110',H:'10001 10001 10001 11111 10001 10001 10001',u:'0000 0000 1001 1001 1001 1001 0111',e:'0000 0000 0110 1001 1111 1000 0111',' ':'000'};
 let x=0,blocks=[];
 for(let ch of "Jiwon's House"){let rows=glyph[ch].split(' ');rows.forEach((row,y)=>[...row].forEach((v,j)=>{if(+v)blocks.push([x+j*2,y*2])}));x+=rows[0].length*2+3}
 for(let off of [2,0])for(let [i,j] of blocks)r(122-x/2+i,3+j+off,2,2,off?(night?'#865656':'#fff'):night?'#fff5de':'#273b49')
 for(let a of [24,215])for(let i=-3;i<=3;i++){let b=Math.max(0,2-Math.abs(i));r(a-b,10+i,b*2+1,1,'#ffc368')}
}
let lastHouse,nightMode,lit=-1;
function drawHouse(t=0){
 const c=main.querySelector('.cabin'),g=c.getContext('2d'),r=pixels(g),night=document.documentElement.dataset.theme==='dark';
 if(c!==lastHouse||nightMode!==night){
 lettering(main.querySelector('.sign'),night);nightMode=night
 }
 if(c!==lastHouse){
 lastHouse=c;lit=-1;bunny(main.querySelector('.host'));
 const guide=main.querySelector('.guide');
 main.querySelectorAll('.pane').forEach((el,i)=>{
 const enter=()=>{lit=i;guide.textContent=['응접실에 놀러 와요!','작업실로 갈까요?','여기는 공부방!','강아지랑 놀까요?'][i];if(quietWinter.matches)drawHouse()};
 const leave=()=>{lit=-1;guide.textContent='어느 방으로 갈까요?';if(quietWinter.matches)drawHouse()};
 el.onmouseenter=el.onfocus=enter;el.onmouseleave=el.onblur=leave
 })
 }
 g.clearRect(0,0,240,226);
 const edge='#281f35',wood='#693342',red='#ab4951',honey='#ee9a57',snow=night?'#e5f1ff':'#fff',shade=night?'#90aad3':'#c3d9de',green='#16404a',white='#fff5c0';
 const box=(x,y,w,h,a,b=edge)=>{r(x,y,w,h,b);r(x+1,y+1,w-2,h-2,a)};
 const oval=(x,y,a,b,z)=>{for(let j=-b;j<=b;j++){let d=Math.round(a*Math.sqrt(1-j*j/(b+.4)**2));r(x-d,y+j,d*2+1,1,z)}};
 const sparkle=(x,y,z)=>{r(x-2,y,5,1,z);r(x,y-2,1,5,z);r(x,y,1,1,'white')};
 // Snowdrift and spruce branches
 oval(120,189,117,15,shade);oval(120,187,117,13,snow);oval(120,185,95,9,shade);
 function pine(x,y,h){
 r(x-2,y-15,5,16,wood);
 for(let k=2;k>=0;k--)for(let j=0;j<h*.4;j++){
 let a=Math.floor(j*.57+k*1.6),v=y-h+Math.floor(k*h*.25)+j;
 r(x-a,v,2*a+1,1,j>h*.33?edge:green);
 if(j<h*.23||j%13===0)r(x-a,v,2*a+1,1,j>h*.18?shade:snow)
 }}
 pine(27,181,89);pine(210,180,101);pine(222,189,65);
 // Chimney and rising smoke
 for(let i=0;i<5;i++){let f=(i*.2+t*.14)%1;oval(177+f*14+Math.sin(f*8)*3,34-f*25,3+f*4|0,3,'rgba(255,250,240,'+(.68-f*.67)+')')}
 box(168,32,18,35,red);for(let i=0;i<5;i++)r(169,36+i*5,16,1,wood);
 box(165,30,24,6,wood);r(165,29,24,3,snow);
 box(36,77,168,107,wood);for(let i=0;i<15;i++){r(39,79+i*7,162,5,red);r(40,79+i*7,160,1,'#ce6360')}
 for(let x of [38,107,129,198])box(x,78,5,104,'#844044');
 // Stepped slate tiles with a heavy cap of snow
 for(let y=0;y<36;y++){
 let a=64+Math.floor(y*.83);r(120-a,44+y,2*a,1,edge);r(122-a,44+y,2*a-4,1,y%6===0?'#2a2945':'#404064');
 if(y%6!==0)for(let x=130-a;x<118+a;x+=11)r(x,44+y,1,1,'#55577b');
 if(y<10){r(120-a,44+y,2*a,1,y<7?snow:shade)}
 r(120-a,44+y,4,1,snow);r(116+a,44+y,4,1,snow)
 }
 box(25,76,190,8,wood);r(25,75,190,4,shade);r(26,74,188,3,snow);
 for(let x=27;x<215;x+=5)r(x,77,3,1+x*7%5,shade);
 for(let j=0;j<32;j++){
 let a=32-j;r(120-a,78-j,a*2+1,1,wood);r(117-a,78-j,6,4,edge);r(118+a,78-j,6,4,edge);
 r(116-a,75-j,7,4,snow);r(118+a,75-j,7,4,snow)
 }
 oval(120,66,10,10,edge);oval(120,66,8,8,honey);oval(120,66,7,7,white);
 let now=new Date(),m=now.getMinutes(),h=now.getHours()+m/60;
 for(let [angle,len] of [[m*Math.PI/30,6],[h*Math.PI/6,4]])for(let i=0;i<=len;i+=.3)r(120+i*Math.sin(angle),66-i*Math.cos(angle),1,1,edge)
 for(let i=0;i<4;i++){
 let x=i%2?137:53,y=i<2?89:140;
 box(x-3,y-3,56,41,edge);box(x-1,y-1,52,36,honey);
 for(let j=0;j<31;j++)r(x+1,y+j,48,1,i===lit?'#fff6ac':j<6?'#ffb957':j<16?'#ffcf76':'#ffe59b');
 for(let j=0;j<17;j++){let b=11-Math.floor(j*.51);r(x+1,y+j,b,1,ruby);r(x+49-b,y+j,b,1,ruby)}
 r(x+1,y+17,3,14,red);r(x+46,y+17,3,14,red);
 if(i===0){ // sleepy bunny
 oval(x+25,y+21,10,7,cream);for(let a of [20,29]){oval(x+a,y+12,3,7,cream);r(x+a,y+8,1,6,'#f6aa90');r(x+a,y+20,2,2,edge)}
 r(x+24,y+22,2,1,wood);r(x+8,y+24,34,5,ruby)
 }else if(i===1){
 box(x+12,y+7,26,16,'#345270');r(x+23,y+23,4,5,edge);
 for(let j=0;j<4;j++)r(x+15,y+10+j*3,3+Math.floor(t*5+j*4)%13,1,[sun,cream,'#8cdbc4',honey][j])
 }else if(i===2){
 for(let j=0;j<5;j++){let a=12+j*7%10;box(x+8+j*4,y+26-a,5,a,[wood,green,cream,red,wood][j]);r(x+9+j*4,y+30-a,3,1,honey)}
 r(x+35,y+15,2,12,wood);for(let j=0;j<8;j++)r(x+32-j/2,y+8+j,8+j,1,green)
 }else{puppy(g,x+16,y+27,t,false,false,true);plush(g,x+34,y+16,0)}
 r(x-5,y+34,60,5,edge);r(x-5,y+33,60,3,snow);
 if(i===lit){g.shadowBlur=10;g.shadowColor='#ffdf81';g.strokeStyle='#fff4b5';g.strokeRect(x-3,y-3,56,41);g.shadowBlur=0}
 }
 for(let j=0;j<42;j++){
 let x=38+j*4,y=80+Math.round(Math.abs(Math.sin(j*Math.PI/10.25))*5);r(x-1,y,5,3,green);
 if(j%2===0)r(x,y+3,2,2,Math.sin(t*2+j)>.1?white:'#f18a53')
 }
 box(108,143,24,39,green);box(111,146,18,32,'#27565a');r(125,166,3,2,sun);
 for(let i=0;i<20;i++)r(118+Math.cos(i*.314)*6,154+Math.sin(i*.314)*6,4,4,i%2?'#408566':'#20534c');
 r(116,160,8,3,ruby);r(119,160,2,2,sun);
 box(103,181,34,4,wood);box(99,185,42,4,wood);r(100,185,40,1,snow);
 for(let a of [0,1])for(let j=0;j<5;j++){
 let x=(a?146:39)+j*12;oval(x,181,7,4,green);oval(x,178,6,3,snow)
 }
 pine(16,192,52);
 for(let i=0;i<5;i++)r(117-i*5+i%2*6,191+i*2,3,1,shade);
 for(let i=0;i<5;i++)sparkle([32,13,209,228,62][i],[54,80,44,68,33][i],Math.sin(t*2+i*5)>0?white:shade)
}
