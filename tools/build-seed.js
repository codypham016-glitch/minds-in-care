/* Writes supabase/seed.sql from data/benefits.js, so the database starts with the listings already on the site.
   Run: node tools/build-seed.js */
const fs=require("fs"),path=require("path"),R=path.join(__dirname,"..");
const{OFFERS,PRODUCTS}=new Function(fs.readFileSync(R+"/data/benefits.js","utf8")+";return{OFFERS,PRODUCTS}")();
const q=v=>v===undefined||v===null||v===""?"null":typeof v==="boolean"||typeof v==="number"?String(v):`'${String(v).replace(/'/g,"''")}'`;
const put=(t,cols,rows)=>`insert into public.${t} (${cols.join(", ")}) values\n${rows.map(r=>`  (${r.map(q).join(", ")})`).join(",\n")}\non conflict (slug) do nothing;\n`;
const o=OFFERS.filter(x=>x.kind==="public"&&x.status==="active"),p=PRODUCTS.filter(x=>x.status==="active");
fs.writeFileSync(R+"/supabase/seed.sql",`-- The public discounts and products already on the site. Made by tools/build-seed.js.\n-- Run once, after schema.sql. No partners, affiliate links or sponsored items are included, because there are none yet.\n\n`+
put("offers",["slug","business_name","kind","category","offer_type","title","amount","description","area","location","online","in_person","how_to_redeem","code","eligibility","ends_on","url","source_url","verified_on","show_in_relaxation","status"],o.map(x=>[x.id,x.biz,x.kind,x.cat,x.type,x.title,x.amount,x.d,x.loc,x.where,x.online,x.person,x.how,x.code,x.el,x.ends,x.url,x.src,x.ck,!!x.relax,x.status]))+"\n"+
put("products",["slug","name","merchant","need","compare_group","description","price","price_is_from","unit","url","verified_on","status"],p.map(x=>[x.id,x.n,x.m,x.need,x.sub,x.d,x.price,!!x.from,x.unit,x.u,x.ck,x.status])));
console.log(o.length+" offers, "+p.length+" products");
