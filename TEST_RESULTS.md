# Test results — Ash Gourd BD (factory run #736)

Run locally on 2026-12-24. Real output, not invented.

## Unit tests — `node tests/run-tests.js`

**235/235 passed** (exit 0).

Coverage: data integrity (8 facts, 9 types with kind counts 1/2/3/3, 8 quiz, 20 nutrients, 4 yield levels; unique ids; EN+BN title/body/source on every fact and type card; Bengali script present in all BN text; look-alikes labelled "NOT ash gourd"; key figures present — 106,632.65 t, Pabna 7,297.97 t, yield figures 10.1 / 20-30 / 25-30 / 60±6 kept apart, BARI-1 2006 and 65-70 DAS, trial 34.3/32.8/28.3, "no approved variety" disagreement, bori/morobba, Na/K 111); quiz integrity (4+4 options, unique, answers [1,2,0,3,1,2,0,3], explanations both languages); `bnNum` digit conversion; `parseISO` strictness (2026-02-30 rejected).

Hand-verified calculator values asserted:

- Planner 100 decimal = 0.404686 ha, 4,046.86 m²; national 10.1 t/ha → 4,087 kg; Banglapedia 20 → 8,094 kg; BARI-1 25-30 → 10,117-12,141 kg; Durbar trial 34.3 → 13,881 kg; full range 4,087-13,881 kg; pits 1,012 (assumed 2,500/ha); seeds 4,048-5,060 (4-5/pit). 50 decimal → 2,044 kg national, 506 pits. Zero/negative/oversized/NaN/string land rejected; unknown yield key falls back to national.
- Sowing 2026-02-01 → first harvest 2026-04-07 to 2026-04-12 (+65/+70 d), mature 2026-04-22 to 2026-05-02 (+80/+90 d); Feb and May inside the Feb-May window, Jan/Jun/Dec outside; bad dates rejected.
- Nutrition 200 g: water 192.2 g, energy 26 kcal, protein 0.8 g, fibre 5.8 g, vitamin C 26 mg, zinc 1.22 mg, folate 10 µg; sodium/potassium set A 222/12 mg and set B 12/222 mg both present. 0 / >5,000 g / NaN rejected.
- Log validation: future date, bad date, count 0 / fractional / >100,000 / string, kg 0 / negative / >100,000, note >120 chars, null/array entries all rejected with specific error codes.
- Import strictness: non-array, extra keys, future date inside, bad count inside, >1,000 entries, null entry all rejected; empty array accepted.
- Totals: entries/fruits/kg summed correctly, empty log zeroes.

One repair cycle during development: 3 initial assertion mismatches in the test file itself (hectare precision 0.404686 vs asserted 0.4047; two fact-text pattern checks too narrow) — fixed in tests, no app code change.

## Smoke test — `node tests/smoke.mjs`

**54/54 passed** (exit 0), headless Chromium (Playwright headless shell) over `file://`, at 1280px and 390px widths, 27 checks each:

title; 6 tabs; 8 fact cards; চালকুমড়া visible; no horizontal overflow; 9 variety cards; Bengali search (ধুন্দুল → 1 card); empty-search state; favourite persisted to `localStorage`; favourites-only filter; planner calc shows 4,087 and 13,881 kg; pits 1,012 and seeds 4,048-5,060; invalid land (-5) rejected; sowing helper shows 2026-04-07 and 2026-05-02; nutrition shows 192.2 and both Na/K mirror sets; log empty state; log add (12 fruits, 13.5 kg); future-date entry rejected; count-0 entry rejected; typed-DELETE erase; 8 quiz questions; answering Q1 correctly scores 1/8 and persists best; বাংলা toggle shows কুইজ and persists `ash-gourd-lang=bn`; **0 page errors; 0 network requests** at both widths.

## Status

BUILT locally, pending publish. No repository created, nothing pushed, no live site verified yet.
