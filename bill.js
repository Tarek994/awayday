// Shared by index.html and dashboard.html.
// Item order is part of the message code format: never reorder.
const ITEMS=[['ماء','Water',14,23],['قهوة سودانية دوبل','Sudanese coffee double',6,86],['شيشة فاخر ميكس','Hookah Elfakher mix',2,180],['كابتشينو','Cappuccino',2,120],['ماكياتو','Macchiato',1,87],['باستا فيتوتشيني ألفريدو','Fettuccine Alfredo pasta',3,239],['باستا نجرسكو دجاج','Negresco chicken pasta',2,259],['شيه','',4,247],['بيتزا تشيكن رانش','Chicken ranch pizza',3,315],['كبدة','',2,175],['سلطة دكوة','',1,65],['عصير ليمون ونعناع','Fresh lemon mint juice',1,110],['مشروب غازي','Soft drink',9,47],['موهيتو فراولة','Strawberry mojito',1,170],['قهوة تركية','Turkish coffee',1,59],['كراميل ماكياتو','Caramel macchiato',1,141]];
const RATE=1.12,CAP=300,BILL=6732.32;
const API='https://ifsmgoncbyxecogfpuma.supabase.co/rest/v1/rpc/';
// Publishable key: safe in the page, it can only call the two functions in the database.
const PUB='sb_publishable_LZxLtRB3dzNZXvfH5ywTkQ_cecsZBeL';
async function api(fn,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),30000);
 try{const res=await fetch(API+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:PUB},body:JSON.stringify(body),signal:c.signal});if(!res.ok)throw new Error(res.status);return await res.json()}finally{clearTimeout(t)}}
const $=i=>document.getElementById(i);
const r2=n=>Math.round((n+1e-9)*100)/100;
const f=n=>r2(n).toLocaleString('en-US',{maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=s=>{const t=String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.').replace(/[^\d.]/g,'');return t===''||isNaN(+t)?null:+t};
const units=x=>x.n+(x.k?x.k/x.m:0);
const total=q=>r2(q.reduce((a,x,i)=>a+units(x)*ITEMS[i][3],0)*RATE);
const qty=x=>[x.n?String(x.n):'',x.k?`${x.k===1?'واحد':x.k} على ${x.m===2?'شخصين':x.m>10?x.m+' شخصاً':x.m+' أشخاص'}`:''].filter(Boolean).join(' + ');
