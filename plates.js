// The shorelines share the original 560 × 760 coordinate system with the Codex.
const plates={
 ek:['first','165369','eac182',[
 'foam 151,66 225,40 298,75 386,48 438,53 494,112 470,184 390,173 348,213 378,274 305,314 261,274 195,290 146,244 179,198 118,152',
 'rock 275,318 356,339 460,301 499,364 459,389 475,461 393,484 340,518 242,487 201,421 231,365',
 'pine 198,504 292,523 390,515 421,581 369,602 437,653 387,709 268,674 197,730 152,653 177,611 135,578',
 'pine 81,353 108,384 88,406 103,433 47,412 42,373'],
 'ice 284 191 1|ice 300 384 1.4|fire 326 475 1|tree 248 614 1|tree 411 109 .8|gate 398 640 .8|ship 76 513 .8|tree 183 145 .8|rock 94 262 .4|pine 470 29 .4','Lordaeron 292 160|Khaz Modan 344 447|Azeroth 290 576|The Great Sea 106 711'],
 kal:['third','14596a','a9de9d',[
 'pine 138,86 220,50 282,90 340,41 405,126 388,176 452,204 390,247 432,314 343,350 238,325 168,270 136,183',
 'sand 240,275 347,261 418,278 441,342 397,403 415,459 378,533 447,583 410,675 287,704 208,672 185,565 133,494 204,397 182,329',
 'foam 131,413 213,385 272,418 255,536 186,571 111,540 101,473'],
 'pine 80 114 .85|ice 346 111 1.2|tree 79 92 .78|tree 231 187 1|tree 190 501 1|rock 85 207 .48|sand 455 470 .5|swirl 505 250 .76|sun 313 611 .92|ice 318 431 .9|ship 78 617 .75','Kalimdor 301 554|The Great Sea 428 731'],
 nr:['wrath','23547e','a9eaff',[
 'snow 68,229 143,195 197,215 248,132 307,169 395,119 414,192 478,191 518,259 459,327 504,390 442,474 391,443 328,480 267,422 176,457 151,391 93,422 42,329'],
 'ice 334 173 1.4|ice 205 261 1.35|ice 389 374 1.3|tree 156 380 .7|tree 462 285 .75|sun 103 273 .63|ship 202 565 1.3','Northrend 278 75|The Great Sea 287 650'],
 ol:['outland','482f68','c7a6ff',[
 'violet 88,178 213,128 229,223 267,256 223,358 136,343 86,303',
 'rust 243,192 295,120 365,160 337,245 420,311 380,363 274,375 219,321',
 'pine 87,411 161,352 225,389 274,370 320,436 252,518 152,539 106,480',
 'rock 336,366 415,379 486,446 407,524 323,469',
 'violet 406,135 492,116 461,181 512,222 459,285 392,236'],
 'gate 270 269 1.2|fire 411 462 .9|tree 153 448 .86|sun 450 198 .7|ice 179 231 1.2|swirl 287 611 1.25','Outland 280 65|The Twisting Nether 280 694'],
 pa:['mists','115450','ffe4a0',[
 'pine 76,269 156,193 212,222 287,129 372,166 385,213 491,247 508,368 440,415 459,469 384,516 298,521 245,588 172,544 92,418 139,356',
 'sand 212,279 323,247 382,322 336,411 244,388 189,336'],
 'pine 95 112 .78|pine 95 662 1|pine 470 622 .82|ice 300 237 1.46|tree 429 334 1|tree 161 455 .91|tree 306 503 .73|sun 292 303 .7|ship 325 638 .76','Pandaria 289 77|The Veiled Sea 265 710'],
 dr:['wod','2d4863','ffb375',[
 'rust 67,236 119,172 200,104 269,157 347,113 400,193 488,232 435,307 490,379 436,473 354,541 297,463 187,503 83,388 124,322',
 'snow 69,227 128,131 221,121 244,202 191,291 112,299',
 'pine 80,346 165,312 233,361 253,449 139,469 77,399',
 'violet 319,484 386,416 480,460 438,562 342,588',
 'sand 152,480 253,459 280,534 181,629 174,556'],
 'rock 471 62 .69|ice 168 233 1.22|fire 311 247 1.1|tree 144 415 .88|tree 412 225 .78|gate 387 331 1|sun 401 480 .7','Draenor 263 68|The Endless Ocean 272 691'],
 bi:['legion','16455a','bef574',[
 'pine 70,278 146,202 218,256 250,173 316,103 364,172 356,258 321,331 204,382 165,330',
 'sand 357,239 414,158 503,203 483,292 407,325 378,297',
 'violet 99,399 197,356 221,324 343,297 366,404 268,431 204,533 125,477',
 'rock 359,506 396,443 461,522 490,546 433,618 369,585'],
 'planet 470 89 1|ice 289 215 1|tree 150 263 1|sun 264 383 .91|gate 414 539 .88|ship 119 582 1','Broken Isles 224 61|The Great Sea 272 695'],
 kz:['second','174f6c','ffd38c',[
 'foam 76,166 161,123 215,157 301,96 334,198 293,264 251,250 217,335 124,312 137,266 68,243',
 'sand 243,546 287,483 343,505 392,413 464,467 503,570 448,641 366,677 292,624',
 'pine 355,505 430,449 458,512 476,580 394,649 344,578'],
 'rock 89 59 .6|swirl 420 300 1.12|ship 206 426 1.04|tree 142 184 .85|ice 229 206 .83|tree 435 539 .83|sun 351 550 .66','Kul Tiras 206 364|Zandalar 370 716|The Great Sea 157 517'],
 sl:['shadowlands','302d52','eac89b',[],
 'snow 150 190 1.49|pine 450 190 1.48|violet 150 520 1.55|rust 450 520 1.51|rock 300 650 1.25|sand 300 95 1.13|sun 300 359 1.38|tree 152 501 .84|ice 150 169 .73|fire 448 501 .7|sun 300 77 .54|rock 448 163 .42','The Shadowlands 280 431'],
 di:['dragonflight','165070','ffbf86',[
 'rust 285,184 376,122 480,166 455,266 409,309 312,319 249,264',
 'pine 90,262 193,201 271,244 341,314 302,423 190,398 108,336',
 'snow 91,428 188,375 275,411 338,492 235,601 163,569 116,504',
 'rock 297,370 392,294 468,352 455,462 491,546 371,609 283,496'],
 'pine 90 110 1|rock 490 109 .72|tree 90 89 .73|ice 219 538 1.35|ice 376 432 1.13|fire 370 196 .97|tree 170 337 .77|swirl 300 390 .86|ship 140 648 .77','Dragon Isles 278 68'],
 ka:['tww','423350','ffd584',[
 'pine 316,142 370,105 430,68 515,91 552,149 340,152',
 'rock 182,248 262,175 411,214 503,181 543,276 425,329 274,304',
 'sand 59,409 172,329 274,371 381,339 436,424 350,495 171,507 87,466',
 'violet 53,589 174,519 290,530 397,498 498,559 453,666 306,699 197,671 121,702'],
 'sand 76 121 .72|pine 501 430 .93|ice 418 128 .77|fire 314 239 .86|gem 257 381 .83|swirl 283 633 .9|tree 173 432 .78','Khaz Algar 272 48|The Depths 272 732'],
 qt:['midnight','41295a','ffca74',[
 'sand 67,272 160,204 238,238 312,165 441,207 515,279 484,398 393,479 293,447 198,490 78,415 100,351',
 'violet 69,375 159,335 308,394 264,471 174,488 89,443',
 'pine 354,315 475,276 507,372 451,453 364,406',
 'pine 61,574 158,538 274,578 247,651 94,649'],
 'sand 313 108 1.12|sun 313 90 .67|tree 219 267 1.01|tree 448 350 .8|pine 528 486 .45|tree 167 580 .77|swirl 460 595 1.48','Quel’Thalas 272 514|Below 166 680|Beyond 452 680']
};
function drawPlate(key){
 const [cover,water,tint,shapes,marks,labels]=plates[key], gold='#'+tint, ink='#091525';
 let seed=123;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 const colors={foam:'#427571',pine:'#316653',sand:'#aa7341',rust:'#954632',snow:'#4d85a8',violet:'#674984',rock:'#47506b'};
 const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const p=(d,c=ink)=>`<path d="${d}" fill="${c}"/>`;
 const l=(d,c,w=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
 const ring=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}"/>`;
 const place=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
 const sea=`<defs><radialGradient id="tide"><stop stop-color="#${water}"/><stop offset="1" stop-color="#091525"/></radialGradient></defs><rect width="560" height="760" fill="url(#tide)"/>`+
 rep(480,()=>place(rand()*560,rand()*760,rand()+.25,rand()<.52?l('M-6 0L0 -2L6 0','#a2e3ff31'):p('M-1 0L0 -2L1 0L0 2Z',gold+'ab')))+
 rep(5,i=>ring(280,380,104+i*69,gold+'14'));
 function coast(type,points){
  const vertices=[];
  points.forEach(([x,y],i)=>{
   const [u,v]=points[(i+1)%points.length],n=Math.ceil(Math.hypot(u-x,v-y)/16);
   vertices.push([x,y]);
   for(let j=1;j<n;j++)vertices.push([Math.round(x+(u-x)*j/n+rand()*12-6),Math.round(y+(v-y)*j/n+rand()*12-6)]);
  });
  const d='M'+vertices.join('L')+'Z';
  const center=[0,1].map(k=>Math.round(points.reduce((sum,a)=>sum+a[k],0)/points.length));
  return l(d,'#7fd8e21b',18)+l(d,'#90e5ff29',8)+p(d,colors[type])+
   points.map((a,i)=>p('M'+a+'L'+points[(i+1)%points.length]+'L'+center+'Z',i%2?'#ffffff0d':'#08112822')).join('')+
   vertices.map((a,i)=>p('M'+a+'L'+vertices[(i+1)%vertices.length]+'L'+a.map((v,k)=>Math.round(v*.84+center[k]*.16))+'Z',i%3?'#101e342f':'#ffe3a82b')).join('')+l(d,gold+'ba',1.45);
 }
 const icons={
 ice:rep(3,i=>place(i*27-27,0,i===1?1:.63,p('M-36 13L0 -46L35 13Z')+p('M0 -46L22 11L-6 6Z','#436887')+p('M-18 -16L0 -46L16 -19L4 -25L-3 -17L-8 -24Z','#d4f7ff'))),
 tree:rep(9,i=>place(i%3*25-27+i%2*6,Math.floor(i/3)*15-18,.72+i%4*.11,p('M-3 6V-6H-16L-8 -19H-13L0 -41L14 -19H8L17 -6H3V6Z')+p('M0 -41L-12 -20L-5 -21L-13 -9L0 -14Z','#82cda0'))),
 fire:p('M-52 16L-23 -7L-12 -26H13L29 -5L52 16Z')+p('M-28 9L-11 -26H13L26 9L5 -18L-4 3L-9 -14Z','#ff9e43')+p('M0 -30Q-21 -48 4 -68L2 -51L13 -56Z','#ffc95a'),
 gate:p('M-40 8L-35 -43L-43 -59L0 -50L43 -59L35 -43L40 8Z')+p('M-22 5V-39H22V5Z','#8dde57')+rep(5,i=>ring(0,-17,i*3,'#173d2e90'))+p('M-13 -53L0 -46L13 -53L4 -36H-4Z',gold),
 sun:rep(12,i=>`<g transform="rotate(${i*30})">${p('M-5 -25L0 -45L5 -25Z',gold)}</g>`)+ring(0,0,24,gold)+p('M0 -22L15 0L0 22L-15 0Z',gold),
 gem:p('M-22 -13L2 -48L24 -10L0 36Z',gold)+p('M2 -48L8 -10L0 36L24 -10Z','#fff7cc'),
 planet:'<circle r="49" fill="#365535" stroke="#adeb76"/>'+l('M-33 -36L-7 -16L-25 5L8 16L3 45M41 -22L16 4L46 0','#acff5c',4),
 swirl:rep(7,i=>`<g transform="rotate(${i*51.43})">${p('M0 0Q-39 -11 -19 -54Q-45 -16 0 0',gold)}</g>`)+ring(0,0,43,gold+'6e'),
 ship:p('M-45 -3L-27 12H25L44 -8L21 -3Z')+l('M0 0V-63M-24 0V-46',ink,3)+p('M-17 -53Q-9 -31 -18 -14Q8 -21 21 -10Q29 -36 15 -53ZM-37 -38L-34 -12L-21 -14V-38Z',gold)+p('M0 -64L25 -59L0 -55Z','#ff8465')
 };
 const landmarks=marks.split('|').map(m=>{
  const [type,x,y,s]=m.split(' ');
  return place(x,y,s,icons[type]||coast(type,[[0,-46],[32,-31],[47,7],[20,42],[-21,39],[-45,11],[-33,-28]]));
 }).join('');
 const links=key==='sl'?l('M300 95V650M150 190L300 360L450 190M150 520L300 360L450 520',gold+'70',2):key==='ek'?l('M314 291V350M325 291V350',gold,3):'';
 const names=labels.split('|').map(str=>{
  const words=str.split(' '),y=words.pop(),x=words.pop();
  return `<text x="${x}" y="${y}" fill="${gold}" font-size="14" font-family="Georgia" letter-spacing="3" text-anchor="middle" stroke="${ink}" stroke-width="3" paint-order="stroke">${words.join(' ').toUpperCase()}</text>`
 }).join('');
 const elvenSites=key==='qt'?'<g fill="#fff1bd" font-family="Georgia" font-size="15" stroke="#091525" stroke-width="3" paint-order="stroke"><circle cx="300" cy="200" r="4"/><text x="311" y="205">Silvermoon</text><circle cx="315" cy="125" r="4"/><text x="326" y="130">Quel’Danas</text></g>':'';
 return sea+links+shapes.map(str=>{const [type,...pts]=str.split(' ');return coast(type,pts.map(a=>a.split(',').map(Number)))}).join('')+landmarks+names+elvenSites;
}

