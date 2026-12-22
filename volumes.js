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
 age2:()=>repeat(7,i=>path(`M${106+i*11} ${132-i*11}h${188-i*22}v-10h-${188-i*22}Z`,i%2?ink:shade))+path('M174 58V35L163 23L187 32H213L237 23L226 35V58Z')+path('M184 132L196 48H204L216 132Z',glow)+mirror(path('M52 136Q74 85 60 59L72 82Q84 47 121 62Q97 65 78 87Q98 74 119 89L80 93L65 139Z')+path('M72 85Q50 42 21 63L45 66L41 71Z')+line('M154 121L181 69',haze,2)),
 age3:()=>orb(200,40,25,light)+orb(210,30,25,'#703879')+mirror(path('M74 139L83 72Q88 29 148 24L120 38L127 43Q97 49 103 85L112 139Z')+line('M94 118L93 66L107 46',glow,2))+path('M74 115Q200 82 326 115L296 137H110Z',night)+repeat(6,i=>`<ellipse cx="200" cy="114" rx="${103-i*15}" ry="${17-i*2.7}" stroke="${i%2?light:glow}" fill="none"/>`)+path('M195 114Q252 92 197 72Q226 91 175 103Q198 93 183 82Q235 91 195 114Z',glow),
 age4:()=>orb(237,67,48,light)+path('M97 102Q185 121 304 91L273 120L165 134L120 124Z')+line('M112 108Q200 133 290 101',glow,3)+line('M192 116V14M139 111V49',ink,4)+path('M195 16Q218 51 272 82Q233 76 189 104Q213 55 195 16ZM143 44L180 95L121 98Q149 78 143 44Z','#a92236')+path('M208 52L224 62L228 52L232 62L248 58L231 73L225 86L221 72Z',glow)+repeat(8,i=>line(`M${73+i*32} ${134+i%3*3}h24`,light)),
 age5:()=>mirror(path('M93 131L118 66L102 26L153 74L157 112Z'))+path('M133 71H267L241 112H159Z')+path('M181 112H219L242 135H158Z')+line('M134 72H266',glow,6)+repeat(18,i=>orb(150+i*6,63-i*31%49,1+i%3,glow)),
 first:()=>fire+path('M120 32L200 12L280 32L268 96L200 139L132 96Z',ink)+path('M130 38L200 21L270 38L260 91L200 130L140 91Z','#244f93')+mirror(path('M200 25L166 49L171 85L187 97L180 73L200 80Z',glow)+path('M176 52L195 58L191 66Z'))+line('M125 131L259 23',ink,10)+path('M144 107L246 14L267 10L260 30Z','#d4e4ee')+line('M122 88L159 126',glow,6)+line('M270 131L131 15',ink,12)+path('M110 33L156 9Q145 43 182 54L129 81Q144 47 110 33Z',shade)+path('M129 81L182 54L172 47L136 65Z','#becad1'),
 second:()=>at(93,124,.51,ship)+at(305,127,.68,ship)+at(193,133,1.13,ship)+repeat(8,i=>line(`M${65+i*37} ${135+i%3*4}h28`,light)),
 draenor:()=>repeat(8,i=>at(65+i*40,50+i*29%64,.22+i%3*.13,island))+line('M212 0L188 41L211 52L176 87L216 79L189 146',glow,5)+mirror(at(139,89,.63,island)),
 third:()=>at(200,138,.92,tree)+repeat(24,i=>orb(200+109*Math.cos(i*2.3),80+49*Math.sin(i*2.3),2,glow)),
 throne:()=>mirror(path('M38 138L108 83L137 97L180 102L200 137Z','#486099')+path('M83 103L108 83L137 97L110 94Z',light))+repeat(5,i=>line(`M${145-i*11} ${115+i*6}h${110+i*22}`,shade,5))+path('M193 55H207V113L200 133L193 113Z',ink)+path('M200 63L205 66L200 125L196 113Z',glow)+line('M200 21V56',ink,9)+orb(200,20,8,shade)+mirror(path('M200 44L169 50L148 34L156 57L181 61L200 75Z')+path('M200 47L180 51L194 58L200 68Z','#86abc9'))+orb(200,55,5,glow),
 fk:()=>orb(201,67,50,glow)+mirror(repeat(3,i=>at(70+i*30,140,.66+i*.24,path('M-14 0L-11 -34Q0 -53 11 -34L14 0Z')+line('M0 -32V-10M-7 -26H7',glow))))+path('M176 141L187 97L157 72L154 51L164 58L170 70L185 73L174 44L178 26L185 22L182 45L197 67L195 31L204 14L214 15L205 34L208 69L222 41L239 34L244 41L230 47L221 75L245 59L255 65L237 72L218 99L216 141Z')+line('M181 108L217 116M181 114L215 123','#9651ab',5)+path('M182 109L139 123L162 122L138 140L190 117Z','#673b97'),
 wow:()=>mirror(path('M32 138L95 120L145 66L156 68L182 30H200V136Z'))+path('M173 38H227L209 46L220 66L198 85L212 106L187 136H157L201 103L188 84L208 65Z',glow)+at(229,77,.67,dragon),
 forever:()=>mirror(at(98,86,.52,island))+ring(200,73,65)+repeat(12,i=>orb(200+59*Math.cos(i*.524),73+59*Math.sin(i*.524),2,light))+mirror(path('M200 17H148L154 28H160V119H147V129H200V118H168V29H200Z')+line('M172 30Q172 60 198 73Q172 86 172 117',light,3))+path('M178 45H222L202 72H198ZM174 116L200 94L226 116Z',glow)+line('M200 69V108',light,2),
 outland:()=>portal,
 wrath:()=>mirror(path('M200 9L179 43L131 17L146 67L134 88L153 83L146 139L184 115L200 139Z')+path('M200 14L190 51L153 40L182 69L200 82Z','#567492')+path('M132 20L164 66L152 112L147 137L146 78Z','#95b6ca')+path('M156 68L195 81L183 91L165 86Z',glow)+path('M162 72L189 82L171 81Z',light)+path('M191 98L173 114L188 91L190 121Z','#7796b5')+line('M200 37L189 55L200 73',light,2))+path('M200 39L210 55L200 70L190 55Z',glow),
 cata:()=>fire+at(214,102,1.08,dragon)+path('M25 144L127 95L211 135L297 94L382 147Z'),
 mists:()=>repeat(4,i=>at(200,132-25*i,1-i*.14,path('M-34 0V-21L-65 -32Q-35 -28 0 -49Q35 -28 65 -32L34 -21V0Z')+line('M-21 -15H21',glow,6)))+mirror(repeat(5,i=>line(`M${65+i*8} 145l${i*8-22} -130`,ink,4)+path(`M${65+i*8} 85l36 -28l-31 13Z`))),
 wod:()=>portal+mirror(path('M79 133L100 50L113 87L134 64L125 109L153 101L152 134Z')+line('M99 100L116 121M106 100L123 121',glow,3)),
 legion:()=>orb(200,66,55,'#30472b')+line('M157 31L183 53L165 63L209 76L199 111M242 34L222 68L254 57',glow,4)+mirror(path('M115 13Q85 79 183 49L192 69L246 115L271 104L255 133L224 137L217 109L163 73Q85 109 115 13Z')+path('M110 38Q105 80 171 60Q107 96 110 38ZM171 66L189 72L242 123Z',glow)+orb(171,65,6,light)),
 bfa:()=>fire+at(200,138,.93,tree)+repeat(44,i=>at(128+i*3.4,50+13*Math.sin(i),.3+i%4*.09,path('M-9 0L-2 -37L2 -15L9 -21L6 0Z',i%2?glow:'#ff5419'))),
 shadowlands:()=>line('M17 16L114 39L101 61L200 78L292 43L274 21L376 4M200 78L160 29L171 0M200 78L225 24L260 0',glow,3)+mirror(path('M200 85Q171 25 86 19L110 51L151 67L105 56L136 84L170 94L132 91L181 118L200 133Z')+path('M101 26Q162 39 186 78L153 52L115 45ZM133 70L175 85L152 82Z',haze))+ring(200,42,19)+orb(200,67,10,ink)+path('M176 138L191 78H209L224 138Z')+path('M200 80L207 99L200 128L193 99Z',glow),
 dragonflight:()=>mirror(path('M0 119L63 81L102 117L146 90L191 137H0Z','#365d71')+path('M40 95L63 81L88 104L66 95L62 99L55 91Z',light))+at(218,102,1.15,dragon)+at(107,62,.37,dragon)+at(308,52,.28,dragon),
 tww:()=>mirror(path('M0 0H182L167 14L160 62L139 26L114 70L99 41L74 109L0 137Z')+path('M0 111Q90 93 192 137H0Z','#b4763f')+repeat(18,i=>line(`M${75+i*6} 135l-5 -${i*13%25+6}`,glow,2)))+path('M174 42L208 7L227 46L197 111Z',glow)+path('M208 7L206 55L197 111L227 46Z',light)+line('M200 99V136',glow,3),
 midnight:()=>orb(200,54,41,glow)+orb(200,51,40,night)+mirror(path('M200 125Q120 129 90 40L138 78L130 52L181 107L200 90Z',glow)+path('M111 67L170 111L133 94Z','#bd423f')+line('M20 26Q84 10 119 64Q78 5 152 6','#ac70e1',4))+well+path('M200 99L210 116L200 133L190 116Z','#e4335d'),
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

