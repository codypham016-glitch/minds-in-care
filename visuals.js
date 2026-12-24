/* Icons and moving pictures, all drawn from the logo's shapes (brain, heart, hand).
   Use an icon:  <i class="ic" data-ic="pin"></i>      Use a picture:  <div class="art" data-scene="map"></div>
   Motion only runs when <html> has the class "mo". Without it every picture shows its finished state. */
const heart=(x,y,s,f)=>`<use href="#a-heart" x="${x}" y="${y}" width="${s}" height="${s}" fill="${f}"/>`;
const hand=(x,y,w,f)=>`<use href="#a-hand" x="${x}" y="${y}" width="${w}" height="${w*.323}" fill="${f}"/>`;
const brain=(x,y,w,a,b)=>`<use href="#a-brain" x="${x}" y="${y}" width="${w}" height="${w*.797}" style="--b1:${a};--b2:${b}"/>`;
const part=(c,i,s)=>`<g class="${c}" style="--i:${i}">${s}</g>`;

const ICONS={
tick:`<path d="M10 25l10 10 19-22"/>`,
walk:`<circle cx="27" cy="8" r="4"/><path d="M26 16l-5 13 8 5 2 10M21 29l-3 7-7 6M25 17l-10 4-3 7M27 18l5 7 7 1"/>`,
pulse:`<path d="M4 26h9l5-14 9 26 6-18 3 6h8"/>`,
bolt:`<path d="M28 4L10 27h12l-3 17 19-24H26z"/>`,
nerve:`<circle cx="15" cy="15" r="7"/><path d="M20 20l12 12M10 9L6 4M9 18l-5 3M20 10l4-5M32 32l9-1M32 32l1 9M32 32l8 8"/>`,
ribbon:`<path d="M15 43l16-26c3-5 0-12-7-12s-10 7-7 12l16 26"/>`,
chat:`<path d="M7 9h34v24H22l-9 8v-8H7zM16 18h16M16 25h9"/>`,
mail:`<rect x="5" y="11" width="38" height="27" rx="4"/><path d="M6 14l18 14 18-14"/>`,
brain:brain(3,7,42,"#8a73c8","#fff"),
care:heart(14,3,22,"#c583c4")+hand(3,28,42,"#5f489f"),
coin:`<circle cx="24" cy="24" r="17"/><path d="M29.500 18c-2-3.500-10-3.500-10.500 1s10.500 4 10.500 8.500-9 4.500-11.500 1M24 12.500v23"/>`,
pin:`<path d="M24 43C13 30 9 25 9 18a15 15 0 0 1 30 0c0 7-4 12-15 25z"/><circle cx="24" cy="18" r="5"/>`,
people:`<circle cx="17" cy="16" r="6"/><circle cx="33" cy="18" r="5"/><path d="M6 39c0-8 5-12 11-12s11 4 11 12M31 28c6 0 11 3 11 11"/>`,
bulb:`<path d="M17 32c-5-4-7-8-7-13a14 14 0 0 1 28 0c0 5-2 9-7 13v4H17zM19 42h10"/>`,
book:`<path d="M24 12c-5-4-11-4-18-3v27c7-1 13-1 18 3 5-4 11-4 18-3V9c-7-1-13-1-18 3zM24 12v27"/>`,
box:`<path d="M6 16l18-8 18 8v18l-18 8-18-8zM6 16l18 8 18-8M24 24v18"/>`,
truck:`<path d="M4 12h24v22H4zM28 20h8l8 8v6H28z"/><circle cx="13" cy="36" r="4" fill="#fff"/><circle cx="35" cy="36" r="4" fill="#fff"/>`,
list:`<rect x="10" y="9" width="28" height="34" rx="4"/><path d="M18 5h12v8H18zM17 23h14M17 32h9"/>`,
bag:`<path d="M9 17h30l-2 25H11zM17 22v-7a7 7 0 0 1 14 0v7"/>`,
lens:`<circle cx="21" cy="21" r="13"/><path d="M31 31l11 11"/>`,
award:`<circle cx="24" cy="18" r="12"/><path d="M17 28l-4 15 11-6 11 6-4-15"/>`,
link:`<circle cx="17" cy="24" r="12"/><circle cx="31" cy="24" r="12"/>`,
pill:`<g transform="rotate(-45 24 24)"><rect x="6" y="15" width="36" height="18" rx="9"/><path d="M24 15v18"/></g>`,
bus:`<rect x="7" y="8" width="34" height="28" rx="5"/><path d="M7 24h34"/><circle cx="15" cy="37" r="4" fill="#fff"/><circle cx="33" cy="37" r="4" fill="#fff"/>`,
bowl:`<path d="M6 24h36c0 10-7 17-18 17S6 34 6 24zM17 17c-4-4 3-5 0-10M28 17c-4-4 3-5 0-10"/>`,
moon:`<path d="M39 29A16.500 16.500 0 1 1 20 8a13.500 13.500 0 0 0 19 21z"/>`,
access:`<circle cx="20" cy="8" r="4"/><path d="M20 15v14h11l6 11M20 21h9M14 23a11 11 0 1 0 14 14"/>`,
house:`<path d="M6 23L24 8l18 15M11 20v21h26V20M20 41V29h8v12"/>`,
shield:`<path d="M24 5l16 6v11c0 11-7 17-16 21-9-4-16-10-16-21V11zM17 23l5 5 10-10"/>`,
clock:`<circle cx="24" cy="24" r="18"/><path d="M24 13v11l8 5"/>`,
cup:`<path d="M9 18h25v13a10 10 0 0 1-10 10h-5A10 10 0 0 1 9 31zM34 21h3a6 6 0 0 1 0 12h-3M17 12c-3-3 3-4 0-8M26 12c-3-3 3-4 0-8"/>`,
tag:`<path d="M6 8h16l20 20-15 15L6 23z"/><circle cx="15" cy="17" r="3"/><path d="M22 31l9-9"/>`,
card:`<rect x="5" y="10" width="38" height="28" rx="5"/><path d="M5 19h38M12 30h8"/><path d="M32 34c-4-3-5-4-5-6 0-3 4-3 5 0 1-3 5-3 5 0 0 2-1 3-5 6z"/>`,
leaf:`<path d="M8 40C6 20 16 8 41 7c1 24-10 35-28 30M8 43c4-12 11-19 21-24"/>`,
ticket:`<path d="M5 14h38v7a4 4 0 0 0 0 8v6H5v-6a4 4 0 0 0 0-8zM30 14v4M30 23v4M30 31v4"/>`,
tree:`<path d="M24 44V26M24 34l7-6M24 5c9 0 15 6 15 14s-6 13-15 13S9 27 9 19 15 5 24 5z"/>`,
phone:`<rect x="13" y="4" width="22" height="40" rx="5"/><path d="M21 37h6"/>`,
flower:`<circle cx="24" cy="16" r="4"/><path d="M24 12c-5-9 5-9 0 0M28 16c9-5 9 5 0 0M24 20c5 9-5 9 0 0M20 16c-9 5-9-5 0 0M24 27v17M24 40c-7 0-10-4-10-8 6 0 10 3 10 8z"/>`,
shirt:`<path d="M17 6l-12 7 4 10 5-2v21h20V21l5 2 4-10-12-7c-2 5-12 5-14 0z"/>`,
drop:`<path d="M24 5c9 12 14 18 14 25a14 14 0 0 1-28 0c0-7 5-13 14-25zM17 31c0 4 3 7 7 7"/>`,
bed:`<path d="M5 10v30M5 33h38v7M43 33v-6a7 7 0 0 0-7-7H20v13"/><circle cx="12" cy="25" r="4"/>`,
spray:`<path d="M15 20h14l3 7v15H12V27zM18 20v-6h9v6M18 14V7h13l4 5M38 6h3M39 12h3M19 32h6"/>`,
hand:`<path d="M15 26V12a3 3 0 0 1 6 0v10V8a3 3 0 0 1 6 0v14V11a3 3 0 0 1 6 0v14-7a3 3 0 0 1 6 0v11c0 9-6 15-14 15-7 0-10-3-13-8l-6-10c-1-3 3-5 5-3z"/>`,
office:`<rect x="10" y="6" width="28" height="36" rx="3"/><path d="M18 15h3M27 15h3M18 23h3M27 23h3M20 42v-9h8v9"/>`};
const flat=n=>`<svg class="gl pi" viewBox="0 0 48 48" aria-hidden="true">${ICONS[n]}</svg>`;
const ringed=n=>`<svg viewBox="0 0 96 96" aria-hidden="true"><circle class="disc" cx="48" cy="48" r="34"/><g class="ring"><circle cx="48" cy="48" r="43" pathLength="100" stroke-dasharray="80 20" transform="rotate(-72 48 48)"/>${heart(40.500,-2,15,"#c583c4")}</g><svg class="gl" x="26" y="26" width="44" height="44" viewBox="0 0 48 48">${ICONS[n]}</svg></svg>`;

const rise=s=>`<g clip-path="url(#boxtop)">${s}</g>`;
const boxBack={care:`<ellipse cx="214" cy="232" rx="150" ry="12" fill="#cbb5e8"/>`,family:`<ellipse cx="210" cy="232" rx="150" ry="12" fill="#ddb5df"/>`};
const pin=(x,y,f,i)=>`<g transform="translate(${x} ${y})">${part("drop",i,`<path d="M0 0c-21-27-29-37-29-52a29 29 0 1 1 58 0c0 15-8 25-29 52z" fill="${f}"/>${heart(-14,-66,28,"#fff")}`)}</g>`;
const coin=(x,y,i)=>part("drop",i,`<circle cx="${x}" cy="${y}" r="31" fill="#d6a9dc"/><circle cx="${x}" cy="${y}" r="24" fill="#f0d5f1"/>${heart(x-14,y-14,28,"#8a73c8")}`);
const row=(y,f,i)=>part("slide",i,`<rect x="44" y="${y}" width="236" height="56" rx="14" fill="${f}"/><circle cx="74" cy="${y+28}" r="14" fill="#8a73c8"/><path d="M102 ${y+21}h140M102 ${y+37}h92" stroke="#8a73c8" stroke-width="7" stroke-linecap="round" opacity=".55"/>`);
const node=(x,y,i)=>part("pop",i,`<circle cx="${x}" cy="${y}" r="13" fill="#e9c8ee"/><circle cx="${x}" cy="${y}" r="5" fill="#5f489f"/>`);
const card=(x,y,r,f,i,from)=>`<g class="gather" style="--i:${i};${from}"><g transform="rotate(${r} ${x+30} ${y+38})"><rect x="${x}" y="${y}" width="60" height="76" rx="7" fill="${f}"/><path d="M${x+12} ${y+20}h36M${x+12} ${y+36}h36M${x+12} ${y+52}h22" stroke="${f==="#283974"?"#a68dd4":"#8a73c8"}" stroke-width="6" stroke-linecap="round" opacity=".7"/></g></g>`;
const badge=(x,y,n,i)=>part("pop",i,`<circle cx="${x}" cy="${y}" r="36" fill="#fff"/><svg class="gl" x="${x-21}" y="${y-21}" width="42" height="42" viewBox="0 0 48 48">${ICONS[n]}</svg>`);
const half="V104a19 19 0 1 1 0 38V270";
const SCENES={
care:["0 0 420 260",boxBack.care+rise(part("up",0,`<g transform="rotate(-9 150 90)"><rect x="112" y="34" width="78" height="110" rx="6" fill="#283974"/><rect x="112" y="34" width="13" height="110" rx="6" fill="#1c2a5b"/><rect x="137" y="54" width="40" height="8" rx="4" fill="#dac6f0"/><rect x="137" y="70" width="28" height="8" rx="4" fill="#8a73c8"/></g>`)
 +part("up",1,`<g transform="rotate(7 230 76)"><rect x="196" y="24" width="84" height="100" rx="5" fill="#fff"/><path d="M196 29l42 34 42-34" fill="none" stroke="#dac6f0" stroke-width="4"/>${heart(216,52,42,"#c583c4")}</g>`)
 +part("up",2,`<path d="M322 84c22-6 30 34 2 38" fill="none" stroke="#e9c8ee" stroke-width="11"/><path d="M276 68h50v66q0 10-10 10h-30q-10 0-10-10z" fill="#e9c8ee"/><path d="M310 68h16v66q0 10-10 10h-6z" fill="#d6a9dc"/>`))
 +`<path d="M84 128h258v88q0 14-14 14H98q-14 0-14-14z" fill="#8a73c8"/><path d="M250 128h92v88q0 14-14 14h-78z" fill="#765eb6"/><g class="flapl"><path d="M84 128l-34 30 24 14 36-44z" fill="#a68dd4"/></g><g class="flapr"><path d="M342 128l34 30-24 14-36-44z" fill="#a68dd4"/></g><rect x="84" y="126" width="258" height="8" fill="#5f489f"/>`+part("beat",3,heart(138,146,68,"#f4eefb"))],
family:["0 0 420 260",boxBack.family+rise(part("up",0,`<g transform="rotate(-8 140 90)"><rect x="98" y="30" width="88" height="116" rx="5" fill="#fff"/><rect x="98" y="30" width="88" height="40" rx="5" fill="#8a73c8"/><use href="#a-brain" x="122" y="34" width="40" height="32" style="--b1:#fff;--b2:#8a73c8;--b3:#dac6f0"/><path d="M112 84h60M112 98h60M112 112h40" stroke="#c4abe6" stroke-width="6" stroke-linecap="round"/></g>`)
 +part("up",1,`<g transform="rotate(5 232 80)"><rect x="196" y="22" width="78" height="112" rx="5" fill="#283974"/><path d="M208 44h54M208 60h40" stroke="#dac6f0" stroke-width="7" stroke-linecap="round"/><circle cx="235" cy="96" r="17" fill="#a68dd4"/></g>`)
 +part("up",2,`<g transform="rotate(12 312 96)"><rect x="284" y="60" width="66" height="76" rx="5" fill="#fff"/><path d="M294 70h16v16h-16zM324 70h16v16h-16zM294 100h16v16h-16zM316 92h8v8h-8zM326 102h8v8h-8zM318 112h8v8h-8zM314 72h5v12h-5z" fill="#283974"/></g>`))
 +`<path d="M80 128h260v88q0 14-14 14H94q-14 0-14-14z" fill="#c583c4"/><path d="M248 128h92v88q0 14-14 14h-78z" fill="#b06fb0"/><g class="flapl"><path d="M80 128l-34 30 24 14 36-44z" fill="#d9a4d9"/></g><g class="flapr"><path d="M340 128l34 30-24 14-36-44z" fill="#d9a4d9"/></g><rect x="80" y="126" width="260" height="8" fill="#944f96"/>`+hand(98,162,132,"#fdf5fd")],
gift:["30 10 360 235",rise([[150,70,46,"#e9c8ee"],[206,40,62,"#fff"],[266,78,40,"#dac6f0"]].map(([x,y,s,f],i)=>part("float",i,part("up",i,heart(x-s/2+10,y-s/2+18,s,f)))).join(""))
 +`<path d="M80 128h260v88q0 14-14 14H94q-14 0-14-14z" fill="#c583c4"/><path d="M248 128h92v88q0 14-14 14h-78z" fill="#b06fb0"/><g class="flapl"><path d="M80 128l-34 30 24 14 36-44z" fill="#d9a4d9"/></g><g class="flapr"><path d="M340 128l34 30-24 14-36-44z" fill="#d9a4d9"/></g><rect x="80" y="126" width="260" height="8" fill="#944f96"/>`+hand(98,162,132,"#fdf5fd")],
mug:["0 0 360 270",hand(24,166,312,"#a68dd4")+[132,170,208].map((x,i)=>`<path class="steam" style="--i:${i}" d="M${x} 82c-14-14 14-22 0-38" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`).join("")+part("pop",0,`<path d="M228 112h14a25 25 0 0 1 0 50h-14" fill="none" stroke="#d6a9dc" stroke-width="13"/><path d="M110 94h120v76q0 26-26 26h-68q-26 0-26-26z" fill="#e9c8ee"/>`+part("beat",3,heart(141,112,58,"#8a73c8")))],
coins:["0 0 360 270",coin(122,120,0)+coin(188,62,1)+coin(246,122,2)+hand(24,158,312,"#a68dd4")],
map:["10 0 340 262",`<path d="M30 78l100-30v180L30 258z" fill="#fff"/><path d="M130 48l100 30v180l-100-30z" fill="#f1e9fc"/><path d="M230 78l100-30v180l-100 30z" fill="#fff"/><path d="M30 150l100-22 100 44 100-30M96 58v180M280 63v180" fill="none" stroke="#dac6f0" stroke-width="9"/><path class="march" d="M78 196C110 150 150 220 186 168S240 120 286 140" fill="none" stroke="#5f489f" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12"/>`+pin(78,196,"#8a73c8",0)+pin(186,166,"#c583c4",1)+pin(286,138,"#283974",2)],
signal:["0 0 360 270",[[40,62],[30,190],[130,24],[322,60],[334,186],[236,252]].map(([x,y],i)=>`<path d="M${x} ${y}L180 138" stroke="#7f8bbd" stroke-width="3"/><path class="pulse" style="--i:${i}" pathLength="100" d="M${x} ${y}L180 138" stroke="#e9c8ee" stroke-width="7" stroke-linecap="round"/>`+node(x,y,i)).join("")+brain(82,58,200,"#a68dd4","#283974")],
lens:["0 0 360 270",row(34,"#fff",0)+row(104,"#dac6f0",1)+row(174,"#f0d5f1",2)+`<g class="look"><path d="M284 186l34 38" stroke="#c583c4" stroke-width="18" stroke-linecap="round"/><circle cx="250" cy="148" r="48" fill="#ffffffb0" stroke="#c583c4" stroke-width="11"/>${heart(225,124,50,"#8a73c8")}</g>`],
join:["0 0 360 270",`<clipPath id="jl"><path d="M0 0h180${half}H0z"/></clipPath><clipPath id="jr"><path d="M360 0H180${half}h180z"/></clipPath>`+part("froml",0,`<g clip-path="url(#jl)">${heart(74,34,212,"#a68dd4")}</g>`)+part("fromr",0,`<g clip-path="url(#jr)">${heart(74,34,212,"#e9c8ee")}</g>`)+part("pop",6,`<use href="#a-rays" x="272" y="6" width="74" height="67" fill="#fff"/>`)],
gives:["0 0 360 270",`<circle class="turn" cx="180" cy="135" r="104" fill="none" stroke="#a68dd4" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/>`+part("beat",4,heart(124,82,112,"#8a73c8"))+badge(82,72,"clock",0)+badge(278,72,"bag",1)+badge(278,200,"bulb",2)+badge(82,200,"office",3)],
mail:["0 0 360 270",`<path class="march" d="M14 238c60 10 96-20 82-52s-52-10-34 18 70 10 96-24" fill="none" stroke="#8a73c8" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/>`+part("float",0,part("fly",0,`<g transform="rotate(-8 230 120)"><rect x="136" y="58" width="190" height="126" rx="14" fill="#fff"/><path d="M140 66l91 70 91-70" fill="none" stroke="#c4abe6" stroke-width="7" stroke-linejoin="round"/>${heart(203,104,56,"#c583c4")}</g>`))],
print:["0 0 360 270",`<rect x="86" y="96" width="188" height="60" rx="14" fill="#8a73c8"/>`+part("feed",0,`<rect x="104" y="136" width="152" height="124" rx="6" fill="#fff"/><path d="M122 164h70M122 182h52M122 206h62M122 224h44" stroke="#c4abe6" stroke-width="7" stroke-linecap="round"/><path d="M204 202h14v14h-14zM224 202h14v14h-14zM204 222h14v14h-14zM224 226h7v7h-7zM232 234h7v7h-7z" fill="#283974"/>${heart(206,154,30,"#c583c4")}`)+`<path d="M70 84q0-16 16-16h188q16 0 16 16v44H70z" fill="#5f489f"/><rect x="112" y="24" width="136" height="50" rx="6" fill="#f1e9fc"/><rect x="92" y="126" width="176" height="10" rx="5" fill="#283974"/><circle cx="262" cy="98" r="7" fill="#e9c8ee"/>`],
ask3:["0 0 360 270",`<path class="march" d="M62 66C150 40 120 150 180 136S230 220 288 200" fill="none" stroke="#8a73c8" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 13"/>`+[[62,66],[180,136]].map(([x,y],i)=>part("pop",i*3,`<circle cx="${x}" cy="${y}" r="36" fill="#fff"/><path class="tick" style="--i:${i*3+2}" pathLength="100" d="M${x-15} ${y+1}l11 12 20-24" fill="none" stroke="#5f489f" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`)).join("")+part("pop",6,`<circle cx="288" cy="200" r="50" fill="#5f489f"/>`+part("beat",8,heart(258,171,60,"#e9c8ee")))],
az:["0 0 360 270",[["A",22,"#fff","#5f489f",-6],["",128,"#5f489f","",0],["Z",234,"#283974","#e9c8ee",6]].map(([t,x,f,c,r],i)=>part("pop",i*2,`<g transform="rotate(${r} ${x+52} 135)"><rect x="${x}" y="73" width="104" height="124" rx="24" fill="${f}"/>${t?`<text x="${x+52}" y="162" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="78" fill="${c}">${t}</text>`:brain(x+12,102,80,"#dac6f0","#5f489f")}</g>`)).join("")],
perks:["0 0 360 270",part("float",0,part("fly",0,`<g transform="rotate(-7 180 130)"><rect x="50" y="52" width="260" height="158" rx="22" fill="#fff"/><path d="M50 96V74a22 22 0 0 1 22-22h216a22 22 0 0 1 22 22v22z" fill="#8a73c8"/><path d="M72 132h96M72 154h70M72 182h44" stroke="#c4abe6" stroke-width="9" stroke-linecap="round"/><path d="M72 74h62" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>${heart(208,112,82,"#c583c4")}</g>`))+part("pop",4,heart(28,22,38,"#e2a9dd"))+part("pop",6,heart(306,196,34,"#8a73c8"))],
shelf:["0 0 360 270",`<path d="M30 126h300M30 238h300" stroke="#5f489f" stroke-width="12" stroke-linecap="round"/>`+part("drop",0,`<rect x="52" y="56" width="62" height="64" rx="8" fill="#8a73c8"/><rect x="52" y="80" width="62" height="16" rx="0" fill="#fff"/>`)+part("drop",1,`<path d="M140 76h38l7 14v30h-52V90zM148 62h22v14h-22z" fill="#e9c8ee"/>${heart(147,92,24,"#8a73c8")}`)+part("drop",2,`<rect x="206" y="70" width="96" height="22" rx="11" fill="#fff"/><rect x="206" y="96" width="96" height="24" rx="11" fill="#dac6f0"/>`)+part("drop",3,`<rect x="52" y="168" width="92" height="64" rx="8" fill="#c583c4"/><rect x="80" y="168" width="36" height="18" rx="0" fill="#e9c8ee"/>`)+part("drop",4,`<path d="M176 178h50v44q0 10-10 10h-30q-10 0-10-10z" fill="#fff"/><path d="M226 188c18-4 22 26 0 30" fill="none" stroke="#fff" stroke-width="9"/>`)+part("drop",5,`<rect x="262" y="150" width="16" height="82" rx="8" fill="#283974"/><rect x="284" y="160" width="16" height="72" rx="8" fill="#8a73c8"/><rect x="306" y="154" width="14" height="78" rx="8" fill="#dac6f0"/>`)],
tags:["0 0 360 270",[[60,64,-14,"#c583c4"],[150,30,6,"#fff"],[232,76,18,"#8a73c8"]].map(([x,y,r,f],i)=>part("float",i,part("drop",i,`<g transform="rotate(${r} ${x+42} ${y})"><path d="M${x+42} ${y-26}v30" stroke="#5f489f" stroke-width="4"/><path d="M${x+42} ${y}l38 30v96q0 12-12 12h-52q-12 0-12-12V${y+30}z" fill="${f}"/><circle cx="${x+42}" cy="${y+26}" r="7" fill="#5f489f"/>${heart(x+20,y+58,44,i===1?"#c583c4":"#fff")}</g>`))).join("")+hand(70,196,220,"#a68dd4")],
shop:["0 0 360 270",`<ellipse cx="180" cy="246" rx="150" ry="11" fill="#00000022"/><rect x="66" y="104" width="228" height="140" rx="8" fill="#fff"/><rect x="88" y="142" width="92" height="66" rx="8" fill="#dac6f0"/><path d="M206 244v-92a8 8 0 0 1 8-8h44a8 8 0 0 1 8 8v92z" fill="#8a73c8"/><circle cx="256" cy="198" r="5" fill="#fff"/>`+part("beat",3,heart(112,152,46,"#c583c4"))+part("drop",0,[0,1,2,3,4].map(i=>`<path d="M${54+i*50.4} 70h50.4v44a25.200 25.200 0 0 1-50.4 0z" fill="${i%2?"#fff":"#c583c4"}" stroke="#a68dd4" stroke-width="1.5"/>`).join("")+`<rect x="54" y="56" width="252" height="20" rx="8" fill="#5f489f"/>`)+part("pop",5,heart(160,8,40,"#e9c8ee"))],
gather:["0 0 420 300",card(96,92,-24,"#dac6f0",0,"--x:-62px;--y:-70px;--r:-60deg")+card(262,92,24,"#e9c8ee",1,"--x:60px;--y:-62px;--r:70deg")+card(134,66,-12,"#f0d5f1",2,"--x:-80px;--y:96px;--r:50deg")+card(224,66,12,"#e3d5f5",3,"--x:84px;--y:86px;--r:-60deg")+card(179,56,0,"#283974",4,"--x:8px;--y:-34px;--r:36deg")+part("beat",9,heart(170,128,78,"#c583c4"))+hand(60,190,300,"#6a52ad")]};
let copy=0; /* each copy gets its own ids, so one picture can appear on several pages */
const scene=n=>{const c=++copy;return`<svg class="scene" viewBox="${SCENES[n][0]}" aria-hidden="true">${SCENES[n][1].replace(/(id="|url\(#)(j[lr])/g,`$1$2${c}`)}</svg>`};

/* ---------- motion ---------- */
const root=document.documentElement,calm=matchMedia("(prefers-reduced-motion:reduce)");
const motionPref=()=>{try{return localStorage.getItem("mic-motion")}catch{return null}};
function setMotion(on){root.classList.toggle("mo",on);const b=document.getElementById("motion");if(b)b.textContent=on?"Pause animations":"Play animations"}
/* "in" plays an entrance once; "on" lets gentle loops run only while the picture is on screen */
const eye=new IntersectionObserver(l=>l.forEach(({target:t,isIntersecting:s,intersectionRatio:q})=>{t.classList.toggle("on",s);if(s&&q>=.24&&!t.classList.contains("in")){t.classList.add("in");t.querySelectorAll("[data-count]").forEach(countUp)}}),{threshold:[0,.25]});
function countUp(e){const n=+e.dataset.count;if(!root.classList.contains("mo"))return;const t0=performance.now();(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1300));e.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(f)})(t0)}
function draw(el=document){
  el.querySelectorAll("[data-flat]:empty").forEach(e=>e.innerHTML=flat(e.dataset.flat));
  el.querySelectorAll(".ic[data-ic]:empty").forEach(e=>{e.innerHTML=ringed(e.dataset.ic);eye.observe(e)});
  el.querySelectorAll("[data-scene]:empty").forEach(e=>{e.innerHTML=scene(e.dataset.scene);eye.observe(e.firstChild)});
  el.querySelectorAll(".cond-grid,.doors,.tiles,.hearts,.joins").forEach(g=>[...g.children].forEach((c,i)=>{if(c.classList.contains("rise"))return;c.classList.add("rise");c.style.setProperty("--i",i%4);eye.observe(c)}));
}
