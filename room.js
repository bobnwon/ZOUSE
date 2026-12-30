function bunny(c,sticker=false){
 c.width=c.width;
 const g=c.getContext('2d'),k='#202020',w='#fff',s='#ddd';
 const r=(x,y,a,b,z=k)=>{g.fillStyle=z;g.fillRect(x,y,a,b)};
 function oval(x,y,a,b,z){for(let j=-b;j<=b;j++){let d=Math.round(a*Math.sqrt(1-(j/(b+.3))**2));r(x-d,y+j,d*2+1,1,z)}}
 function puff(x,y,a,b){oval(x,y,a,b,k);oval(x,y,a-1,b-1,w)}
 function star(x,y){r(x-2,y,5,1);r(x,y-2,1,5)}
 if(sticker){g.translate(6,7);r(6,35,24,2,s);star(0,19);star(34,11);star(33,30);r(4,5,1,1);r(32,3,2,1,'#cd423b');r(35,3,2,1);r(31,4,7,2);r(32,6,5,1);r(33,7,3,1);r(34,8,1,1)}
 puff(8,30,4,3);puff(18,27,9,8);puff(12,34,4,2);puff(24,34,4,2);
 puff(12,8,4,8);puff(23,8,4,8);oval(12,8,1,5,s);oval(23,8,1,5,s);
 puff(18,17,13,9);r(10,10,5,2,w);r(21,10,5,2,w);r(12,16,2,3);r(23,16,2,3);r(17,19,1,1);r(19,19,1,1);r(18,20,1,1);r(9,20,3,1,s);r(25,20,3,1,s);
 r(11,26,15,2,'#b73933');r(20,27,3,4,'#b73933');puff(11,28,2,3);puff(27,sticker?23:28,2,3);
 if(sticker){r(31,20,3,1);r(31,23,3,1);r(15,0,1,1)}
}
function picture(c,i){
 c.width=c.width;
 let g=c.getContext('2d');g.fillStyle='#fff9ed';
 const map=['003c426666423c18007ec38181','000000783cfe8282ffff82827e','00006699a58181a59966000000','007e42425a425a42427e000000','003c42425a425a42427e000000'];
 let rows=[[60,66,66,66,60,0,126,129,129],[0,112,136,255,129,129,129,129,255],[0,102,153,153,153,153,153,255,0],[126,66,90,66,90,66,90,66,126],[126,66,126,66,90,66,90,66,126]][i];
 rows.forEach((row,y)=>{for(let x=0;x<8;x++)if(row&(128>>x))g.fillRect(x+1,y,1,1)})
}
const rooms=[
 ['응접실',[['door',8,34],['paper',61,60],['mail',105,31],['bed',166,66]]],
 ['작업실',[['door',201,34],['ideas',80,16],['design',14,43],['work',73,43],['pc',132,43]]],
 ['공부방',[['door',8,34],['shelf',47,27],['cert',161,28]]],
 ['놀이방',[['door',201,34],['claw',14,30],['game',154,41],['social',61,42],['journal',108,63]]]
];
const objects={ideas:['아이디어 · 의견 · 요청',67,22,'ideas'],social:['블로그와 SNS',36,34,'social'],door:['나가기',31,60,'home'],paper:['기본 정보와 이력서',28,19,'profile'],pc:['실적과 이력',36,34,'career'],mail:['방명록 우체통',26,27,'mail'],bed:['쉬어가기',61,37,'rest'],design:['스케치',39,52,'sketch'],work:['프로젝트',46,34,'work'],shelf:['공부 기록',46,64,'study'],journal:['일기장',34,20,'diary'],cert:['자격증',32,25,'cert'],claw:['인형뽑기',39,67,'claw'],game:['별 모으기',38,59,'game']};
function paintRoom(c,n){
 const g=c.getContext('2d'),k='#503134',d='#925143',m='#bf7851',l='#efae70',w='#fff6dc',gold='#ffcc59',red='#b63839',fir='#1e5647',mint='#599469',blue='#466388',night='#243853';
 const r=(x,y,b,h,z=k)=>{g.fillStyle=z;g.fillRect(Math.round(x),Math.round(y),b,h)},box=(x,y,b,h,z=w,t=k)=>{r(x,y,b,h,t);r(x+1,y+1,b-2,h-2,z)};
 function star(x,y,col=gold){r(x-2,y,5,1,col);r(x,y-2,1,5,col);r(x,y,1,1,w)}
 function pot(x,y){box(x,y,11,10,red);box(x-1,y,13,3,l);r(x+5,y-13,1,13,fir);for(let [j,b] of [[-2,-9],[6,-13],[1,-16],[7,-6]]){r(x+j,y+b,5,4,mint);r(x+j+1,y+b-1,3,6,fir)}}
 function books(x,y,count){for(let i=0;i<count;i++){let h=8+i*5%7;box(x+4*i,y-h,4,h,[red,w,blue,mint,gold][i%5]);r(x+1+4*i,y-h+3,2,1,w)}}
 function win(x,y){box(x,y,42,36,l);box(x+2,y+2,38,32,night);for(let j=0;j<7;j++){let h=6+j*7%10;r(x+3+5*j,y+33-h,5,h,blue);r(x+3+5*j,y+33-h,5,2,w);r(x+4+5*j,y+36-h,2,2,gold)}for(let i=0;i<25;i++)r(x+4+i*9%34,y+4+i*7%23,1,1,w);r(x+20,y,2,35,m);r(x,y+16,42,2,m);box(x-3,y+35,48,4,l);r(x+26,y+5,6,6,w);r(x+25,y+4,5,5,night)}
 function desk(x,b){r(x+2,96,b,3,'#a3664d');box(x+2,79,b-4,18,m);r(x+6,84,b-12,13,d);box(x+b-20,82,17,15,l);for(let j=0;j<2;j++){box(x+b-19,83+j*6,15,7,m);r(x+b-14,85+j*6,5,1,gold)}box(x,76,b,6,l);r(x+1,79,b-2,2,d)}
 function gift(x,y,b,col){box(x,y,b,b-2,col);r(x+Math.floor(b/2)-1,y,2,b-2,gold);r(x,y+3,b,1,gold);r(x+2,y-2,b-4,2,red)}
 function tree(x,y){box(x-5,y-13,10,13,d);for(let j=0;j<3;j++){let start=y-55+j*12;for(let i=0;i<21;i++){let a=2+Math.floor(i*.6)+j*2;r(x-a,start+i,2*a+1,1,i>17?'#183f35':i%6===0?mint:fir)}for(let i=-2;i<=2;i++){let xx=x+i*(4+j),yy=start+15-Math.abs(i)*2;r(xx-1,yy-1,3,3,(i+j)%2?red:gold);r(xx-1,yy-1,1,1,w)}}star(x,y-56);star(x-1,y-55);star(x+1,y-55);gift(x-14,y-7,11,red);gift(x+3,y-9,13,mint)}
 function lamp(x,y){r(x+6,y-24,2,24,d);r(x+1,y-2,12,2);for(let i=0;i<10;i++){let b=3+Math.floor(i/2);r(x+7-b,y-24+i,b*2,1,i===9?d:gold)}r(x+4,y-14,6,2,w)}
 const wall=['#f5d6b0','#c6dbd4','#8fa79a','#f5c8bd'][n],trim=['#e8bf9c','#b5ccc2','#829b8f','#eeb5aa'][n];
 r(0,0,240,162,wall);for(let x=0;x<240;x+=6)r(x,0,1,90,trim);
 r(0,76,240,17,d);for(let x=0;x<240;x+=8)box(x,76,8,16,m,d);box(0,74,240,4,l,d);box(0,90,240,4,d);
 r(0,94,240,68,n===2?'#a97856':'#d79462');for(let y=94;y<162;y+=9){r(0,y,240,1,m);for(let x=(y%2)*21-42;x<240;x+=42){r(x,y,1,9,m);r(x+5,y+4,8,1,l);r(x+17,y+2,18,1,'#db9b65')}}
 let rx=[69,63,78,77][n],rug=[red,fir,'#285957','#a64450'][n];box(rx,111,96,36,rug,d);box(rx+3,114,90,30,rug,l);for(let j=0;j<16;j++){r(rx+1+j*6,109,2,2,w);r(rx+1+j*6,147,2,2,w);if(j%2){star(rx+6*j,119,l);star(rx+6*j,139,l)}}
 if(n===0){desk(46,58);lamp(87,76);win(176,19);tree(143,98);books(51,40,7);box(48,40,36,3,l)}
 if(n===1){desk(64,113);box(82,17,63,20,m);for(let j=0;j<5;j++){box(84+j*12,19+j%3,10,14,w);r(86+j*12,23+j%3,6,5,[mint,red,blue,l,d][j])}g.save();g.translate(185,99);g.scale(.76,.86);tree(0,0);g.restore();books(121,76,2)}
 if(n===2){
 const walnut='#644034',oak='#935d42',chalk='#214940';
 box(44,22,52,73,walnut);box(42,20,56,6,oak);box(43,92,54,5,oak);
 box(150,23,52,38,oak);box(152,25,48,34,chalk);r(154,56,6,1,w);r(193,55,4,2,gold);
 for(let i=0;i<3;i++){box(204,25+i*23,34,25,walnut);books(207,47+i*23,7);box(203,46+i*23,36,3,oak)}
 box(202,21,37,6,oak);
 for(let i=0;i<68;i++)r(101+i,17,1,2,walnut);
 win(104,22);r(100,20,51,3,walnut);
 for(let i=0;i<3;i++){r(101,24+i*2,48,1,l)}
 for(let x of [97,197]){r(x,0,1,27);box(x-2,26,5,5,gold);for(let j=0;j<7;j++)r(x-2-j,30+j,j*2+5,1,chalk);r(x-6,37,13,2,w)}
 
 desk(97,103);books(101,76,6);
 for(let x of [126,172]){box(x-2,74,29,4,oak);box(x,66,13,10,w);box(x+12,66,13,10,w);for(let j=0;j<3;j++){r(x+2,68+j*2,8,1,l);r(x+15,68+j*2,7,1,l)}}
 box(153,68,9,9,chalk);for(let i=0;i<3;i++)r(154+3*i,61-i,2,9+i,[red,gold,mint][i]);
 box(115,84,25,14,walnut);box(117,85,21,10,chalk);box(114,97,27,5,oak);r(116,102,3,4);r(136,102,3,4);
 }
 if(n===3){win(102,19);desk(57,87);tree(173,100);gift(147,88,13,red)}
 for(const [id,x,y] of rooms[n][1]){
 if(id==='door'){box(x,y,31,60,d);box(x+2,y+2,27,57,m);box(x+5,y+6,21,25,l);box(x+5,y+35,21,18,l);r(x+22,y+31,5,3,k);r(x+23,y+31,3,2,gold);box(x-2,95,35,6,red);r(x+5,97,21,1,w);for(let j=0;j<20;j++){let a=j*Math.PI/10;r(x+14+6*Math.cos(a),y+16+6*Math.sin(a),4,4,j%2?fir:mint)}r(x+12,y+21,8,3,red);r(x+15,y+21,2,2,gold)}
 if(id==='paper'||id==='journal'){box(x,y+4,27,14,d);box(x,y+2,25,14,w);box(x+3,y,23,14,w);for(let j=0;j<3;j++)r(x+6,y+3+3*j,12-j*2,1,d);r(x+19,y+7,4,4,red);if(id==='journal'){box(x+14,y,18,15,w);r(x+17,y+4,9,1,d);r(x+18,y+7,6,1,d);r(x+14,y,2,19,red)}}
 if(id==='mail'){
 box(x+1,y+3,24,24,red);box(x,y+1,26,6,'#cc4942');r(x+4,y,18,2);r(x+4,y+4,18,1,l);
 box(x+4,y+9,18,4,k);box(x+6,y+10,14,11,w);
 for(let i=0;i<6;i++){r(x+7+i,y+11+i,1,1,d);r(x+18-i,y+11+i,1,1,d)}
 r(x+11,y+15,4,2,red);r(x+12,y+17,2,1,red);r(x+5,y+23,16,1,l)
 }
 if(id==='social'){box(x,y,35,25,'#fa9794');box(x+2,y+2,31,20,night);r(x+12,y+25,11,4);box(x+1,y+29,33,5,w);for(let j=4;j<32;j+=3)r(x+j,y+30,1,2,d);box(x+9,y+6,17,12,w);for(let i=0;i<7;i++){r(x+10+i,y+7+i,1,1,d);r(x+24-i,y+7+i,1,1,d)}r(x+16,y+11,4,3,red)}
 if(id==='pc'||id==='work'){let b=id==='pc'?34:45;box(x,y,b,25,d);box(x+2,y+2,b-4,20,night);for(let j=0;j<4;j++)r(x+4,y+5+j*4,[9,15,11,6][j],1,[gold,mint,w,red][j]);star(x+b-9,y+10);r(x+13,y+25,6,4);r(x+9,y+28,14,1);box(x+1,y+30,b-5,4,w);for(let j=4;j<b-6;j+=3)r(x+j,y+31,1,2,d)}
 if(id==='bed'){r(x+1,y+34,59,3,d);box(x,y,61,33,d);box(x+1,y+4,59,24,w);box(x+4,y+6,16,13,l);box(x+5,y+5,14,12,w);box(x+19,y+4,41,25,red);for(let j=0;j<5;j++)r(x+22+j*8,y+5,2,23,'#da5b4a');for(let j=0;j<3;j++)r(x+20,y+7+j*8,39,2,'#8d2833');box(x+18,y+4,6,25,w);r(x,y+30,61,2,k);r(x+2,y+32,4,4);r(x+54,y+32,4,4)}
 if(id==='shelf'){box(x,y,46,64,'#633a2f');for(let j=0;j<3;j++){box(x+2,y+2+j*20,42,19,'#472f2c');books(x+4,y+20+j*20,9-j);if(j===2)box(x+33,y+50,9,10,w)}}
 if(id==='cert'){box(x,y,32,25,d);box(x+2,y+2,28,21,w);for(let j=0;j<3;j++)r(x+6,y+6+j*4,18-j*2,1,m);r(x+21,y+16,5,5,red);star(x+23,y+18)}
 if(id==='design'){r(x+4,y+35,3,17);r(x+32,y+35,3,17);box(x,y,39,38,m);box(x+2,y+2,35,34,w);r(x+6,y+6,27,26,blue);for(let j=0;j<26;j++)r(x+6+j,y+22-Math.round(Math.sin(j/3)*5),1,3,w);r(x+11,y+10,5,5,gold)}
 if(id==='claw')cabinet(g,x,y)
 }
 for(let x=0;x<240;x++){let y=3+Math.round(7*Math.abs(Math.sin(x*Math.PI/60)));r(x,y,1,4,fir);if(x%3===0)r(x,y-1,2,3,mint);if(x%10===5){r(x,y+4,1,3,d);r(x-1,y+6,3,3,x%20===5?red:gold);r(x-1,y+6,1,1,w)}if(x%60===0){r(x-5,y,11,5,red);r(x-1,y+1,3,3,gold)}}
}
