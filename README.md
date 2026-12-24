# Ash Gourd BD — চালকুমড়া

Offline, bilingual (English / বাংলা) guide to ash gourd — চালকুমড়া (chalkumra), *Benincasa hispida*, also called wax gourd, white gourd or winter gourd — in Bangladesh.

**Status: BUILT locally, pending publish** (MUSE Project Factory Ω run #736). No live site yet; deployment steps below.

## Problem

Ash gourd figures in circulation disagree sharply: the national implied yield from BBS 2024-25 is about 10.1 t/ha, Banglapedia gives 20-30 t/ha, BARI Chalkumra-1 is listed at 25-30 t/ha, a char-land trial recorded 34.3 t/ha for a hybrid, and the BARC fertiliser guide's yield goal is 60±6 t/ha in a table shared with bottle gourd. Variety names mix official releases, local types and unverified press-listed hybrids, and even USDA mirrors swap the sodium/potassium values. A farmer or student budgeting from one unlabeled number can be misled by a factor of three. This app keeps every figure labelled with its source and shows disagreeing numbers apart — never averaged or merged.

## Features

1. **Guide** — 8 source-labelled fact cards (EN + বাংলা): identity and the wax bloom, BBS 2022-23 → 2024-25 production with top districts, the four-way yield gap, BARI Chalkumra-1 profile + char-land trial, varieties and the "no approved variety" disagreement, growing notes, uses/storage (bori, morobba), nutrition with the sodium/potassium swap warning.
2. **Varieties & look-alikes** — 9 cards (BARI Chalkumra-1; IPSA Ash gourd-1 and Durbar hybrid, labelled improved/press-listed; Sachi kumra, Dimi kumra and the homestead roof type, local; bottle gourd লাউ, pumpkin মিষ্টি কুমড়া and sponge gourd ধুন্দুল, labelled NOT ash gourd) with search, kind filter and favourites persisted in `localStorage`.
3. **Planner** — land in decimal (শতক) → hectares/m²; estimated harvest at four labelled yield levels (national implied 10.1, Banglapedia low end 20, BARI-1 25-30 mid 27.5, Durbar trial 34.3 t/ha) plus the full labelled range; pit estimate at an explicitly labelled assumed 2 m × 2 m spacing (2,500 pits/ha — no source spacing verified) and seed count at 4-5 seeds/pit from the cultivation guide. Sowing-date helper: first harvest +65 to +70 days (BARI-1) and mature wax-coated fruit +80 to +90 days (Banglapedia), with a Feb-May kharif window flag.
4. **Nutrition** — USDA raw waxgourd per 100 g (20 rows) with a grams scaler. Sodium/potassium shown as both mirror sets (A: Na 111 / K 6 mg; B: Na 6 / K 111 mg), labelled, neither picked silently.
5. **Harvest log** — add/delete entries (date, fruit count, kg, note) stored only on-device; validation rejects future dates, non-integer or out-of-bounds counts (1-100,000) and weights; strict JSON export/import (unknown keys, oversized or invalid files rejected); erase requires typing `DELETE`.
6. **Quiz** — 8 bilingual questions from the guide facts, with explanations and a persisted best score.

EN/বাংলা toggle persisted in `localStorage`, Bengali digits in বাংলা mode, responsive layout, XSS-safe rendering (all dynamic text escaped), zero network calls, no secrets, no live prices, no medical claims, no pesticide doses.

## Stack

Vanilla HTML/CSS/JavaScript, no dependencies, no build step. `js/core.js` holds the data and pure calculators (with a `module.exports` guard so Node tests can import it); `js/app.js` is the UI. Works from `file://` or any static host.

## Run

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

No environment variables, no API keys, no install step.

## Test

```sh
node tests/run-tests.js   # unit tests: data integrity, calculators, validation, import strictness
node tests/smoke.mjs      # headless-Chromium CDP smoke at 1280px and 390px
```

The smoke test needs a Playwright Chromium headless shell under `~/.cache/ms-playwright/` and checks both widths for page errors, network requests and horizontal overflow, plus tab/search/favourite/planner/sowing/nutrition/log/quiz/language flows. See `TEST_RESULTS.md` for the latest real results.

## Deployment (GitHub Pages)

1. Create a public repository named `ash-gourd-bd` (no README/.gitignore/license).
2. Push these files to the `main` branch (text files only).
3. In repo Settings → Pages, set source to branch `main`, folder `/ (root)`.
4. Verify `https://<user>.github.io/ash-gourd-bd/` returns HTTP 200 before claiming published.

## Sources (web-checked 2026-12-24, labelled on every card)

- BBS Yearbook of Agricultural Statistics 2025, Tables 2.1.1/3.9(A) — **via Agro News Today summary**, not read from the BBS PDF directly (production, districts; ~10.1 t/ha derived from 4,077 kg/acre).
- Banglapedia (wax bloom, origin, Sachi/Dimi kumra, sowing Feb-Mar, green fruit 45-60 d, mature 80-90 DAS, 20-30 t/ha, leaves as vegetable).
- Digital Herbarium of Crop Plants, Gazipur Agricultural University, via Agro News Today (BARI Chalkumra-1 profile: released 2006, 25-30 t/ha, first harvest 65-70 DAS).
- Char-land trial, Mymensingh 2016-17 (Durbar 34.3, BARI Chalkumra-1 32.8, local 28.3 t/ha).
- BARC Fertilizer Recommendation Guide 2024 (BARI Chal Kumra-1 + IPSA Ash gourd-1 named; yield goal 60±6 t/ha, table shared with bottle gourd).
- Agro News Today / Jagonews24 cultivation guide (name origin, beds, pit inputs, 4-5 seeds/pit, trellis > roof — labelled guide practice, not prescription); press/agriculture guides for hybrid names (press-listed, unverified); one older guide's "no approved variety" claim, flagged as contradicting the 2006 BARI release.
- USDA waxgourd, raw (per-100 g nutrition; sodium/potassium mirror disagreement shown both ways).

## Limitations

- BBS figures come via a press summary, not the BBS PDF; treat district detail accordingly.
- Pit spacing (2 m × 2 m) is a labelled planning assumption — no source spacing was verified. Pit input quantities in the Guide are a guide's practice, not a prescription; follow local extension advice.
- IPSA Ash gourd-1 details and press-listed hybrid names are unverified; no figures are shown for them beyond what is sourced.
- Yield levels are planning estimates from labelled sources, not promises for any field.
- Harvest log and favourites live in the browser's `localStorage` only; clearing site data deletes them (export JSON to keep a copy).
- No prices, market data, weather, or pest/disease advice.

## Status

BUILT locally, pending publish — factory run #736. Tests green locally (see `TEST_RESULTS.md`); repository creation, push and Pages verification are the remaining publish steps.
