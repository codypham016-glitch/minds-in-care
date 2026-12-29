/* Feedback: "Was this helpful?" on each listing, the "Rate Minds in Care" box shown on every page,
   and the visitor quotes on the home page.
   Answers are sent privately to Minds in Care through the same form service as the other forms
   (formEndpoint in data/config.js). Nothing here is ever posted on the site. Quotes appear only after
   they are added by hand to testimonials in data/config.js. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const framed=(()=>{try{return self!==top}catch{return true}})();
const PRIVATE="Please leave out names, health details and anything else private. Only the Minds in Care team reads this, and it is never posted on the site.";

/* sends one answer; resolves to a message for the visitor, or throws one */
async function send(title,fields){
  if(!CONFIG.formEndpoint)throw "Online sending isn’t switched on yet, so nothing was sent.";
  if(framed)throw "This preview can’t send messages, so nothing was sent. It works on the live website.";
  const d=new FormData();d.append("form",title);d.append("_subject","Minds in Care: "+title);
  for(const[k,v]of Object.entries(fields))if(v)d.append(k,v);
  d.append("page",location.hash.slice(1)||"home");
  const r=await fetch(CONFIG.formEndpoint,{method:"POST",body:d,headers:{Accept:"application/json"}}).catch(()=>null);
  if(!r||!r.ok)throw "Your answer could not be sent. Please try again later.";
}

/* ---------- Was this helpful? on each listing ---------- */
let rated=new Set(store.get("mic-rated",[]));
const thanks=id=>$$(`[data-helpful="${id}"]`).forEach(s=>{s.innerHTML="Thanks for your feedback";s.classList.add("done")});
/* listings are drawn again as people search, so mark the ones already answered whenever they appear */
new MutationObserver(()=>rated.forEach(id=>$$(`[data-helpful="${id}"]:not(.done)`).forEach(()=>thanks(id)))).observe(document.body,{childList:true,subtree:true});
rated.forEach(thanks);

document.addEventListener("click",async e=>{
  const b=e.target.closest("[data-helpful] button[data-v]");
  if(b){
    const box=b.closest("[data-helpful]"),id=box.dataset.helpful,v=b.dataset.v,res=RESOURCES.find(r=>r.id===id),card=b.closest(".res");
    if(!res||!card)return;
    card.querySelector(".hfb")?.remove();
    $$("[data-helpful] button[aria-pressed]").forEach(x=>x.closest(".res")===card&&x.removeAttribute("aria-pressed"));
    b.setAttribute("aria-pressed","true");
    const p=document.createElement("form");p.className="hfb noprint";p.noValidate=true;const k=`hfb-${id}`;
    p.innerHTML=`<p><b>You chose ${v==="Yes"?"Yes, this listing was helpful":"No, this listing wasn’t helpful"}.</b> Press Send to tell us.</p>
<label for="${k}">${v==="Yes"?"What helped?":"What was missing or wrong?"} (optional)</label>
<textarea id="${k}" name="comment" maxlength="600" aria-describedby="${k}-n"></textarea>
<p class="note" id="${k}-n">${PRIVATE}</p>
<div class="acts"><button class="btn small">Send</button><button type="button" class="btn line small" data-x>Cancel</button></div><div role="status"></div>`;
    card.append(p);p.querySelector("textarea").focus();
    p.querySelector("[data-x]").onclick=()=>{p.remove();b.removeAttribute("aria-pressed");b.focus()};
    p.onsubmit=async ev=>{ev.preventDefault();const out=p.querySelector("[role=status]"),go=p.querySelector(".btn");go.disabled=true;
      try{await send("Listing feedback",{listing:res.n,listing_id:id,helpful:v,comment:p.querySelector("textarea").value.trim()});
        rated.add(id);store.set("mic-rated",[...rated]);thanks(id);
        p.innerHTML=`<p class="sent" role="status" tabindex="-1"><b>Thank you. Your feedback was sent.</b></p>`;p.firstChild.focus()}
      catch(m){out.innerHTML=`<p class="err">${esc(m)}</p>`;go.disabled=false}};
  }
});

/* ---------- Rate Minds in Care: the box above the footer and the small "Rate this site" button ---------- */
const tab=$("#rate-open"),pop=$("#rate-pop"),box=$("#rate");
const LATER=30*864e5; /* "Not now" hides the button for 30 days */
let boxSeen=false,opener=null;
const tabOK=()=>!store.get("mic-site-rated",false)&&Date.now()-store.get("mic-rate-later",0)>LATER;
const showTab=()=>{if(tab)tab.hidden=!tabOK()||boxSeen||!pop.hidden};
function closePop(back=true){if(!pop||pop.hidden)return;pop.hidden=true;tab.setAttribute("aria-expanded","false");showTab();if(back)(tab.hidden?opener||box:tab).focus({preventScroll:true})}
function rating(f){
  const stars=[...f.querySelectorAll("[name=stars]")],more=f.querySelector(".rate-more"),out=f.querySelector(".rate-out");
  const paint=n=>stars.forEach(s=>s.nextElementSibling.classList.toggle("on",+s.value<=n));
  const picked=()=>+(stars.find(s=>s.checked)?.value||0);
  stars.forEach(s=>{
    s.addEventListener("change",()=>{paint(+s.value);more.hidden=false;out.textContent=""});
    s.nextElementSibling.addEventListener("pointerenter",()=>paint(+s.value));
    s.nextElementSibling.addEventListener("pointerleave",()=>paint(picked()));
  });
  f.addEventListener("submit",async e=>{e.preventDefault();const n=picked(),go=more.querySelector(".btn");
    if(!n){out.innerHTML=`<p class="err">Please choose from 1 to 5 stars.</p>`;stars[0].focus();return}
    if(f.querySelector("[name=_gotcha]").value)return;
    go.disabled=true;
    try{await send("Website rating",{stars:`${n} of 5`,comment:f.querySelector("textarea").value.trim(),where:f.id==="rp-f"?"Rate this site button":"Box above the footer"});
      store.set("mic-site-rated",true);f.reset();paint(0);more.hidden=true;
      out.innerHTML=`<p class="sent"><b>Thank you. Your rating was sent.</b></p>`;
      if(f.id==="rp-f")f.querySelector(".rp-later").hidden=true}
    catch(m){out.innerHTML=`<p class="err">${esc(m)}</p>`}
    go.disabled=false});
}
$$(".rate-form").forEach(rating);
if(store.get("mic-site-rated",false)&&$("#rate-done"))$("#rate-done").hidden=false;
if(tab&&pop){
  /* the button steps aside while the box above the footer is on screen, so the two never show together */
  if(box&&"IntersectionObserver" in window)new IntersectionObserver(([e])=>{boxSeen=e.isIntersecting;if(boxSeen)closePop(false);showTab()}).observe(box);
  showTab();
  tab.addEventListener("click",()=>{if(!pop.hidden)return closePop();if($("#chat")&&!$("#chat").hidden)$("#chat-x").click();opener=document.activeElement;pop.hidden=false;tab.setAttribute("aria-expanded","true");tab.hidden=true;pop.querySelector("[name=stars]").focus()});
  $("#rate-x").addEventListener("click",()=>closePop());
  $("#rate-later").addEventListener("click",()=>{store.set("mic-rate-later",Date.now());closePop(false);tab.hidden=true;(opener&&opener.isConnected?opener:$("#main")).focus({preventScroll:true})});
  pop.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();closePop()}});
  /* keep the two out of each other's way: opening the assistant closes this panel */
  $("#chat-open")?.addEventListener("click",()=>closePop(false));
}

/* ---------- visitor quotes on the home page, only those added to data/config.js ---------- */
const T=(CONFIG.testimonials||[]).filter(t=>t&&String(t.quote||"").trim());
if(T.length&&$("#voices")){
  $("#voices").innerHTML=T.map(t=>`<li><blockquote><p>“${esc(String(t.quote).trim())}”</p></blockquote>${t.who||t.date?`<p class="who">${esc([t.who,t.date].filter(Boolean).join(", "))}</p>`:""}</li>`).join("");
  $("#home-voices").hidden=false;
}
}
