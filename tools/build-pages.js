/* Builds the plain reading pages (conditions/*.html, resources.html and so on), site-map.html and sitemap.xml
   from the main site, so search engines and AI tools can read content that app.js normally draws.
   Run from the repository folder after any content change:  node tools/build-pages.js   (needs Playwright) */
const fs=require("fs"),path=require("path"),http=require("http"),{chromium}=require("playwright");
const ROOT=path.resolve(__dirname,".."),SITE="https://mindsincare.org/",TODAY=new Date().toISOString().slice(0,10);
const PAGES={conditions:"conditions/index.html",find:"resources.html",caregivers:"caregivers.html",financial:"financial-assistance.html",local:"local-services.html","brain-health":"brain-health.html",benefits:"benefits.html",relax:"relaxation-and-respite.html",supplies:"everyday-care-supplies.html",offers:"caregiver-discounts.html",products:"recommended-products.html","benefits-card":"benefits-card.html",business:"partner-with-us.html",initiatives:"initiatives.html",network:"resource-network.html",partnerships:"partnerships.html","get-involved":"get-involved.html",about:"about.html",contact:"contact.html",accessibility:"accessibility-and-privacy.html"};
const TITLES={find:"Resource directory",conditions:"Neurological conditions, A to Z"};
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const TYPES={".html":"text/html",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const ver=fs.readFileSync(ROOT+"/index.html","utf8").match(/styles\.css\?v=(\w+)/)[1];

function shell({file,title,desc,body,live}){const up=file.includes("/")?"../":"",url=SITE+file.replace(/index\.html$/,"");
return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} | Minds in Care</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)} | Minds in Care">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Fredoka:wght@500;600&display=swap">
<link rel="stylesheet" href="${up}styles.css?v=${ver}">
<link rel="stylesheet" href="${up}pages.css?v=${ver}">
</head>
<body class="plain">
<a class="skip" href="#main">Skip to main content</a>
<div class="quickbar"><div class="wrap"><p><b>Help now</b> <a href="tel:911">9-1-1<span class="x">emergency</span></a> <a href="tel:988">9-8-8<span class="x">crisis support</span></a> <a href="tel:211">2-1-1<span class="x">Texas services</span></a></p></div></div>
<header class="phead"><div class="wrap"><a class="brand" href="${up||"./"}"><img src="${up}assets/logo.svg" alt="Minds in Care, home" width="104" height="84"></a>
<nav aria-label="Main"><a href="${up}conditions/">Conditions</a><a href="${up}resources.html">Resources</a><a href="${up}caregivers.html">Caregivers</a><a href="${up}benefits.html">Benefits</a><a href="${up}about.html">About us</a><a href="${up}site-map.html">All pages</a></nav>
<a class="btn small" href="${up||"./"}${live}">Open the full website</a></div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap pfoot"><p><b>Minds in Care.</b> Educate. Support. Empower.</p><p>Minds in Care shares educational information, not medical advice. Listings are independent resources and do not imply partnership or endorsement. Affiliate links and sponsored items are always labeled.</p><p><a href="${up||"./"}">Home</a> <a href="${up}site-map.html">All pages</a> <a href="${up}contact.html">Contact</a></p></div></footer>
</body>
</html>
`}

(async()=>{
const srv=http.createServer((q,r)=>{let f=path.join(ROOT,decodeURIComponent(q.url.split("?")[0]));if(!f.startsWith(ROOT)){r.writeHead(403);return r.end()}if(f.endsWith("/"))f+="index.html";fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{"content-type":TYPES[path.extname(f)]||"application/octet-stream"});r.end(e?"":d)})}).listen(0,"127.0.0.1");
await new Promise(r=>srv.once("listening",r));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:900},reducedMotion:"reduce"});
p.on("pageerror",e=>{console.error(e.message);process.exitCode=1});
await p.route(/^https?:\/\/(?!127\.0\.0\.1)/,r=>r.abort());
await p.goto(`http://127.0.0.1:${srv.address().port}/#home`);await p.waitForFunction(()=>document.querySelector("#team li"));
const conds=await p.evaluate(()=>Object.entries(CONDITIONS).map(([k,c])=>[k,c.name]));
const FILE={...PAGES};for(const[k]of conds)FILE[k]=`conditions/${k}.html`;
const idPage=await p.evaluate(()=>Object.fromEntries([...document.querySelectorAll("[data-page]:not([data-page=condition]):not([data-page=start]):not([data-page=guide]) [id]")].map(e=>[e.id,e.closest("[data-page]").dataset.page])));
const out=[];
for(const v of Object.keys(FILE)){
  const file=FILE[v],up=file.includes("/")?"../":"";
  await p.evaluate(v=>{location.hash=v},v);
  await p.waitForFunction(v=>{const s=[...document.querySelectorAll("[data-page]")].find(x=>!x.hidden);return CONDITIONS[v]?document.querySelector("#condition").dataset.k===v&&s.dataset.page==="condition":s.dataset.page===v},v);
  const r=await p.evaluate(({v,FILE,idPage,up,file})=>{
    const c=[...document.querySelectorAll("[data-page]")].find(x=>!x.hidden).cloneNode(true),$$=s=>[...c.querySelectorAll(s)];
    const base=up||"./",conds=Object.keys(CONDITIONS).sort((a,b)=>b.length-a.length);
    const map=h=>{let f=FILE[h],a="";if(!f){const k=conds.find(k=>h.startsWith(k+"-"));if(k){f=FILE[k];a="#"+h}else if(h.startsWith("conditions-")){f=FILE.conditions}else if(h==="suggest"){return base+"#suggest"}else if(FILE[idPage[h]]){f=FILE[idPage[h]];a="#"+h}}
      if(!f)return base+(h==="home"?"":"#"+h);if(f===file)return a||"#main";return (up+f).replace(/index\.html$/,"")+a};
    $$("form").forEach(f=>{const id=f.closest("[id]:not(form)")?.id;if(!f.dataset.form)return f.remove();const d=document.createElement("p");d.innerHTML=`<a class="btn" href="${base}#${id&&idPage[id]?id:v}">Open the form</a>`;f.replaceWith(d)});
    /* these copies do not refresh themselves, so leave out prices and say when offers were copied */
    if(v==="products"||v==="offers"||v==="relax"){$$(".price").forEach(e=>e.classList.add("noprint"));const n=document.createElement("p");n.className="callout";n.innerHTML=`This is a copy made on ${new Date().toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}. <a href="${base}#${v}">Open the live page</a> for ${v==="products"?"prices":"current offers"}.`;$$(".band .wrap")[0].prepend(n)}
    $$("svg,.art,.noprint,.jump,button,input,select,textarea,script,.vh,#fbox,#az-g,[role=status],.azf,template").forEach(e=>e.remove());
    $$("[hidden]").forEach(e=>e.classList.contains("panel")||e.getAttribute("role")==="tabpanel"?e.removeAttribute("hidden"):e.remove());
    $$("details").forEach(e=>e.setAttribute("open",""));
    $$("label").forEach(e=>e.replaceWith(...e.childNodes));
    $$("i").forEach(e=>{if(!e.textContent.trim())e.remove()});
    $$('a[href^="#"]').forEach(a=>a.setAttribute("href",map(a.getAttribute("href").slice(1))));
    $$("img").forEach(i=>i.setAttribute("src",up+i.getAttribute("src")));
    if(up)$$("a[href]").forEach(a=>{const h=a.getAttribute("href");if(/^(assets|print|data)\//.test(h))a.setAttribute("href",up+h)});
    c.querySelectorAll("*").forEach(e=>{for(const a of [...e.attributes])if(/^(data-|aria-(controls|expanded|pressed|live|current|labelledby)|style$|tabindex$|role$|download$)/.test(a.name))e.removeAttribute(a.name);e.classList.remove("rise","on","in");if(!e.getAttribute("class"))e.removeAttribute("class")});
    for(let n=1;n;){n=0;$$("p,div,ul,span,nav,section").forEach(e=>{if(!e.children.length&&!e.textContent.trim()){e.remove();n++}})}
    const lead=c.querySelector(".lead"),h1=c.querySelector("h1");
    return{h1:h1.textContent.trim(),lead:lead?lead.textContent.trim():"",html:c.innerHTML.replace(" Your ticks are saved on this device only.","").replace("Choose a part to see what it does and which conditions can affect it.","What each part does and which conditions can affect it.").replace(/\n\s*\n+/g,"\n").trim(),words:c.textContent.split(/\s+/).length}},{v,FILE,idPage,up,file});
  const title=TITLES[v]||r.h1;
  const desc=(v==="find"?"Organizations and programs for people with neurological conditions, their families and caregivers, with phone numbers, cost, area and eligibility.":v==="about"?"Minds in Care is a youth-led community organization. Read about its mission, founder, leadership team and progress.":r.lead||`${r.h1}, from Minds in Care.`).replace(/\s+/g," ");
  out.push({file,title,desc,body:r.html,live:"#"+v,words:r.words,v});
}
await b.close();srv.close();
const link=o=>`<li><a href="${o.file.replace(/index\.html$/,"")}">${esc(o.title)}</a></li>`,C=out.filter(o=>o.file.startsWith("conditions/")&&o.v!=="conditions").sort((a,b)=>a.title.localeCompare(b.title)),M=out.filter(o=>!C.includes(o));
out.push({file:"site-map.html",title:"All pages",desc:"Every page on the Minds in Care website, including 44 neurological conditions, the resource directory, caregiver guidance and information about the organization.".replace("44",C.length),live:"",body:`<div class="head lavb slim"><div class="wrap"><h1>All pages</h1><p class="lead">Simple reading versions of every main page, with no buttons or animations.</p></div></div>
<div class="band"><div class="wrap"><h2>About the site and its resources</h2><ul class="plist">${M.map(link).join("")}</ul><h2>Conditions</h2><ul class="plist">${C.map(link).join("")}</ul></div></div>`});
fs.mkdirSync(ROOT+"/conditions",{recursive:true});
for(const f of fs.readdirSync(ROOT+"/conditions"))if(!out.some(o=>o.file==="conditions/"+f))console.log("no longer built, please check: conditions/"+f);
for(const o of out)fs.writeFileSync(path.join(ROOT,o.file),shell(o));
fs.writeFileSync(ROOT+"/sitemap.xml",`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["",...out.map(o=>o.file.replace(/index\.html$/,""))].map(u=>`<url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n")}\n</urlset>\n`);
console.log(out.length,"pages",out.map(o=>`${o.file}:${o.words||""}`).slice(0,14).join(" "));
})();
