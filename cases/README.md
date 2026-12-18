# Case library

Each case or practice set is one file in this folder. `registry.js` lists them all with the tags NPD uses to pick cases for an RLP or check-in.

## Assigning cases

Send the learner a link with just their cases, in the order you want them:

```
https://scottbrickner.github.io/cticu-case-checkin/?cases=G,H,I,P1,P2,P3
```

With no `?cases=`, the page shows every entry marked `listed: true` (currently A–C), so older links still work.

`?tier=advanced` (later) shows items tagged `tier: "advanced"`. Untagged items are core and always show.

## Adding a case

1. Copy a case file (G is a good template) to `cases/<ID>.js`. Keep the `window.CHECKIN_ADD({...})` wrapper.
2. Add a registry entry: `id`, `file`, `v: 1`, `kind` (`case` or `practice`), `listed`, `minutes`, `title`, `tags`.
3. Run `node tools/validate-cases.js`.
4. Bump `v` on any entry whose file changed (GitHub Pages caches hard).

IDs D–F are reserved for the CTS Orientation Pathway scenarios.

## Case fields

| Field | What it does |
|---|---|
| `id`, `title`, `concepts` | Shown on the start screen |
| `kind` | `case` (unfolding) or `practice` (question set; no patient box). Practice sets ask *Sure / Think so / Guessing* under every question instead of one 1–5 rating per stage, and the results screen shows confidence vs result. |
| `through` | Facts true for the whole case. Pinned in the Patient bar from Stage 1 to the end |
| `stages[].show` | What's new at this stage (yellow box) |
| `stages[].keep` | Lines from this stage to add to the Patient bar for the stages after it |
| `stages[].items` | The questions. Max 3 stages per case (the SharePoint list has s1–s3 columns) |
| `review` | Review line on the results screen (falls back to `hubCards`) |

## Item fields

`id`, `type` (highlight, multi, single, matrix, dropdown, rank), `step` (recognize, analyze, prioritize, act, evaluate), `prompt`, `why` (rationale, shown after lock). Options use `c: true` for correct and `flag: "..."` for a red flag that gets recorded. Optional: `tier` (default `core`), `akat` (AKAT category, practice sets).

Scoring: highlight/multi = +1 per correct pick, −1 per wrong pick, floor 0; matrix/dropdown = 1 per row or blank; single = 0/1; rank = 1 per item in the right position.

## Tag vocabulary (registry `tags`)

| Tag | Values |
|---|---|
| `akat` | AKAT categories: Patient Management, Acute Coronary Syndrome, Heart Failure, Oxygenation and Ventilation, Respiratory Failure and ARDS, Invasive Ventilation, Hemodynamics, Neurologic Assessment, Fluid and Electrolytes, Acute Kidney Injury, Nutritional Support, Glycemic Control, Transfusion Management, Multisystem Disorders |
| `rlp` | New-grad RLP domains: A fresh post-op recovery, B prioritization and time management, C recognize and escalate, D handoff and organization |
| `benner` | novice, advanced beginner, competent, proficient |
| `patient` | CT surgical, General ICU, Mixed |
| `ecco` | ECCO module names, e.g. Pulmonary 1, Global Perspectives 2 |
| `topics` | Free-text topics and devices |
| `tiers` | Which tiers the case has content for (core, advanced) |

Answer keys and the NPD catalog live in the private Teams team, never in this repo.
