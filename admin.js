/* Benefits dashboard. Signs in to the Supabase project named in data/config.js.
   The database decides who may read or change anything (see supabase/schema.sql); this page is only the screen for it.
   Everything typed by other people is escaped before it is shown. */
(()=>{
const $=s=>document.querySelector(s),app=$("#app"),dlg=$("#dlg");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const URLB=/^https:\/\/[a-z0-9-]+\.supabase\.co$|^http:\/\/127\.0\.0\.1:\d+$/.test(CONFIG.supabaseUrl||"")?CONFIG.supabaseUrl:"";
const today=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago"}).format(new Date());
const day=d=>d?new Date(d.length>10?d:d+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"";
const age=d=>d?Math.floor((Date.parse(today())-Date.parse(d))/864e5):1e6;
const say=t=>{$("#toast").textContent=t;clearTimeout(say.t);say.t=setTimeout(()=>$("#toast").textContent="",5000)};

/* ---------- sign-in and requests ---------- */
let S=null;try{S=JSON.parse(sessionStorage.getItem("mic-admin"))}catch{}
const keep=s=>{S=s;try{s?sessionStorage.setItem("mic-admin",JSON.stringify(s)):sessionStorage.removeItem("mic-admin")}catch{}};
async function auth(grant,body){const r=await fetch(`${URLB}/auth/v1/token?grant_type=${grant}`,{method:"POST",headers:{apikey:CONFIG.supabaseKey,"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));if(!r.ok||!j.access_token)throw Error(j.msg||j.error_description||"Sign-in failed");keep({t:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000,id:j.user?.id||S?.id,email:j.user?.email||S?.email})}
async function db(path,method="GET",body){
  if(S&&Date.now()>S.x-60000)try{await auth("refresh_token",{refresh_token:S.r})}catch{keep(null);signIn("You were signed out. Please sign in again.");throw Error("Signed out")}
  const r=await fetch(`${URLB}/rest/v1/${path}`,{method,headers:{apikey:CONFIG.supabaseKey,Authorization:"Bearer "+S.t,"Content-Type":"application/json",Prefer:"return=representation"},body:body&&JSON.stringify(body)});
  if(r.status===401){keep(null);signIn("You were signed out. Please sign in again.");throw Error("Signed out")}
  const j=r.status===204?[]:await r.json().catch(()=>null);if(!r.ok)throw Error(explain(j||{}));return j}
const RULES={active_partner_has_agreed:"Add the date the business agreed before making it active.",active_offer_is_verified:"Add the date you confirmed the offer before making it active.",active_product_is_verified:"Add the date you checked the product before making it active.",partner_offer_names_partner:"Choose the business partner this offer belongs to.",one_listing:"Choose one product or one offer, not both.",ends_after_start:"The end date is before the start date.",one_active_link_per_product:"This product already has an active affiliate link.",one_active_link_per_offer:"This offer already has an active affiliate link.",offers_partner_id_fkey:"This business still has offers. Delete them or move them first.",caregiver_stories_story_check:"A story needs between 30 and 4,000 characters.",caregiver_stories_title_check:"A title can have up to 90 characters.",caregiver_stories_first_name_check:"A first name can have up to 40 characters.",first_name_when_chosen:"This writer chose to sign with a first name, so it can’t be blank.",caregiver_stories_mic_helped_check:"The part about Minds in Care can have up to 1,500 characters."};
const explain=j=>{const m=j.message||"";for(const k in RULES)if(m.includes(k))return RULES[k];return/security policy|permission denied/.test(m)?"Your account isn’t allowed to do that.":m||"The database did not accept that change."};

/* ---------- what can be managed ---------- */
const ST={pending:"Pending review",approved:"Approved",active:"Active",expired:"Expired",rejected:"Rejected"};
const cats=Object.entries(OFFER_CATS).map(([k,v])=>[k,v[0]]),needs=Object.entries(NEEDS).map(([k,v])=>[k,v[0]]);
let D={};const nameOf=(t,id,f)=>D[t]?.find(x=>x.id===id)?.[f]||"";
const partnersList=()=>D.business_partners.map(b=>[b.id,b.name]),productsList=()=>D.products.map(p=>[p.id,`${p.name} (${p.merchant})`]),offersList=()=>D.offers.map(o=>[o.id,`${o.business_name}: ${o.title}`]);
/* [column, label, type, required, options or hint, hint] */
const T={
 partnership_applications:{tab:"Applications",one:"application",add:false,title:r=>r.business_name,sub:r=>`${r.interest}. Sent ${day(r.created_at)}`,order:"created_at.desc"},
 business_partners:{tab:"Business partners",one:"business partner",title:r=>r.name,sub:r=>[nameLabel(cats,r.category),r.location].filter(Boolean).join(", "),order:"name.asc",
  f:[["name","Business name","text",1],["category","Category","pick",1,()=>cats],["website","Website","url",0,"Starts with https://"],["location","Location","text"],["description","What the business does","area"],["contact_name","Contact person (private)","text"],["contact_email","Contact email (private)","email"],["agreed_on","Date they agreed in writing","date",0,"Needed before the status can be Active"],["status","Status","status",1],["notes","Private notes","area"]]},
 offers:{tab:"Discounts and offers",one:"offer",title:r=>r.title,sub:r=>`${r.business_name}. ${r.amount}${r.ends_on?`. Ends ${day(r.ends_on)}`:""}`,order:"business_name.asc",
  f:[["title","Offer title","text",1],["business_name","Business name","text",1],["kind","Kind of listing","pick",1,()=>[["public","Public discount"],["partner","Minds in Care partner offer"]],"Affiliate and sponsored labels are added in their own tabs"],["partner_id","Business partner","pick",0,partnersList,"Only for partner offers"],["category","Category","pick",1,()=>cats],["offer_type","Offer type","pick",1,()=>[["free","Free"],["percent","Percent off"],["reduced","Reduced price"],["gift","Gift or extra"]]],["amount","Discount or price","text",1,"For example: 10% off"],["area","Area","pick",1,()=>[["houston","Greater Houston"],["texas","Texas"],["national","Nationwide"]]],["location","Location or service area","text"],["ends_on","Last day","date",0,"Leave blank only if the business gives no end date"],["description","Short description","area"],["how_to_redeem","How to use it","area",1],["eligibility","Who can use it","area",1],["code","Redemption code","text"],["url","Official web page","url",1,"Starts with https://"],["source_url","Page where you confirmed it","url"],["verified_on","Date you confirmed it","date",0,"Needed before the status can be Active"],["image_url","Logo or image link","url"],["image_permission","The business gave written permission to use this image","check"],["in_person","Can be used in person","check"],["online","Can be used online or by phone","check"],["show_in_relaxation","Also show on Relaxation and respite","check"],["status","Status","status",1],["notes","Private notes","area"]]},
 products:{tab:"Products",one:"product",title:r=>r.name,sub:r=>`${r.merchant}. ${nameLabel(needs,r.need)}${r.price?`. $${(+r.price).toFixed(2)}`:""}`,order:"name.asc",
  f:[["name","Product name","text",1],["merchant","Sold by","text",1],["need","Everyday need","pick",1,()=>needs],["compare_group","Comparison group","text",0,"Give alternatives the same word, such as utensils"],["description","Factual description","area",1,"Say what it is. No medical claims."],["price","Price in dollars","money"],["unit","Price is for","text",0,"For example: each, or box of 100"],["price_is_from","This is a starting price","check"],["url","Seller’s page","url",1,"Use the plain link. Affiliate links go in their own tab."],["verified_on","Date you checked it","date",0,"Needed before the status can be Active"],["image_url","Image link","url"],["image_permission","We have permission to use this image","check"],["status","Status","status",1],["notes","Private notes","area"]]},
 affiliate_links:{tab:"Affiliate links",one:"affiliate link",title:r=>nameOf("products",r.product_id,"name")||nameOf("offers",r.offer_id,"title"),sub:r=>`${r.program}${r.ends_on?`. Ends ${day(r.ends_on)}`:""}`,order:"created_at.desc",note:"An active link replaces the plain link and adds an “Affiliate” label on the site automatically.",
  f:[["product_id","Product","pick",0,productsList,"Choose a product or an offer, not both"],["offer_id","Offer","pick",0,offersList],["program","Affiliate program","text",1],["url","Affiliate link","url",1,"Starts with https://"],["ends_on","Last day","date"],["status","Status","status",1],["notes","Private notes","area"]]},
 sponsored_placements:{tab:"Sponsored placements",one:"sponsored placement",title:r=>nameOf("products",r.product_id,"name")||nameOf("offers",r.offer_id,"title"),sub:r=>`${r.sponsor}. From ${day(r.starts_on)}${r.ends_on?` to ${day(r.ends_on)}`:""}`,order:"created_at.desc",note:"An active placement adds a “Sponsored” label. It never changes the order of a list or anything in the Resource Hub.",
  f:[["product_id","Product","pick",0,productsList,"Choose a product or an offer, not both"],["offer_id","Offer","pick",0,offersList],["sponsor","Paid for by","text",1],["starts_on","First day","date",1],["ends_on","Last day","date"],["status","Status","status",1],["notes","Private notes","area"]]},
 caregiver_stories:{tab:"Caregiver stories",one:"story",add:false,story:true,title:r=>r.title||clip(r.story),sub:r=>`${signed(r)}. Sent ${day(r.created_at)}`,order:"created_at.desc",note:"Stories stay private until you publish them. Read each one first, and take out anything that could identify someone."}};
const clip=t=>{t=String(t||"").replace(/\s+/g," ").trim();return t.length>60?t.slice(0,57).replace(/\s\S*$/,"")+"…":t};
const signed=r=>r.display_as==="first_name"?"Signed "+(r.first_name||"with a first name"):"Anonymous";
const nameLabel=(l,k)=>(l.find(x=>x[0]===k)||["",k||""])[1];

/* says plainly whether visitors can see an entry, and why not */
function seen(t,r){
  if(t==="partnership_applications")return"Private. Never shown on the site.";
  if(t==="caregiver_stories")return r.status==="active"?"Published on the Caregiver stories page"+(r.mic_helped&&!r.show_mic_part?". The part about Minds in Care is hidden.":"."):r.status==="rejected"?"Not published.":"Private until you publish it.";
  if(r.status!=="active")return"Hidden until its status is Active.";
  if(r.ends_on&&r.ends_on<today())return"Hidden, because its last day has passed.";
  if(t==="offers"&&r.kind==="partner"&&D.business_partners.find(b=>b.id===r.partner_id)?.status!=="active")return"Hidden until the business partner is Active.";
  if(t==="sponsored_placements"&&r.starts_on>today())return"Starts "+day(r.starts_on)+".";
  if(t==="offers"&&age(r.verified_on)>120)return"Shown, but due for a recheck. Last confirmed "+day(r.verified_on)+".";
  if(t==="products"&&r.price&&age(r.verified_on)>45)return"Shown without a price, because the price check is over 45 days old.";
  return t==="business_partners"?"Active. Its partner offers can be shown.":"Shown on the site."}

/* ---------- screens ---------- */
let tab="partnership_applications",only="";
function setup(){app.innerHTML=`<h1>Benefits dashboard</h1><div class="panelw"><h2>Not connected yet</h2><p>The dashboard needs a free Supabase database to hold applications, partners and offers. Until then, the site shows the listings in <b>data/benefits.js</b>, and business requests arrive by email.</p><ol><li>Create a free project at supabase.com.</li><li>In its SQL editor, run <b>supabase/schema.sql</b>, then <b>supabase/seed.sql</b>.</li><li>Under Authentication, turn off new sign-ups and add your own login.</li><li>Run the one-line command at the end of schema.sql to make that login an administrator.</li><li>Put the project address and its publishable key in <b>data/config.js</b>.</li></ol><p><b>Never</b> put a key marked “secret” or “service_role” in this website.</p></div>`}
function signIn(msg){$("#out").hidden=true;$("#who").textContent="";if(dlg.open)dlg.close();app.innerHTML=`<h1>Benefits dashboard</h1><div class="panelw slim"><h2>Sign in</h2><form id="si"><div class="f"><label for="si-e">Email</label><input id="si-e" type="email" autocomplete="username" required></div><div class="f"><label for="si-p">Password</label><input id="si-p" type="password" autocomplete="current-password" required></div><button class="btn">Sign in</button><p class="aerr" id="si-x" role="alert" ${msg?"":"hidden"}>${esc(msg)}</p></form></div>`;
  $("#si").addEventListener("submit",async e=>{e.preventDefault();const b=e.target.querySelector("button"),x=$("#si-x");b.disabled=true;x.hidden=true;try{await auth("password",{email:$("#si-e").value.trim(),password:$("#si-p").value});await start()}catch(err){if($("#si-x")){x.textContent=/invalid/i.test(err.message)?"That email and password don’t match.":err.message;x.hidden=false;b.disabled=false}}})}
async function start(){
  const me=await db("admins?select=user_id&user_id=eq."+encodeURIComponent(S.id));
  if(!me.length){keep(null);return signIn("This login works, but it isn’t an administrator.")}
  await refresh();
  const old=["offers","affiliate_links","sponsored_placements"].flatMap(t=>D[t].filter(r=>r.status==="active"&&r.ends_on&&r.ends_on<today()).map(r=>[t,r.id]));
  if(old.length){await Promise.all(old.map(([t,id])=>db(`${t}?id=eq.${id}`,"PATCH",{status:"expired"})));await refresh();say(`${old.length} ${old.length===1?"entry":"entries"} past the last day marked Expired`)}
  $("#who").textContent=S.email||"";$("#out").hidden=false;draw();app.focus()}
/* caregiver_stories may not exist yet if supabase/stories.sql has not been run; the rest of the dashboard still works */
async function refresh(){const k=Object.keys(T),r=await Promise.all(k.map(t=>db(`${t}?select=*&order=${T[t].order}`).catch(e=>{if(t==="caregiver_stories"&&!/Signed out/.test(e.message))return null;throw e})));D=Object.fromEntries(k.map((t,i)=>[t,r[i]]))}
function draw(){const t=T[tab],all=D[tab]||[],rows=all.filter(r=>!only||r.status===only),n=s=>all.filter(r=>r.status===s).length,waits={partnership_applications:D.partnership_applications.filter(r=>r.status==="pending").length,caregiver_stories:(D.caregiver_stories||[]).filter(r=>r.status==="pending").length};
  app.innerHTML=`<h1>Benefits dashboard</h1><nav class="atabs" aria-label="Sections">${Object.entries(T).map(([k,x])=>`<button type="button" data-tab="${k}" aria-pressed="${k===tab}">${x.tab}${waits[k]?`<i>${waits[k]}<span class="vh"> waiting</span></i>`:""}</button>`).join("")}</nav>
<div class="abar"><h2>${t.tab}</h2>${t.add===false?"":`<button type="button" class="btn small" data-new>Add ${/^[aeiou]/.test(t.one)?"an":"a"} ${t.one}</button>`}</div>${t.note?`<p>${t.note}</p>`:""}${D[tab]===null?`<div class="panelw"><h2>Not set up yet</h2><p>Run <b>supabase/stories.sql</b> once in the Supabase SQL editor, then reload this page.</p></div>`:`
<div class="stf" role="group" aria-label="Filter by status"><button type="button" data-st="" aria-pressed="${!only}">All (${all.length})</button>${Object.entries(ST).map(([k,v])=>`<button type="button" data-st="${k}" aria-pressed="${only===k}">${v} (${n(k)})</button>`).join("")}</div>
${rows.length?`<ul class="rows">${rows.map(r=>`<li><div><h3>${esc(t.title(r)||"Untitled")}</h3><p>${esc(t.sub(r))}</p><p class="see">${esc(seen(tab,r))}</p></div><div class="go"><span class="stt ${r.status}">${ST[r.status]}</span><button type="button" class="btn small line" data-open="${r.id}">${t.f?"Edit":"Review"}<span class="vh"> ${esc(t.title(r))}</span></button></div></li>`).join("")}</ul>`:`<p>Nothing here yet.</p>`}`}`}

const statusPick=(v,l=Object.entries(ST))=>l.map(([k,n])=>`<option value="${k}"${v===k?" selected":""}>${esc(n)}</option>`).join("");
function field([k,l,type,req,a,b],v){const id="x-"+k,hint=typeof a==="string"?a:b,at=`id="${id}" name="${k}"${req?" required":""}${hint?` aria-describedby="${id}-h"`:""}`,val=v??"";
  if(type==="check")return`<div class="f chk full"><label for="${id}"><input type="checkbox" ${at}${v?" checked":""}>${l}</label></div>`;
  const c=type==="area"?`<textarea ${at} rows="3">${esc(val)}</textarea>`:type==="status"?`<select ${at}>${statusPick(v||"pending")}</select>`:type==="pick"?`<select ${at}><option value="">${req?"Choose one":"None"}</option>${statusPick(v,a())}</select>`:`<input ${at} type="${type==="money"?"number":type}"${type==="money"?' step="0.01" min="0.01"':type==="url"?' pattern="https://.*"':""} value="${esc(val)}">`;
  return`<div class="f${type==="area"?" full":""}"><label for="${id}">${l}${req?"":" (optional)"}</label>${c}${hint?`<small id="${id}-h">${hint}</small>`:""}</div>`}
const fail=e=>{const x=dlg.querySelector(".aerr");if(x){x.textContent=e.message;x.hidden=false;x.scrollIntoView({block:"nearest"})}};
const foot=(r,extra="")=>`<p class="aerr" role="alert" hidden></p><div class="foota">${extra}<button type="button" class="btn line" data-close>Cancel</button>${r?.id?`<button type="button" class="link del" data-del>Delete</button>`:""}</div>`;
let cur=null;
function edit(t,r={},after){cur={t,r,after};dlg.innerHTML=`<form novalidate><h2 id="dlg-t">${r.id?"Edit":"Add"} ${T[t].one}</h2><div class="agrid">${T[t].f.map(f=>field(f,r[f[0]]??(f[0]==="in_person"&&!r.id?true:f[0]==="starts_on"&&!r.id?today():undefined))).join("")}</div>${foot(r,`<button class="btn">Save</button>`)}</form>`;
  if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
  dlg.querySelector("form").addEventListener("submit",async e=>{e.preventDefault();const form=e.target,bad=form.querySelector(":invalid");if(bad){fail(Error((bad.labels[0]?.textContent||"A field")+": "+(bad.validity.patternMismatch?"start the link with https://":bad.validationMessage)));bad.focus();return}
    const o={};for(const[k,,type]of T[t].f){const el=form.elements[k],v=type==="check"?el.checked:el.value.trim();o[k]=v===""?(/^(notes|description|contact_name|contact_email|location|unit)$/.test(k)?"":null):type==="money"?+v:v}
    if(t==="offers"&&o.kind!=="partner")o.partner_id=null;
    const b=form.querySelector(".btn");b.disabled=true;
    try{const saved=(await db(r.id?`${t}?id=eq.${r.id}`:t,r.id?"PATCH":"POST",o))[0];if(!saved)throw Error("Nothing was saved. The entry may have been deleted.");if(after)await after(saved);await refresh();dlg.close();draw();say("Saved. "+seen(t,saved))}catch(err){fail(err);b.disabled=false}})}
const CAT={"Massage or wellness":"wellness","Spa or salon":"spa","Coffee shop or bakery":"coffee","Restaurant or meal service":"meals","Entertainment or recreation":"fun","Flowers or gifts":"gifts","Pharmacy or medical supply":"shopping","Retail or online store":"shopping"};
function review(r){cur={t:"partnership_applications",r};const p=nameOf("business_partners",r.partner_id,"name");
  dlg.innerHTML=`<div class="in"><h2 id="dlg-t">${esc(r.business_name)}</h2><dl class="adl">${[["Status",ST[r.status]],["Contact",r.contact_name],["Email",r.email],["Website",r.website],["Category",r.category],["Interested in",r.interest],["Offer or contribution",r.proposal],["More information",r.extra],["Agreed to storage",r.consent?"Yes, "+day(r.created_at):""],["Partner entry",p]].filter(x=>x[1]).map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl><div class="f"><label for="x-notes">Private notes</label><textarea id="x-notes" rows="3">${esc(r.notes)}</textarea></div>
<p>Approving creates a private partner entry for you to finish. Nothing appears on the site until you make the partner and its offer Active.</p>${foot(r,`${p?"":`<button type="button" class="btn" data-approve>Approve and start a partner entry</button>`}<button type="button" class="btn line" data-reject>Reject</button><button type="button" class="btn line" data-notes>Save notes</button>`)}</div>`;dlg.showModal();dlg.scrollTop=0}

/* a story: read it, edit out identifying details, then publish, reject or delete */
function story(r){cur={t:"caregiver_stories",r};const nm=r.display_as==="first_name";
  dlg.innerHTML=`<form class="in" novalidate><h2 id="dlg-t">${esc(r.title||"Untitled story")}</h2><dl class="adl">${[["Status",r.status==="active"?"Published "+day(r.published_on):ST[r.status]],["Signed",nm?"With a first name":"Anonymously, with no name"],["Connection",r.relationship],["Sent",day(r.created_at)],["Confirmed 13 or older",r.is_13_or_older?"Yes":""],["Agreed to publishing",r.consent?"Yes, "+day(r.created_at):""]].filter(x=>x[1]).map(([a,b])=>`<dt>${a}</dt><dd>${esc(b)}</dd>`).join("")}</dl>
<div class="agrid">${nm?field(["first_name","First name shown","text",1],r.first_name):""}${field(["title","Title","text",0,"Up to 90 characters"],r.title)}${field(["story","Story","area",1,"Take out full names, addresses, schools, workplaces and anything else that could identify someone."],r.story)}${r.mic_helped?field(["mic_helped","How Minds in Care helped","area",0,"Shown in its own section only if you tick the box below. Keep it to what the writer said."],r.mic_helped)+field(["show_mic_part","Show the part about how Minds in Care helped","check"],r.show_mic_part):""}${field(["notes","Private notes","area"],r.notes)}</div>
${foot(r,`${r.status==="active"?`<button type="button" class="btn" data-sv="1">Save changes</button><button type="button" class="btn line" data-unpub>Unpublish</button>`:`<button type="button" class="btn" data-pub>Publish</button><button type="button" class="btn line" data-sv="1">Save without publishing</button>`}${r.status==="rejected"?"":`<button type="button" class="btn line" data-reject>Reject</button>`}`)}</form>`;
  dlg.showModal();dlg.scrollTop=0;dlg.querySelector(".agrid textarea[name=story]").rows=10;dlg.querySelector("form").addEventListener("submit",e=>e.preventDefault())}
function storyEdits(){const f=dlg.querySelector("form"),o={},bad=f.querySelector(":invalid");if(bad){bad.focus();throw Error((bad.labels[0]?.textContent||"A field")+": "+bad.validationMessage)}
  for(const el of f.querySelectorAll("[name]")){const k=el.name;o[k]=el.type==="checkbox"?el.checked:k==="notes"?el.value.trim():el.value.trim()||null}
  if(o.show_mic_part&&!o.mic_helped)o.show_mic_part=false;return o}

document.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(b.id==="out"){const t=S?.t;keep(null);D={};signIn();if(t)fetch(`${URLB}/auth/v1/logout`,{method:"POST",headers:{apikey:CONFIG.supabaseKey,Authorization:"Bearer "+t}}).catch(()=>{});return}
  if(d.tab){tab=d.tab;only="";draw();$(`[data-tab="${tab}"]`).focus()}
  else if("st"in d){only=d.st;draw();$(`[data-st="${only}"]`).focus()}
  else if("new"in d)edit(tab);
  else if(d.open){const r=D[tab].find(x=>x.id===d.open);T[tab].f?edit(tab,r):T[tab].story?story(r):review(r)}
  else if("close"in d)dlg.close();
  else if(cur?.t==="caregiver_stories"&&("pub"in d||"sv"in d||"unpub"in d)){const{r}=cur;b.disabled=true;
    try{const o=storyEdits();if("pub"in d)o.status="active";if("unpub"in d)o.status="pending";const saved=(await db(`caregiver_stories?id=eq.${r.id}`,"PATCH",o))[0];if(!saved)throw Error("Nothing was saved. The story may have been deleted.");
      await refresh();dlg.close();draw();say("pub"in d?"Published. It now shows on the Caregiver stories page.":"unpub"in d?"Unpublished. It no longer shows on the site.":"Saved. "+seen("caregiver_stories",saved))}catch(err){fail(err);b.disabled=false}}
  else if(cur&&("approve"in d||"reject"in d||"notes"in d||"del"in d)){const{t,r}=cur,notes=$("#x-notes")?.value;
    try{
      if("approve"in d)return edit("business_partners",{name:r.business_name,category:CAT[r.category]||"other",website:/^https:/.test(r.website||"")?r.website:"",contact_name:r.contact_name,contact_email:r.email,notes:r.proposal,status:"approved"},s=>db(`partnership_applications?id=eq.${r.id}`,"PATCH",{status:"approved",partner_id:s.id,notes}));
      if("del"in d){if(b.dataset.sure!=="1"){b.dataset.sure="1";b.textContent="Delete for good?";return}await db(`${t}?id=eq.${r.id}`,"DELETE")}
      else await db(`${t}?id=eq.${r.id}`,"PATCH","reject"in d?{status:"rejected",notes}:{notes});
      await refresh();dlg.close();draw();say("del"in d?"Deleted":"Saved")}catch(err){fail(err)}}});

if(!URLB)setup();else if(S)start().catch(()=>{if(S)signIn("The database could not be reached. If the free project is paused, open it at supabase.com and restore it.")});else signIn();
})();
