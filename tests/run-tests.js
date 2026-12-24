
const fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL",m))};
// extract ITEMS/UI/FEES via evaluating script segment safely (data only)
const m=html.match(/const SOURCES=([\s\S]*?);\nconst FEES=/); ok(!!m,"sources block");
const items=[...html.matchAll(/\{id:"([a-e]\d)",s:"(s\d)"/g)]; ok(items.length===29,"29 items got "+items.length);
ok(new Set(items.map(x=>x[1])).size===29,"unique ids");
for(const lang of ["hant","hans","en"]) ok(html.includes(lang+":"),"lang "+lang);
// trilingual parity: each item has hant/hans/en arrays
ok((html.match(/hant:\[/g)||[]).length>=33,"hant arrays");
ok((html.match(/hans:\[/g)||[]).length>=33,"hans arrays");
ok((html.match(/en:\[/g)||[]).length>=33,"en arrays");
for(const s of ["1220","650","3190","2605","2400","17,870","2343 2255","2867 2784","greenburial.gov.hk","fehd.gov.hk","swd.gov.hk","consumer.org.hk"]) ok(html.includes(s),"contains "+s);
for(const bad of ["AdSense","adsbygoogle","google-analytics","gtag(","facebook.com/tr"]) ok(!html.includes(bad),"no tracker "+bad);
ok(!/api[_-]?key/i.test(html),"no api key");
ok(html.includes("唔收佣")&&html.includes("唔推介"),"no commission promise");
ok(html.includes("localStorage"),"local storage");
for(const f of ["manifest.webmanifest","sw.js","version.json","LICENSE","icon.svg","icons/icon-192.png","icons/icon-512.png","README.md","docs/sources.md","docs/product-comparison.md"]) ok(fs.existsSync(path.join(root,f)),"file "+f);
const v=JSON.parse(fs.readFileSync(path.join(root,"version.json"),"utf8")); ok(v.version==="1.1.0","version");
ok(html.includes('APP_VERSION="1.1.0"'),"app version sync");
// v1.1.0 family assignments + summary
for(const k of ["familyT","copySummary","assignLabel","sumTitle","sumUnassigned","sumAllDone"]) ok((html.match(new RegExp(k+":","g"))||[]).length===3,"i18n key "+k);
ok(html.includes("data-assign")&&html.includes("state.assignees"),"assignees wired");
ok(html.includes("function summaryText()"),"summary fn");
ok(html.includes("摘要唔包筆記同預算")&&html.includes("唔會自動傳送"),"summary privacy wording");
ok(!html.includes("wa.me")&&!html.includes("api.whatsapp"),"no auto-send channel");
const sumBody=html.slice(html.indexOf("function summaryText()"),html.indexOf("document.getElementById(\"copySummaryBtn\")"));
ok(!sumBody.includes("state.notes")&&!sumBody.includes("quote1")&&!sumBody.includes("state.other"),"summary excludes notes/budget");
ok(html.includes("slice(0,40)"),"assignee length cap");
console.log(`tests: ${pass} passed, ${fail} failed`); process.exit(fail?1:0);
