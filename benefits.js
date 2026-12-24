/* Benefits & Everyday Support: draws the discounts, products, supplies and Benefits Card pages.
   Entries come from data/benefits.js. Once a database is connected in data/config.js, its approved entries are used instead,
   and data/benefits.js becomes the backup if the database cannot be reached.
   Loads before app.js, which switches pages and draws the forms. */
const BEN=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const web=u=>/^https:\/\//.test(u||"")?u:"";
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const age=d=>d?Math.floor((Date.parse(today())-Date.parse(d))/864e5):1e6;
const day=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"});
const RECHECK=120,PRICE_DAYS=45;
const LOCS={houston:"Greater Houston",texas:"Texas",national:"Nationwide"},TYPES={free:"Free",percent:"Percent off",reduced:"Reduced price",gift:"Gift or extra"},MODES={person:"In person",online:"Online or by phone"};
const KIND={
 partner:["Minds in Care partner offer","The business has agreed in writing to give this offer to caregivers."],
 public:["Public discount","Open to anyone who qualifies. The organization is not our partner."],
 affiliate:["Affiliate offer","We may earn a commission if you buy through the link."],
 sponsored:["Sponsored","The business paid for this placement."]};

/* every label an offer needs. One offer can carry more than one. */
const labels=o=>[...new Set([o.kind,o.affiliate&&"affiliate",o.sponsor&&"sponsored"])].filter(k=>KIND[k]);
const paid=o=>labels(o).some(k=>k==="affiliate"||k==="sponsored")?"affiliate":"";

/* what may be shown: active, inside its dates, and for partner offers, backed by a dated agreement */
let partners=BUSINESS_PARTNERS.filter(b=>b.status==="active"&&b.agreed),OFF=OFFERS,PRO=PRODUCTS;
const partnerOf=o=>partners.find(b=>b.id===o.partner);
const live=o=>o.status==="active"&&(!o.ends||o.ends>=today())&&o.ck&&KIND[o.kind]&&(o.kind!=="partner"||!!partnerOf(o));
const offers=()=>OFF.filter(live).sort((a,b)=>Object.keys(LOCS).indexOf(a.loc)-Object.keys(LOCS).indexOf(b.loc)||a.biz.localeCompare(b.biz));
const products=()=>PRO.filter(p=>p.status==="active"&&web(p.u)&&NEEDS[p.need]);

const fact=a=>`<dl class="facts">${a.filter(x=>x[1]).map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const report=(n,u)=>`<button type="button" class="link" data-fix="${esc(n)}" data-fix-url="${esc(u)}">Report a problem<span class="vh"> with ${esc(n)}</span></button>`;
const away=`<span class="vh"> (opens in a new tab)</span>`,rel=k=>`target="_blank" rel="noopener${k==="affiliate"||k==="sponsored"?" sponsored nofollow":""}"`;
function offerCard(o){const c=OFFER_CATS[o.cat]||OFFER_CATS.other,old=age(o.ck)>RECHECK,u=web(o.url);
  return`<article class="deal ${o.kind}"><div class="dtop"><i data-flat="${c[1]}"></i><span class="kinds">${labels(o).map(k=>`<span class="kind ${k}">${KIND[k][0]}</span>`).join("")}</span></div>
${web(o.img)?`<img src="${esc(o.img)}" alt="" loading="lazy">`:""}<h3>${esc(o.title)}</h3><p class="biz">${esc(o.biz)}</p><p class="amt">${esc(o.amount)}</p><p>${esc(o.d)}</p>
${fact([["How to use it",esc(o.how)+(o.code?` Code: <b class="code">${esc(o.code)}</b>`:"")],["Who",esc(o.el)],["Where",esc(o.where)+(o.online&&o.person?". Online and in person":o.online?". Online or by phone":". In person")],["Ends",o.ends?day(o.ends):"No end date given"]])}
${labels(o).filter(k=>k!=="public").map(k=>`<p class="note">${KIND[k][1]}</p>`).join("")}
<div class="ract">${u?`<a class="btn small" href="${esc(u)}" ${rel(paid(o))}>Official page<span class="vh"> for ${esc(o.title)}</span>${away}</a>`:""}${report(o.biz+": "+o.title,u)}<small>${old?"<b>Due for a recheck.</b> Confirm it before you go. Last confirmed":"Confirmed"} ${day(o.ck)}</small></div></article>`}

/* ---------- discounts and offers ---------- */
const uniq=(k,names)=>Object.keys(names).filter(v=>offers().some(o=>k==="mode"?o[v]:k==="kind"?labels(o).includes(v):o[k]===v)).map(v=>[v,Array.isArray(names[v])?names[v][0]:names[v]]);
const FILT={cat:["Category",OFFER_CATS],loc:["Location",LOCS],type:["Offer type",TYPES],mode:["Availability",MODES],kind:["Kind of listing",KIND]};
function fillFilters(){$("#of-filters").innerHTML=Object.entries(FILT).map(([k,[l,n]])=>{const v=uniq(k,n);return k==="kind"&&v.length<2?"":`<div class="f"><label for="of-${k}">${l}</label><select id="of-${k}"><option value="">All</option>${v.map(([a,b])=>`<option value="${a}">${b}</option>`).join("")}</select></div>`}).join("")+`<button type="button" class="link" id="of-clear">Clear search and filters</button>`}
const plainW=s=>" "+String(s).toLowerCase().replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const ALSO={caregiver:"companion",caregivers:"caregiver",disabled:"disability",handicapped:"disability",senior:"older",seniors:"older",elderly:"older",park:"parks",museums:"museum",ride:"rides",bus:"bus",train:"rail",internet:"internet",cheap:"off",discount:"off",discounts:"off",snap:"ebt",stamps:"ebt"};
const SKIP=new Set("a an the for in near me my of to and or with on at is i any some free offer offers deal deals".split(" "));
function showOffers(){
  const q=$("#of-q").value,w=plainW(q).trim().split(" ").filter(x=>x&&!SKIP.has(x)),f=Object.fromEntries(Object.keys(FILT).map(k=>[k,$("#of-"+k)?.value||""]));
  const text=o=>plainW([o.title,o.biz,o.d,o.amount,o.how,o.el,o.where,(OFFER_CATS[o.cat]||[""])[0],LOCS[o.loc],/65|70|older/.test(o.el)?"older":""].join(" "));
  const a=offers().filter(o=>(!f.cat||o.cat===f.cat)&&(!f.loc||o.loc===f.loc)&&(!f.type||o.type===f.type)&&(!f.mode||o[f.mode])&&(!f.kind||labels(o).includes(f.kind))&&w.every(x=>text(o).includes(" "+x)||ALSO[x]&&text(o).includes(" "+ALSO[x])));
  $("#of-count").textContent=a.length?`${a.length} ${a.length===1?"offer":"offers"}${q.trim()?` for “${q.trim()}”`:""}`:"No matches yet";
  $("#of-list").innerHTML=a.length?a.map(offerCard).join(""):`<p>Try fewer filters or a simpler word, such as “park” or “phone”.</p>`;draw($("#of-list"))}

/* ---------- products: grouped by need, lowest price first, whatever kind of link they use ---------- */
let need="";
const money=n=>"$"+(Number.isInteger(n)?n:n.toFixed(2));
const priced=p=>p.price&&age(p.ck)<=PRICE_DAYS;
function productCard(p){const alt=products().filter(x=>x.sub===p.sub&&priced(x)),least=priced(p)&&alt.length>1&&p.price===Math.min(...alt.map(x=>x.price)),ks=[p.link==="affiliate"&&"affiliate",p.sponsor&&"sponsored"].filter(Boolean);
  return`<article class="prod">${web(p.img)?`<img src="${esc(p.img)}" alt="" loading="lazy">`:`<i data-flat="${NEEDS[p.need][1]}"></i>`}<div><h3>${esc(p.n)}</h3><p class="biz">Sold by ${esc(p.m)}</p><p>${esc(p.d)}</p>
<p class="price">${priced(p)?`<b>${p.from?"From ":""}${money(p.price)}</b> ${esc(p.unit)}${least?` <span class="least">Lowest listed price</span>`:""}`:"See the seller for today’s price"}</p>
${ks.map(k=>`<p class="note"><span class="kind ${k}">${k==="affiliate"?"Affiliate link":"Sponsored"}</span> ${k==="affiliate"?"We may earn a commission if you buy.":"The seller paid for this placement."}</p>`).join("")}
<div class="ract"><a class="btn small line" href="${esc(p.u)}" ${rel(ks[0])}>View at ${esc(p.m)}<span class="vh">: ${esc(p.n)}</span>${away}</a>${report(p.n,p.u)}<small>${priced(p)?"Price and details checked":"Details checked"} ${day(p.ck)}</small></div></div></article>`}
const chipsFor=(id,on,has)=>`<button type="button" class="chip" data-need="" aria-pressed="${!on}">Everything</button>`+Object.entries(NEEDS).filter(([k])=>has(k)).map(([k,[n]])=>`<button type="button" class="chip" data-need="${k}" aria-pressed="${on===k}">${n}</button>`).join("");
function showProducts(){const a=products();$("#pr-chips").innerHTML=chipsFor("pr",need,k=>a.some(p=>p.need===k));
  $("#pr-list").innerHTML=Object.entries(NEEDS).filter(([k])=>!need||k===need).map(([k,[n]])=>{const l=a.filter(p=>p.need===k).sort((x,y)=>(priced(y)-priced(x))||x.price-y.price||x.n.localeCompare(y.n));return l.length?`<section class="group" id="products-${k}"><h2>${n}</h2><div class="prods">${l.map(productCard).join("")}</div></section>`:""}).join("");draw($("#pr-list"))}

/* ---------- supply guide ---------- */
let ctx="";
function showSupplies(){const has=k=>SUPPLIES.some(s=>s.items.some(i=>i[3].includes(k)));$("#su-chips").innerHTML=chipsFor("su",ctx,has);
  $("#su-list").innerHTML=SUPPLIES.map(s=>{const l=s.items.filter(i=>!ctx||i[3].includes(ctx));return l.length?`<section class="supcat" id="supplies-${s.id}"><div class="suph"><i data-flat="${s.icon}"></i><div><h2>${s.t}</h2><p>${s.d}</p></div></div><div class="sups">${l.map(([n,w,c,x,sub])=>{const p=sub&&products().find(p=>p.sub===sub);return`<div class="sup"><h3>${n}</h3><p>${w}</p><p><b>Compare:</b> ${c}</p>${p?`<p><a href="#products-${p.need}">See examples and prices<span class="vh"> for ${n.toLowerCase()}</span></a></p>`:""}</div>`}).join("")}</div></section>`:""}).join("");
  $("#su-n").textContent=ctx?`Showing supplies for ${NEEDS[ctx][0].toLowerCase()}`:"Showing every category";draw($("#su-list"))}

/* ---------- relaxation, card and overview ---------- */
const WANTED=[["leaf","Massage and wellness"],["drop","Spas and relaxation"],["cup","Coffee shops and bakeries"],["bowl","Restaurants and meal services"],["ticket","Entertainment and recreation"],["flower","Flowers, gifts and appreciation"],["care","Other caregiver-friendly experiences"]];
function showRest(){
  const r=offers().filter(o=>o.relax);$("#rl-list").innerHTML=r.map(offerCard).join("");draw($("#rl-list"));
  const p=offers().filter(o=>o.kind==="partner");
  $("#bc-list").innerHTML=p.length?`<div class="deals">${p.map(offerCard).join("")}</div>`:`<div class="empty"><i data-flat="card"></i><div><h3>No businesses have joined yet</h3><p>This card does not give a discount today. When a business agrees to an offer, it will appear here with the date it was confirmed and how to use it.</p><p class="acts"><a class="btn" href="#offers">See discounts you can use now</a><a class="btn line" href="#business">Invite a business to join</a></p></div></div>`;
  $("#bc-state").textContent=p.length?`${p.length} partner ${p.length===1?"offer":"offers"} available`:"Preview: no partner offers yet";draw($("#bc-list"));
  document.querySelectorAll("[data-ben]").forEach(e=>e.textContent={offers:offers().length,products:products().length}[e.dataset.ben])}
function showAll(){fillFilters();showOffers();showProducts();showSupplies();showRest()}

if($("#of-q")){
  $("#rl-want").innerHTML=WANTED.map(([i,n])=>`<li><i data-flat="${i}"></i><b>${n}</b></li>`).join("");
  $("#kinds").innerHTML=Object.entries(KIND).map(([k,[n,d]])=>`<div><dt><span class="kind ${k}">${n}</span></dt><dd>${d}</dd></div>`).join("");
  $("#su-change").innerHTML=CHANGES.map(([t,d,n,c])=>`<details class="fold"><summary><h3>${t}</h3></summary><p>${d}</p><p>${products().some(p=>p.need===n)?`<a href="#products-${n}">See examples: ${NEEDS[n][0].toLowerCase()}</a>`:`<a href="#supplies-guide" data-need-go="${n}">See supplies: ${NEEDS[n][0].toLowerCase()}</a>`}</p><p>Conditions where this can happen:</p><div class="chips">${c.map(k=>`<a class="chip" href="#${k}">${CONDITIONS[k].name}</a>`).join("")}</div></details>`).join("");
  showAll();
  $("#of-form").addEventListener("submit",e=>{e.preventDefault();showOffers()});$("#of-q").addEventListener("input",showOffers);
  $("#of-filters").addEventListener("submit",e=>e.preventDefault());$("#of-filters").addEventListener("change",showOffers);
  $("#of-filters").addEventListener("click",e=>{if(e.target.id!=="of-clear")return;$("#of-q").value="";$("#of-filters").querySelectorAll("select").forEach(s=>s.value="");showOffers()});
  $("#pr-chips").addEventListener("click",e=>{const b=e.target.closest("[data-need]");if(!b)return;need=b.dataset.need;showProducts();$(`#pr-chips [data-need="${need}"]`).focus()});
  $("#su-chips").addEventListener("click",e=>{const b=e.target.closest("[data-need]");if(!b)return;ctx=b.dataset.need;showSupplies();$(`#su-chips [data-need="${ctx}"]`).focus()});
  document.addEventListener("click",e=>{
    if(e.target.closest('a[href^="#products"]')&&need){need="";showProducts()}
    const g=e.target.closest("[data-need-go]");if(g){ctx=g.dataset.needGo;showSupplies()}
    const f=e.target.closest("[data-fix]");if(f){location.hash="suggest";$("#suggest-kind").value="Correct a listing";$("#suggest-name").value=f.dataset.fix.slice(0,150);$("#suggest-link").value=f.dataset.fixUrl}});
}

/* ---------- database, once it is connected. Only entries an administrator has made active can be read here. ---------- */
const DB=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(CONFIG.supabaseUrl||"")||/^http:\/\/127\.0\.0\.1:\d+$/.test(CONFIG.supabaseUrl||"")?CONFIG.supabaseUrl:"";
const get=async t=>{const r=await fetch(`${DB}/rest/v1/${t}?select=*`,{headers:{apikey:CONFIG.supabaseKey}});if(!r.ok)throw Error(t+" "+r.status);return r.json()};
async function load(){if(!DB)return;
  try{const[p,o,g]=await Promise.all([get("public_partners"),get("public_offers"),get("public_products")]);
    if(!o.length&&!g.length)return; /* connected but still empty: keep the built-in listings */
    partners=p.map(b=>({id:b.id,name:b.name,agreed:b.agreed_on,status:"active"}));
    OFF=o.map(x=>({id:x.id,partner:x.partner_id,biz:x.business_name,kind:x.kind,affiliate:x.affiliate,sponsor:x.sponsored,status:"active",cat:x.category,type:x.offer_type,relax:x.show_in_relaxation,title:x.title,amount:x.amount,d:x.description,loc:x.area,where:x.location,online:x.online,person:x.in_person,how:x.how_to_redeem,code:x.code,el:x.eligibility,ends:x.ends_on||"",ck:x.verified_on,url:x.url,img:x.image_url}));
    PRO=g.map(x=>({id:x.id,n:x.name,m:x.merchant,need:x.need,sub:x.compare_group||x.id,price:x.price===null?0:+x.price,from:x.price_is_from,unit:x.unit||"",d:x.description,u:x.url,ck:x.verified_on,link:x.affiliate?"affiliate":"regular",sponsor:x.sponsored,status:"active",img:x.image_url}));
    showAll()}catch(e){console.warn("Database entries could not be loaded, so only the built-in listings are shown.",e.message)}}
/* saves a business application. The database accepts new applications only, and never lets visitors read them. */
const apply=async d=>{if(!DB)return false;const r=await fetch(`${DB}/rest/v1/partnership_applications`,{method:"POST",headers:{apikey:CONFIG.supabaseKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(d)});if(!r.ok)throw Error(r.status);return true};
return{load,apply,db:!!DB,offers,products}
})();
