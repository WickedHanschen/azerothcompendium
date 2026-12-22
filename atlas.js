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
 box(0,0,1000,600,gradient(c.createLinearGradient(0,0,0,600),'#071320','#483441','#cc7048','#ffc18b','#102330'));
 for(let i=0;i<450;i++)disc(rand()*1000,rand()*300,rand()*1.15,'#f5f4db99');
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
 ridge([0,340,270,190,420,345,530,248,690,354,868,140,1000,246],'#733e41',45);
 ridge([0,300,340,253,492,400,700,360,804,252,858,310,1000,124],'#382837',35);
 box(0,290,1000,180,gradient(c.createLinearGradient(0,290,0,470),'#cc704800','#da794199'));
 c.translate(585,0);
 const dark='#10151f',stone='#323442',edge='#8c7565',lit='#89da80';
 poly('#101722',-330,480,-235,428,-205,411,201,411,255,449,337,485,300,600,-330,600);
 box(-118,147,236,266,gradient(c.createRadialGradient(0,296,4,0,292,170),'#09211f','#067354','#4be156','#efffa6'));
 c.save();c.beginPath();c.rect(-118,147,236,266);c.clip();
 c.globalCompositeOperation='lighter';
 for(let i=0;i<620;i++){
  const t=rand()*6.28,r=rand()**.6*165;
  c.beginPath();c.ellipse(0,289,r,r*1.17,0,t,t+rand()*1.7);
  c.lineWidth=rand()*3;c.strokeStyle='#50ff6212';c.stroke()
 }
 c.restore();
 for(let side of [-1,1]){
  c.save();c.scale(side,1);
  poly(dark,106,409,106,127,185,102,197,164,177,181,198,420);
  for(let i=0;i<8;i++){
   let y=152+i*32;
   box(108,y,60,30,stone);box(108,y,4,30,lit);box(115,y,3,29,'#548876');
   poly('#596055',122,y+6,132,y+16,122,y+24,128,y+16)
  }
  poly(dark,-1,96,164,96,211,60,196,135,174,157,-1,157);
  poly(stone,0,102,166,102,203,75,183,117,0,117);
  poly(edge,0,99,166,99,206,70,166,104,0,104);
  box(0,145,168,4,'#748367');box(0,153,110,4,lit);
  for(let x=45;x<165;x+=23)poly('#bd9460',x,122,x+6,130,x,141,x+12,131);
  // Horned keystone
  poly('#171a21',-1,86,24,90,54,76,71,41,70,86,32,115,24,146,11,166,-1,164);
  poly(edge,19,100,58,79,71,41,64,84,29,111);
  poly('#a6997e',-1,88,24,93,33,122,16,136,9,159,-1,159);
  poly('#514b48',0,91,24,96,28,115,0,125);
  poly(dark,3,125,27,113,20,129,9,133);
  poly('#96ff55',6,126,22,119,15,127);
  poly(dark,-1,131,6,142,-1,140);
  box(4,148,2,12,dark);
  // Hooded sentinel and greatsword
  c.translate(158,0);
  poly('#10131c',-24,202,-19,168,0,152,20,169,26,202,52,217,45,272,32,282,48,400,-42,400,-30,280,-47,253,-45,216);
  poly('#586065',-25,206,-18,170,0,155,17,173,-1,166,-18,184);
  poly(stone,-24,208,-2,168,19,183,24,212,1,236);
  poly('#050d13',-17,201,0,176,15,200,0,222);
  for(let a of [-1,1])poly('#8dff73',a*2,201,a*11,197,a*7,202);
  poly('#658376',-46,218,-23,204,0,236,-26,214,-42,244);
  poly(stone,3,235,24,204,49,219,24,218,10,244);
  for(let a of [-1,1]){
   poly(stone,a*26,226,a*41,257,a*11,273,0,250);
   poly('#495359',a*24,237,a*34,253,a*7,247);
   poly(stone,a*27,273,a*40,391,a*13,393);
   poly('#52515a',a*20,296,a*24,388,a*11,390)
  }
  poly(lit,-45,216,-42,253,-29,278,-41,385,-35,282,-47,255);
  box(-4,236,8,48,edge);
  poly('#af9266',-29,266,0,273,29,266,23,279,0,284,-23,279);
  poly('#949a93',-8,282,8,282,5,369,0,391,-6,369);
  poly('#45505a',0,282,8,282,5,369,0,391);
  box(-56,394,114,12,edge);box(-52,398,107,30,dark);
  c.restore()
 }
 for(let i=0;i<14;i++){
  const w=104+i*9;
  box(-w,405+i*9,w*2,9,'#171e27');
  box(-w,405+i*9,w*2,3,gradient(c.createLinearGradient(-w,0,w,0),stone,i<6?'#88c977':'#57766b',stone))
 }
 disc(0,395,179,gradient(c.createRadialGradient(0,395,0,0,395,179),'#98ff673f','#69ff6a00'));
 for(let i=0;i<190;i++)disc(rand()*540-270,rand()*450+60,rand()*1.7,'#caff8aac');
 c.translate(-585,0);
 ridge([0,325,300,416,420,519,600,560,780,476,856,385,1000,310],'#09131d',50);
 for(let i=0;i<60000;i++)box(rand()*1000,rand()*600,1,1,rand()>.5?'#ffffff0d':'#00000012');
}
paintAtlas();
