"use strict";
const C=window.ASH_GOURD;
let lang=localStorage.getItem("ash-gourd-lang")||"en";
let tab="guide";
const T={
en:{title:"Ash Gourd BD — চালকুমড়া",sub:"Offline bilingual guide to ash gourd (চালকুমড়া chalkumra, Benincasa hispida) in Bangladesh — the wax-bloomed fruit, BBS 2024-25 production, BARI Chalkumra-1, bottle gourd/pumpkin/sponge gourd look-alikes, growing notes, planner, nutrition, harvest log and quiz. Disagreeing figures shown apart, never merged. No live prices, no medical claims, no pesticide doses.",
tabs:{guide:"Guide",types:"Varieties & look-alikes",planner:"Planner",nutrition:"Nutrition",log:"Harvest log",quiz:"Quiz"},
search:"Search varieties…",all:"All",bari:"BARI varieties",improved:"Improved / hybrids",local:"Local types",lookalike:"Look-alikes (not ash gourd)",favOnly:"Favourites only",fav:"Favourite",empty:"No variety matches. Try another search.",
source:"Source",field:"Field planner (labelled yield levels)",decimal:"Land (decimal / শতক)",yieldLevel:"Expected yield level",calc:"Calculate",
estYield:"Estimated harvest at chosen level",range:"Full labelled range (national implied → Durbar trial)",
pits:"Pits (assumed 2 m × 2 m spacing = 2,500 pits/ha — assumption, no source spacing verified)",
seed:"Seed at 4-5 seeds/pit (cultivation guide)",
ha:"hectares",estimate:"Yield levels are labelled and kept apart: national implied ~10.1 t/ha (BBS 2024-25: 106,632.65 t on 26,380.15 acres, 4,077 kg/acre, derived), Banglapedia low end 20 t/ha (band 20-30), BARI Chalkumra-1 25-30 t/ha mid 27.5 (herbarium), Durbar trial 34.3 t/ha (char-land Mymensingh 2016-17). The BARC FRG 2024 yield goal of 60±6 t/ha (table shared with bottle gourd) is not used as a level. Estimates for planning, not promises. 1 decimal = 40.4686 m²; 1 ha = 247.105 decimal; 1 acre = 100 decimal.",
sow:"Sowing date helper",sowDate:"Sowing date",harvestOn:"First harvest (BARI Chalkumra-1, +65 to +70 days)",matureOn:"Mature wax-coated fruit (Banglapedia, +80 to +90 days)",
inWin:"Inside the Feb-May kharif window (BARI-1 herbarium; Banglapedia optimum Feb-Mar). Press reports year-round/rooftop growing too — see Guide.",
outWin:"Outside the Feb-May kharif window. Banglapedia optimum is Feb-Mar; press reports year-round/rooftop growing, so check local practice before sowing — see Guide.",
err:"Please check the values — land and grams must be above 0 (land max 100,000 decimal, grams max 5,000), and the date must be a real date.",
nutT:"Nutrition scaler (USDA raw waxgourd per 100 g)",grams:"Ash gourd (grams)",per:"Nutrient",amount:"Amount",
nutNote:"USDA raw waxgourd per 100 g: water 96.1 g, 13 kcal, protein 0.4 g, fat 0.2 g, carbohydrate 3.0 g, fibre 2.9 g, vitamin C 13 mg. Sodium/potassium warning: USDA mirrors swap the two — set A lists sodium 111 mg / potassium 6 mg, set B lists sodium 6 mg / potassium 111 mg. Both are shown labelled; neither is picked silently. Nutrient contents only — no medical claims.",
logT:"Harvest log (saved on this device only)",date:"Date",count:"Fruits picked (count)",kg:"Harvested (kg)",noteL:"Note (optional, max 120 chars)",add:"Add entry",export:"Export JSON",import:"Import JSON",erase:"Erase all",eraseHint:"Type DELETE to erase",total:"entries",fruits:"fruits",emptyLog:"No entries yet. Add your first harvest above.",badLog:"Entry rejected: a real date (not in the future), a whole fruit count of 1-100,000 and kg above 0 are required.",
quizT:"Quiz — 8 questions",score:"Best score",check:"Check answers",again:"Try again",foot:"Ash Gourd BD · factory run #736 · works fully offline · facts web-checked 2026-12-24, sources on every card."},
bn:{title:"চালকুমড়া BD — Ash Gourd",sub:"বাংলাদেশে চালকুমড়ার (Benincasa hispida) অফলাইন দ্বিভাষিক গাইড — মোমের আস্তরণওয়ালা ফল, BBS ২০২৪-২৫ উৎপাদন, বারি চালকুমড়া-১, লাউ/মিষ্টি কুমড়া/ধুন্দুল মিল-ভুল, চাষ-নোট, প্ল্যানার, পুষ্টি, তোলার লগ ও কুইজ। মতভেদ থাকা হিসাব আলাদা করে দেখানো, কখনো এক করা নয়। লাইভ দাম নেই, চিকিৎসার দাবি নেই, কীটনাশকের মাত্রা নেই।",
tabs:{guide:"গাইড",types:"জাত ও মিল-ভুল",planner:"প্ল্যানার",nutrition:"পুষ্টি",log:"তোলার লগ",quiz:"কুইজ"},
search:"জাত খুঁজুন…",all:"সব",bari:"বারি জাত",improved:"উন্নত / হাইব্রিড",local:"স্থানীয় জাত",lookalike:"মিল-ভুল (চালকুমড়া নয়)",favOnly:"শুধু প্রিয়",fav:"প্রিয়",empty:"কোনো জাত মেলেনি। অন্য শব্দে খুঁজুন।",
source:"সূত্র",field:"জমির প্ল্যানার (লেবেলযুক্ত ফলনের স্তর)",decimal:"জমি (শতক / decimal)",yieldLevel:"প্রত্যাশিত ফলনের স্তর",calc:"হিসাব করুন",
estYield:"বেছে নেওয়া স্তরে আনুমানিক ফলন",range:"পূর্ণ লেবেলযুক্ত পরিসর (জাতীয় গড় → দরবার পরীক্ষা)",
pits:"গর্ত (ধরে নেওয়া ২ মিটার × ২ মিটার দূরত্ব = ২,৫০০ গর্ত/হেক্টর — অনুমান, সূত্রের দূরত্ব যাচাই হয়নি)",
seed:"বীজ, গর্তপ্রতি ৪-৫টি (চাষ-গাইড)",
ha:"হেক্টর",estimate:"ফলনের স্তর লেবেলসহ আলাদা রাখা: জাতীয় গড় ~১০.১ টন/হেক্টর (BBS ২০২৪-২৫: ২৬,৩৮০.১৫ একরে ১,০৬,৬৩২.৬৫ টন, একরপ্রতি ৪,০৭৭ কেজি, derived), বাংলাপিডিয়ার নিম্নসীমা ২০ টন/হেক্টর (ব্যান্ড ২০-৩০), বারি চালকুমড়া-১ ২৫-৩০ টন/হেক্টর মধ্যম ২৭.৫ (হারবেরিয়াম), দরবার পরীক্ষা ৩৪.৩ টন/হেক্টর (চর-জমি ময়মনসিংহ ২০১৬-১৭)। BARC FRG 2024-এর ফলনের লক্ষ্য ৬০±৬ টন/হেক্টর (লাউয়ের সঙ্গে ভাগ করা টেবিল) স্তর হিসেবে ব্যবহৃত নয়। পরিকল্পনার অনুমান, প্রতিশ্রুতি নয়। ১ শতক = ৪০.৪৬৮৬ বর্গমিটার; ১ হেক্টর = ২৪৭.১০৫ শতক; ১ একর = ১০০ শতক।",
sow:"বপনের তারিখ সহায়ক",sowDate:"বপনের তারিখ",harvestOn:"প্রথম তোলা (বারি চালকুমড়া-১, +৬৫ থেকে +৭০ দিন)",matureOn:"পাকা মোম-আস্তরণের ফল (বাংলাপিডিয়া, +৮০ থেকে +৯০ দিন)",
inWin:"ফেব্রুয়ারি-মে খরিপ সময়ের ভিতরে (বারি-১ হারবেরিয়াম; বাংলাপিডিয়ায় উপযুক্ত ফেব্রুয়ারি-মার্চ)। সংবাদে সারা বছর/ছাদে চাষের কথাও আছে — গাইড দেখুন।",
outWin:"ফেব্রুয়ারি-মে খরিপ সময়ের বাইরে। বাংলাপিডিয়ায় উপযুক্ত ফেব্রুয়ারি-মার্চ; সংবাদে সারা বছর/ছাদে চাষের কথা আছে, তাই বপনের আগে স্থানীয় প্রচলন যাচাই করুন — গাইড দেখুন।",
err:"মান যাচাই করুন — জমি ও গ্রাম ০-এর বেশি হতে হবে (জমি সর্বোচ্চ ১,০০,০০০ শতক, গ্রাম সর্বোচ্চ ৫,০০০), তারিখ হতে হবে আসল তারিখ।",
nutT:"পুষ্টি হিসাব (USDA কাঁচা চালকুমড়া, প্রতি ১০০ গ্রামে)",grams:"চালকুমড়া (গ্রাম)",per:"পুষ্টি উপাদান",amount:"পরিমাণ",
nutNote:"USDA কাঁচা চালকুমড়া প্রতি ১০০ গ্রামে: পানি ৯৬.১ গ্রাম, ১৩ কিলোক্যালরি, প্রোটিন ০.৪ গ্রাম, চর্বি ০.২ গ্রাম, শর্করা ৩.০ গ্রাম, আঁশ ২.৯ গ্রাম, ভিটামিন C ১৩ মিগ্রা। সোডিয়াম/পটাশিয়াম সতর্কতা: USDA mirror-এ দুটো উল্টাপাল্টা — সেট A-তে সোডিয়াম ১১১ মিগ্রা / পটাশিয়াম ৬ মিগ্রা, সেট B-তে সোডিয়াম ৬ মিগ্রা / পটাশিয়াম ১১১ মিগ্রা। দুটোই লেবেলসহ দেখানো; কোনোটিই চুপিচুপি বেছে নেওয়া হয়নি। শুধু পুষ্টির পরিমাণ — চিকিৎসার দাবি নয়।",
logT:"তোলার লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",count:"তোলা ফলের সংখ্যা",kg:"তুলেছেন (কেজি)",noteL:"নোট (ঐচ্ছিক, সর্বোচ্চ ১২০ অক্ষর)",add:"যোগ করুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",eraseHint:"মুছতে DELETE লিখুন",total:"এন্ট্রি",fruits:"ফল",emptyLog:"এখনো এন্ট্রি নেই। প্রথম তোলা উপরে যোগ করুন।",badLog:"এন্ট্রি বাতিল: আসল তারিখ (ভবিষ্যতের নয়), ১-১,০০,০০০ পূর্ণ ফলের সংখ্যা ও ০-এর বেশি কেজি লাগবে।",
quizT:"কুইজ — ৮ প্রশ্ন",score:"সেরা স্কোর",check:"উত্তর যাচাই",again:"আবার চেষ্টা",foot:"Ash Gourd BD · ফ্যাক্টরি রান #736 · সম্পূর্ণ অফলাইন · তথ্য যাচাই ২০২৬-১২-২৪, প্রতি কার্ডে সূত্র।"}
};
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const num=v=>lang==="bn"?C.bnNum(v):String(v);
const fmt=v=>num(Number(v).toLocaleString("en-IN"));
const range=r=>r[0]===r[1]?fmt(r[0]):fmt(r[0])+"–"+fmt(r[1]);
function card(x){const d=x[lang];return `<article class="card"><h3>${esc(d.t)}</h3><p>${esc(d.b)}</p><p class="src">${T[lang].source}: ${esc(d.s)}</p></article>`;}
function render(){
  const t=T[lang];
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("title").textContent=t.title;$("subtitle").textContent=t.sub;$("foot").textContent=t.foot;
  $("langBtn").textContent=lang==="en"?"বাংলা":"English";
  $("tabs").innerHTML=Object.keys(t.tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" aria-selected="${tab===k}" class="${tab===k?"on":""}">${t.tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  const app=$("app");
  if(tab==="guide"){app.innerHTML=`<div class="grid">${C.FACTS.map(card).join("")}</div>`;}
  else if(tab==="types"){
    let favs=[];try{favs=JSON.parse(localStorage.getItem("ash-gourd-favs")||"[]");}catch(e){favs=[];}
    app.innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${t.search}" aria-label="${t.search}">
    <select id="kind" aria-label="kind"><option value="">${t.all}</option><option value="bari">${t.bari}</option><option value="improved">${t.improved}</option><option value="local">${t.local}</option><option value="lookalike">${t.lookalike}</option></select>
    <label class="row"><input id="favOnly" type="checkbox"> ${t.favOnly}</label></div><div id="list" class="grid"></div>`;
    const draw=()=>{const q=$("q").value.toLowerCase(),k=$("kind").value,fo=$("favOnly").checked;
      const rows=C.TYPES.filter(x=>(!k||x.kind===k)&&(!fo||favs.includes(x.id))&&(!q||(x.en.n+" "+x.bn.n+" "+x.en.d+" "+x.bn.d).toLowerCase().includes(q)));
      $("list").innerHTML=rows.length?rows.map(x=>`<article class="card"><button type="button" class="fav${favs.includes(x.id)?" on":""}" data-fav="${x.id}" aria-pressed="${favs.includes(x.id)}">★ ${t.fav}</button><h3>${esc(x[lang].n)}</h3><p>${esc(x[lang].d)}</p><p class="src">${t.source}: ${esc(x[lang].s)}</p></article>`).join(""):`<p class="empty">${t.empty}</p>`;
      document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
        favs=favs.includes(id)?favs.filter(f=>f!==id):[...favs,id];
        localStorage.setItem("ash-gourd-favs",JSON.stringify(favs));draw();});};
    $("q").oninput=draw;$("kind").onchange=draw;$("favOnly").onchange=draw;draw();
  }
  else if(tab==="planner"){
    app.innerHTML=`<section class="card"><h3>${t.field}</h3>
    <label>${t.decimal}<input id="dec" type="number" min="0" step="any" value="100"></label>
    <label>${t.yieldLevel}<select id="yLevel">${C.YIELD_LEVELS.map(y=>`<option value="${y.key}">${esc(y[lang])}</option>`).join("")}</select></label>
    <button id="fBtn" type="button">${t.calc}</button><div id="fOut" class="out"></div></section>
    <section class="card"><h3>${t.sow}</h3>
    <label>${t.sowDate}<input id="sowDate" type="date" value="2026-02-01"></label>
    <button id="sBtn" type="button">${t.calc}</button><div id="sOut" class="out"></div></section>
    <p class="src">${t.estimate}</p>`;
    $("fBtn").onclick=()=>{const r=C.planner(parseFloat($("dec").value),$("yLevel").value);
      $("fOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${num(r.ha)} ${t.ha} (${fmt(r.m2)} m²)<br>
      ${t.estYield}: <b>${range(r.yieldKg)} kg</b><br>
      ${t.range}: <b>${range(r.rangeKg)} kg</b><br>
      ${t.pits}: <b>${fmt(r.pits)}</b><br>
      ${t.seed}: <b>${range([r.seedLow,r.seedHigh])}</b></p>`;};
    $("sBtn").onclick=()=>{const r=C.sowingHelper($("sowDate").value);
      $("sOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<p>${t.harvestOn}: <b>${num(r.firstHarvestFrom)} – ${num(r.firstHarvestTo)}</b><br>
      ${t.matureOn}: <b>${num(r.matureFrom)} – ${num(r.matureTo)}</b><br>
      <span class="${r.inWindow?"why good":"why bad"}">${r.inWindow?t.inWin:t.outWin}</span></p>`;};
  }
  else if(tab==="nutrition"){
    app.innerHTML=`<section class="card"><h3>${t.nutT}</h3>
    <label>${t.grams}<input id="grams" type="number" min="0" step="any" value="200"></label>
    <button id="nBtn" type="button">${t.calc}</button><div id="nOut" class="out"></div>
    <p class="src">${t.nutNote}</p></section>`;
    $("nBtn").onclick=()=>{const r=C.nutrition(parseFloat($("grams").value));
      $("nOut").innerHTML=r.error?`<p class="err">${t.err}</p>`:`<table><tr><th>${t.per}</th><th>${t.amount}</th></tr>${r.rows.map(x=>`<tr><td>${esc(x[lang])}</td><td><b>${num(x.amount)}</b> ${esc(x.unit)}</td></tr>`).join("")}</table>`;};
  }
  else if(tab==="log"){
    let list=[];try{list=JSON.parse(localStorage.getItem("ash-gourd-log")||"[]");}catch(e){list=[];}
    const save=()=>localStorage.setItem("ash-gourd-log",JSON.stringify(list));
    const today=new Date().toLocaleDateString("en-CA");
    app.innerHTML=`<section class="card"><h3>${t.logT}</h3>
    <label>${t.date}<input id="lDate" type="date" max="${today}"></label>
    <label>${t.count}<input id="lCount" type="number" min="1" step="1"></label>
    <label>${t.kg}<input id="lKg" type="number" min="0" step="any"></label>
    <label>${t.noteL}<input id="lNote" type="text" maxlength="120"></label>
    <button id="lAdd" type="button">${t.add}</button><div id="lMsg" class="out"></div>
    <div id="lList"></div>
    <div class="bar"><button id="lExp" type="button">${t.export}</button>
    <label class="file">${t.import}<input id="lImp" type="file" accept="application/json"></label></div>
    <div class="bar"><input id="lDel" type="text" placeholder="${t.eraseHint}" aria-label="${t.eraseHint}"><button id="lErase" type="button">${t.erase}</button></div></section>`;
    const draw=()=>{const tot=C.logTotals(list);
      $("lList").innerHTML=list.length?`<p><b>${num(tot.entries)} ${t.total} · ${num(tot.fruits)} ${t.fruits} · ${num(tot.kg)} kg</b></p>`+list.map((e,i)=>`<p class="row">${num(e.date)} · ${num(e.count)} ${t.fruits} · ${num(e.kg)} kg ${e.note?"· "+esc(e.note):""} <button type="button" data-del="${i}" aria-label="delete">×</button></p>`).join(""):`<p class="empty">${t.emptyLog}</p>`;
      document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{list.splice(Number(b.dataset.del),1);save();draw();});};
    draw();
    $("lAdd").onclick=()=>{const e={date:$("lDate").value,count:parseFloat($("lCount").value),kg:parseFloat($("lKg").value),note:$("lNote").value.trim()};
      if(C.validateLog(e,today).error){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;return;}
      list.push(e);save();$("lMsg").innerHTML="";draw();};
    $("lExp").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,2)],{type:"application/json"}));a.download="ash-gourd-harvest-log.json";a.click();};
    $("lImp").onchange=ev=>{const f=ev.target.files[0];if(!f)return;f.text().then(txt=>{try{const arr=JSON.parse(txt);
      if(C.validateImport(arr,today).error)throw new Error("bad");
      list=arr;save();draw();}catch(e){$("lMsg").innerHTML=`<p class="err">${t.badLog}</p>`;}});};
    $("lErase").onclick=()=>{if($("lDel").value!=="DELETE"){$("lMsg").innerHTML=`<p class="err">${t.eraseHint}</p>`;return;}list=[];save();draw();};
  }
  else if(tab==="quiz"){
    const best=localStorage.getItem("ash-gourd-quiz-best");
    app.innerHTML=`<section class="card"><h3>${t.quizT}${best!==null?` · ${t.score}: ${num(best)}/${num(C.QUIZ.length)}`:""}</h3>
    ${C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="why" id="why${i}" hidden></p></fieldset>`).join("")}
    <button id="qBtn" type="button">${t.check}</button> <button id="qAgain" type="button">${t.again}</button><div id="qOut" class="out"></div></section>`;
    $("qBtn").onclick=()=>{let score=0;C.QUIZ.forEach((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);
      const ok=sel&&Number(sel.value)===q.answer;if(ok)score++;
      const w=$("why"+i);w.hidden=false;w.textContent=(ok?"✓ ":"✗ ")+q[lang].why;w.className="why "+(ok?"good":"bad");});
      const prev=Number(localStorage.getItem("ash-gourd-quiz-best")||-1);
      if(score>prev)localStorage.setItem("ash-gourd-quiz-best",String(score));
      $("qOut").innerHTML=`<p><b>${num(score)}/${num(C.QUIZ.length)}</b></p>`;};
    $("qAgain").onclick=render;
  }
}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("ash-gourd-lang",lang);render();};
render();
