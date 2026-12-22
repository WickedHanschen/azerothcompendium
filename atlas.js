/* A seeded, layered landscape. All coordinates are in illustration space. */
function paintAtlas(){
 const canvas=document.querySelector('#night');
 const c=canvas.getContext('2d');
 c.scale(2,2);
 let seed=413;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 function gradient(g,...colors){
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
 }
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function poly(color,...points){
  c.fillStyle=color;c.beginPath();
  for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
  c.closePath();c.fill()
 }
 box(0,0,1000,600,gradient(c.createLinearGradient(0,0,0,600),'#071320','#17445a','#699b9b','#ffc18b','#102330'));
 for(let i=0;i<450;i++)disc(rand()*1000,rand()*300,rand()*1.15,'#f5f4db99');
 disc(623,182,285,gradient(c.createRadialGradient(623,182,0,623,182,285),'#fff4cd','#90e5ed44','#99ffff00'));
 disc(623,182,108,gradient(c.createLinearGradient(0,74,0,290),'#fff6d8','#a6dad4'));
 for(let r of [122,129,181]){
  c.beginPath();c.arc(623,182,r,0,7);c.strokeStyle='#ffdf9570';c.lineWidth=.7;c.stroke()
 }
 for(let i=0;i<85;i++){
  const x=rand()*1000,y=120+rand()*245;
  poly('#d4efeb16',x,y,x+175,y-7,x+75,y+rand()*10,x-65,y+5)
 }
 function ridge(points,color,rough){
  const path=[];
  function segment(x,y,u,v,a){
   if(u-x<3){path.push(x,y);return}
   const m=(x+u)/2,n=(y+v)/2+(rand()-.5)*a;
   segment(x,y,m,n,a*.65);segment(m,n,u,v,a*.65)
  }
  for(let i=2;i<points.length;i+=2)segment(...points.slice(i-2,i+2),rough)
  poly(color,...path,1000,610,0,610)
 }
 ridge([0,340,270,190,420,345,530,248,690,354,868,140,1000,246],'#386478',45);
 ridge([0,300,340,253,492,400,700,360,804,252,858,310,1000,124],'#214257',35);
 box(0,290,1000,180,gradient(c.createLinearGradient(0,290,0,470),'#93d6d400','#94caca99'));
 function tower(x,y,w,h){
  box(x-w/2,y,w,h,'#102637');box(x-w/2,y,w*.2,h,'#275066');
  box(x-w*.6,y,w*1.2,6,'#081b2a');
  poly('#0c1e30',x-w*.72,y,x-w*.3,y-w*.62,x,y-w*2.35,x+w*.29,y-w*.62,x+w*.72,y);
  poly('#417287',x-w*.72,y,x-w*.3,y-w*.62,x,y-w*2.35,x-w*.21,y);
  box(x,y-w*2.35-16,1,18,'#112433');
  poly('#9c473b',x,y-w*2.35-16,x+24,y-w*2.35-12,x,y-w*2.35-7);
  for(let j=12;j<h-10;j+=17)for(let k=-1;k<=1;k++)if(rand()>.36)box(x+k*w*.24,y+j,2,6,'#ffc471')
 }
 for(let i=0;i<23;i++)tower(447+rand()*244,280+rand()*40,10+rand()*16,98);
 tower(566,177,36,180);tower(600,214,24,150);tower(534,236,27,130);tower(562,264,46,99);
 for(let i=0;i<8;i++)tower(462+i*30,305+rand()*32,23,85);
 ridge([0,520,380,443,461,358,630,341,696,378,737,495,1000,403],'#102638',24);
 for(let i=0;i<15;i++){
  const x=350+rand()*110,y=155+rand()*75;
  poly('#0b2233',x-8,y-4,x,y,x+7,y-5,x,y+3)
 }
 box(0,370,1000,190,gradient(c.createLinearGradient(0,370,0,560),'#5496ab00','#5496ab88'));
 for(let i=0;i<430;i++){
  const x=rand()*1000,y=527-Math.abs(x-556)*.36+rand()*86,h=25+rand()*100;
  for(let j=1;j<=6;j++)poly('#081925',x,y-h+j*h/7-h*.22,x-j*h*.025,y-h+j*h/7+h*.15,x+j*h*.025,y-h+j*h/7+h*.15)
 }
 ridge([0,340,410,522,653,548,1000,366],'#081925',34);
 for(let i=0;i<60000;i++)box(rand()*1000,rand()*600,1,1,rand()>.5?'#ffffff0d':'#00000012');
}
paintAtlas();
