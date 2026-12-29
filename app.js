{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byId=Object.fromEntries(RESOURCES.map(r=>[r.id,r]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const framed=(()=>{try{return self!==top}catch{return true}})();
const tel=p=>{const m=p.match(/\d{3}-\d{3}-\d{4}/);return m?`tel:+1${m[0].replace(/-/g,"")}`:"tel:211"};
/* the not-a-diagnosis notices. DX goes above every symptom search result; DXS sits by each search box. */
const DX=`<div class="dx" role="note"><p class="dx-h"><b>This is not a diagnosis.</b></p><p>These pages mention words like the ones you typed. They can’t tell you what is causing a symptom, and many common, treatable things can cause the same changes. Only a doctor can diagnose a condition, so please talk to one about any new or worsening change.</p><p><b>Call <a href="tel:911">911</a> right away</b> for sudden face drooping, arm weakness, trouble speaking or a first seizure.</p><p><a href="#not-diagnosed">Not diagnosed yet? How to get checked</a></p></div>`;
const NOTE=`<p class="callout gap"><b>Educational information, not medical advice.</b> Minds in Care does not diagnose, treat or recommend treatments. Speak with a qualified health professional about your situation. In an emergency, call 911.</p>`;

/* ---------- labels ---------- */
const L={
 c:{alz:"Alzheimer’s disease",dem:"Dementia",pd:"Parkinson’s disease",cp:"Cerebral palsy",ms:"Multiple sclerosis",stroke:"Stroke",hd:"Huntington’s disease",lbd:"Lewy body dementia",brain:"Brain health"},
 t:{education:"Education",financial:"Financial assistance",groups:"Support groups",services:"Programs and services",helpline:"Helplines",directory:"Directories and search tools",healthcare:"Healthcare"},
 a:{caregivers:"Caregivers",family:"Family members",individuals:"Individuals with a condition"},
 l:{houston:"Greater Houston",texas:"Texas",national:"National"},
 h:{emotional:"Emotional support",respite:"Respite care",transport:"Transportation",money:"Financial aid",food:"Food and necessities",home:"Home accessibility",benefits:"Insurance and benefits",disability:"Disability services",info:"Information and guidance"}
};

/* every condition page becomes a filter, and its organizations are tagged with it */
for(const[k,c]of Object.entries(CONDITIONS)){L.c[c.key]??=c.name;if(c.mp)c.res.forEach(i=>byId[i].c.includes(c.key)||byId[i].c.push(c.key))}
const NC=Object.keys(CONDITIONS).length,AZ=Object.entries(CONDITIONS).sort((a,b)=>a[1].name.localeCompare(b[1].name));
$$("[data-n=cond]").forEach(e=>e.textContent=NC);$$("[data-n=res]").forEach(e=>e.textContent=RESOURCES.length);
const low=n=>/^(Alzheimer|Parkinson|Huntington|Lewy|Tourette|Guillain|Charcot|Bell|Rett|Chiari|ALS|ADHD)/.test(n)?n:n[0].toLowerCase()+n.slice(1);
const plain=h=>h.replace(/<[^>]+>/g,"");

/* ---------- resource listing ---------- */
let saved=new Set(store.get("mic-saved",[]));
const listing=r=>`<article class="res"><div><h3><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.n)}<span class="vh"> (opens in a new tab)</span></a></h3><p>${esc(r.d)}</p><p class="next"><b>Where to start:</b> ${esc(r.s)}</p></div>
<dl class="facts">${[["Phone",r.p&&`<a href="${tel(r.p)}">${esc(r.p)}</a>`],["Area",esc(r.where)],["Eligibility",r.el&&esc(r.el)],["Cost",esc(r.cost)],["Applying",r.open&&esc(r.open)]].filter(x=>x[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
<div class="ract"><button type="button" class="link" data-save="${r.id}" aria-pressed="${saved.has(r.id)}">${saved.has(r.id)?"Saved":"Save"}<span class="vh"> ${esc(r.n)}</span></button><button type="button" class="link" data-report="${r.id}">Report a problem<span class="vh"> with ${esc(r.n)}</span></button><span class="helpful noprint" data-helpful="${r.id}"><span aria-hidden="true">Was this helpful?</span><button type="button" class="link" data-v="Yes">Yes<span class="vh">, ${esc(r.n)} was helpful</span></button><button type="button" class="link" data-v="No">No<span class="vh">, ${esc(r.n)} was not helpful</span></button></span><small>Source: ${esc(orgOf(r))}. Last checked ${esc(r.ck||CHECKED)}.</small></div></article>`;
/* the organization behind a listing, where its name does not already say so */
const ORG={"haps.org":"Houston Area Parkinson Society","www.alz.org":"Alzheimer’s Association","eastersealshouston.org":"Easter Seals Greater Houston","www.thearcoftexas.org":"The Arc of Texas","www.houstonhealth.org":"Houston Health Department","www.h-gac.com":"Houston-Galveston Area Council","www.ridemetro.org":"METRO, Houston’s transit agency","www.fortbendcountytx.gov":"Fort Bend County","fortbendseniors.org":"Fort Bend Seniors","www.bcm.edu":"Baylor College of Medicine","med.uth.edu":"UTHealth Houston","www.211texas.org":"Texas Health and Human Services","apps.hhs.texas.gov":"Texas Health and Human Services","www.hhs.texas.gov":"Texas Health and Human Services","www.navigatelifetexas.org":"Texas Health and Human Services","www.shiphelp.org":"State Health Insurance Assistance Program","www.alzheimers.gov":"National Institute on Aging","www.parkinson.org":"Parkinson’s Foundation","www.ninds.nih.gov":"National Institute of Neurological Disorders and Stroke","www.nationalmssociety.org":"National Multiple Sclerosis Society","hdsa.org":"Huntington’s Disease Society of America","archrespite.org":"ARCH National Respite Network","www.aarp.org":"AARP","eldercare.acl.gov":"U.S. Administration for Community Living","www.usa.gov":"USA.gov, U.S. government","www.medicare.gov":"Medicare, U.S. government","medlineplus.gov":"National Library of Medicine","www.epilepsy.com":"Epilepsy Foundation","sleepeducation.org":"American Academy of Sleep Medicine","chadd.org":"CHADD"};
const orgOf=r=>ORG[new URL(r.u).host]||r.n.split(":")[0];
const listings=a=>a.map(listing).join("");
$$("[data-list]").forEach(e=>e.innerHTML=listings(e.dataset.list.split(",").map(i=>byId[i])));
$$("[data-note]").forEach(e=>e.outerHTML=NOTE);
$("#hub-count").textContent=`Search and filter all ${RESOURCES.length} listings`;

document.addEventListener("click",e=>{
  const s=e.target.closest("[data-save]"),p=e.target.closest("[data-report]");
  if(s){const id=s.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);store.set("mic-saved",[...saved]);
    $$(`[data-save="${id}"]`).forEach(b=>{b.setAttribute("aria-pressed",saved.has(id));b.firstChild.data=saved.has(id)?"Saved":"Save"})}
  if(p){location.hash="suggest";$("#suggest-kind").value="Correct a listing";$("#suggest-name").value=byId[p.dataset.report].n;$("#suggest-link").value=byId[p.dataset.report].u}
});

/* ---------- search ---------- */
const STOP=new Set("a an the for in near me my of to and or with on at is i need help find care around who can how do does what area county that support".split(" "));
const SYN={financial:"money",money:"money",grant:"money",grants:"money",aid:"money",afford:"money",bills:"money",cost:"money",costs:"money",ride:"transport",rides:"transport",transportation:"transport",transit:"transport",break:"respite",daycare:"respite",ramp:"home",ramps:"home",meals:"food",meal:"food",groceries:"food",pantry:"food",hungry:"food",memory:"dementia",alzheimer:"alzheimer",alzheimers:"alzheimer",parkinson:"parkinson",parkinsons:"parkinson",cp:"cerebral",groups:"group",caregiving:"caregiver",caregivers:"caregiver",carer:"caregiver",insurance:"benefits",doctor:"healthcare",doctors:"healthcare",clinic:"healthcare",hospital:"healthcare",lonely:"emotional",stress:"emotional",medication:"drug|medicine|prescription",medicine:"drug|medicine|prescription",medicines:"drug|medicine|prescription",prescription:"drug|prescription",prescriptions:"drug|prescription",pay:"money",paying:"money",autistic:"autism",sugarland:"fort"};
const norm=s=>s.toLowerCase().replace(/[’']s\b/g,"").replace(/[^a-z0-9 ]+/g," ");
const words=s=>norm(s).split(/\s+/).filter(Boolean);
const index=RESOURCES.map(r=>{
  const tags=[...r.c.map(x=>L.c[x]||""),...r.t.map(x=>L.t[x]),...r.a.map(x=>L.a[x]),...r.h.map(x=>x+" "+L.h[x]),L.l[r.l],r.k||""].join(" ");
  return{r,name:" "+norm(r.n),tags:" "+norm(tags+" "+r.where),text:" "+norm([r.d,r.s,r.el,r.cost].join(" "))}});
function search(q){
  const w=words(q).filter(x=>!STOP.has(x)).map(x=>SYN[x]||x);
  if(!w.length)return{list:RESOURCES.map(r=>({r,s:0})),exact:true};
  const has=(t,x)=>x.split("|").some(y=>t.includes(" "+y));
  const sc=index.map(i=>{let s=0,n=0;for(const x of w){const v=(has(i.name,x)?6:0)+(has(i.tags,x)?4:0)+(has(i.text,x)?1:0);if(v)n++;s+=v}return{r:i.r,s,n}});
  let list=sc.filter(x=>x.n===w.length),exact=true;
  const cs=typeof q==="string"?findConds(q).filter(x=>x.s>=6).slice(0,1):[];
  if(!list.length&&cs.length){const c=cs[0].c,names=norm(c.name+" "+c.aka).split(" "),rest=w.filter(x=>!names.includes(x)&&!names.some(n=>x.length>3&&n.startsWith(x))&&!/^(hands?|feet)$/.test(x));
    const t=sc.filter(x=>x.r.c.includes(c.key)).map(x=>({...x,s:x.s+rest.filter(y=>has(index.find(i=>i.r===x.r).text,y)).length*3}));
    if(t.length)return{list:t.sort((a,b)=>b.s-a.s),exact:true}}
  if(!list.length){const m=Math.max(...sc.map(x=>x.n));list=m?sc.filter(x=>x.n>=Math.max(1,m-1)).sort((a,b)=>b.n-a.n||b.s-a.s).slice(0,10):[];exact=false}
  else list.sort((a,b)=>b.s-a.s);
  return{list,exact};
}
/* pages that match a search, shown above the listings */
const PAGES=[["Caregiver resources","caregivers","caregiver caregiving stress burnout tired checklist wellbeing"],["Financial assistance","financial","money cost bills grant benefits insurance afford medicaid medicare wheelchair equipment"],["Services near Houston","local","houston fort bend sugar land harris local nearby"],["Brain health","brain-health","brain prevention healthy memory neuron glossary terms"],["Not diagnosed yet?","not-diagnosed","undiagnosed diagnosis referral neurologist appointment symptom symptoms checked"],["Printable guides","guides","print pdf guide sheet download"],["Guided finder","finder","start begin unsure quiz"],["Our initiatives","initiatives","package packages box caregiver appreciation family resource"],["Partnerships","partnerships","partner partnership sponsor collaborate organization"],["Volunteer or donate supplies","get-involved","volunteer donate donation supplies help involved"],["About Minds in Care","about","about mission vision founder leadership who made website"],["Contact us","contact","contact email message reach"],["Submit or correct a resource","suggest","suggest submit wrong outdated add listing"],["Resource Network","network","",1],["Brain Health Education Program","initiatives-education","webinar webinars workshop workshops",1],["Caregiver Voices","initiatives-voices","",1],["Caregiver stories","stories","story stories experiences share testimonial"],["Volunteer hours","get-involved-hours","",1],["Leadership team","about-team","",1],["Everyday care supplies","supplies","supplies briefs diaper diapers incontinence pads wipes gloves"],["Recommended products","products","product products utensils reacher grabber"],["Discounts and offers","offers","discount discounts coupon coupons deals offers savings"],["Relaxation and respite","relax","relax relaxation massage spa outing"],["Benefits Card","benefits-card","",1],["Partner With Minds in Care","business","business businesses company affiliate"]];
const CIX=AZ.map(([k,c])=>({k,c,n:norm(c.name),a:" "+norm(c.name+" "+c.aka)+" ",t:" "+norm([c.lead,...c.signs].map(plain).join(" "))+" "}));
const FILL=new Set("someone people has have had him her his hers he she they them their we us our you your it its this that these those was were been be am are will would could should did im ive id my mom mum mother dad father husband wife partner son daughter child kid parent grandma grandpa grandmother grandfather brother sister friend new please want wants looking look there any some which when where why if just now again also more most very really keep keeps kept get gets getting got thing things last year years month months week weeks day days ago from about after before into tell me show give one two no not can cant don dont have having while need needs disease syndrome disorder condition".split(" "));
const STEM={parkinsons:"parkinson",alzheimers:"alzheimer",huntingtons:"huntington",tourettes:"tourette",migraines:"migraine",strokes:"stroke",concussions:"concussion",aneurysms:"aneurysm",autistic:"autism",forgetting:"memory",forgetful:"memory",forgets:"memory",forget:"memory",forgot:"memory",shaking:"shaking",shakes:"shaking",trembling:"tremor",twitching:"twitch",twitches:"twitch",headaches:"headache",dizzy:"dizziness",clumsy:"clumsiness",falls:"stumbling",falling:"stumbling",tingly:"tingling",numbness:"numb",sleepy:"sleepiness",blurred:"blurry"};
/* forgive small spelling mistakes in condition names */
const NAMEW=[...new Set(CIX.flatMap(x=>x.a.trim().split(" ")).filter(x=>x.length>5))];
const KNOWN=new Set([...NAMEW,...index.flatMap(i=>(i.name+" "+i.tags+" "+i.text).split(/[ |]+/)),...CIX.flatMap(x=>x.t.split(" ")),...PAGES.flatMap(p=>norm(p[0]+" "+p[2]).split(" "))]);
const dist=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const spell=w=>{if(w.length<6||KNOWN.has(w)||STEM[w]||SYN[w])return w;let m=w,d=w.length<8?2:3;for(const n of NAMEW)if(n[0]===w[0]&&Math.abs(n.length-w.length)<3){const x=dist(w,n);if(x<d){d=x;m=n}}return m};
const QW=q=>words(q.replace(/(\bhow many|\d+) ?mg\b/gi," ")).filter(x=>!STOP.has(x)&&!FILL.has(x)&&x.length>1).map(spell).map(x=>STEM[x]||x);
/* words that describe a symptom rather than name a condition */
const SYMPT=new Set("headache headaches shaking shaky tremor memory loss confusion seizure seizures convulsions fits weakness muscle drooping droop face facial pain painful numb tingling feet hands legs leg restless balance coordination sleepiness sleep speech speaking words language swelling fluid head injury small eyelid contractions twisting chronic nerve damage tired fatigue nausea vomiting weak stiff stiffness vision blurry dizziness twitch twitches cramps clumsiness stumbling slurred swallowing confused walking memory bump brain skull high arches".split(" "));
const hitWord=(t,i)=>t.includes(" "+i+" ")?2:i.length>3&&t.includes(" "+i)?1:0;
function findConds(q,loose){const w=QW(q);if(!w.length)return[];
  return CIX.map(x=>{let s=0,named=0;for(const i of w){const n=hitWord(" "+x.n+" ",i),a=hitWord(x.a,i);if(n)s+=n===2?9:6;else if(a)s+=a===2?6:4;else if(loose&&i.length>3&&x.t.includes(" "+i))s+=1;if((n||a)&&!SYMPT.has(i))named=1}if(x.n.trim()===w.join(" "))s+=8;return{...x,s,named}}).filter(x=>x.s).sort((a,b)=>b.s-a.s||a.n.localeCompare(b.n))}
/* A page marked 1 matches only its full name or one of its listed words, never part of a word. */
/* a search that describes a symptom rather than naming a condition */
const symptomy=q=>{const w=QW(q);return w.some(x=>SYMPT.has(x))&&!findConds(q).some(x=>x.named&&x.s>=6)};
/* condition pages whose signs mention the words typed, at most six, shown A to Z so the order never suggests likelihood */
const symPages=q=>findConds(q,1).slice(0,6).sort((a,b)=>a.c.name.localeCompare(b.c.name));
function findPages(q){const w=words(q).filter(x=>!STOP.has(x)&&x.length>2);return PAGES.map(p=>({p,s:p[3]?((" "+norm(q)+" ").includes(" "+norm(p[0])+" ")||norm(p[2]).split(" ").some(t=>t&&w.includes(t))?3:0):w.filter(i=>(" "+norm(p[0]+" "+p[2])).includes(" "+i)).length})).filter(x=>x.s).sort((a,b)=>b.s-a.s).map(x=>x.p)}

const NAMES={c:"All conditions",t:"All types",a:"Everyone",l:"All locations",h:"All kinds of help"};
for(const k in NAMES)$("#f-"+k).innerHTML=`<option value="">${NAMES[k]}</option>`+(k==="c"?Object.entries(L.c).sort((a,b)=>a[1].localeCompare(b[1])):Object.entries(L[k])).map(([v,n])=>`<option value="${v}">${n}</option>`).join("");
function run(){
  const f=Object.fromEntries(Object.keys(NAMES).map(k=>[k,$("#f-"+k).value]));
  let{list,exact}=search($("#q").value);
  list=list.filter(({r})=>(!f.c||r.c.includes(f.c)||(r.c.includes("any")&&f.c!=="brain"))&&(!f.t||r.t.includes(f.t))&&(!f.a||r.a.includes(f.a))&&(!f.l||r.l===f.l)&&(!f.h||r.h.includes(f.h))&&(!$("#f-s").checked||saved.has(r.id)));
  if(f.c)list.sort((a,b)=>(b.r.c.includes(f.c)-a.r.c.includes(f.c))||(!a.r.c.includes("any")&&-1)||0);
  const n=list.length,q=$("#q").value,sym=symptomy(q),cs=sym?symPages(q):findConds(q).slice(0,4),ps=findPages(q).slice(0,3);
  $("#pages").innerHTML=sym?`<div class="hits">${DX}<h2>Pages that may be helpful to read</h2><p class="sub">Listed A to Z. These are pages to learn from, not an answer about what someone has.</p><div class="chips">${cs.map(x=>`<a class="chip" href="#${x.k}">${x.c.name}</a>`).join("")}${ps.map(p=>`<a class="chip" href="#${p[1]}">${p[0]}</a>`).join("")}<a class="chip" href="#not-diagnosed">Not diagnosed yet?</a></div></div>`:cs.length||ps.length?`<div class="hits"><h2>Pages on this site</h2><div class="chips">${cs.map(x=>`<a class="chip" href="#${x.k}">${x.c.name}</a>`).join("")}${ps.map(p=>`<a class="chip" href="#${p[1]}">${p[0]}</a>`).join("")}</div></div>`:"";
  $("#count").textContent=!n?"No matches yet":!exact?`No exact matches. Here ${n===1?"is 1 close result":`are ${n} close results`}.`:`${n} ${n===1?"resource":"resources"}${q.trim()?` for “${q.trim()}”`:""}`;
  const on=Object.values(f).filter(Boolean).length+$("#f-s").checked;$("#f-n").textContent=on?`Filters (${on} on)`:"Filters";
  $("#results").innerHTML=n?listings(list.map(x=>x.r)):$("#f-s").checked&&!saved.size?`<p>You haven’t saved anything yet. Choose “Save” on a listing and it will appear here on this device.</p>`:`<p>Try fewer filters or a simpler word, such as “respite” or “food”. You can also dial 2-1-1 in Texas to speak with someone about local services.</p><p><button type="button" class="btn line" id="none-clear">Clear all filters</button></p>`;
}
const clear=()=>{$("#q").value="";$("#f-s").checked=false;for(const k in NAMES)$("#f-"+k).value="";run()};
$("#filters").addEventListener("submit",e=>e.preventDefault());
$("#q").addEventListener("input",run);
$("#q-form").addEventListener("submit",e=>{e.preventDefault();run();if(innerWidth<=900)$("#q").blur();if($("#matches").getBoundingClientRect().top>innerHeight*.6||scrollY>200)$("#matches").scrollIntoView()});
{const wide=matchMedia("(min-width:901px)"),fit=()=>$("#fbox").open=wide.matches;fit();wide.addEventListener("change",fit)}
$("#filters").addEventListener("input",run);$("#filters").addEventListener("change",run);
$("#f-clear").addEventListener("click",clear);
$("#results").addEventListener("click",e=>{if(e.target.id==="none-clear")clear()});
$$("[data-search]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();clear();$("#q").value=f.querySelector("input").value;run();location.hash="find"}));
run();

/* ---------- guided finder ---------- */
const QS=[
 ["who","Who are you looking for resources for?",[["caregivers","Myself as a caregiver"],["family","A family member"],["individuals","Myself, as someone affected by a condition"]]],
 ["need","What are you looking for?",[["dem","Dementia and Alzheimer’s resources"],["pd","Parkinson’s resources"],["cp","Cerebral palsy resources"],["money","Financial assistance"],["respite","Caregiver support and respite"],["any","General family resources"]]],
 ["place","Where are you located?",[["houston","Greater Houston or Fort Bend"],["texas","Elsewhere in Texas"],["national","Outside Texas"]]]];
$("#finder-form").innerHTML=QS.map(([n,q,o])=>`<fieldset><legend>${q}</legend>${o.map(([v,t],i)=>`<label class="radio" for="${n}-${i}"><input type="radio" id="${n}-${i}" name="${n}" value="${v}">${t}</label>`).join("")}</fieldset>`).join("")+`<div><button class="btn">Find resources</button> <span class="err" id="finder-err" role="alert"></span></div>`;
$("#finder-form").addEventListener("submit",e=>{
  e.preventDefault();const d=new FormData(e.target),who=d.get("who"),need=d.get("need"),place=d.get("place");
  const miss=[!who&&"first",!need&&"second",!place&&"third"].filter(Boolean);
  $("#finder-err").textContent=miss.length?miss.length===3?"Please answer all three questions.":`Please answer the ${miss.join(" and ")} question${miss.length>1?"s":""}.`:"";
  if(miss.length)return;
  const reach={houston:["houston","texas","national"],texas:["texas","national"],national:["national"]}[place];
  const fit=r=>need==="money"?r.t.includes("financial")||r.h.includes("money")||r.h.includes("benefits"):need==="respite"?r.a.includes("caregivers")&&(r.h.includes("respite")||["fca","can","aarp","alz-helpline","pf-helpline"].includes(r.id)):need==="any"?r.c.includes("any"):need==="dem"?r.c.includes("dem")||r.c.includes("alz"):r.c.includes(need);
  const sc=r=>(r.t.includes("helpline")?1:0)+(r.t.includes("services")?2:0)+(need==="money"&&r.t.includes("financial")?2:0)+(need==="respite"&&r.h.includes("respite")?r.h[0]==="respite"?5:2:0)+(r.c.includes("any")&&["dem","pd","cp"].includes(need)?-3:0);
  const pick=RESOURCES.filter(r=>reach.includes(r.l)&&r.a.includes(who)&&fit(r));
  const T={houston:"In Greater Houston",texas:"Across Texas",national:"Nationwide"};
  const rel={dem:["guide-dementia"],pd:["guide-parkinsons"],cp:["guide-cerebral-palsy"],money:["guide-financial"]}[need];
  const cond={dem:["dementia","our dementia page"],pd:["parkinsons","our Parkinson’s page"],cp:["cerebral-palsy","our cerebral palsy page"],money:["financial","all financial assistance listings"],respite:["caregivers","our caregiver guidance"],any:["hub","the full Resource Hub"]}[need];
  const out=$("#finder-out");
  out.innerHTML=`<h2 class="gap">Your suggested resources</h2><p>${place==="national"?"These organizations serve people across the country.":"Closest options come first."} You can also read <a href="#${cond[0]}">${cond[1]}</a>${rel?` or <a href="#${rel[0]}">print a guide</a>`:""}.</p>`+
   reach.map(l=>{const a=pick.filter(r=>r.l===l).sort((x,y)=>sc(y)-sc(x)).slice(0,5);return a.length?`<div class="group"><h2>${T[l]}</h2>${listings(a)}</div>`:""}).join("");
  out.focus({preventScroll:true});out.scrollIntoView({block:"start"});
});

/* ---------- conditions ---------- */
const ART={deep:`<svg aria-hidden="true" viewBox="0 0 434 346"><use href="#a-brain" width="434" height="346"/></svg>`,navy:`<svg aria-hidden="true" viewBox="0 0 434 346" style="--b1:#a68dd4;--b2:#283974"><use href="#a-brain" width="434" height="346"/></svg>`,lav:`<svg aria-hidden="true" viewBox="0 0 632 204"><use href="#a-hand" width="632" height="204" fill="#8a73c8"/></svg>`,pink:`<svg aria-hidden="true" viewBox="0 0 200 150"><use href="#a-heart" x="4" y="14" width="130" height="130" fill="#c583c4"/><use href="#a-heart2" x="118" y="6" width="74" height="72" fill="#8a73c8"/></svg>`};
const HUE={deep:["deep","deepb"],navy:["navyf","navyb"],lav:["lav","lavb"],pink:["pinkf","pinkh"]};
const hueOf=c=>c.hue||GROUPS[c.g][1];
const pairs=a=>`<dl class="pairs">${a.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>`;
const guideFor={alzheimers:"guide-dementia",dementia:"guide-dementia",parkinsons:"guide-parkinsons","cerebral-palsy":"guide-cerebral-palsy"};
function fullPage(k,c){
  $("#condition").innerHTML=`<div class="head ${HUE[c.hue][1]}"><div class="wrap withart"><div><p class="crumb"><a href="#conditions">Conditions</a></p><h1>${c.name}</h1><p class="lead">${c.lead}</p></div>${ART[c.hue]}</div></div>
<nav class="jump" aria-label="On this page"><div class="wrap scroll"><a href="#${k}-understand">Understanding</a><a href="#${k}-living">Living with it</a><a href="#${k}-care">Caregiver guidance</a><a href="#${k}-trusted">Trusted resources</a><a href="#${k}-further">Further assistance</a></div></nav>
<div class="band" id="${k}-understand"><div class="wrap"><h2>Understanding ${low(c.name)}</h2><div class="split"><div><h3>What is it?</h3>${c.what.map(p=>`<p>${p}</p>`).join("")}<h3>How does it affect the nervous system?</h3><p>${c.how}</p></div><div><h3>Common signs</h3><ul class="dots signs">${c.signs.map(s=>`<li>${s}</li>`).join("")}</ul><p>Having one of these signs does not mean someone has this condition. A health professional can look for the cause.</p><h3>How can it affect daily life?</h3><p>${c.daily}</p></div></div>${NOTE}</div></div>
<div class="band lilac" id="${k}-living"><div class="wrap"><h2>Living with the condition</h2>${pairs(c.living)}</div></div>
<div class="band" id="${k}-care"><div class="wrap"><h2>Caregiver guidance</h2>${pairs(c.care)}<p class="after"><a href="#caregivers">More caregiver resources</a></p></div></div>
<div class="band lilac" id="${k}-trusted"><div class="wrap"><h2>Trusted external resources</h2>${listings(c.res.map(i=>byId[i]))}</div></div>
<div class="band pinkb" id="${k}-further"><div class="wrap split"><div><h2>Further assistance</h2><p>This page was written from information published by ${c.src.map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}<span class="vh"> (opens in a new tab)</span></a>`).join(", ")}. Details checked ${CHECKED}.</p></div><ul class="lines"><li><a href="#start-${k}">Everything for ${low(c.name)} on one page</a></li><li><a href="#financial">Financial assistance and practical support</a></li><li><a href="#local">Local organizations and healthcare services</a></li><li><a href="#find" data-cond="${c.key}">All listings for ${low(c.name)}</a></li><li><a href="#${guideFor[k]||"sheet-"+k}">Printable guide</a></li></ul></div></div>`;
}
/* Newer pages come in three shapes: "action" leads with emergency steps, "answers" is question and
   answer with a help box beside it, "family" has tabs for each stage of life. */
const srcOf=c=>[["MedlinePlus (National Library of Medicine)",`https://medlineplus.gov/${c.mp}.html`],...(c.src||[])];
const tabs=(id,a,label)=>`<div class="tabs" data-tabs><div role="tablist" aria-label="${label}">${a.map(([t],i)=>`<button type="button" role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${!i}" tabindex="${i?-1:0}">${t}</button>`).join("")}</div>${a.map(([t,d],i)=>`<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" ${i?"hidden":""}>${d}</div>`).join("")}</div>`;
function selectTab(b,focus){const l=b.parentNode;l.querySelectorAll("[role=tab]").forEach(x=>{const on=x===b;x.setAttribute("aria-selected",on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute("aria-controls")).hidden=!on});if(focus)b.focus()}
document.addEventListener("click",e=>{const b=e.target.closest("[role=tab]");if(b)selectTab(b)});
document.addEventListener("keydown",e=>{const b=e.target.closest?.("[role=tab]"),d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!b||!d)return;e.preventDefault();const a=[...b.parentNode.children];selectTab(a[(a.indexOf(b)+d+a.length)%a.length],true)});
const ul=a=>`<ul class="dots">${a.map(s=>`<li>${s}</li>`).join("")}</ul>`,ps=a=>a.map(p=>`<p>${p}</p>`).join("");
const NOTONE="<p>Having one of these does not mean someone has this condition. A health professional can look for the cause.</p>";
const fold=(q,a,open)=>`<details class="qa" ${open?"open":""}><summary><h3>${q}</h3></summary><div>${a}</div></details>`;
const actBox=c=>{const a=c.act;return`<div class="band act"><div class="wrap"><h2>${a.title}</h2>${a.kind==="letters"?`<ol class="letters">${a.items.map(([l,t,d])=>`<li><i aria-hidden="true">${l}</i> <b>${t}</b> <span>${d}</span></li>`).join("")}</ol>`:a.kind==="steps"?`<ol class="nums">${a.items.map(x=>`<li>${x[0]}</li>`).join("")}</ol>`:`<ul class="alerts">${a.items.map(x=>`<li>${x[0]}</li>`).join("")}</ul>`}<p class="actnote"><b>${a.note}</b></p></div></div>`};
function askBox(k,c){return`<div class="askbox"><h2>Questions to ask the doctor</h2><ol>${c.ask.map(q=>`<li>${q}</li>`).join("")}</ol><p><a class="btn line" href="#sheet-${k}">Print a take-along sheet</a></p></div>`}
function helpBox(c){const r=byId[c.res[0]];return`<aside class="helpbox"><h2>Talk to someone who knows</h2><p><b>${r.n}</b></p><p>${r.d}</p>${r.p?`<p class="tel"><a href="${tel(r.p)}">${r.p}</a></p>`:""}<p><a class="btn pink" href="${esc(r.u)}" target="_blank" rel="noopener">Visit website<span class="vh"> (opens in a new tab)</span></a></p></aside>`}
function condition(k){const c=CONDITIONS[k];if(!c.lay)return fullPage(k,c);
  const h=hueOf(c),n=low(c.name),sib=AZ.filter(([x,y])=>y.g===c.g&&x!==k);
  const warn=c.warn?`<p class="callout warn"><b>Important:</b> ${c.warn}</p>`:"";
  const types=c.types?`<h2>${c.types[0]}</h2><dl class="topics kinds">${c.types[1].map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>`:"";
  const signs=c.signsTitle||"Common signs",cause=c.causeTitle||"Causes and risk";
  let understand,living;
  if(c.lay==="answers"){
    understand=`<div class="aside"><div><h2>Understanding ${n}</h2>${warn}${fold("What is it?",ps(c.what),1)}${fold(signs,ul(c.signs)+NOTONE,1)}${c.how?fold("What happens in the body?",`<p>${c.how}</p>`):""}${c.types?fold(c.types[0],pairs(c.types[1])):""}${c.cause?fold(cause,`<p>${c.cause}</p>`):""}</div>${helpBox(c)}</div>`;
    living=`<h2>Living with ${n}</h2>${pairs(c.living)}`;
  }else if(c.lay==="family"){
    understand=`<h2>Understanding ${n}</h2>${warn}<div class="split even"><div>${ps(c.what)}${c.how?`<p>${c.how}</p>`:""}${c.cause?`<p>${c.cause}</p>`:""}</div><div class="card"><h3>${signs}</h3>${ul(c.signs)}${NOTONE}</div></div>${types?`<div class="gap">${types}</div>`:""}`;
    living=`<h2>Support at every age</h2>${tabs(k+"-age",c.stages.map(([t,d])=>[t,`<p class="big">${d}</p>`]),"Stage of life")}<h3 class="gap">Day to day</h3>${pairs(c.living)}`;
  }else{
    understand=`<div class="split even"><div><h2>Understanding ${n}</h2>${ps(c.what)}${c.cause?`<h3>${cause}</h3><p>${c.cause}</p>`:""}</div><div><h3>${signs}</h3>${ul(c.signs)}${NOTONE}</div></div>${types?`<div class="gap">${types}</div>`:""}`;
    living=`<h2>Daily life and recovery</h2><ol class="steps three">${c.living.map(([t,d])=>`<li><b>${t}</b> ${d}</li>`).join("")}</ol>`;
  }
  $("#condition").innerHTML=`<div class="head ${HUE[h][1]}"><div class="wrap withart"><div><p class="crumb"><a href="#conditions">Conditions</a> / <a href="#conditions-${c.g}">${GROUPS[c.g][0]}</a></p><h1>${c.name}</h1><p class="lead">${c.lead}</p></div>${ART[h]}</div></div>
${c.act?actBox(c):""}
<nav class="jump" aria-label="On this page"><div class="wrap scroll"><a href="#${k}-understand">Understanding</a><a href="#${k}-living">Living with it</a><a href="#${k}-care">Caregiver guidance</a><a href="#${k}-trusted">Who can help</a><a href="#${k}-further">Further assistance</a></div></nav>
<div class="band" id="${k}-understand"><div class="wrap">${understand}${NOTE}</div></div>
<div class="band lilac" id="${k}-living"><div class="wrap">${living}</div></div>
<div class="band" id="${k}-care"><div class="wrap split even"><div><h2>For caregivers and family</h2><dl class="stack">${c.care.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl><p class="after"><a href="#caregivers">More caregiver resources</a></p></div>${askBox(k,c)}</div></div>
<div class="band lilac" id="${k}-trusted"><div class="wrap"><h2>Who can help</h2>${listings(c.res.map(i=>byId[i]))}</div></div>
<div class="band pinkb" id="${k}-further"><div class="wrap split"><div><h2>Further assistance</h2><p>This page was written from information published by ${srcOf(c).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}<span class="vh"> (opens in a new tab)</span></a>`).join(", ")}. Written December 2026.</p></div><ul class="lines"><li><a href="#start-${k}">Everything for ${low(c.name)} on one page</a></li><li><a href="#financial">Financial assistance and practical support</a></li><li><a href="#local">Local organizations and healthcare services</a></li><li><a href="#find" data-cond="${c.key}">All listings for ${n}</a></li></ul></div>
${sib.length?`<div class="wrap sib"><h3>Related conditions</h3><div class="chips">${sib.slice(0,7).map(([x,y])=>`<a class="chip" href="#${x}">${y.name}</a>`).join("")}</div></div>`:""}</div>`;
}

/* ---------- A to Z ---------- */
let azG="";
const groupChips=on=>Object.entries(GROUPS).map(([g,[n]])=>on?`<button type="button" class="chip" data-g="${g}" aria-pressed="${azG===g}">${n}</button>`:`<a class="chip" href="#conditions-${g}">${n}</a>`).join("");
function az(){const q=$("#az-q").value.trim();
  $("#az-g").innerHTML=`<button type="button" class="chip" data-g="" aria-pressed="${!azG}">All</button>`+groupChips(1);
  const f=q?findConds(q,1).map(x=>x.k):0,part=norm(q).trim();
  const a=AZ.filter(([k,c])=>(!azG||c.g===azG)&&(!q||f.includes(k)||part&&(" "+norm(c.name+" "+c.aka)).includes(" "+part)));
  $("#az-dx").innerHTML=q&&symptomy(q)?DX:"";
  $("#az-n").textContent=a.length?`${a.length} ${a.length===1?"condition":"conditions"}${azG?" in "+GROUPS[azG][0].toLowerCase():""}`:"No match yet. Try a symptom or a shorter word.";
  const by={};a.forEach(x=>(by[x[1].name[0]]??=[]).push(x));
  $("#az").innerHTML=Object.entries(by).map(([l,x])=>`<section><h2>${l}</h2><ul>${x.map(([k,c])=>`<li><a href="#${k}"><b>${c.name}</b> <span>${GROUPS[c.g][0]}</span></a></li>`).join("")}</ul></section>`).join("")}
function azSet(g){azG=g;$("#az-q").value="";az()}
$("#az-q").addEventListener("input",az);
$("#az-g").addEventListener("click",e=>{const b=e.target.closest("[data-g]");if(!b)return;azG=b.dataset.g;az();$(`#az-g [data-g="${azG}"]`).focus()});
az();
$$("[data-groups]").forEach(e=>e.innerHTML=groupChips());
/* main menu: every section opens the same way. [link, icon, name, short note] */
const GI={memory:"brain",movement:"walk",injury:"pulse",episodes:"bolt",immune:"shield",nerve:"nerve",child:"people",tumor:"ribbon"};
const MENUS={
cond:[[["not-diagnosed","pulse","Not diagnosed yet?","How to get checked by a doctor"],...Object.entries(GROUPS).map(([g,[n]])=>["conditions-"+g,GI[g],n])],"conditions","See every condition, A to Z"],
hub:[[["caregivers","care","Caregiving","Daily help and time for yourself"],["financial","coin","Costs and benefits","Bills, rides, food and medicine"],["local","pin","Services near Houston","Local groups and programs"],["brain-health","bulb","Brain health","How the brain works"],["finder","list","Guided finder","Three questions, one short list"],["guides","book","Printable guides","Pages to take with you"],["find","lens","Search all resources","Filter every listing"],["stories","chat","Caregiver stories","Real experiences, shared with permission"]],"hub","Resource Hub overview"],
ben:[[["relax","cup","Relaxation and respite","Ways to take a break"],["supplies","bag","Everyday care supplies","What helps and what to compare"],["offers","tag","Discounts and offers","Savings you can use now"],["products","box","Recommended products","Examples and prices"],["benefits-card","card","Benefits Card","Partner offers in one place"],["business","office","For businesses","Partner With Minds in Care"]],"benefits","Benefits &amp; Everyday Support overview"],
init:[[["initiatives-status","list","Programs at a glance","What is open and what is planned"],["network","link","Resource Network","Organizations sharing resources"],["initiatives-caregiver","care","Caregiver packages","A thank-you for caregivers"],["initiatives-family","box","Family packages","Guides and supplies"],["initiatives-steps","truck","How a package travels","Four steps to a family"],["initiatives-education","bulb","Brain health education","Free sessions we are planning"],["initiatives-voices","chat","Caregiver Voices","Learning what families need"],["stories","care","Caregiver stories","Real experiences, shared with permission"],["get-involved-roles","people","Volunteer programs","Five ways to give time"]],"initiatives","All about our initiatives"],
part:[[["partnerships-ways","link","Ways to collaborate","Six ways to take part"],["partnerships-join","office","Become a partner","Send a short form"],["business","tag","For businesses","Offers, supplies and sponsorship"],["partnerships-current","people","Our partners","Who we work with"],["contact","chat","Ask a question","Talk to us first"]],"partnerships","Partnerships overview"],
give:[[["get-involved-ways","care","Ways to give","Time, supplies or knowledge"],["get-involved-roles","people","Volunteer roles","Five to choose from"],["get-involved-hours","clock","Volunteer hours","How time is recorded"],["get-involved-give","bag","Donate or sponsor","Supplies and funding"],["get-involved-volunteer","mail","Volunteer form","Sign up or ask a question"],["suggest","list","Submit a resource","Help the directory grow"]],"get-involved","Get involved overview"],
about:[[["about-mission","award","Our mission","What we set out to do"],["about-why","bulb","Why we exist","The gap we are closing"],["about-who","care","Who we help","Caregivers, families and individuals"],["about-promise","shield","What you can count on","How we treat your trust"],["about-progress","clock","Where we are now","Ready, in progress and next"],["about-leadership","people","Our leadership","Our founder and open roles"],["about-questions","chat","Questions about us","Short answers"],["contact","mail","Contact","Send us a message"]],"about","About Minds in Care"]};
Object.entries(MENUS).forEach(([k,[l,h,t]])=>{$("#m-"+k).innerHTML=`<ul>${l.map(([u,i,n,s])=>`<li><a href="#${u}">${flat(i)}<span><b>${n}</b>${s?`<small>${s}</small>`:""}</span></a></li>`).join("")}</ul><p><a href="#${h}">${t}</a></p>`});

document.addEventListener("click",e=>{const a=e.target.closest("[data-collab]");if(a)$("#partner-collab").value=a.dataset.collab;const h=e.target.closest("[data-how]");if(h)$("#volunteer-how").value=h.dataset.how});
document.addEventListener("click",e=>{const a=e.target.closest("[data-cond]");if(a){clear();$("#f-c").value=a.dataset.cond;run()}});

/* ---------- financial & local ---------- */
const FIN={grants:"Financial assistance and grants",medical:"Medical and prescription costs",transport:"Transportation assistance",food:"Food and basic necessities",respite:"Respite care funding",disability:"Disability-related assistance",home:"Home accessibility and modifications",benefits:"Insurance and benefits navigation"};
const FN={grants:"Direct help with bills",medical:"Medicines, copays and treatment",transport:"Rides to appointments",food:"Groceries and meals",respite:"A paid or free break",disability:"Services and equipment",home:"Ramps, repairs and safety",benefits:"Medicare, Medicaid and more"};
const FI={grants:"coin",medical:"pill",transport:"bus",food:"bowl",respite:"moon",disability:"access",home:"house",benefits:"shield"};
$("#fin-jump").innerHTML=Object.entries(FIN).map(([k,n])=>`<a href="#financial-${k}"><i class="ic" data-ic="${FI[k]}"></i><b>${n}</b> <span>${FN[k]}</span></a>`).join("");
$("#fin").innerHTML=Object.entries(FIN).map(([k,n])=>{const a=RESOURCES.filter(r=>r.fin?.includes(k));return`<details class="fold" id="financial-${k}"><summary><h2>${n}</h2><span>${a.length} ${a.length===1?"program":"programs"}</span></summary>${listings(a)}</details>`}).join("");
const LOC={caregiver:"Caregiver organizations",groups:"Support groups",respite:"Respite services",health:"Healthcare facilities",disability:"Disability services",transport:"Transportation",food:"Food assistance",community:"Community assistance"};
function local(){const v=$("#place").value,pl=v==="sl"?"fb":v;
  $("#loc-jump").innerHTML=Object.entries(LOC).filter(([k])=>RESOURCES.some(r=>r.lc?.includes(k)&&(!pl||r.pl?.includes(pl)||k==="health"))).map(([k,n])=>`<a href="#local-${k}">${n}</a>`).join("");
  $("#loc").innerHTML=Object.entries(LOC).map(([k,n])=>{const a=RESOURCES.filter(r=>r.lc?.includes(k)&&(!pl||r.pl.includes(pl)||(k==="health")));return a.length?`<div class="group" id="local-${k}"><h2>${n}</h2>${listings(a)}</div>`:""}).join("")}
$("#place").addEventListener("change",local);local();

/* ---------- guides ---------- */
$("#guide-list").innerHTML=Object.entries(GUIDES).map(([k,g])=>`<li><a href="#${k}"><b>${g.title}</b> <span>${g.for}</span></a></li>`).join("");
const siteUrl=CONFIG.siteUrl||(!framed&&/^https?:/.test(location.protocol)?location.href.split("#")[0]:"");
function sheet(k){const c=CONDITIONS[k];return{title:`${c.name}: take-along sheet`,for:"Appointments, school meetings and family conversations",intro:plain(c.lead),
  steps:["Write down each change you notice, when it started and how often it happens.","Bring a list of all medicines, including vitamins.","Choose your three most important questions and ask those first.","Before you leave, ask who to call if something changes.","Contact one organization on this sheet this week."],
  signs:c.signs,ask:c.ask,warn:c.warn||(c.act?c.act.note:""),org:c.res,groups:[],money:["tx211","bcu","paf"].filter(i=>!c.res.includes(i))}}
$("#sheet-c").innerHTML=`<option value="">Choose a condition</option>`+AZ.map(([k,c])=>`<option value="${guideFor[k]||"sheet-"+k}">${c.name}</option>`).join("");
$("#sheet-form").addEventListener("submit",e=>{e.preventDefault();const v=$("#sheet-c").value;v?location.hash=v:$("#sheet-c").focus()});
function guide(k,g=GUIDES[k]){
  const org=i=>{const r=byId[i];return`<div class="gorg"><b>${esc(r.n)}</b>${r.p?`, ${esc(r.p)}`:""}<br>${esc(r.d)}<br>${esc(r.u.replace(/^https:\/\/(www\.)?/,"").replace(/\/$/,""))}</div>`};
  const ck=k.startsWith("sheet-")?k.slice(6):{"guide-dementia":"dementia","guide-parkinsons":"parkinsons","guide-cerebral-palsy":"cerebral-palsy"}[k],to=ck?"start-"+ck:"financial",what=ck?`everything on ${low(CONDITIONS[ck].name)} in one place`:"help with costs, food, rides and more";
  let qr=`<p><b>Find ${what}</b> on the Minds in Care website.</p>`;
  if(siteUrl){const q=qrcode(0,"M");const at=siteUrl.replace(/#.*$/,"")+"#"+to;q.addData(at);q.make();qr=q.createSvgTag({cellSize:4,margin:8,scalable:true})+`<p><b>Scan for ${what}.</b><br>${esc(at)}</p>`}
  $("#guide").innerHTML=`<div class="guide"><p class="crumb noprint"><a href="#guides">All printable guides</a></p><p class="noprint">${framed?"Printing is available when this page is open on the live website.":`<button type="button" class="btn" id="print">Print or save as PDF</button>`}</p>
<div class="gtop"><div><h1>${g.title}</h1><p>For: ${g.for}</p></div><img src="assets/logo.svg" alt="Minds in Care"></div><p>${g.intro}</p>
<h2>First steps</h2><ol>${g.steps.map(s=>`<li>${s}</li>`).join("")}</ol>
${g.signs?`<h2>Signs to track</h2><ul class="dots signs">${g.signs.map(s=>`<li>${plain(s)}</li>`).join("")}</ul>${g.warn?`<p><b>Urgent:</b> ${plain(g.warn)}</p>`:""}`:""}
<h2>Questions to ask</h2><ul class="asks">${g.ask.map(s=>`<li>${s}</li>`).join("")}</ul>
<h2>Who can help</h2>${g.org.map(org).join("")}
${g.groups.length?`<h2>${k==="guide-financial"?"Local agencies":"Support groups and connection"}</h2>${g.groups.map(org).join("")}`:""}
<h2>Financial and practical help</h2>${g.money.map(org).join("")}
<div class="qr">${qr}</div><p class="gap">Educational information, not medical advice. In an emergency, call 911. For emotional crisis support, call or text 988. Confirm eligibility, cost and hours with each provider. Details checked ${CHECKED}.</p></div>`;
  $("#print")?.addEventListener("click",()=>print());
}

/* ---------- starting page for one condition: where the QR code on each printed guide leads ---------- */
const CHILD=["easter-seals","navigate-tx","hope-for-three"],ADULT=["harris-aaa","hgac-aaa","tx211"];
function start(k){const c=CONDITIONS[k],n=low(c.name),h=hueOf(c),ask=c.ask||GUIDES[guideFor[k]].ask,print=guideFor[k]||"sheet-"+k;
  const own=RESOURCES.filter(r=>r.c.includes(c.key)),take=(a,b,m)=>[...new Set([...a,...b.map(i=>byId[i]).filter(Boolean)])].slice(0,m);
  const near=take(own.filter(r=>r.l==="houston"),c.g==="child"||k==="cerebral-palsy"?CHILD:ADULT,5),money=take(own.filter(r=>r.t.includes("financial")&&!near.includes(r)),["bcu","paf","tx211"],4),list=a=>`<ul class="minis">${a.map(mini).join("")}</ul>`;
  const part=(i,t,b)=>`<section class="part" id="start-${k}-${i}"><h2><i aria-hidden="true">${i}</i> ${t}</h2><div>${b}</div></section>`;
  $("#start").innerHTML=`<div class="head ${HUE[h][1]}"><div class="wrap withart"><div><p class="crumb"><a href="#conditions">Conditions</a> / <a href="#${k}">${c.name}</a></p><h1>${c.name}: start here</h1><p class="lead">Guidance, people to call and questions to ask, gathered on one page. Take what you need today and come back for the rest.</p></div>${ART[h]}</div></div>
<div class="band"><div class="wrap parts">
${part(1,"Understand the condition",`<p>${c.lead}</p>${c.act?`<p class="callout warn"><b>In an emergency, call 911.</b> <a href="#${k}">See the urgent signs and steps</a></p>`:c.warn?`<p class="callout warn"><b>Important:</b> ${c.warn}</p>`:""}<p><a class="btn" href="#${k}">Read the ${n} guide</a></p>`)}
${part(2,"Support for caregivers",`${pairs(c.care.slice(0,3))}<div class="chips gap"><a class="chip" href="#caregivers-first">First-week checklist</a><a class="chip" href="#caregivers-you">Looking after yourself</a><a class="chip" href="#caregivers">All caregiver resources</a></div>`)}
${part(3,"People and organizations to call",`<h3>For ${n}</h3>${list(c.res.map(i=>byId[i]).filter(r=>!near.includes(r)).slice(0,3))}<h3>In and around Houston</h3>${list(near)}<p><a href="#local">All local services</a></p>`)}
${part(4,"Help with costs and daily needs",`${list(money)}<div class="chips"><a class="chip" href="#financial-medical">Medical costs</a><a class="chip" href="#financial-transport">Rides</a><a class="chip" href="#financial-food">Food</a><a class="chip" href="#financial-respite">Respite care</a><a class="chip" href="#financial-benefits">Insurance and benefits</a></div><p class="gap">Only the provider can confirm whether you qualify.</p>`)}
${part(5,"Questions for the next appointment",`<ul class="dots">${ask.map(q=>`<li>${q}</li>`).join("")}</ul><p><a class="btn" href="#${print}">Print these questions</a></p>`)}
${NOTE}</div></div>`}

/* ---------- partners, leaders, contact ---------- */
const HEART=`<svg viewBox="0 0 100 92" aria-hidden="true"><path d="M50 88C20 66 4 48 4 28 4 13 15 4 27 4c10 0 18 5 23 14C55 9 63 4 73 4c12 0 23 9 23 24 0 20-16 38-46 60z"/></svg>`;
const P=CONFIG.partners;
$$("[data-partners]").forEach(e=>e.innerHTML=P.length?P.map(p=>`<div class="gorg"><h3>${/^https:/.test(p.url)?`<a href="${esc(p.url)}">${esc(p.name)}</a>`:esc(p.name)}</h3><p>${esc(p.does)}</p>${pairs([["What they contribute",esc(p.contributes)],["Initiative supported",esc(p.supports)],["How it helps families",esc(p.helps)]].filter(x=>x[1]))}</div>`).join(""):e.dataset.partners==="home"?"<p>We are looking for our first partners. An organization is named as a partner only after a collaboration is formally agreed.</p>":`<p>We are looking for our first partners. Organizations will appear here once a collaboration has been formally agreed, with a short description of what they do, what they contribute and how it helps families.</p><p>Organizations in our Resource Hub are independent listings and are not partners unless they appear on this page.</p>`);
$("#leaders").innerHTML=CONFIG.leaders.length?CONFIG.leaders.map(p=>`<div class="leader"><svg class="mono" viewBox="0 0 100 92" aria-hidden="true"><path d="M50 88C20 66 4 48 4 28 4 13 15 4 27 4c10 0 18 5 23 14C55 9 63 4 73 4c12 0 23 9 23 24 0 20-16 38-46 60z"/><text x="50" y="50">${esc(p.name.split(" ").map(x=>x[0]).join("").slice(0,2))}</text></svg><div><h3>${esc(p.name)}</h3><p class="role">${esc(p.role)}</p>${[].concat(p.bio).map(t=>`<p>${esc(t)}</p>`).join("")}${p.leads?.length?`<h4>What ${esc(p.name.split(" ")[0])} leads</h4><ul>${p.leads.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${/^https:\/\/([a-z]+\.)?linkedin\.com\//.test(p.link||"")?`<p><a class="btn small" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">Connect on LinkedIn<span class="vh"> (opens in a new tab)</span></a></p>`:""}</div></div>`).join(""):`<div class="gorg"><h3>Founder &amp; President</h3><p>Leads Minds in Care, including the Resource Hub, the package programs and outreach to partner organizations.</p></div><p>Minds in Care is youth-led. We add names and introductions only with each person’s consent.</p>`;
const TEAM=CONFIG.team||[],OPEN=TEAM.filter(t=>!t.people?.length);
$("#team").innerHTML=TEAM.map(t=>`<li><i data-flat="${esc(t.icon)}"></i><h3>${esc(t.role)}</h3>${t.about?`<p>${esc(t.about)}</p>`:""}<div class="who">${t.people?.length?t.people.map(p=>`<div class="slot"><span><b>${esc(p.name)}</b>${p.note?`<small>${esc(p.note)}</small>`:""}</span>${HEART}</div>`).join(""):`<div class="slot open"><b>Open position</b>${HEART}</div>`}</div><ul class="dots">${t.does.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></li>`).join("");
if(CONFIG.contactEmail)$("#mail").innerHTML=`Email us at <a href="mailto:${esc(CONFIG.contactEmail)}">${esc(CONFIG.contactEmail)}</a>, or use this form.`;else $("#mail").remove();

/* ---------- forms: [id, label, type or options, required, full width] ---------- */
const FORMS={
 partner:{title:"Partnership inquiry",f:[["org","Organization name","text",1],["name","Contact person","text",1],["email","Email","email",1],["type","Organization type",["Nonprofit","Healthcare provider","School or university","Business","Faith or community group","Government agency","Other"],1],["collab","Type of collaboration",["Educational partnership","Package development or supplies","Sponsorship","Distribution and community outreach","Resource Network","Lead or host an education session","Not sure yet"],1,1],["message","Brief message","area",1,1]]},
 volunteer:{title:"Volunteer and supply interest",f:[["name","Your name","text",1],["email","Email","email",1],["how","How would you like to help?",["Research and check resources","Care package drives","Brain health awareness projects","Caregiver appreciation campaign","Educational events","Join the leadership team","Donate supplies or sponsor","Something else"],1],["age","Age group",["18 or older","Under 18, with a parent or guardian’s permission"],1],["message","Anything else we should know?","area",0,1]]},
 contact:{title:"General message",f:[["name","Your name","text",1],["email","Email","email",1],["message","Message","area",1,1]]},
 business:{title:"Business partnership request",f:[["org","Business name","text",1],["name","Contact person","text",1],["email","Business email","email",1],["link","Website","url",0],["type","Business category",["Massage or wellness","Spa or salon","Coffee shop or bakery","Restaurant or meal service","Entertainment or recreation","Flowers or gifts","Pharmacy or medical supply","Retail or online store","Home or personal services","Other"],1],["interest","Type of partnership",["Give a discount","Offer a free service or experience","Donate products or supplies","Sponsor caregiver appreciation","Support Family Resource Packages","Join a community campaign","Affiliate relationship","More than one of these","Not sure yet"],1],["offer","What would you like to offer or contribute?","area",1,1],["message","Anything else we should know?","area",0,1],["consent","I agree that Minds in Care may store and use these details to review and answer my request. I understand that sending this form does not create a partnership.","check",1,1]]},
 suggest:{title:"Resource Hub update",f:[["kind","What would you like to do?",["Submit a resource or program","Correct a listing","Offer educational material"],1,1],["name","Organization or listing name","text",1],["link","Website","url",0],["type","Type of resource",["Educational material","Support program","Financial help","Local service","Something else"],0],["area","Area served","text",0],["role","Do you work with this organization?",["Yes, I represent it","No, I am recommending it"],0,1],["message","Details, such as who can use it and the cost, or what needs correcting","area",1,1],["email","Your email, if we may follow up","email",0,1]]}
};
$$("[data-form]").forEach(form=>{
  const k=form.dataset.form,F=FORMS[k];
  form.innerHTML=F.f.map(([id,l,t,req,full])=>{const i=`${k}-${id}`,at=`id="${i}" name="${id}" ${req?"required":""} aria-describedby="${i}-e"`,ac=id==="email"?'autocomplete="email"':id==="name"&&k!=="suggest"?'autocomplete="name"':"";
    if(t==="check")return`<div class="f full consent"><label for="${i}"><input type="checkbox" value="Yes" ${at}><span>${l}</span></label><p class="err" id="${i}-e" hidden></p></div>`;return`<div class="f${full?" full":""}"><label for="${i}">${l}${req?"":" (optional)"}</label>${Array.isArray(t)?`<select ${at}><option value="">Choose one</option>${t.map(o=>`<option>${o}</option>`).join("")}</select>`:t==="area"?`<textarea ${at}></textarea>`:`<input type="${t}" ${at} ${ac}>`}<p class="err" id="${i}-e" hidden></p></div>`}).join("")+`<div hidden><input name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"></div><div class="full"><button class="btn">${CONFIG.formEndpoint?"Send":"Prepare message"}</button></div><div class="full" data-out role="status"></div>`;
  const check=x=>{const e=$(`#${x.id}-e`),v=x.validity,m=v.valid?"":v.valueMissing?x.type==="checkbox"?"Please tick this box to send the form.":"Please fill this in.":x.type==="email"?"Enter an email address like name@example.com.":"Enter a full web address, starting with https://";x.setAttribute("aria-invalid",!v.valid);e.hidden=v.valid;e.textContent=m;return v.valid};
  form.addEventListener("input",e=>{if(e.target.hasAttribute("aria-invalid"))check(e.target)});
  form.addEventListener("submit",async e=>{
    e.preventDefault();const bad=[...form.elements].filter(x=>x.id&&x.name&&!check(x));if(bad.length)return bad[0].focus();
    const d=new FormData(form),out=form.querySelector("[data-out]"),text=F.title+"\n\n"+F.f.map(([id,l,t])=>`${t==="check"?"Agreed to the use of these details":l}: ${d.get(id)||"-"}`).join("\n");
    const copy=msg=>{out.innerHTML=`<div class="sent"><p><b>${msg}</b></p><label for="${k}-copy">Your message</label><textarea id="${k}-copy" readonly></textarea><button type="button" class="btn line">Copy message</button></div>`;out.querySelector("textarea").value=text;out.querySelector("button").onclick=async b=>{try{await navigator.clipboard.writeText(text);b.target.textContent="Copied"}catch{out.querySelector("textarea").select()}}};
    if(!CONFIG.formEndpoint)return copy(CONFIG.contactEmail?`Nothing has been sent yet. Copy this message and email it to ${esc(CONFIG.contactEmail)}.`:"Nothing has been sent yet. Online sending isn’t switched on, so please copy your message and keep it for now.");
    if(d.get("_gotcha"))return;
    for(const[n,v]of[...d])if(!v)d.delete(n); // blank optional answers can be rejected by form services
    d.append("form",F.title);d.append("_subject","Minds in Care: "+F.title);const b=form.querySelector("button");b.disabled=true;out.textContent="Sending…";
    let kept=false;if(k==="business"&&BEN.db)try{const v=n=>(d.get(n)||"").trim();kept=await BEN.apply({business_name:v("org"),contact_name:v("name"),email:v("email"),website:v("link")||null,category:v("type"),interest:v("interest"),proposal:v("offer"),extra:v("message")||null,consent:true})}catch{}
    try{const r=await fetch(CONFIG.formEndpoint,{method:"POST",body:d,headers:{Accept:"application/json"}});if(!r.ok&&!kept)throw 0;form.reset();out.innerHTML=`<div class="sent"><p><b>Thank you. Your message was sent.</b></p></div>`}
    catch{if(kept){form.reset();out.innerHTML=`<div class="sent"><p><b>Thank you. Your message was sent.</b></p></div>`}else copy(framed?"This preview can’t send messages, so nothing was sent. The form works on the live website.":"Your message could not be sent. Please try again later, or copy it below.")}
    b.disabled=false});
});

/* ---------- choose-your-situation panels ---------- */
const PICK={
home:[
 ["We don’t have a diagnosis yet","A doctor is the place to start. Here is how to get checked and what to bring.",[["Not diagnosed yet?","not-diagnosed"],["When to seek medical care","brain-health-care"],["Caregiver resources","caregivers"]]],
 ["We just got a diagnosis","Start with the basics, then make one call. The rest can wait.",[["Find the condition page","conditions"],["Print a sheet for the next appointment","guides"],["First-week checklist","caregivers-first"]]],
 ["I’m caring for someone","Practical help for the person you care for, and for you.",[["Caregiver resources","caregivers"],["Find a break from caregiving","relax"],["Supplies and discounts","benefits"],["Join a support group","local-groups"]]],
 ["My child has a condition","Support for school, therapy and family life.",[["Childhood conditions","conditions-child"],["Disability services near Houston","local-disability"],["Autism","autism"],["Cerebral palsy","cerebral-palsy"]]],
 ["I have a condition myself","Information you can use and share at your own pace.",[["Find your condition","conditions"],["Get a short list of support","finder"],["Words you may hear","brain-health"]]],
 ["I’m worried about costs","Look for help by the kind of cost you have.",[["Medical and prescription costs","financial-medical"],["Food and necessities","financial-food"],["Rides to appointments","financial-transport"],["Insurance and benefits","financial-benefits"]]],
 ["I want to help","There is a role for people and organizations.",[["Volunteer or give supplies","get-involved"],["Become a partner","partnerships-join"],["Suggest a resource","suggest"]]]],
give:[
 ["Time","Help research resources now, or register interest in package drives, awareness projects and events.",[["See the volunteer roles","get-involved-roles"],["How volunteer hours work","get-involved-hours"],["Fill in the volunteer form","get-involved-volunteer"]]],
 ["Supplies or funding","Contribute items such as notebooks and folders, or cover the cost of a group of packages.",[["How giving works","get-involved-give"],["Tell us what you have in mind","get-involved-volunteer"]]],
 ["Knowledge","Suggest a resource, correct a listing or offer educational material for review.",[["How the Resource Network works","network"],["Open the resource form","suggest"]]],
 ["My organization’s support","Nonprofits, clinics, schools and faith groups can help shape and distribute our programs.",[["See ways to partner","partnerships"],["Start a conversation","partnerships-join"]]]]};
$$("[data-pick]").forEach(e=>{const k=e.dataset.pick;e.innerHTML=tabs("pick-"+k,PICK[k].map(([t,d,l])=>[t,`<p>${d}</p><ul class="lines">${l.map(([n,h])=>`<li><a href="#${h}">${n}</a></li>`).join("")}</ul>`]),"Choose one")});

/* ---------- caregiver checklist ---------- */
const TODO=["Write down the diagnosis, the doctor’s name and the date of the next visit","List every medicine, dose and allergy on one page","Put insurance cards and legal papers in one folder","Choose two people to call in an emergency and tell them","Ask what signs mean you should call the doctor or 911","Walk through the home and fix one fall or safety risk","Contact one support organization","Put one break for yourself on the calendar"];
let done=new Set(store.get("mic-todo",[]));
const todoN=()=>$("#todo-n").textContent=done.size===TODO.length?"All done. That is a strong start.":`${done.size} of ${TODO.length} done`;
$("#todo").innerHTML=TODO.map((t,i)=>`<li><label for="td-${i}"><input type="checkbox" id="td-${i}" ${done.has(i)?"checked":""}><span>${t}</span></label></li>`).join("");todoN();
$("#todo").addEventListener("change",e=>{const i=+e.target.id.slice(3);e.target.checked?done.add(i):done.delete(i);store.set("mic-todo",[...done]);todoN()});

/* ---------- brain tour and glossary ---------- */
const TOUR=[
 ["Frontal lobes","Behind the forehead. They help with planning, judgment, personality, speech and voluntary movement.",["frontotemporal-dementia","adhd","traumatic-brain-injury"]],
 ["Temporal lobes","At the sides, near the ears. They help with memory, hearing and understanding language.",["alzheimers","aphasia","epilepsy"]],
 ["Parietal lobes","Toward the top and back. They make sense of touch, space and where the body is.",["stroke","brain-tumor"]],
 ["Occipital lobes","At the back. They process what the eyes see.",["migraine","stroke"]],
 ["Cerebellum","Below the main part of the brain, at the back. It coordinates balance, posture and smooth movement.",["ataxia","chiari-malformation"]],
 ["Basal ganglia","Deep inside the brain. These clusters help start and control movement.",["parkinsons","huntingtons","dystonia"]],
 ["Brainstem","Connects the brain to the spinal cord. It controls breathing, heart rate and other automatic functions.",["stroke","traumatic-brain-injury"]],
 ["Spinal cord","A bundle of nerves running down the back. It carries signals between brain and body.",["spinal-cord-injury","multiple-sclerosis","spina-bifida","als"]],
 ["Nerves and muscles","Nerves branch from the brain and spinal cord to every part of the body. They carry movement and feeling.",["peripheral-neuropathy","guillain-barre","myasthenia-gravis","muscular-dystrophy"]]];
$("#tour").outerHTML=tabs("tour",TOUR.map(([t,d,c])=>[t,`<h3>${t}</h3><p>${d}</p><p><b>Conditions that can affect it</b></p><div class="chips">${c.map(k=>`<a class="chip" href="#${k}">${CONDITIONS[k].name}</a>`).join("")}</div>`]),"Parts of the nervous system").replace('class="tabs"','class="tabs side"');
const terms=()=>{const q=$("#term-q").value.toLowerCase().trim(),a=TERMS.filter(t=>(t[0]+" "+t[1]).toLowerCase().includes(q)).sort((x,y)=>x[0].localeCompare(y[0]));$("#terms").innerHTML=a.length?a.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join(""):"<div><dd>No match. Try part of the word.</dd></div>"};
$("#term-q").addEventListener("input",terms);terms();

/* ---------- where to next ---------- */
const NI={stories:"chat",conditions:"brain",caregivers:"care",find:"lens",guides:"book",finder:"list",local:"pin",financial:"coin",initiatives:"box","get-involved":"people",partnerships:"link",about:"award",contact:"mail",relax:"cup",supplies:"bag",offers:"tag",products:"box","benefits-card":"card",business:"office",hub:"book"};
const NEXT={conditions:["caregivers","find","guides"],hub:["finder","conditions","local"],find:["finder","conditions","guides"],finder:["find","conditions","caregivers"],caregivers:["local","financial","guides"],financial:["local","caregivers","find"],local:["financial","caregivers","find"],"brain-health":["conditions","guides","find"],guides:["conditions","find","local"],guide:["guides","conditions","find"],network:["find","partnerships","get-involved"],initiatives:["get-involved","partnerships","about"],stories:["caregivers","local","initiatives"],partnerships:["initiatives","get-involved","contact"],"get-involved":["initiatives","partnerships","about"],about:["initiatives","partnerships","contact"],contact:["find","get-involved","about"],condition:["caregivers","financial","local"],start:["caregivers","find","contact"],benefits:["financial","caregivers","hub"],"not-diagnosed":["caregivers","guides","financial"],relax:["caregivers","offers","supplies"],supplies:["products","financial","relax"],offers:["relax","financial","benefits-card"],products:["supplies","offers","financial"],"benefits-card":["offers","relax","business"],business:["partnerships","initiatives","contact"]};
const NAMEOF={conditions:["Conditions A to Z","Signs, daily life and who can help"],caregivers:["Caregiver resources","Practical steps and support for you"],find:["Search all resources","Filter by condition, place and type of help"],guides:["Printable guides","Take a sheet to your next appointment"],finder:["Guided finder","Three questions, then a short list"],local:["Services near Houston","Support close to home"],financial:["Financial assistance","Help with costs, food, rides and more"],initiatives:["Our initiatives","Five program areas"],stories:["Caregiver stories","Real experiences, shared with permission"],"get-involved":["Get involved","Give time, supplies or knowledge"],partnerships:["Partnerships","Work with us as an organization"],about:["About us","Why Minds in Care exists"],contact:["Contact","Send us a message"],hub:["Resource Hub","Conditions, care and local help"],relax:["Relaxation and respite","Ways to take a break"],supplies:["Everyday care supplies","What helps and what to compare"],offers:["Discounts and offers","Savings you can use now"],products:["Recommended products","Examples and prices"],"benefits-card":["Benefits Card","Partner offers in one place"],business:["For businesses","Partner With Minds in Care"]};
function nextUp(p){const a=NEXT[p];$("#next").innerHTML=a?`<nav class="wrap" aria-label="Where to go next"><h2>Where to next?</h2><ul>${a.map(k=>`<li><a href="#${k}">${flat(NI[k])}<b>${NAMEOF[k][0]}</b> <span>${NAMEOF[k][1]}</span></a></li>`).join("")}</ul></nav>`:""}

/* ---------- assistant: matches questions to this site's own pages and listings.
   It runs in the visitor's browser. Nothing typed here is sent to us or saved. A question goes to Wikipedia only after the visitor chooses to search the web. ---------- */
const CHIPS=["Find respite care near Houston","What are the signs of a stroke?","Help paying for medicine","I’m a new caregiver"];
const has=(t,re)=>re.test(t);
const RX={
 crisis:/suicid|\b(ways?|how|want|trying|going) to die\b|how (can|do|could|should) i die|painless(ly)? (death|die|way)|hang(ing)? (my|him|her)self|noose|(lethal|fatal|deadly) (dose|amount)|kill(ing)? (my|him|her|your|them) ?sel(f|ves)|end (my|it) (life|all)|want(s|ed)? to die|wish i (was|were) dead|better off (dead|without me)|(don.?t|do not) want to (live|be here|be alive|wake up)|(hurt|cut|harm)(ing)? (my|him|her) ?self|self.?harm|no reason to live|(can.?t|cannot) (go on|take (it|this) any ?more)|hopeless|worthless/i,
 danger:/(hits|hitting|beats|beating|abus\w*|hurts|hurting|threaten\w*) (me|my|him|her|us)\b|being abused|not safe at home|unsafe at home|neglect(ed|ing)/i,
 now:/^\W*(911|emergency|help me)\W*$|(not|isn.?t|stopped|stops) breathing|unconscious|unresponsive|passed out|(won.?t|can.?t|cannot|not|will not) wak(e|ing)|(having|having another|in the middle of) a?n? ?(stroke|seizure)|seizure.*(\d+|few|several|ten|five|six) ?min|seizure.*(won.?t|not|hasn.?t|doesn.?t|still) (stop|going)|still seizing|(face|mouth|smile).*(droop|numb|crooked)|droop\w* face|collapsed|overdos|took too (many|much)|chok(ing|ed)|chest pain|(can.?t|cannot|trouble|hard to|difficulty) breath\w*|sudden(ly)?\b.*(headache|weak|numb|confus|vision|blind|see\b|speech|speak|talk|walk|paraly|move)|worst headache|stiff neck.*fever|fever.*stiff neck/i,
 advice:/\b(should (i|we|he|she|they)\b.*\b(take|stop|start|increase|try|give|go off|skip)|can (i|we|he|she) (give|take|stop|skip|mix|crush)|dos(e|es|age)|pills?|tablets?|ibuprofen|advil|tylenol|aspirin|melatonin|cbd|supplements?|how much .*(medicine|medication|mg)|how many (mg|milligrams?)|\d+ ?mg|do i have|does (he|she|my [\w ]+) have|diagnose|(is|are) .*(safe|ok|okay) (to|for)|side effects?|cure|drive|driving|best (treatment|medicine|medication))\b/i,
 low:/overwhelm|exhausted|burn(t|ed|ing)? ?out|stressed|lonely|alone in this|can.?t cope|depress|anxious|anxiety|crying|guilty/i,
 hi:/^(hi|hello|hey|good (morning|afternoon|evening))\b[\s!.]*$/i,thanks:/^(thanks|thank you|thx|ok|okay|great)\b[\s!.]*$/i,
 you:/are you (a |an )?(real|human|person|ai|bot|robot|doctor|nurse)|who are you\b(?!r)|what are you\b|what can you do/i,
 signs:/\b(sign|signs|symptom|symptoms|look like|warning)\b/i,care:/\b(care|caring|caregiver|caregiving|husband|wife|mom|mother|dad|father|parent|child|son|daughter|look after)\b/i,
 ask:/\b(doctor|appointment|questions?|ask|print|sheet)\b/i,
 need:/\b(help|find|near|houston|fort bend|sugar ?land|harris|texas|support|group|groups|respite|break|ride|rides|transport\w*|pay\w*|money|cost\w*|bill\w*|financial|grant\w*|insurance|medicare|medicaid|food|meal\w*|ramp\w*|services?|organi[sz]ations?|clinic|helpline|hotline|phone|call|program\w*|resources?)\b/i};
let lastCond=null;
const btns=a=>`<div class="chips">${a.map(([t,h])=>`<a class="chip" href="#${h}">${t}</a>`).join("")}</div>`;
const dot=t=>esc(t).replace(/\.$/,"")+".";
const mini=r=>`<li><a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.n)}<span class="vh"> (opens in a new tab)</span></a>${r.p?` <a class="ph" href="${tel(r.p)}">${esc(r.p)}</a>`:""}<span>${dot(r.where)} ${dot(r.cost)}</span></li>`;
const GENERIC=/^(houston|fort|bend|sugar|land|sugarland|harris|texas|local|nearby|call|phone|number|helpline|hotline|resources?|services?|organi[sz]ations?|programs?|patients?|families|family|clinics?|center|centers|support)$/;
const LEAD=/^(houston|fort|bend|sugar|land|sugarland|harris|texas|local|nearby|groups?|respite|helpline|hotline|phone|number|call|support|break|services?|organi[sz]ations?|resources?)$/;
function lookFor(q,cond){
  const place=/houston|fort bend|sugar ?land|harris|near me|nearby|local/i.test(q)?["houston"]:/texas/i.test(q)?["texas","houston"]:null;
  const cw=cond?new Set(QW(cond.name+" "+cond.aka)):new Set(),rest=QW(q).filter(w=>!cw.has(w)&&!GENERIC.test(w)&&!(cond&&CIX.find(x=>x.c===cond).a.includes(" "+w)));
  const res=rest.length?search(rest.join(" ")):{list:RESOURCES.map(r=>({r,s:0})),exact:true};
  let l=res.list.map(x=>x.r);
  if(cond){const own=RESOURCES.filter(r=>r.c.includes(cond.key)),m=l.filter(r=>r.c.includes(cond.key)),any=rest.some(w=>!/^groups?$/.test(w))&&res.exact?l.filter(r=>r.c.includes("any")&&!m.includes(r)):[];
    l=[...m,...any,...own.filter(r=>!m.includes(r)&&(!rest.some(w=>/^groups?$/.test(w))||r.t.includes("groups")||r.t.includes("helpline"))).sort((a,b)=>cond.res.includes(b.id)-cond.res.includes(a.id))];if(!l.length)l=cond.res.map(i=>byId[i])}
  if(/\b(rent|housing|homeless|evict\w*|utilit\w*|electric\w*|shelter|water bill)\b/i.test(q))l=[byId.tx211,...l.filter(r=>r.id!=="tx211"&&r.c.includes("any"))];
  if(place){const near=l.filter(r=>place.includes(r.l));l=[...near,...l.filter(r=>!near.includes(r))]}
  return{l,near:!place||l.some(r=>place.includes(r.l))}}
/* Answers about Minds in Care and this website. Keep them true to the pages they link to.
   Each one: [words to look for, answer, links, true if it should win even when a condition is named] */
const LEADS=CONFIG.leaders.length?`It is led by ${CONFIG.leaders.map(p=>`${esc(p.name)}, ${esc(p.role)}`).join("; ")}.</p><p>${esc([].concat(CONFIG.leaders[0].bio)[0])}`:"It is led by its Founder & President. Names are added to the site only with each person’s consent.";
const WHAT=`<p><b>Minds in Care is a youth-led community organization for people and families affected by neurological conditions.</b></p><p>This website brings reliable information and support into one place. It has ${NC} condition pages, ${RESOURCES.length} listings for organizations and services, caregiver guidance, and printable guides. It is all free to use.</p><p>We are also developing care packages for caregivers and families.</p>`;
const SITE="(this|the|your|ur) ?(web ?site|site|web ?page|page|app|org|organi[sz]ation|group|place)";
const ANSWERS=[
[/\b(caregiver|appreciation|family|resource|care)? ?(package|packages|care box|care boxes)\b.*\b(get|request|order|receive|available|ready|sign up|now|yet|when|ship|deliver\w*)\b|\b(get|request|order|receive|when|available|send me|sign up)\b.*\bpackages?\b/,`<p><b>You can’t request a package yet.</b> Both package programs are still in development, and none have gone out.</p><p>We are planning the contents and looking for organizations to work with. The printable guides and condition pages are ready to use now.</p>`,[["Our initiatives","initiatives"],["Printable guides","guides"]],1],
[/\b(products?|supplies|items?)\b.*\b(cures?|treats?|heals?|prevents?)\b|\b(cures?|treats?|heals?|prevents?)\b.*\b(products?|supplies)\b/,`<p><b>No product listed here treats, cures or prevents a condition.</b> They are everyday aids, such as easier-to-hold utensils and bed pads.</p><p>A doctor can explain which treatments are available.</p>`,[["Recommended products","products"],["What to ask a professional about","supplies-ask"]],1],
[/\b(eye ?drops?|supplements?|vitamins?|wheelchairs?|walkers?|bed ?rails?|braces?|thickener|compression (socks|stockings))\b.*\b(buy|get|best|recommend\w*|need|should)\b|\b(buy|best|recommend\w*|which|what)\b.*\b(eye ?drops?|supplements?|vitamins?|wheelchairs?|walkers?|bed ?rails?|braces?|thickener|compression (socks|stockings))\b/,`<p><b>Please ask a health professional before you buy that.</b> The wrong type or fit can cause harm, so this site doesn’t suggest one.</p><p>A pharmacist can help with drops and supplements. An occupational or physical therapist can help with equipment and fit. We also list programs that may help with the cost.</p>`,[["What to ask a professional about","supplies-ask"],["Help with costs","financial"]],1],
[/\b(affiliate|sponsored|commissions?|paid (links?|ads?|placements?))\b|\b(earn|make|get)\b.*\bmoney\b.*\b(links?|products?|offers?)\b/,`<p><b>Any affiliate link or sponsored item is labeled beside the link.</b> There are none on the site today, and we earn nothing from the current product links.</p><p>Payment never changes the order of a list or what the Resource Hub includes.</p>`,[["What the labels mean","benefits-labels"],["Recommended products","products"]],1],
[/\bbenefits? card\b|\bmembership card\b/,`<p><b>The Benefits Card is a page that will show partner offers and how to use them.</b> No businesses have joined yet, so it doesn’t give a discount today.</p><p>You can use the public discounts we list now.</p>`,[["Benefits Card","benefits-card"],["Discounts and offers","offers"]],1],
[/\b(my|our|a|small|local) (\w+ )?(business|company|store|shop|salon|spa|restaurant|cafe|bakery)\b.*\b(partner|help|join|offer|donate|sponsor|discount|support|give)\b|\b(partner|join|offer|donate|sponsor)\b.*\b(my|our|as a) (business|company|store|shop|salon|spa|restaurant|cafe)\b|\bbusiness partner(ship)?s?\b/,`<p><b>We would like to hear from you.</b> Businesses can give a discount, donate supplies, offer a service or sponsor our work.</p><p>We review every request and agree on the details with you before anything is published.</p>`,[["Partner With Minds in Care","business"],["Send the form","business-apply"]],1],
[/\b(discounts?|coupons?|deals|perks|special offers?|benefits (for|page|section)|caregiver benefits)\b/,`<p><b>We list discounts you can use now,</b> such as reduced park entry, museum tickets, bus and rail fares, and phone bills. Each one says who qualifies and how to use it.</p><p>These are public offers. Partner offers from businesses will be added once they are agreed.</p>`,[["Discounts and offers","offers"],["Help with costs","financial"]]],
[/\b(relax\w*|massages?|spa|spas|unwind|day out|outings?|fun things|things to do|treat myself|self ?-?care ideas)\b/,`<p><b>Here are some low-cost ways to take a break,</b> including accessible trails, parks, a museum discount and free calls with other caregivers. We also list respite care, so someone can step in while you rest.</p>`,[["Relaxation and respite","relax"],["Find respite care","relax-respite"]]],
[/\b(diapers?|briefs|pull ?-?ups|incontinence|bed ?pads?|underpads?|wipes|gloves|utensils|reachers?|grabbers?|button hooks?|sock aids?|adaptive (tools?|equipment|products?|clothing)|care supplies|caregiving supplies|recommended products?|products?)\b(?!.*\b(cure|treat|heal)\b)/,`<p><b>Our supplies guide explains what each item is for and what to compare.</b> The product page lists examples with prices, grouped by everyday need.</p><p>Ask a health professional about medicines, mobility equipment or anything for a wound. In Texas, <a href="tel:211">2-1-1</a> can tell you about free supplies nearby.</p>`,[["Everyday care supplies","supplies"],["Recommended products","products"],["Ways to pay less","supplies-save"]],1],
[/\btutor(s|ing|ed)?\b/,`<p><b>We don’t offer tutoring.</b> Our work focuses on neurological health information and support for families and caregivers. Students are welcome to volunteer.</p>`,[["Volunteer roles","get-involved-roles"]]],
[/\b(volunteer(ing)?|service) hours?\b|\bhours?\b.*\bvolunteer\w*\b|\bvolunteer\w*\b.*\bhours\b/,`<p><b>We record hours for work that is finished and confirmed.</b> You sign in, complete the task, and we confirm it before recording your time. Signing up does not earn hours on its own.</p><p>If you need hours for school, check its rules first.</p>`,[["How hours work","get-involved-hours"],["Volunteer roles","get-involved-roles"]],1],
[/\bcaregiver voices\b|\b(your|take|caregiver) survey\b|\bneeds report\b/,`<p><b>Caregiver Voices is a project we are planning.</b> Caregivers will be invited to say what was hard to find and what would help. We will share anonymous results and use them to improve our work.</p><p>We are not collecting answers yet. An adult advisor will review the questions and privacy plan first.</p>`,[["Caregiver Voices","initiatives-voices"]],1],
[/\b(workshops?|webinars?|presentations?|guest speakers?|education(al)? (program|session|event)s?)\b|\b(your|upcoming|have|any|host|hold|hosting) (any |upcoming )?events?\b|^\W*events?\W*$/,`<p><b>We are planning free education sessions, and no dates are set yet.</b> Minds in Care will organize them, and qualified professionals will teach. The printable guides are ready now.</p>`,[["Education program","initiatives-education"],["Printable guides","guides"]]],
[/\bresource network\b/,`<p><b>The Resource Network lets organizations share programs through the Resource Hub.</b> We review each submission, credit the organization, link to it and recheck it over time.</p>`,[["How it works","network"],["Submit a resource","suggest"]],1],
[/\binitiatives?\b|\b(your|minds in care|this organizations?) programs?\b|\bprograms (do|does|are|that) (you|minds in care)\b|^\W*what programs\W*$/,`<p><b>Our work has five areas.</b></p><ul><li><b>Digital access:</b> the free Resource Hub, open now.</li><li><b>Family and caregiver support:</b> two package programs, in development.</li><li><b>Education:</b> printable guides now, with free sessions planned.</li><li><b>Community:</b> volunteer roles, starting with resource research.</li><li><b>Resource Network:</b> organizations can submit resources now.</li></ul>`,[["Programs at a glance","initiatives-status"],["Volunteer roles","get-involved-roles"]]],
[/\bpackages?\b/,`<p><b>We are developing two kinds of packages.</b></p><ul><li><b>Caregiver Appreciation Packages</b> are a thank-you. We plan to include a handwritten note, a notebook, small comfort items and a sheet of support contacts.</li><li><b>Family Resource Packages</b> are for families after a diagnosis. We plan to include a printed guide, educational materials, practical supplies and a QR code to matching pages here.</li></ul><p>No packages have gone out yet.</p>`,[["Our initiatives","initiatives"],["Help make them","get-involved"]],1],
[/\bwho are (your|ur|the) (partners?|sponsors?)\b|\b(do|does) .*\bhave (any )?(partners?|sponsors?)\b|\b(current|list of) partners\b/,P.length?`<p><b>Our partners are ${P.map(p=>esc(p.name)).join(", ")}.</b></p><p>Other organizations in the Resource Hub are independent listings, not partners.</p>`:`<p><b>We don’t have formal partners yet.</b> We are looking for our first ones.</p><p>Organizations in the Resource Hub are independent listings. An organization is named as a partner only after a collaboration is agreed.</p>`,[["Partnerships","partnerships"]],1],
[/\bpartner(s|ing|ship|ships)?\b.*\b(with|become|how|you|us)\b|\b(become|how|can|want|like)\b.*\b(partner|partnership|collaborate|sponsor)\b|^\W*(partner|partnerships?|sponsor|collaborat\w*)\W*$/,`<p><b>Yes, we would like to hear from you.</b> Organizations can review educational materials, help develop packages, sponsor supplies or connect us with families.</p><p>Fill in the short partnership form with a rough idea of what you have in mind.</p>`,[["Partnership form","partnerships-join"],["Ways to collaborate","partnerships-ways"]],1],
[/\bvolunteer\w*\b/,`<p><b>There are five volunteer roles.</b> Resource research is open now. Package drives are in development, and awareness projects, the appreciation campaign and event help are planned. You can register interest in any of them.</p><p>If you are under 18, please ask a parent or guardian before you send it.</p>`,[["Volunteer roles","get-involved-roles"],["Volunteer form","get-involved-volunteer"]],1],
[/\bdonat\w*\b|\bgive (money|supplies)\b/,`<p><b>You can donate supplies or sponsor a group of packages.</b> Useful items include notebooks, pens, folders, tissues and tote bags.</p><p>This website does not take payments, so tell us what you have in mind and we will talk it through.</p>`,[["Donate or sponsor","get-involved-give"],["Send the form","get-involved-volunteer"]],1],
[/^\W*(how|what|where) (can|do|could) (i|we) (do to )?(help( out)?|get involved|support)( you| u| minds in care| out| this| the site)?\W*$|\bget involved\b/,`<p><b>There are a few ways to help.</b> You can give time, supplies or knowledge, or bring in your organization. You can also suggest a resource we are missing.</p>`,[["Get involved","get-involved"],["Partnerships","partnerships"],["Suggest a listing","suggest"]]],
[/\b(open|leadership|director|officer|executive|vice president) (roles?|positions?|team|jobs?)\b|\b(join|apply|part of|on) (your|the|for your) (team|leadership|board|staff)\b|\b(directors?|vice president|evp|coo)\b.*\b(of|who|you|role)\b|\b(who|become|be)\b.*\b(directors?|vice president|evp|coo)\b|\b(are you|you) (hiring|recruiting)\b/,OPEN.length?`<p><b>We are building a leadership team.</b> Open roles now: ${OPEN.map(t=>esc(t.role)).join("; ")}.</p><p>The About page explains what each role does.</p>`:`<p><b>Our leadership team is listed on the About page,</b> with what each person does.</p>`,[["Leadership team","about-team"],["Volunteer roles","get-involved-roles"]]],
[/\b(who|whos) (made|make|makes|created?|runs?|run|owns?|started|founded|built|is behind|behind|leads?|the founder|is the founder|is in charge)\b(?!.*\b(disease|syndrome)\b)|\b(founder|president|leadership|your team|ceo)\b|\bcody\b|\bpham\b/,`<p><b>Minds in Care is a youth-led community organization.</b> ${LEADS}</p>`,[["Our leadership","about-leadership"],["Contact us","contact"]]],
[/\b(mission|purpose)\b|\b(your|the|our) (vision|goals?)\b|^\W*vision\W*$|\bwhy (does|do|did|was|is|are) (this|it|you|minds in care|the (site|website))\b.*\b(exist|made|created|started?|here|do this)\b/,`<p><b>Our mission is to improve the lives of people and families affected by neurological conditions</b> by making reliable health information, practical resources and caregiver support easier to reach.</p><p>Many good organizations already exist. The hard part is often finding the right one and knowing whom to call, so we bring them together here.</p>`,[["Our mission","about-mission"],["Why we exist","about-why"]]],
[/\b(non ?-?profit|charity|501|tax ?-?(exempt|deductible)|registered)\b.*\b(you|this|minds in care|site|website)\b|\b(are you|is (this|it|minds in care))\b.*\b(non ?-?profit|charity|501|tax|registered|legit|real organization)\b/,`<p><b>Minds in Care is a youth-led community organization.</b> This website doesn’t list a formal nonprofit registration, so please ask us directly if you need that for a donation or partnership.</p>`,[["Contact us","contact"],["About us","about"]]],
[/\b(is|are|does|do)\b.*\b(this|it|the (site|website|guides?|resources|listings)|everything|you|using)\b.*\b(free|cost|charge|pay)\b(?! (for|clinic|care))|\bneed (an account|to (sign up|register|log ?in|pay))\b|\b(make|create) an account\b/,`<p><b>Yes, this website is free, and you don’t need an account.</b></p><p>Some organizations we list charge for their services. Each listing says what we know about cost, so confirm it with them.</p>`,[["Search all resources","find"],["Help with costs","financial"]]],
[/\b(private|privacy|confidential|anonymous|track(ing|ed)?|cookies)\b|\b(store|save|keep|collect|share|sell|see|read)\b.*\b(my|personal|our)\b.*\b(info|information|data|details|answers|questions|chat|messages?|searches)\b|\bwho can (see|read) (this|what i|my)\b/,`<p><b>We don’t receive what you type here.</b> The search, guided finder and assistant work in your browser. If you choose “Search the web”, your question goes to Wikipedia.</p><p>If you send a form, we do receive what you wrote, through an outside form service. Please leave out private health details.</p>`,[["Privacy","accessibility"]]],
[/\b(add|suggest|submit|recommend|list)\b.*\b(resource|listing|organization|organisation|service|program)s?\b(?!.*\b(for|near)\b)|\b(listing|link|number|phone|info|information|page|address)\b.*\b(wrong|outdated|out of date|broken|incorrect|changed|not working|doesnt work)\b|\b(report|fix|correct)\b.*\b(listing|mistake|error|problem|link)\b/,`<p><b>Please tell us, and we will review it.</b> Use the short form to submit a resource or correct a listing. We credit the organization and link to it.</p><p>You can also choose “Report a problem” on any listing.</p>`,[["Submit or correct a resource","suggest"],["How the network works","network"]],1],
[/\b(how|who|where)\b.*\b(listings?|resources|organi[sz]ations)\b.*\b(chosen|choose|picked|pick|selected|select|checked|come from)\b|\b(where|how)\b.*\b(info|information|facts|content|sources?)\b.*\b(from|check\w*|get|gets)\b|\b(reliable|trustworthy|accurate|trust (this|you|the))\b|\bsources?\b.*\b(use|used)\b/,`<p><b>We use established sources and name them.</b> Condition pages are written in plain language from publishers such as MedlinePlus, and each page says which ones it used.</p><p>Listings are established nonprofits, public agencies and healthcare institutions. Each shows when its details were last checked. Details can change, so confirm them with the provider.</p>`,[["How listings are chosen","hub"],["What you can count on","about-promise"]],1],
[/\b(can|do|will|does) (you|u|this|it|the site|minds in care)\b.*\b(medical|health|clinical|legal) advice\b|\b(replace|instead of) (a|my|the) doctor\b|\b(can|do) (you|u) (diagnose|treat|prescribe)\b/,`<p><b>No. This site is for general education.</b> It can’t diagnose, treat or recommend a treatment. A health professional can answer questions about your own situation.</p><p>In an emergency, call <a href="tel:911">911</a>.</p>`,[["When to seek care","brain-health"],["Questions to bring","guides"]]],
[/\b(where|what (city|state|area)) (are|r|is) (you|u|minds in care|this)\b|\b(only|just) (for|in) (houston|texas)\b|\b(outside|not in|dont live in) (of )?(houston|texas)\b|\bwhat (areas?|cities) do\b/,`<p><b>Our local listings focus on Greater Houston,</b> including Sugar Land, Fort Bend County and Harris County.</p><p>The condition pages and guides are useful anywhere, and many listings serve all of Texas or the whole country.</p>`,[["Services near Houston","local"],["Search all resources","find"]]],
[/\b(contact|email|e-mail|reach|call|message|talk to|phone number for) (you|u|minds in care|the (team|founder|organization)|someone at)\b|^\W*(contact|contact us|email|your (email|phone|number))\W*$|\b(whats|what is|do you have) (your|ur|an?) (email|phone|number)\b/,`<p><b>The best way to reach us is the contact form.</b> Questions, ideas and corrections are all welcome.</p><p>Please leave out private health details. For urgent help, call <a href="tel:911">911</a>, or call or text <a href="tel:988">988</a> in a crisis.</p>`,[["Contact form","contact"]]],
[/\b(how|where|what)\b.*\b(use|navigate|work|works|start|begin)\b.*\b(this|site|website|here|it)\b(?!.*\bcaregiv)|^\W*(so )?(where|how) (do|should|can) i (start|begin)( here)?\W*$|^\W*(im |i am )?(lost|confused|not sure where to (start|begin)|how does this work)\W*$/,`<p><b>There are three easy ways to start.</b></p><ul><li>Know the condition? Open its page.</li><li>Not sure what you need? The guided finder asks three short questions.</li><li>Need a service? Search the listings, or type it here, such as “rides to appointments”.</li></ul>`,[["Conditions A to Z","conditions"],["Guided finder","finder"],["Search","find"]]],
[/\bresource hub\b/,`<p><b>The Resource Hub is the main part of this website.</b> It brings together condition pages, caregiver guidance, help with costs, services near Houston and ${RESOURCES.length} searchable listings.</p>`,[["Resource Hub","hub"],["Search all resources","find"]]],
[/\bguided finder\b|\bfinder\b/,`<p><b>The guided finder asks three short questions and gives you a short list.</b> It asks who you are looking for, what you need and where you are. It doesn’t ask for names or medical details.</p>`,[["Start the guided finder","finder"]]],
[/\b(print|printable|download|pdf)\b|\bguides\b/,`<p><b>Every condition has a sheet you can print.</b> It lists signs to track, questions to ask and organizations to call. Open the page and choose Print, or save it as a PDF from the print window.</p>`,[["Printable guides","guides"]]],
[/\b(what|which|how many|list|all)\b.*\b(conditions?|disorders?|diseases?|diagnos[ei]s)\b.*\b(cover|have|include|here|on this|list|there|offer|you)\b|^\W*(list |all |show me )?(the )?(neurological )?(conditions|disorders)\W*$/,`<p><b>This site covers ${NC} neurological conditions,</b> including Alzheimer’s, Parkinson’s, cerebral palsy, epilepsy, stroke, migraine and multiple sclerosis.</p><p>Each page explains signs, daily life, caregiving and who can help.</p>`,[["Conditions A to Z","conditions"]]],
[/\bwhat (is|are|does)( an?)? (neurology|neurological( (conditions?|disorders?|diseases?|mean))?)\b/,`<p><b>A neurological condition affects the brain, spinal cord or nerves.</b> It can change movement, memory, speech, mood or sensation. Some start in childhood, and others come on later in life.</p>`,[["Conditions A to Z","conditions"],["How the brain works","brain-health"]]],
[/\bbrain health\b/,`<p><b>Brain health means how well your brain works across thinking, movement, mood and senses.</b> Staying active, sleeping well, not smoking, and managing blood pressure and diabetes all support it.</p>`,[["Brain health","brain-health"]]],
[/\bwhat( is|s) (2 ?-?1 ?-?1|211)\b/,`<p><b>2-1-1 is a free helpline that connects Texans with local services,</b> such as food, housing, rides and help with bills. You can call at any hour.</p><p>Dial <a href="tel:211">2-1-1</a>.</p>`,[["Services near Houston","local"]]],
[/\bwhat( is|s) (9 ?-?8 ?-?8|988)\b/,`<p><b>9-8-8 is the Suicide &amp; Crisis Lifeline.</b> It is free and open day and night, by call or text, for anyone in emotional distress.</p><p>Call or text <a href="tel:988">9-8-8</a>.</p>`,[]],
[new RegExp(`\\b(what|whats|wat|tell me|explain|describe|info|purpose|understand)\\b.*\\b${SITE}\\b(?!.*\\b(say|have) .*\\b(on|about|for)\\b)|\\b(what|whats|who|whos|tell me|explain|describe|about)\\b.*\\bminds in care\\b|^\\W*(minds in care|about|about us|about you|what is this|whats this|what this is|what is this about|whats this about|what (do|does) (you|u|yall|it|this) (guys )?do|who are you guys|what do you offer|what do you guys do)\\W*$`),WHAT,[["About Minds in Care","about"],["Explore the Resource Hub","hub"]]]
];
const plainQ=q=>" "+q.toLowerCase().replace(/[’']/g,"").replace(/\babt\b/g,"about").replace(/\bu\b/g,"you").replace(/\bur\b/g,"your").replace(/\bwat\b/g,"what").replace(/[^a-z0-9 -]+/g," ").replace(/\s+/g," ").trim()+" ";
const siteAnswer=(q,cond)=>{const k=plainQ(q),a=ANSWERS.find(x=>x[0].test(k.trim())&&(!cond||x[3]));return a&&a[1]+(a[2].length?btns(a[2]):"")};
/* one-line answers that go with a page when only the page matches */
const BLURB={caregivers:"Our caregiver section covers getting started, daily care, your own wellbeing, and groups that can help.",financial:"There are programs that can help with medical bills, medicine, rides, food, home changes and more. Each listing explains who can apply.",local:"We list services in Sugar Land, Fort Bend County, Harris County and Greater Houston, such as support groups, respite, rides and food.","brain-health":"Our brain health page explains how the brain works, habits that support it, common terms, and which changes need medical care.",guides:"Every condition has a sheet you can print, with signs to track, questions to ask and organizations to call.",finder:"The guided finder asks three short questions, then gives you a short list.",initiatives:"We are developing two package programs, one for caregivers and one for families. None have gone out yet.",partnerships:"Organizations can review materials, help develop packages, sponsor supplies or connect us with families.","get-involved":"You can give time, supplies or knowledge. A short form gets you started.",about:"Minds in Care is a youth-led community organization that makes neurological health information and support easier to find.",network:"Organizations can share programs through the Resource Hub. We review each one, credit the organization and link to it.","initiatives-education":"We are planning free education sessions led by qualified professionals. No dates are set yet.",stories:"Our caregiver stories page shows real experiences that caregivers chose to share. We read each one before it is published.","initiatives-voices":"Caregiver Voices is a planned project to learn what families need. We are not collecting answers yet.","about-team":"We are building a leadership team. The About page lists each role and shows which ones are open.","get-involved-hours":"We record volunteer hours for work that is finished and confirmed. Signing up does not earn hours on its own.",contact:"You can reach us with the contact form. Questions, ideas and corrections are welcome.",supplies:"Our supplies guide explains what each item is for and what to compare before you buy.",products:"We list practical items with prices, grouped by everyday need.",offers:"We list confirmed discounts, with who qualifies and how to use each one.",relax:"We list low-cost outings, free caregiver calls and respite care.","benefits-card":"The Benefits Card page will show partner offers. No businesses have joined yet.",business:"Businesses can offer discounts, donate supplies or sponsor our work. We review every request.",suggest:"Tell us about an organization we are missing or a detail that is out of date, and we will review it."};
const pagesReply=pg=>`<p>${BLURB[pg[0][1]]}</p>`+btns(pg.slice(0,3).map(p=>[p[0],p[1]]));
function reply(q){
  if(has(q,RX.crisis))return`<p><b>I’m glad you said something. Please talk to a person right now.</b></p><p>Call or text <a href="tel:988">988</a> for the Suicide &amp; Crisis Lifeline. It is free and open day and night. If there is immediate danger, call <a href="tel:911">911</a>.</p>`;
  if(has(q,RX.danger))return`<p><b>If anyone is in danger now, call <a href="tel:911">911</a>.</b></p><p>In Texas, <a href="tel:211">2-1-1</a> can connect you with local help for safety, shelter and family violence, at any hour.</p>`;
  const hit=findConds(q).find(x=>x.named),c=hit&&hit.s>=4?hit:null,cond=c?c.c:null;
  if(has(q,RX.now))return`<p><b>If this is happening now, call <a href="tel:911">911</a>.</b> The operator can tell you what to do while you wait.</p>${btns([["Signs of a stroke","stroke"],["Seizure first aid","epilepsy"]])}`;
  if(has(q,RX.hi))return`<p>Hello. Tell me what you need, such as a condition, a kind of help or a place.</p>`+asks();
  if(has(q,RX.thanks))return`<p>You’re welcome. I’m here if you need anything else.</p>`;
  const mine=siteAnswer(q,cond);if(mine){lastCond=null;return mine}
  if(has(q,RX.you))return`<p>I’m an automated helper, not a person or a health professional. I search this website’s pages and listings and point you to the closest match. If this site doesn’t cover something, I can search Wikipedia. I can be wrong, so please confirm details with the organization.</p>`+asks();
  if(has(q,RX.advice)){if(c)lastCond=c;return`<p>I can’t give medical advice or say whether someone has a condition. A doctor or pharmacist can answer that for your situation.</p>${c?`<p>Our ${esc(low(cond.name))} page has background and questions to take with you.</p>`+btns([[cond.name,c.k],["Questions to ask","sheet-"+c.k]]):btns([["Conditions A to Z","conditions"],["When to seek care","brain-health"]])}`}
  if(/(hit|hurt|bumped|banged) (his|her|my|their|the) head|head injury/i.test(q)){const x=CONDITIONS.concussion.act;return`<p><b>Any head injury that might have harmed the brain should be checked by a doctor.</b></p><p>Call <a href="tel:911">911</a> for:</p>${ul(x.items.map(i=>i[0]))}<p>${x.note}</p>${btns([["Concussion","concussion"],["Traumatic brain injury","traumatic-brain-injury"]])}`}
  const nq=" "+norm(q).trim()+" ",asks4=/what (is|are|does|s)\b|what.s|mean|define/i.test(q),term=TERMS.find(t=>nq.includes(" "+norm(t[0]).trim()+" ")||asks4&&!c&&norm(t[0]).split(" ")[0].length>4&&nq.includes(" "+norm(t[0]).split(" ")[0]+" "));
  if(term&&asks4)return`<p data-more><b>${term[0]}.</b> ${term[1]}</p>`+btns([["More terms","brain-health"]]);
  const need=has(q,RX.need);
  if(has(q,RX.low))return`<p>That sounds hard, and you don’t have to handle it alone.</p><p>You can call or text <a href="tel:988">988</a> any time to talk with someone, even if it isn’t an emergency.</p>${btns([["Caring for yourself","caregivers-you"],["Find a break","financial-respite"],["Support groups","local-groups"]])}`;
  if(c){lastCond=c;
    const links=btns([[`About ${low(cond.name)}`,c.k],["For caregivers",c.k+"-care"],["Print a sheet",guideFor[c.k]||"sheet-"+c.k]]);
    if(has(q,RX.signs)){const x=cond.act,fast=x?.kind==="letters";return`<p><b>${fast?x.title:cond.name+": "+low(cond.signsTitle||"Common signs")}</b></p>${ul(fast?x.items.map(i=>`<b>${i[1]}:</b> ${i[2]}`):cond.signs.map(plain))}${x&&!x.kind?`<p><b>${x.title}</b></p>${ul(x.items.map(i=>plain(i[0])))}`:""}${x||cond.warn?`<p><b>${plain(cond.warn||x.note)}</b></p>`:""}<p>One sign alone does not mean someone has this condition.</p>${links}`}
    if(need)return found(q,cond)+links;
    if(cond.ask&&has(q,RX.ask))return`<p>Questions to ask about ${esc(low(cond.name))}:</p>${ul(cond.ask)}${links}`;
    return`<p><b>${cond.name}.</b> ${plain(cond.lead)}</p>${links}<p>You can also ask about signs, support groups or help near you.</p>`}
  const pg=findPages(q);
  if(/volunteer|donat|partner|sponsor|contact|package|print|guide|mission|founder|outdated/i.test(q)&&pg.length)return pagesReply(pg);
  if(term&&!/near|find|houston|texas|help/i.test(q))return`<p><b>${term[0]}.</b> ${term[1]}</p>`+btns([["More terms","brain-health"]]);
  if(/new caregiver|just started caring|(become|became) a caregiver/i.test(q))return`<p>Start small. This checklist covers the first week, and the caregiver section has practical guidance.</p>`+btns([["First-week checklist","caregivers-first"],["Caregiver resources","caregivers"],["Support groups","local-groups"]]);
  const loose=findConds(q,1).slice(0,3),sym=QW(q).some(w=>SYMPT.has(w));
  if((need&&!(sym&&!has(q,/help|find|support|near|group/i)))||QW(q).some(w=>SYN[w])&&!sym){const lc=lastCond&&!QW(q).some(w=>!LEAD.test(w))?lastCond.c:null;return found(q,lc)+(pg.length?btns(pg.slice(0,2).map(p=>[p[0],p[1]])):"")}
  if(loose.length&&(sym||loose[0].s>=2))return`<div class="dx small" role="note"><p><b>This is not a diagnosis.</b> I can’t tell what is causing a symptom. Many things can, and some are easy to treat. Only a doctor can diagnose a condition.</p><p><b>Call <a href="tel:911">911</a> right away</b> for sudden face drooping, arm weakness, trouble speaking or a first seizure.</p></div><p>These pages mention something similar and may be helpful to read:</p>`+btns([...loose.map(x=>[x.c.name,x.k]).sort((a,b)=>a[0].localeCompare(b[0])),["Not diagnosed yet?","not-diagnosed"]]);
  if(has(q,RX.care))return`<p>Caring for someone is a lot to take on. Here are good places to begin.</p>`+btns([["Caregiver resources","caregivers"],["Guided finder","finder"],["Services near Houston","local"]]);
  if(pg.length)return pagesReply(pg);
  return canWeb(q)?"":`<p>I couldn’t match that to a page here. Try naming a condition or a kind of help, such as “rides to appointments”.</p>`+btns([["Guided finder","finder"],["Conditions A to Z","conditions"],["Contact us","contact"]])}
function found(q,cond){const{l,near}=lookFor(q,cond);if(!l.length)return`<p data-more>I didn’t find a listing for that. In Texas, dial <a href="tel:211">2-1-1</a> to speak with someone about local services.</p>`;
  return`<p>${near?`Here ${l.length===1?"is a place":"are places"} to start${cond?` for ${esc(low(cond.name))}`:""}.`:"I didn’t find a local listing for that, but these can help from anywhere."}</p><ul class="minis">${l.slice(0,3).map(mini).join("")}</ul><p>Confirm cost and eligibility with each one.</p>`}
const asks=()=>`<div class="chips">${CHIPS.map(c=>`<button type="button" class="chip" data-say="${c}">${c}</button>`).join("")}</div>`;
/* Web lookup: only for questions this site can't answer, and only after the visitor agrees.
   Uses Wikipedia's free public search. Crisis, danger, emergency and medical-advice questions never reach it. */
let webOK=false;
const CRISIS=()=>reply("suicide");
const mplus=k=>`https://vsearch.nlm.nih.gov/vivisimo/cgi-bin/query-meta?v%3Aproject=medlineplus&v%3Asources=medlineplus-bundle&query=${encodeURIComponent(k)}`;
const KEEPW=new Set("disease syndrome disorder condition".split(" "));
const webWords=q=>{const k=plainQ(q).trim().split(" ").filter(x=>KEEPW.has(x)||!STOP.has(x)&&!FILL.has(x)&&!/^(work|works|mean|means|about|does|did|people|cause|causes|used|use|made|many|much|than|then|because|whats|whos|hows|or|be|by|as|so|if)$/.test(x)).join(" ");return k||plainQ(q).trim()};
const webChip=(q,t)=>`<div class="chips"><button type="button" class="chip" data-web="${esc(q)}">${t}</button></div>`;
const webOffer=q=>`<p><b>This website doesn’t cover that, but I can look on the web.</b></p><p>Your question would go to Wikipedia’s search, so please leave out names and private details. After that I’ll search there whenever this site has no answer, until you leave or reload the page.</p>`+webChip(q,"Search the web")+btns([["Guided finder","finder"],["Conditions A to Z","conditions"],["Contact us","contact"]]);
const cutAt=(t,n)=>{t=t.replace(/\s+/g," ").trim();if(t.length<=n)return t;const c=t.slice(0,n),i=c.lastIndexOf(". ");return i>120?c.slice(0,i+1):c.slice(0,c.lastIndexOf(" "))+"…"};
async function web(q){
  const k=webWords(q),stop=new AbortController(),tm=setTimeout(()=>stop.abort(),9000);
  const more=`<div class="chips"><a class="chip" href="${esc(mplus(k))}" target="_blank" rel="noopener noreferrer">Search MedlinePlus<span class="vh"> (opens in a new tab)</span></a></div>`;
  try{
    const u="https://en.wikipedia.org/w/api.php?"+new URLSearchParams({action:"query",generator:"search",gsrsearch:k,gsrlimit:"4",prop:"extracts|info|pageprops",ppprop:"disambiguation",exintro:"1",explaintext:"1",exlimit:"4",inprop:"url",format:"json",formatversion:"2",origin:"*"});
    const r=await fetch(u,{signal:stop.signal,credentials:"omit",referrerPolicy:"no-referrer"});if(!r.ok)throw 0;
    const l=((await r.json()).query?.pages||[]).sort((a,b)=>a.index-b.index).filter(p=>p.extract&&!p.pageprops&&/^https:\/\/en\.wikipedia\.org\//.test(p.fullurl));
    if(l.some(p=>/suicid|self-harm|euthanasia|noose|execution|lethal/i.test(p.title)))return CRISIS();
    if(!l.length)return`<p><b>I didn’t find that on Wikipedia either.</b> Try fewer words, or search MedlinePlus, the health site from the National Library of Medicine.</p>`+more;
    const a=(p,t)=>`<a href="${esc(p.fullurl)}" target="_blank" rel="noopener noreferrer">${esc(t)}<span class="vh"> (opens in a new tab)</span></a>`;
    return`<p><b>From the web: ${esc(l[0].title)}</b></p><p>${esc(cutAt(l[0].extract,480))}</p><p>${a(l[0],"Read more on Wikipedia")}</p>${l.length>1?`<p>Related: ${l.slice(1,3).map(p=>a(p,p.title)).join(", ")}</p>`:""}<p class="small">Text from Wikipedia, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA<span class="vh"> (opens in a new tab)</span></a>. Anyone can edit it and we haven’t reviewed it, so check health information with a professional.</p>`+more;
  }catch(e){return`<p><b>The web search didn’t respond.</b> Please try again in a minute, or search MedlinePlus, the health site from the National Library of Medicine.</p>`+more}
  finally{clearTimeout(tm)}
}
async function lookUp(q){say(`<p>Searching the web…</p>`);const d=$("#chat-log").lastElementChild,h=await web(q);d.innerHTML=h;const l=$("#chat-log");l.scrollTop=d.offsetTop-l.offsetTop-60}
/* short factual replies also get a small web button */
const canWeb=q=>!["crisis","danger","now","advice","hi","thanks","you","low"].some(k=>has(q,RX[k]))&&!/head injury|(hit|hurt|bumped|banged) \w+ head/i.test(q);
function say(html,me){const d=document.createElement("div");d.className=me?"me":"bot";if(me)d.textContent=html;else d.innerHTML=html;const l=$("#chat-log");l.append(d);l.scrollTop=me||l.children.length<2?l.scrollHeight:d.offsetTop-l.offsetTop-60}
let opener;const seen=e=>e&&e.isConnected&&e.checkVisibility({visibilityProperty:true});
function chat(open){const p=$("#chat");if(p.hidden!==open)return;if(open)opener=document.activeElement;p.hidden=!open;$("#chat-open").setAttribute("aria-expanded",open);
  if(open){if(!$("#chat-log").children.length)say(`<p><b>What can I help you find?</b></p><p>I’m an automated helper that searches this website. I’m not a person or a doctor, and we don’t receive what you type.</p>`+asks());$("#chat-q").focus()}else([opener!==document.body&&opener,$("#chat-open")].find(seen)||document.body).focus()}
function send(q){q=q.trim().slice(0,300);if(!q)return;say(q,true);$("#chat-q").value="";const r=reply(q);if(r)return say(r+(r.includes("data-more")?webChip(q,"Search the web too"):""));if(webOK)return lookUp(q);say(webOffer(q))}
$("#chat-open").addEventListener("click",()=>chat($("#chat").hidden));$("#chat-x").addEventListener("click",()=>chat(false));
$("#chat-f").addEventListener("submit",e=>{e.preventDefault();send($("#chat-q").value)});
$("#chat").addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();chat(false)}});
$("#chat-log").addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)return send(b.dataset.say);const w=e.target.closest("[data-web]");if(w){webOK=true;const t=w.dataset.web;w.parentElement.remove();$("#chat-q").focus({preventScroll:true});return lookUp(t)}if(e.target.closest('a[href^="#"]')&&innerWidth<900)chat(false)});

/* ---------- pages ---------- */
const BENSET=["relax","supplies","offers","products","benefits-card","business"];
const HUBSET=["hub","find","finder","caregivers","financial","local","brain-health","guides","guide"];
let first=true,lastHash="";
function route(){
  const h=location.hash.slice(1)||"home";if(h==="main")return;
  if(h==="rate"){history.replaceState(null,"","#"+(lastHash||"home"));if(first)route();$("#rate").scrollIntoView({block:"center"});$("#rate-1").focus({preventScroll:true});return}
  if(h==="assistant"){history.replaceState(null,"","#"+(lastHash||"hub"));if(first)route();chat(true);return}
  lastHash=h;let page=h,anchor;
  const ck=Object.keys(CONDITIONS).find(k=>h===k||h.startsWith(k+"-"));
  if(ck){if($("#condition").dataset.k!==ck){condition(ck);$("#condition").dataset.k=ck}page="condition";if(h!==ck)anchor=h}
  else if(h.startsWith("start-")&&CONDITIONS[h.slice(6)]){start(h.slice(6));page="start"}
  else if(GUIDES[h]){guide(h);page="guide"}
  else if(guideFor[h.slice(6)]&&h.startsWith("sheet-")){guide(guideFor[h.slice(6)]);page="guide"}
  else if(h.startsWith("sheet-")&&CONDITIONS[h.slice(6)]){guide(h,sheet(h.slice(6)));page="guide"}
  else if(h.startsWith("conditions-")&&GROUPS[h.slice(11)]){azSet(h.slice(11));page="conditions"}
  else if(!$(`[data-page="${h}"]`)){const el=document.getElementById(h),s=el?.closest("[data-page]");page=s?s.dataset.page:"home";if(s)anchor=h}
  $$("[data-page]").forEach(s=>s.hidden=s.dataset.page!==page);
  const sec=$(`[data-page="${page}"]`),name=page==="condition"?CONDITIONS[ck].name:page==="guide"||page==="start"?$(`#${page} h1`).textContent:sec.dataset.title;
  document.title=page==="home"?"Minds in Care":`${name} | Minds in Care`;
  const cur=page==="condition"||page==="start"?"conditions":HUBSET.includes(page)?"hub":BENSET.includes(page)?"benefits":page==="contact"?"about":page==="network"||page==="stories"?"initiatives":page;
  $$("#nav>a:not(.btn),#nav .drop>a").forEach(a=>a.getAttribute("href")==="#"+cur?a.setAttribute("aria-current",a.getAttribute("href")==="#"+page?"page":"true"):a.removeAttribute("aria-current"));
  closeDrops();$("#nav").classList.remove("open");$("#menu").setAttribute("aria-expanded","false");
  const t=anchor&&document.getElementById(anchor);if(t?.matches("details"))t.open=true;
  if(t)t.scrollIntoView();else scrollTo(0,0);
  if(!first){const f=(t||sec).querySelector(t?"h2":"h1");if(f){f.tabIndex=-1;f.focus({preventScroll:true})}}
  if(page==="find")run();
  nextUp(page,ck);
  first=false;
}
addEventListener("hashchange",route);
$("#skip").addEventListener("click",e=>{e.preventDefault();$("#main").focus()});
$("#menu").addEventListener("click",()=>{const o=$("#nav").classList.toggle("open");$("#menu").setAttribute("aria-expanded",o)});
document.addEventListener("click",e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.getAttribute("href")===location.hash)route()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#nav").classList.contains("open")){$("#menu").click();$("#menu").focus()}});
const closeDrops=x=>$$(".drop.open").forEach(d=>{if(d!==x){d.classList.remove("open");d.querySelector("button").setAttribute("aria-expanded","false")}});
const openDrop=(d,o)=>{if(o)closeDrops(d);d.classList.toggle("open",o);d.querySelector("button").setAttribute("aria-expanded",o)};
$$(".drop").forEach(d=>{let t,at=0;const wide=e=>e.pointerType==="mouse"&&innerWidth>=1280;
  d.addEventListener("pointerenter",e=>{if(!wide(e))return;clearTimeout(t);if(!d.classList.contains("open"))t=setTimeout(()=>{at=Date.now();openDrop(d,true)},120)});
  d.addEventListener("pointerleave",e=>{if(!wide(e))return;clearTimeout(t);t=setTimeout(()=>openDrop(d,false),250)});
  d.querySelector("button").addEventListener("click",()=>{clearTimeout(t);if(Date.now()-at<600)return;openDrop(d,!d.classList.contains("open"))})});
document.addEventListener("click",e=>{if(!e.target.closest(".drop"))closeDrops()});
addEventListener("keydown",e=>{if(e.key!=="Escape")return;const d=$(".drop.open");if(d){d.querySelector("button").focus();closeDrops()}});
document.addEventListener("click",e=>{if(e.target.closest("[data-focus-search]"))setTimeout(()=>$("#q").focus(),60)});
/* pictures, icons and motion: see visuals.js */
const COUNTS={cond:[NC,"#e9c8ee"],res:[RESOURCES.length,"#fff"],fin:[Object.keys(FIN).length,"#dac6f0"],ask:[3,"#fff"]};
$$("[data-heart]").forEach(e=>{const[n,f]=COUNTS[e.dataset.heart];e.insertAdjacentHTML("afterbegin",`<i><svg viewBox="0 0 112 104" aria-hidden="true">${heart(0,-4,112,f)}</svg><b data-count="${n}">${n}</b></i>`)});
draw();$$("[data-eye]").forEach(e=>eye.observe(e));
setMotion(motionPref()?motionPref()==="on":!calm.matches);
$("#motion").addEventListener("click",()=>{const on=!document.documentElement.classList.contains("mo");setMotion(on);try{localStorage.setItem("mic-motion",on?"on":"off")}catch{}});
addEventListener("beforeprint",()=>$$("details").forEach(d=>d.open=true));
route();BEN.load();STORIES.load();
}
