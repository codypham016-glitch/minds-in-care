/* Caregiver stories: the page that shows published stories, and the form for sharing one.
   A story is saved in the database only (it is never emailed), starts as Pending, and appears here only after an
   administrator publishes it in the dashboard. The rules are in supabase/stories.sql.
   The form stays closed until storiesOpen is true in data/config.js. Loads before app.js. */
const STORIES=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const DB=/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(CONFIG.supabaseUrl||"")||/^http:\/\/127\.0\.0\.1:\d+$/.test(CONFIG.supabaseUrl||"")?CONFIG.supabaseUrl:"";
const OPEN=CONFIG.storiesOpen===true&&!!DB;
const REL=["I care for a parent","I care for a spouse or partner","I care for a child","I care for another relative","I care for a friend or neighbor","I work as a caregiver","I live with a condition myself"];
const month=d=>new Date(d+"T12:00:00").toLocaleDateString("en-US",{month:"long",year:"numeric"});
const paras=t=>String(t||"").split(/\n+/).map(p=>p.trim()).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join("");
const who=s=>s.first_name?esc(s.first_name):"Shared anonymously";
const paint=el=>{if(typeof draw==="function")draw(el)};

/* ---------- published stories ---------- */
function show(list){
  const a=list.filter(s=>s&&s.story),h=a.filter(s=>s.mic_helped);
  $("#st-list").innerHTML=a.length?`<div class="stories">${a.map(s=>`<article class="story"><h3>${esc(s.title||"A caregiver’s story")}</h3>${paras(s.story)}<p class="by"><b>${who(s)}</b>${REL.includes(s.relationship)?`<span>${esc(s.relationship)}</span>`:""}${s.published_on?`<span>Published ${month(s.published_on)}</span>`:""}</p></article>`).join("")}</div>`
    :`<div class="empty"><i data-flat="chat"></i><div><h3>No stories yet</h3><p>This page shows only real stories that caregivers choose to share, after someone at Minds in Care has read them. ${OPEN?"Yours could be the first.":"We are not collecting stories yet."}</p>${OPEN?`<p class="acts"><a class="btn" href="#stories-share">Share your story</a></p>`:""}</div></div>`;
  /* "How Minds in Care helped" stays hidden until a writer offered that part and an administrator chose to show it */
  $("#stories-helped").hidden=!h.length;
  $("#st-helped").innerHTML=h.map(s=>`<figure class="helped"><blockquote>${paras(s.mic_helped)}</blockquote><figcaption>${who(s)}</figcaption></figure>`).join("");
  $("#st-n").textContent=a.length?`${a.length} ${a.length===1?"story":"stories"} shared so far`:"";
  paint($("#stories"))}
async function load(){if(!$("#st-list"))return;show([]);if(!DB)return;
  try{const r=await fetch(`${DB}/rest/v1/public_stories?select=*&order=published_on.desc.nullslast`,{headers:{apikey:CONFIG.supabaseKey}});if(!r.ok)throw Error(r.status);show(await r.json())}
  catch(e){console.warn("Caregiver stories could not be loaded.",e.message)}}

/* ---------- the form ---------- */
function closed(){$("#st-form-wrap").innerHTML=`<div class="card"><h3>We are not collecting stories yet</h3><p>An adult advisor will review this form and our privacy plan before we begin. Until then, please don’t send stories through our other forms.</p><p>Could you advise on caregiver privacy? <a href="#contact">Tell us</a>.</p></div>`}
const field=(id,label,c,hint,req)=>`<div class="f full"><label for="st-${id}">${label}${req?"":" (optional)"}</label>${hint?`<p class="hint" id="st-${id}-h">${hint}</p>`:""}${c}<p class="err" id="st-${id}-e" hidden></p></div>`;
const at=(id,req,hint)=>`id="st-${id}" name="${id}"${req?" required":""} aria-describedby="${hint?`st-${id}-h `:""}st-${id}-e"`;
function form(){
  $("#st-form").innerHTML=`<fieldset class="full" id="st-as" aria-describedby="st-as-e"><legend>How should we sign your story?</legend>
<label class="radio" for="st-as-name"><input type="radio" id="st-as-name" name="display_as" value="first_name" required>With my first name only</label>
<label class="radio" for="st-as-anon"><input type="radio" id="st-as-anon" name="display_as" value="anonymous">Anonymously, with no name</label><p class="err" id="st-as-e" hidden></p></fieldset>
<div class="f full" id="st-first-f" hidden><label for="st-first">Your first name</label><input ${at("first",0)} maxlength="40" autocomplete="given-name"><p class="err" id="st-first-e" hidden></p></div>
${field("rel","Your connection",`<select ${at("rel",0)}><option value="">Choose one</option>${REL.map(r=>`<option>${esc(r)}</option>`).join("")}<option value="">I’d rather not say</option></select>`)}
${field("title","A title for your story",`<input ${at("title",0)} maxlength="90">`)}
${field("story","Your story",`<textarea ${at("story",1,1)} minlength="30" maxlength="4000" rows="9"></textarea><p class="hint" id="st-story-n" aria-live="polite">Up to 4,000 characters.</p>`,"Please leave out full names, addresses, schools, workplaces and anything else that could identify you or the person you care for. You can say “my mom” or use first names.",1)}
${field("help","Did Minds in Care help you? Tell us how",`<textarea ${at("help",0,1)} maxlength="1500" rows="4"></textarea>`,"Only if it did. Leave this blank otherwise. We may show this part in its own section.")}
<div class="f full consent"><label for="st-age"><input type="checkbox" value="yes" ${at("age",1)}><span>I am 13 or older.</span></label><p class="err" id="st-age-e" hidden></p></div>
<div class="f full consent"><label for="st-ok"><input type="checkbox" value="yes" ${at("ok",1)}><span>I agree that Minds in Care may publish my story on its website, signed the way I chose above. I understand that someone will read it first, may shorten it or take out details that could identify anyone, and may decide not to publish it.</span></label><p class="err" id="st-ok-e" hidden></p></div>
<div hidden><input name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"></div>
<div class="full"><button class="btn">Send my story</button></div><div class="full" id="st-out" role="status"></div>`;
  const f=$("#st-form"),first=$("#st-first"),story=$("#st-story");
  const pick=()=>f.querySelector("[name=display_as]:checked")?.value||"";
  f.addEventListener("change",e=>{if(e.target.name!=="display_as")return;const on=pick()==="first_name";$("#st-first-f").hidden=!on;first.required=on;if(!on){first.value="";first.removeAttribute("aria-invalid");$("#st-first-e").hidden=true}check(e.target)});
  story.addEventListener("input",()=>{const n=story.value.length;$("#st-story-n").textContent=n>3500?`${4000-n} characters left.`:"Up to 4,000 characters."});
  function check(x){
    if(x.name==="display_as"){const ok=!!pick(),e=$("#st-as-e");e.hidden=ok;e.textContent=ok?"":"Please choose how to sign your story.";$("#st-as").toggleAttribute("aria-invalid",!ok);return ok}
    if(x.id==="st-story"){const n=x.value.trim().length;x.setCustomValidity(n&&n<30?"short":"")}
    const v=x.validity,e=$(`#${x.id}-e`),m=v.valid?"":v.valueMissing?(x.type==="checkbox"?(x.id==="st-age"?"Please confirm you are 13 or older. If you are younger, please don’t send a story here.":"Please tick this box so we may publish your story."):x.id==="st-first"?"Please add your first name, or choose Anonymously.":"Please fill this in."):v.tooShort||v.customError?"Please write a little more, at least 30 characters.":"This is too long.";
    x.setAttribute("aria-invalid",!v.valid);e.hidden=v.valid;e.textContent=m;return v.valid}
  f.addEventListener("input",e=>{if(e.target.hasAttribute("aria-invalid"))check(e.target)});
  f.addEventListener("submit",async e=>{e.preventDefault();
    const els=[f.querySelector("[name=display_as]"),first,...["rel","title","story","help","age","ok"].map(i=>$("#st-"+i))].filter(x=>x.name!=="first"||first.required);
    const bad=els.filter(x=>!check(x));if(bad.length)return bad[0].focus();
    if(f.elements._gotcha.value)return;
    const v=x=>x.value.trim()||null,out=$("#st-out"),b=f.querySelector("button");
    const row={display_as:pick(),first_name:pick()==="first_name"?v(first):null,relationship:v($("#st-rel")),title:v($("#st-title")),story:story.value.trim(),mic_helped:v($("#st-help")),is_13_or_older:true,consent:true};
    b.disabled=true;out.textContent="Sending…";
    try{const r=await fetch(`${DB}/rest/v1/caregiver_stories`,{method:"POST",headers:{apikey:CONFIG.supabaseKey,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(row)});if(!r.ok)throw Error(r.status);
      f.reset();f.hidden=true;$("#st-first-f").hidden=true;
      out.innerHTML="";f.insertAdjacentHTML("afterend",`<div class="sent" tabindex="-1" id="st-done"><p><b>Thank you for trusting us with your story.</b></p><p>Someone at Minds in Care will read it before anything is published. We don’t ask for an email address, so we can’t tell you when it goes up. Check back on this page.</p></div>`);$("#st-done").focus()}
    catch{out.innerHTML=`<p class="err">Your story could not be sent, so nothing was saved. Please try again later. Your words are still in the form.</p>`;b.disabled=false}})}

if($("#st-form-wrap"))OPEN?form():closed();
/* the "Share your story" button at the top shows only while the form is open */
if($("#st-share-btn"))$("#st-share-btn").hidden=!OPEN;
return{load,open:OPEN}
})();
