// node tools/validate-cases.js — checks every registry entry loads and is well formed.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "cases/registry.js"), "utf8"), ctx);
const REG = ctx.window.CHECKIN_REGISTRY, cases = [];
ctx.window.CHECKIN_ADD = (c) => cases.push(c);
const STEPS = ["recognize", "analyze", "prioritize", "act", "evaluate"], TYPES = ["highlight", "multi", "single", "matrix", "dropdown", "rank"];
let errs = 0; const bad = (m) => { errs++; console.log("  ✗ " + m); };
for (const r of REG) {
  const before = cases.length;
  try { vm.runInContext(fs.readFileSync(path.join(root, r.file), "utf8"), ctx); } catch (e) { bad(`${r.id}: ${e.message}`); continue; }
  const c = cases[before];
  if (!c || c.id !== r.id) { bad(`${r.id}: file didn't add case ${r.id}`); continue; }
  if (c.stages.length > 3) bad(`${c.id}: more than 3 stages (SharePoint columns stop at s3)`);
  const ids = new Set(); let n = 0;
  c.stages.forEach((st) => st.items.forEach((it) => {
    n++;
    if (ids.has(it.id)) bad(`${it.id}: duplicate id`); ids.add(it.id);
    if (!STEPS.includes(it.step)) bad(`${it.id}: bad step ${it.step}`);
    if (!TYPES.includes(it.type)) bad(`${it.id}: bad type ${it.type}`);
    if (!it.why) bad(`${it.id}: no rationale`);
    const nc = (it.options || []).filter((o) => o.c).length;
    if (it.type === "single" && nc !== 1) bad(`${it.id}: single needs exactly 1 correct (has ${nc})`);
    if ((it.type === "multi" || it.type === "highlight") && nc < 1) bad(`${it.id}: no correct option`);
    if (it.type === "matrix") it.rows.forEach((row) => { if (!(row.a >= 0 && row.a < it.cols.length)) bad(`${it.id}: matrix row out of range`); });
    if (it.type === "dropdown") it.parts.filter((p) => typeof p !== "string").forEach((p) => { if (!(p.a >= 0 && p.a < p.o.length)) bad(`${it.id}: dropdown answer out of range`); });
  }));
  console.log(`${c.id.padEnd(3)} ${c.stages.length} stages · ${n} items · ${c.title}`);
}
console.log(errs ? `${errs} problem(s)` : "All cases valid");
process.exit(errs ? 1 : 0);
