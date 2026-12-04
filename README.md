# cticu-case-checkin

Unfolding-case check-ins for CTICU new hires and new grads. Pinned as a Website tab in a private Teams channel; deployed with GitHub Pages (main, root).

- `cases.js`: the cases (stages, questions, "what an experienced CTICU nurse would consider"). No rubric or critical misses here; those stay in the Educator Guide.
- `config.js`: every tunable. Set `flowUrl` (Power Automate HTTP trigger, Anyone) to turn on sending; empty = local download only. `flowKey` must match the flow's Condition.
- `app.js`: answer → commit → expert view → self-rating → next stage. On finish, POSTs JSON to the Power Automate flow, which writes a SharePoint list item. FormSubmit remains as a legacy fallback route.

Unlisted, not secured: noindex + robots, never linked from the public Hub. Fictional cases only, no patient information.

Bump `?v=N` on every changed file (GitHub Pages caches aggressively).
