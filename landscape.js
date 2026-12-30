// Two distant hills and small clusters of pines, drawn on a low-resolution grid.
function landscape(){
 const canvas=document.getElementById('landscape'),g=canvas.getContext('2d');
 const scale=Math.max(2,Math.min(4,Math.round(innerWidth/400)));
 const W=canvas.width=Math.ceil(innerWidth/scale),H=canvas.height=Math.ceil(innerHeight/scale);
 const dark=document.documentElement.dataset.theme==='dark';
 const [sky,base,far,mid,snow,shadow,pine,twig,star]=dark?
 ['#101831','#425c86','#293e62','#39547b','#98b6da','#526b80','#142946','#294555','#fff1c8']:
 ['#e0ede9','#f9f6ed','#c9ddd8','#dce9e5','#f8fbf8','#dbe8e5','#527d70','#86a99b','#fff'];
 let seed=9401;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
 const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(Math.floor(x),Math.floor(y),w,h)};
 let grad=g.createLinearGradient(0,0,0,H);grad.addColorStop(0,sky);grad.addColorStop(.87,base);g.fillStyle=grad;g.fillRect(0,0,W,H);
 for(let i=0;i<W*H/4000;i++){
 let x=rnd()*W,y=rnd()*H*.86;rect(x,y,1,1,star);if(i%10===1){rect(x-1,y,3,1,star);rect(x,y-1,1,3,star)}
 }
 const hill=(x,j)=>Math.round(H-(.085-j*.023)*H-(.095-j*.022)*H*Math.pow(Math.abs(2*x/W-1),2)-Math.cos(x/W*12+j*3)*H*.015);
 function tree(x,y,h,back){
 const green=back?twig:pine;
 rect(x-1,y-h,2,h,green);
 for(let j=2;j>=0;j--){
 const y0=y-h+Math.floor(j*h*.212),hh=Math.round(h*(.38+j*.045));
 for(let i=0;i<hh;i++){
 let b=Math.floor(i*.49);rect(x-b,y0+i,b*2+1,1,green);
 if(i<hh*.45||i===Math.floor(hh*.55))rect(x-b,y0+i,b*2+1,1,snow);
 else if(i<hh*.85)rect(x-b,y0+i,Math.max(1,b-1),1,twig);
 }
 }
 }
 for(let j=0;j<3;j++){
 for(let x=0;x<W;x++)rect(x,hill(x,j),1,H,[far,mid,snow][j]);
 if(j===0)for(let x=0;x<W;x+=5+Math.floor(9*rnd()))if(x<W*.24||x>W*.77)tree(x,hill(x,j)+3,6+Math.floor(11*rnd()),true);
 }
 const t=Math.min(W*.12,H*.15,40);
 for(const [u,f] of [[.012,1],[.092,.61],[.055,.82],[.974,1.08],[.925,.74],[.885,.48]]){
 const x=Math.floor(W*u),y=hill(x,2)+Math.floor(t*.29);rect(x-4,y,10,1,shadow);tree(x,y,Math.round(t*f),false)
 }
 for(let i=0;i<22;i++){let x=rnd()*W,y=hill(x,2)+rnd()*H*.08;rect(x,y,2+Math.floor(5*rnd()),1,shadow)}
}
landscape();window.addEventListener('resize',landscape);
new MutationObserver(landscape).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

const quietWinter=matchMedia('(prefers-reduced-motion: reduce)');
const vista=document.createElement('canvas');
function cacheSky(){
 const c=document.querySelector('#landscape');
 vista.width=c.width;vista.height=c.height;vista.getContext('2d').drawImage(c,0,0)
}
cacheSky();addEventListener('resize',cacheSky);
new MutationObserver(cacheSky).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
function snowfield(t){
 const c=document.querySelector('#landscape'),g=c.getContext('2d'),w=c.width,h=c.height;
 g.drawImage(vista,0,0);
 for(let i=0;i<w*h/950+22;i++){
 const x=Math.floor((w+Math.sin(t*.65+i*6.2)*6+(i*.618034%1)*w)%w),y=Math.floor((i*149+t*(6+i%11))%(h+5))-3;
 g.fillStyle=i%4?'#ffffffed':'#fff';
 if(i%6===0){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}
 else g.fillRect(x,y,1+i%2,1+i%2)
 }
}
