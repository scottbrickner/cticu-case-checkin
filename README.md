# cticu-case-checkin

Unfolding-case check-ins for CTICU new hires and new grads. Pinned as a Website tab in a private Teams channel; deployed with GitHub Pages (main, root).

- `cases/`: the case library. One file per case or practice set, plus `registry.js` (tags, which cases are listed by default). Assign cases with `?cases=G,H,I`. Field reference, tag vocabulary and how to add a case: `cases/README.md`. Check with `node tools/validate-cases.js`.
- `config.js`: every tunable. Set `flowUrl` (Power Automate HTTP trigger, Anyone) to turn on sending; empty = local download only. `flowKey` must match the flow's Condition.
- `app.js`: answer → confidence → lock → score, marks and rationale → next stage. Scores roll up by stage and by clinical-judgment step; red-flag picks are recorded. Practice sets (`kind: "practice"`) rate confidence per question (sure/think/guess); it's appended to each `item_detail` entry (`P1.1 0/1 sure`) and `sure_wrong` counts sure-but-missed items (blank for cases). On finish, POSTs JSON to the Power Automate flow, which writes a SharePoint list item. FormSubmit remains as a legacy fallback route.

Unlisted, not secured: noindex + robots, never linked from the public Hub. Fictional cases only, no patient information.

Bump `?v=N` on every changed file, and `v` in the registry for a changed case file (GitHub Pages caches aggressively).
