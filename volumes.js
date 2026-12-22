// Miniature landscapes, drawn in a common 400 × 160 frame.
function volumeArt(id) {
 const ink='#0a1321', shade='#192335', light='#fff1bc';
 const path=(d,f=ink)=>`<path d="${d}" fill="${f}"/>`;
 const line=(d,f,w=1)=>`<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
 const orb=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
 const at=(x,y,s,art)=>`<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 const mirror=art=>art+'<g transform="translate(400 0) scale(-1 1)">'+art+'</g>';
 const palette={
 age1:'101334 547cca 99ffff',age2:'103330 eaa84e 78f5a1',age3:'211744 c353ae 86ffff',age4:'41213a ffbd66 fff292',age5:'212d1b a7b341 aaff50',
 first:'381624 ed6f39 ffca55',second:'132447 669bc5 f4dc92',draenor:'261240 b36dcd 9bff83',third:'243344 859958 afffea',throne:'171f48 608ae1 99edff',fk:'211934 736487 b4fb66',
 wow:'41222a f7ab47 ffd476',forever:'28345d 76c8d8 fff4ae',outland:'441c35 cc6531 85ff38',wrath:'121c35 387396 69edff',cata:'370d20 e14d1f ffbe37',mists:'174446 99cbb2 ffc178',wod:'361825 ad492f ff8e36',legion:'172322 608035 a3ff40',bfa:'41122f eb4b19 ffcb48',shadowlands:'282336 937568 ffd59a',dragonflight:'264463 80c4db ffaf55',tww:'201a40 a86571 ffe47f',midnight:'200d3a 823c91 ffd881','last-titan':'10263b 488997 ffd066'
 };
 const [night,haze,glow]=palette[id].split(' ').map(v=>'#'+v);
 const tower=path('M-13 0L-10 -52H-14L-9 -58L0 -94L9 -58L14 -52H10L13 0Z')+path('M-10 -52L0 -94V-52Z',shade)+path('M-3 -32V-45L0 -49L3 -45V-32Z',glow);
 const city=repeat(9,i=>at(104+i*24,137,.32+(i*7%5)*.11,tower));
 const ice=path('M-17 0L-10 -60L1 -93L15 -40L17 0Z',shade)+path('M-10 -60L1 -93L-4 -21L-17 0Z',glow);
 const tree=path('M-54 0Q-8 -8 -15 -45L-61 -77L-21 -63L-34 -99L1 -66L33 -104L16 -61L73 -91L18 -39Q9 -12 54 0Z')+
 repeat(36,i=>orb(Math.cos(i*2.4)*Math.sqrt(i)*13,-93+Math.sin(i*2.4)*Math.sqrt(i)*4,12+i%7,i%3?ink:shade));
 const fire=repeat(40,i=>at(114+i*4.4,109+12*Math.sin(i),.3+(i*7%13)/18,path('M-8 0Q-16 -23 3 -48Q-1 -29 8 -24L11 -36Q26 -12 8 0Z',i%3?glow:'#ff5421')));
 const ship=path('M-65 -26L-38 0H43L68 -34L30 -20H-39Z')+line('M0 -16V-105M-36 -18V-79',ink,3)+path('M-28 -93Q-13 -75 -29 -42Q6 -50 31 -40Q40 -65 24 -93ZM-57 -70Q-45 -48 -59 -33L-34 -36V-70Z',light)+path('M0 -105L39 -99L0 -94ZM0 -81L8 -66L0 -56L-8 -66Z','#23498a');
 const dragon=path('M-106 -4Q-35 1 -21 -16L-69 -62Q-30 -57 -5 -33L18 -76L84 -84L42 -69L33 -40L23 -45L17 -21L38 -24L56 -42L53 -31L72 -33L85 -22L58 -20Q32 5 0 -6L-14 8L-11 -5Q-58 9 -106 -4Z')+path('M-3 -17L22 -72L69 -81L23 -63Z',glow)+orb(67,-28,1.5,glow);
 const well=repeat(11,i=>line(`M${176+i*5} 123 Q200 79 ${184+i*3} 33`,glow+'88',2))+path('M135 111H265L244 127H156Z')+line('M140 112H260',light,3);
 const portal=mirror(path('M200 25H126L108 12L119 48H130L119 134H200V126H153V48H200Z')+path('M122 120L129 73L121 60L139 42L156 61L149 78L157 120Z',shade)+path('M130 63L139 49L148 63L139 72Z')+path('M137 76H141L139 117Z',light)+line('M130 80H148M135 61H143',glow,2))+
 path('M163 12L190 26L200 20L210 26L237 12L213 39L205 54H195L187 39Z','#96846c')+path('M188 32L199 37L193 40ZM212 32L201 37L207 40Z')+
 repeat(18,i=>orb(200,88,43-i*2.3,i%2?glow+'25':night+'21'))+repeat(6,i=>line(`M${151-i*6} ${127+i*4}h${98+i*12}`,shade,3));
 const island=path('M-60 0H60L32 16L21 13L4 42L-16 20L-35 23Z')+path('M-60 0H2L-15 18Z',shade);
 const ring=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${glow}" stroke-width="1.5"/>`;
 const arch=mirror(path('M106 137L139 55L126 47L170 14L155 43L167 54L139 133Z')+line('M127 127L151 58L146 48',glow,2));
 const art={
 age1:()=>orb(200,80,61,glow)+orb(200,81,59,'#335989')+path('M151 51L174 33L204 43L191 55L211 69L186 88L182 121L163 91L171 68ZM241 45L254 78L235 95L221 76Z','#70a39d')+line('M98 92Q92 142 252 81Q345 41 276 49',light,2)+ring(200,80,68),
 age2:()=>repeat(7,i=>path(`M${106+i*11} ${132-i*11}h${188-i*22}v-10h-${188-i*22}Z`,i%2?ink:shade))+path('M174 58V35L163 23L187 32H213L237 23L226 35V58Z')+path('M184 132L196 48H204L216 132Z',glow)+mirror(at(95,134,.56,tower)),
 age3:()=>city+mirror(at(128,130,1.13,tower))+ring(200,65,41)+orb(200,65,30,night)+well,
 age4:()=>city+mirror(at(147,131,.91,tower))+at(200,132,1.31,tower)+path('M200 10Q239 21 256 8L247 24L260 31L200 25Z','#ad3133'),
 age5:()=>mirror(path('M93 131L118 66L102 26L153 74L157 112Z'))+path('M133 71H267L241 112H159Z')+path('M181 112H219L242 135H158Z')+line('M134 72H266',glow,6)+repeat(18,i=>orb(150+i*6,63-i*31%49,1+i%3,glow)),
 first:()=>fire+city+mirror(at(149,133,.78,tower))+path('M139 135V86H261V135H227V112Q200 73 173 112V135Z')+line('M151 88V57L170 60V91L161 98Z','#5081e3',5),
 second:()=>at(93,124,.51,ship)+at(305,127,.68,ship)+at(193,133,1.13,ship)+repeat(8,i=>line(`M${65+i*37} ${135+i%3*4}h28`,light)),
 draenor:()=>repeat(8,i=>at(65+i*40,50+i*29%64,.22+i%3*.13,island))+line('M212 0L188 41L211 52L176 87L216 79L189 146',glow,5)+mirror(at(139,89,.63,island)),
 third:()=>at(200,138,.92,tree)+repeat(24,i=>orb(200+109*Math.cos(i*2.3),80+49*Math.sin(i*2.3),2,glow)),
 throne:()=>mirror(repeat(4,i=>at(103+24*i,134,.47+i*.21,ice)))+path('M160 134L179 94L169 29L190 53L200 13L210 53L231 29L221 94L240 134Z')+line('M200 54V117M185 70H215',glow,3),
 fk:()=>city+at(196,134,1.18,tower)+repeat(7,i=>at(89+i*36,141,.6+i%3*.18,path('M-14 0L-11 -34Q0 -53 11 -34L14 0Z')+line('M0 -32V-10M-7 -26H7',glow))),
 wow:()=>mirror(path('M32 138L95 120L145 66L156 68L182 30H200V136Z'))+path('M173 38H227L209 46L220 66L198 85L212 106L187 136H157L201 103L188 84L208 65Z',glow)+at(229,77,.67,dragon),
 forever:()=>at(200,90,1,island)+at(200,90,.85,tower)+mirror(at(102,74,.4,island))+ring(200,73,65)+repeat(12,i=>orb(200+59*Math.cos(i*.524),73+59*Math.sin(i*.524),2,light)),
 outland:()=>portal,
 wrath:()=>mirror(repeat(4,i=>at(95+i*25,135,.54+i*.12,tower)))+at(200,135,1.41,tower)+mirror(path('M132 137L135 75L169 101L183 55L200 89V137Z'))+path('M191 137V105L200 87L209 105V137Z',glow),
 cata:()=>fire+at(214,102,1.08,dragon)+path('M25 144L127 95L211 135L297 94L382 147Z'),
 mists:()=>repeat(4,i=>at(200,132-25*i,1-i*.14,path('M-34 0V-21L-65 -32Q-35 -28 0 -49Q35 -28 65 -32L34 -21V0Z')+line('M-21 -15H21',glow,6)))+mirror(repeat(5,i=>line(`M${65+i*8} 145l${i*8-22} -130`,ink,4)+path(`M${65+i*8} 85l36 -28l-31 13Z`))),
 wod:()=>portal+mirror(path('M79 133L100 50L113 87L134 64L125 109L153 101L152 134Z')+line('M99 100L116 121M106 100L123 121',glow,3)),
 legion:()=>orb(200,66,55,'#30472b')+line('M157 31L183 53L165 63L209 76L199 111M242 34L222 68L254 57',glow,4)+arch+at(200,138,1.14,tower)+mirror(at(96,65,.32,island)),
 bfa:()=>fire+at(200,138,.93,tree)+repeat(44,i=>at(128+i*3.4,50+13*Math.sin(i),.3+i%4*.09,path('M-9 0L-2 -37L2 -15L9 -21L6 0Z',i%2?glow:'#ff5419'))),
 shadowlands:()=>mirror(repeat(5,i=>at(92+i*23,133,.4+i*.1,tower)))+line('M17 16L114 39L101 61L200 78L292 43L274 21L376 4M200 78L160 29L171 0M200 78L225 24L260 0',glow,3)+at(200,136,.95,tower)+`<g transform="translate(200 0) rotate(180) scale(.67)">${tower}</g>`,
 dragonflight:()=>city+at(218,102,1.15,dragon)+at(107,62,.37,dragon)+at(308,52,.28,dragon),
 tww:()=>mirror(path('M0 0H182L167 14L160 62L139 26L114 70L99 41L74 109L0 137Z'))+city+path('M182 48L208 7L220 46L197 101Z',glow)+path('M208 7L206 55L197 101L220 46Z',light)+line('M200 90V136',glow,3),
 midnight:()=>orb(200,54,41,glow)+orb(200,51,40,night)+city+well+mirror(at(131,132,1.14,tower)),
 'last-titan':()=>arch+ring(200,74,57)+ring(200,74,48)+path('M200 13L231 74L200 136L169 74Z',shade)+path('M200 31L217 74L200 115L183 74Z',glow)+path('M200 51L207 74L200 98L193 74Z')
 };
 const key='sky-'+id;
 return `<svg class="scene" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><radialGradient id="${key}" cx=".5" cy=".7" r=".65"><stop stop-color="${glow}"/><stop offset=".44" stop-color="${haze}"/><stop offset="1" stop-color="${night}"/></radialGradient></defs>
 <rect width="400" height="160" fill="url(#${key})"/>
 ${repeat(95,i=>orb(i*137%400,i*i*23%123,.35+i%4*.23,light+'95'))}
 ${ring(200,91,78).replace(glow,glow+'50')}
 ${path('M0 38L38 78L68 57L105 94L137 84L210 121L280 89L309 99L367 48L400 75V160H0Z',night+'98')}
 ${art[id]()}
 ${path('M0 90L38 119L59 109L91 133L169 135L209 144L308 128L345 107L367 115L400 84V160H0Z',ink)}
 ${repeat(38,i=>orb(i*71%400,90+i*i%65,.6+i%3*.38,glow+'bc'))}
 </svg>`;
}

