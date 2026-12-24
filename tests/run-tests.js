"use strict";
const C=require("../js/core.js");
let pass=0,fail=0;
const ok=(n,c)=>{c?pass++:fail++;if(!c)console.log("FAIL",n);};
const eq=(n,a,b)=>ok(n+" ["+JSON.stringify(a)+" vs "+JSON.stringify(b)+"]",JSON.stringify(a)===JSON.stringify(b));
const bn=/[\u0980-\u09FF]/;
/* Data integrity */
eq("8 facts",C.FACTS.length,8);
eq("9 types",C.TYPES.length,9);
eq("8 quiz",C.QUIZ.length,8);
eq("20 nutrients",C.NUTRIENTS.length,20);
eq("4 yield levels",C.YIELD_LEVELS.length,4);
ok("fact ids unique",new Set(C.FACTS.map(f=>f.id)).size===8);
ok("type ids unique",new Set(C.TYPES.map(t=>t.id)).size===9);
for(const f of C.FACTS){
  ok("fact "+f.id+" en t/b/s",!!(f.en.t&&f.en.b&&f.en.s));
  ok("fact "+f.id+" bn t/b/s",!!(f.bn.t&&f.bn.b&&f.bn.s));
  ok("fact "+f.id+" bn script",bn.test(f.bn.t)&&bn.test(f.bn.b));
  ok("fact "+f.id+" en has bn name or latin",bn.test(f.en.t+f.en.b)||/Benincasa|BARI|BBS|bori|USDA/.test(f.en.b));
}
for(const t of C.TYPES){
  ok("type "+t.id+" kind", ["bari","improved","local","lookalike"].includes(t.kind));
  ok("type "+t.id+" en n/d/s",!!(t.en.n&&t.en.d&&t.en.s));
  ok("type "+t.id+" bn n/d/s",!!(t.bn.n&&t.bn.d&&t.bn.s));
  ok("type "+t.id+" bn script",bn.test(t.bn.n+t.bn.d));
}
eq("kind counts",[C.TYPES.filter(t=>t.kind==="bari").length,C.TYPES.filter(t=>t.kind==="improved").length,
  C.TYPES.filter(t=>t.kind==="local").length,C.TYPES.filter(t=>t.kind==="lookalike").length],[1,2,3,3]);
ok("lookalikes labelled NOT",C.TYPES.filter(t=>t.kind==="lookalike").every(t=>t.en.n.includes("NOT ash gourd")));
ok("bari1 in types",C.TYPES.some(t=>t.id==="bari-chalkumra-1"&&t.en.d.includes("2006")));
ok("ipsa unverified labelled",C.TYPES.find(t=>t.id==="ipsa-ash-gourd-1").en.d.includes("unverified"));
ok("durbar press-listed",C.TYPES.find(t=>t.id==="durbar-hybrid").en.n.includes("press-listed"));
/* Key facts present, disagreeing figures apart */
const allEn=C.FACTS.map(f=>f.en.b).join(" ");
for(const s of ["Benincasa hispida","106,632.65","26,380.15","7,297.97","Pabna","10.1","20-30","25-30","60±6",
  "2006","65-70","34.3","32.8","28.3","Sachi","Dimi","no approved variety","80-90","4-5 seeds","bori","morobba",
  "96.1","13 kcal","111","Agro News Today"])
  ok("fact text has "+s,allEn.includes(s));
ok("BBS via-summary label",C.FACTS.find(f=>f.id==="production").en.b.includes("not read from the BBS PDF directly"));
ok("guide-not-prescription label",C.FACTS.find(f=>f.id==="growing").en.b.includes("not a prescription"));
/* Quiz integrity */
C.QUIZ.forEach((q,i)=>{
  ok("quiz "+i+" answer in range",q.answer>=0&&q.answer<4);
  eq("quiz "+i+" 4 en options",q.en.o.length,4);
  eq("quiz "+i+" 4 bn options",q.bn.o.length,4);
  ok("quiz "+i+" why both",!!(q.en.why&&q.bn.why));
  ok("quiz "+i+" bn script",bn.test(q.bn.q));
  ok("quiz "+i+" options unique en",new Set(q.en.o).size===4);
});
eq("quiz answers",C.QUIZ.map(q=>q.answer),[1,2,0,3,1,2,0,3]);
ok("quiz1 answer Benincasa",C.QUIZ[0].en.o[C.QUIZ[0].answer]==="Benincasa hispida");
ok("quiz5 answer Pabna",C.QUIZ[4].en.o[C.QUIZ[4].answer]==="Pabna");
/* bnNum */
eq("bnNum digits",C.bnNum("2026-02-01"),"২০২৬-০২-০১");
eq("bnNum mixed",C.bnNum("10.1 t/ha"),"১০.১ t/ha");
/* parseISO */
ok("parseISO valid",!!C.parseISO("2026-02-28"));
eq("parseISO feb30 null",C.parseISO("2026-02-30"),null);
eq("parseISO junk null",C.parseISO("hello"),null);
eq("parseISO nonstring null",C.parseISO(20260201),null);
/* Planner — hand-verified: 100 decimal = 0.404686 ha, 4046.86 m2.
   national 10.1 t/ha -> 4087 kg; banglapedia 20 -> 8094; bari1 25-30 -> 10117-12141;
   trial 34.3 -> 13881; pits round(0.404686*2500)=1012; seeds 4048-5060. */
const p=C.planner(100,"national");
eq("planner ha",p.ha,0.404686);
eq("planner m2",p.m2,4046.86);
eq("planner national kg",p.yieldKg,[4087,4087]);
eq("planner banglapedia kg",p.yields.banglapedia,[8094,8094]);
eq("planner bari1 kg",p.yields.bari1,[10117,12141]);
eq("planner trial kg",p.yields.trial,[13881,13881]);
eq("planner range",p.rangeKg,[4087,13881]);
eq("planner pits",p.pits,1012);
eq("planner seeds",[p.seedLow,p.seedHigh],[4048,5060]);
eq("planner bari1 chosen",C.planner(100,"bari1").yieldKg,[10117,12141]);
eq("planner 50dec national",C.planner(50,"national").yieldKg,[2044,2044]);
eq("planner 50dec pits",C.planner(50,"national").pits,506);
eq("planner unknown key falls back",C.planner(100,"nope").yieldKey,"national");
ok("planner 0 error",!!C.planner(0,"national").error);
ok("planner negative error",!!C.planner(-5,"national").error);
ok("planner huge error",!!C.planner(100001,"national").error);
ok("planner NaN error",!!C.planner(NaN,"national").error);
ok("planner string error",!!C.planner("100","national").error);
eq("yield level keys",C.YIELD_LEVELS.map(y=>y.key),["national","banglapedia","bari1","trial"]);
eq("yield lo/hi",C.YIELD_LEVELS.map(y=>[y.lo,y.hi]),[[10.1,10.1],[20,20],[25,30],[34.3,34.3]]);
ok("yield labels bn script",C.YIELD_LEVELS.every(y=>bn.test(y.bn)));
/* Sowing helper — 2026-02-01 +65=2026-04-07, +70=2026-04-12, +80=2026-04-22, +90=2026-05-02 */
const s=C.sowingHelper("2026-02-01");
eq("sow first harvest",[s.firstHarvestFrom,s.firstHarvestTo],["2026-04-07","2026-04-12"]);
eq("sow mature",[s.matureFrom,s.matureTo],["2026-04-22","2026-05-02"]);
eq("sow feb in window",s.inWindow,true);
eq("sow may in window",C.sowingHelper("2026-05-31").inWindow,true);
eq("sow jun out",C.sowingHelper("2026-06-01").inWindow,false);
eq("sow jan out",C.sowingHelper("2026-01-15").inWindow,false);
eq("sow dec out",C.sowingHelper("2026-12-01").season,"other");
ok("sow bad date error",!!C.sowingHelper("2026-13-01").error);
ok("sow junk error",!!C.sowingHelper("").error);
/* Nutrition — 200 g doubles per-100g; Na/K both sets present */
const n=C.nutrition(200);
const amt=k=>n.rows.find(r=>r.key===k).amount;
eq("nut water 200g",amt("water"),192.2);
eq("nut energy 200g",amt("energy"),26);
eq("nut protein 200g",amt("protein"),0.8);
eq("nut fibre 200g",amt("fibre"),5.8);
eq("nut vitC 200g",amt("vitC"),26);
eq("nut zinc 200g",amt("zinc"),1.22);
eq("nut folate 200g",amt("folate"),10);
eq("nut sodiumA 200g",amt("sodiumA"),222);
eq("nut potassiumA 200g",amt("potassiumA"),12);
eq("nut sodiumB 200g",amt("sodiumB"),12);
eq("nut potassiumB 200g",amt("potassiumB"),222);
eq("nut 100g energy",C.nutrition(100).rows.find(r=>r.key==="energy").amount,13);
eq("nut 50g water",C.nutrition(50).rows.find(r=>r.key==="water").amount,48.05);
ok("nut labels bn script",C.NUTRIENTS.every(x=>bn.test(x.bn)));
ok("nut 0 error",!!C.nutrition(0).error);
ok("nut huge error",!!C.nutrition(5001).error);
ok("nut NaN error",!!C.nutrition(NaN).error);
/* Log validation */
const today="2026-12-24";
ok("log ok",C.validateLog({date:"2026-12-01",count:12,kg:13.5,note:"roof"},today).ok);
ok("log ok no note",C.validateLog({date:"2026-12-24",count:1,kg:0.9},today).ok);
eq("log future",C.validateLog({date:"2026-12-25",count:1,kg:1},today).error,"future");
eq("log bad date",C.validateLog({date:"2026-02-30",count:1,kg:1},today).error,"date");
eq("log count 0",C.validateLog({date:"2026-12-01",count:0,kg:1},today).error,"count");
eq("log count fractional",C.validateLog({date:"2026-12-01",count:2.5,kg:1},today).error,"count");
eq("log count huge",C.validateLog({date:"2026-12-01",count:100001,kg:1},today).error,"count");
eq("log count string",C.validateLog({date:"2026-12-01",count:"5",kg:1},today).error,"count");
eq("log kg 0",C.validateLog({date:"2026-12-01",count:1,kg:0},today).error,"kg");
eq("log kg negative",C.validateLog({date:"2026-12-01",count:1,kg:-2},today).error,"kg");
eq("log kg huge",C.validateLog({date:"2026-12-01",count:1,kg:100001},today).error,"kg");
eq("log note long",C.validateLog({date:"2026-12-01",count:1,kg:1,note:"x".repeat(121)},today).error,"note");
eq("log null entry",C.validateLog(null,today).error,"entry");
eq("log array entry",C.validateLog([],today).error,"entry");
/* Import strictness */
ok("import ok",C.validateImport([{date:"2026-12-01",count:3,kg:3.2}],today).ok);
ok("import empty ok",C.validateImport([],today).ok);
eq("import not array",C.validateImport({date:"2026-12-01"},today).error,"array");
eq("import extra key",C.validateImport([{date:"2026-12-01",count:3,kg:3,price:50}],today).error,"keys");
eq("import future inside",C.validateImport([{date:"2999-01-01",count:3,kg:3}],today).error,"future");
eq("import bad count inside",C.validateImport([{date:"2026-12-01",count:0,kg:3}],today).error,"count");
eq("import too many",C.validateImport(Array(1001).fill({date:"2026-12-01",count:1,kg:1}),today).error,"size");
eq("import null entry",C.validateImport([null],today).error,"entry");
/* Totals */
eq("totals",C.logTotals([{count:12,kg:13.5},{count:8,kg:9.25}]),{entries:2,fruits:20,kg:22.75});
eq("totals empty",C.logTotals([]),{entries:0,fruits:0,kg:0});
console.log("\n"+pass+"/"+(pass+fail)+" passed");
process.exit(fail?1:0);
