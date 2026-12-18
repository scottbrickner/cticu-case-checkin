/* CTICU Case Check-In — objective, auto-scored unfolding cases.
   Stage flow: answer every item -> rate confidence -> commit (locks) ->
   see score, right/wrong marks and rationale -> next stage.
   Scores roll up by stage and by clinical-judgment step; red-flag options
   are recorded. Results go to the Power Automate HTTP flow (config.flowUrl)
   or, if unset, are download-only. The only free text is one optional,
   ungraded reflection at the end. */

(() => {
  "use strict";
  const CFG = window.CHECKIN_CONFIG || {};
  const appEl = document.getElementById("app");
  const progressText = document.getElementById("progress-text");
  const barFill = document.getElementById("stage-bar-fill");
  const SAVE_KEY = "cticu.checkin.v2";
  const MAX_STAGES = 3;
  const STEPS = ["recognize", "analyze", "prioritize", "act", "evaluate"];
  const STEP_LABEL = { recognize: "Recognize cues", analyze: "Analyze cues", prioritize: "Prioritize hypotheses", act: "Take action", evaluate: "Evaluate outcomes" };
  // Practice sets rate confidence per question instead of per stage.
  const ICONF = [["sure", "Sure"], ["think", "Think so"], ["guess", "Guessing"]];
  const ICONF_LABEL = { sure: "Sure", think: "Think so", guess: "Guessing" };
  const TYPE_HINT = { highlight: "Tap all that apply", multi: "Select all that apply", single: "Choose one", matrix: "One choice per row", dropdown: "Choose from each list", rank: "Use the arrows to order" };

  // ---------- library loading ----------
  // Case files call CHECKIN_ADD(caseObject). The registry says which files exist;
  // ?cases=G,H,P1 picks an assignment, otherwise every listed entry loads.
  // ?tier=advanced shows items tagged for that tier (hook for later; core is default).
  const REG = window.CHECKIN_REGISTRY || [];
  const PARAMS = new URLSearchParams(location.search);
  const ASSIGNED = (PARAMS.get("cases") || "").split(",").map((x) => x.trim().toUpperCase()).filter(Boolean);
  const TIERS = ["core"].concat((PARAMS.get("tier") || "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean));
  let CASES = [];
  window.CHECKIN_ADD = (c) => { if (!CASES.some((x) => x.id === c.id)) CASES.push(c); };
  function regEntry(id) { return REG.find((r) => r.id === id); }
  function loadScript(src) {
    return new Promise((ok, fail) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = () => fail(new Error("Couldn't load " + src));
      document.head.appendChild(s);
    });
  }
  async function loadCases() {
    const saved = loadSaved();
    let ids = ASSIGNED.length ? ASSIGNED.filter((id) => regEntry(id)) : REG.filter((r) => r.listed).map((r) => r.id);
    if (saved && saved.caseId && regEntry(saved.caseId) && !ids.includes(saved.caseId) && !ASSIGNED.length) ids.push(saved.caseId);
    await Promise.all(ids.map((id) => { const r = regEntry(id); return loadScript(`${r.file}?v=${r.v || 1}`); }));
    CASES = ids.map((id) => CASES.find((c) => c.id === id)).filter(Boolean);
    CASES.forEach((c) => { const r = regEntry(c.id); c.kind = c.kind || r.kind || "case"; c.minutes = c.minutes || r.minutes; });
  }
  function itemsOf(st) { return st.items.filter((it) => TIERS.includes(it.tier || "core")); }
  function isPractice(c) { return c && c.kind === "practice"; }
  function label(c) { return isPractice(c) ? c.title : `Case ${c.id}`; }

  let S = null;

  function esc(s) { return s == null ? "" : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
  function loadSaved() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); } catch (e) { return null; } }
  function clearSaved() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  function caseById(id) { return CASES.find((c) => c.id === id); }

  // ---------- scoring ----------
  function initialResponse(item) {
    if (item.type === "single") return null;
    if (item.type === "highlight" || item.type === "multi") return [];
    if (item.type === "matrix") return item.rows.map(() => null);
    if (item.type === "dropdown") return item.parts.filter((p) => typeof p !== "string").map(() => null);
    if (item.type === "rank") { const n = item.options.length; return Array.from({ length: n }, (_, i) => (i + 1) % n).reverse(); } // never starts correct
    return null;
  }
  function answered(item, r) {
    if (item.type === "single") return r !== null && r !== undefined;
    if (item.type === "highlight" || item.type === "multi") return r && r.length > 0;
    if (item.type === "matrix" || item.type === "dropdown") return r && r.every((x) => x !== null);
    return true;
  }
  function scoreItem(item, r) {
    const flags = [];
    let pts = 0, max = 0;
    if (item.type === "highlight" || item.type === "multi") {
      max = item.options.filter((o) => o.c).length;
      (r || []).forEach((i) => { const o = item.options[i]; if (o.c) pts++; else pts--; if (o.flag) flags.push(o.flag); });
      pts = Math.max(0, pts);
    } else if (item.type === "single") {
      max = 1;
      const o = item.options[r];
      if (o && o.c) pts = 1;
      if (o && o.flag) flags.push(o.flag);
    } else if (item.type === "matrix") {
      max = item.rows.length;
      item.rows.forEach((row, i) => { if (r[i] === row.a) pts++; });
    } else if (item.type === "dropdown") {
      const blanks = item.parts.filter((p) => typeof p !== "string");
      max = blanks.length;
      blanks.forEach((b, i) => { if (r[i] === b.a) pts++; });
    } else if (item.type === "rank") {
      max = item.options.length;
      r.forEach((optIdx, pos) => { if (optIdx === pos) pts++; });
    }
    return { pts, max, flags };
  }
  function tally(c) {
    const out = { pts: 0, max: 0, steps: {}, stages: [], flags: [], detail: [], cal: { sure: { r: [], w: [] }, think: { r: [], w: [] }, guess: { r: [], w: [] } } };
    const practice = isPractice(c);
    STEPS.forEach((s) => (out.steps[s] = { pts: 0, max: 0 }));
    c.stages.forEach((st, si) => {
      const a = S.stages[si] || {};
      let sp = 0, sm = 0;
      itemsOf(st).forEach((it) => {
        const r = (a.resp || {})[it.id];
        const sc = r === undefined ? { pts: 0, max: scoreItem(it, initialResponse(it)).max, flags: [] } : scoreItem(it, r);
        sp += sc.pts; sm += sc.max;
        out.steps[it.step].pts += sc.pts; out.steps[it.step].max += sc.max;
        sc.flags.forEach((f) => out.flags.push(it.id + ": " + f));
        const ic = practice ? ((a.iconf || {})[it.id] || "") : "";
        out.detail.push(`${it.id} ${sc.pts}/${sc.max}` + (ic ? ` ${ic}` : ""));
        if (ic) out.cal[ic][sc.pts === sc.max ? "r" : "w"].push(it);
      });
      out.stages.push({ pts: sp, max: sm, confidence: a.confidence || "" });
      out.pts += sp; out.max += sm;
    });
    return out;
  }

  // ---------- record (one definition feeds download + flow) ----------
  const COLS = (() => {
    const c = ["submitted_at", "name", "role", "orientation_shift", "case_id", "case_title", "minutes", "score", "max_score", "percent"];
    STEPS.forEach((s) => c.push(s));
    for (let i = 1; i <= MAX_STAGES; i++) c.push(`s${i}_confidence`, `s${i}_score`);
    c.push("red_flag_count", "red_flags", "item_detail", "sure_wrong", "reflection");
    return c;
  })();
  function record() {
    const c = caseById(S.caseId);
    const t = tally(c);
    const d = {
      submitted_at: new Date().toISOString(), name: S.name, role: S.role, orientation_shift: S.shift,
      case_id: c.id, case_title: c.title, minutes: String(Math.max(1, Math.round((Date.now() - S.startedAt) / 60000))),
      score: String(t.pts), max_score: String(t.max), percent: String(t.max ? Math.round((t.pts / t.max) * 100) : 0),
      red_flag_count: String(t.flags.length), red_flags: t.flags.join("; "), item_detail: t.detail.join("; "),
      sure_wrong: isPractice(c) ? String(t.cal.sure.w.length) : "", reflection: S.reflection || "",
    };
    STEPS.forEach((s) => (d[s] = t.steps[s].max ? `${t.steps[s].pts}/${t.steps[s].max}` : ""));
    for (let i = 1; i <= MAX_STAGES; i++) {
      const st = t.stages[i - 1];
      d[`s${i}_confidence`] = st ? String(st.confidence) : "";
      d[`s${i}_score`] = st ? `${st.pts}/${st.max}` : "";
    }
    COLS.forEach((k) => { if (d[k] == null) d[k] = ""; });
    return d;
  }
  function csvCell(x) { return '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"'; }
  function csvLine(arr) { return arr.map(csvCell).join(","); }

  // ---------- sending (Power Automate HTTP trigger) ----------
  // JSON POST first so the page can confirm. If the browser blocks reading the
  // reply (the flow doesn't answer the CORS pre-check), resend fire-and-forget
  // as text/plain; the flow parses either with json(string(triggerBody())).
  async function sendToFlow(d) {
    const url = CFG.flowUrl.trim();
    const body = JSON.stringify(Object.assign({ key: CFG.flowKey || "" }, d));
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (!res.ok) throw new Error("Flow returned " + res.status);
    } catch (err) {
      if (!(err instanceof TypeError)) throw err;
      await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body });
    }
  }

  // ---------- display order ----------
  // Options show in a random order, fixed for this visit (so re-renders don't jump).
  // Only the display moves: data-i / values keep the case file's indices, so scoring
  // and the SharePoint item_detail are unchanged.
  const ORDER_SEED = Math.floor(Math.random() * 2 ** 31);
  const orderCache = {};
  function displayOrder(key, n) {
    if (orderCache[key]) return orderCache[key];
    let h = ORDER_SEED;
    for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 2654435761) >>> 0;
    const rnd = () => { h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return h / 4294967296; };
    const idx = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return (orderCache[key] = idx);
  }

  // ---------- item rendering ----------
  function renderItem(item, r, locked, ic) {
    // ic is undefined for cases; "" or sure/think/guess for practice sets.
    const name = "it-" + item.id.replace(/\W/g, "");
    let body = "";
    if (item.type === "highlight") {
      body = `<div class="chips">${displayOrder(item.id, item.options.length).map((i) => { const o = item.options[i];
        const on = r.includes(i);
        const cls = locked ? (o.c && on ? "ok" : !o.c && on ? "bad" : o.c ? "missed" : "") : "";
        return `<button type="button" class="chip-opt ${on ? "on" : ""} ${cls}" data-i="${i}" ${locked ? "disabled" : ""} aria-pressed="${on}">${esc(o.t)}</button>`;
      }).join("")}</div>`;
    } else if (item.type === "multi" || item.type === "single") {
      const multi = item.type === "multi";
      body = `<div class="opts">${displayOrder(item.id, item.options.length).map((i) => { const o = item.options[i];
        const on = multi ? r.includes(i) : r === i;
        const cls = locked ? (o.c && on ? "ok" : !o.c && on ? "bad" : o.c ? "missed" : "") : "";
        return `<label class="opt ${cls}"><input type="${multi ? "checkbox" : "radio"}" name="${name}" data-i="${i}" ${on ? "checked" : ""} ${locked ? "disabled" : ""}><span>${esc(o.t)}</span>${locked && on && o.flag ? `<em class="flag">Red flag: ${esc(o.flag)}</em>` : ""}</label>`;
      }).join("")}</div>`;
    } else if (item.type === "matrix") {
      body = `<table class="matrix"><thead><tr><th></th>${item.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${item.rows.map((row, ri) => `
        <tr><th scope="row">${esc(row.t)}</th>${item.cols.map((_, ci) => {
          const on = r[ri] === ci;
          const cls = locked ? (row.a === ci && on ? "ok" : on ? "bad" : row.a === ci ? "missed" : "") : "";
          return `<td class="${cls}"><input type="radio" name="${name}-${ri}" data-r="${ri}" data-c="${ci}" aria-label="${esc(item.cols[ci])}" ${on ? "checked" : ""} ${locked ? "disabled" : ""}></td>`;
        }).join("")}</tr>`).join("")}</tbody></table>`;
    } else if (item.type === "dropdown") {
      let bi = -1;
      body = `<p class="cloze">${item.parts.map((p) => {
        if (typeof p === "string") return esc(p);
        bi++;
        const v = r[bi];
        const cls = locked ? (v === p.a ? "ok" : "bad") : "";
        const sel = `<select data-b="${bi}" class="${cls}" ${locked ? "disabled" : ""}><option value="">Select…</option>${displayOrder(item.id + "-b" + bi, p.o.length).map((oi) => `<option value="${oi}" ${v === oi ? "selected" : ""}>${esc(p.o[oi])}</option>`).join("")}</select>`;
        return sel + (locked && v !== p.a ? ` <span class="fix">(${esc(p.o[p.a])})</span>` : "");
      }).join("")}</p>`;
    } else if (item.type === "rank") {
      body = `<ol class="rank">${r.map((oi, pos) => {
        const cls = locked ? (oi === pos ? "ok" : "bad") : "";
        return `<li class="${cls}"><span>${esc(item.options[oi].t)}</span>${locked ? (oi === pos ? "" : `<small class="fix">Belongs at #${oi + 1}</small>`) : `
          <span class="rank-btns"><button type="button" data-up="${pos}" ${pos === 0 ? "disabled" : ""} aria-label="Move up">▲</button><button type="button" data-down="${pos}" ${pos === r.length - 1 ? "disabled" : ""} aria-label="Move down">▼</button></span>`}</li>`;
      }).join("")}</ol>`;
    }
    let foot = "";
    if (locked) {
      const sc = scoreItem(item, r);
      const right = sc.pts === sc.max;
      const calTag = ic === undefined ? "" : ic === "sure" && !right ? `<span class="cal-tag warn">Sure, but missed: review first</span>`
        : ic === "guess" && right ? `<span class="cal-tag lucky">Guessed right: review anyway</span>`
        : ic === "think" && !right ? `<span class="cal-tag">Thought so, missed</span>` : "";
      const said = ic ? `<span class="said">You said: ${esc(ICONF_LABEL[ic])}</span>` : "";
      foot = `<div class="rationale"><span class="score-pill">${sc.pts} / ${sc.max}</span><span>${said}${calTag}${esc(item.why)}</span></div>`;
    } else if (ic !== undefined) {
      const nm = "ic-" + item.id.replace(/\W/g, "");
      foot = `<div class="iconf" role="radiogroup" aria-label="How sure are you?"><span class="iconf-q">How sure are you?</span>${ICONF.map(([v, l]) =>
        `<label class="pill sm"><input type="radio" name="${nm}" value="${v}" ${ic === v ? "checked" : ""}><span>${l}</span></label>`).join("")}</div>`;
    }
    return `<section class="item" data-item="${esc(item.id)}">
      <div class="item-head"><span class="step-tag">${esc(STEP_LABEL[item.step])}</span><span class="hint">${esc(TYPE_HINT[item.type])}</span></div>
      <p class="q-text">${esc(item.prompt)}</p>${body}${foot}</section>`;
  }

  function wireItem(el, item, a) {
    const r = () => a.resp[item.id];
    const set = (v) => { a.resp[item.id] = v; save(); };
    if (item.type === "highlight") {
      el.querySelectorAll(".chip-opt").forEach((b) => (b.onclick = () => {
        const i = +b.dataset.i; const cur = r().slice();
        const k = cur.indexOf(i); if (k > -1) cur.splice(k, 1); else cur.push(i);
        set(cur); b.classList.toggle("on"); b.setAttribute("aria-pressed", String(cur.includes(i)));
      }));
    } else if (item.type === "multi") {
      el.querySelectorAll("input").forEach((x) => (x.onchange = () => {
        const i = +x.dataset.i; const cur = r().filter((v) => v !== i); if (x.checked) cur.push(i); set(cur);
      }));
    } else if (item.type === "single") {
      el.querySelectorAll("input").forEach((x) => (x.onchange = () => set(+x.dataset.i)));
    } else if (item.type === "matrix") {
      el.querySelectorAll("input").forEach((x) => (x.onchange = () => { const cur = r().slice(); cur[+x.dataset.r] = +x.dataset.c; set(cur); }));
    } else if (item.type === "dropdown") {
      el.querySelectorAll("select").forEach((x) => (x.onchange = () => { const cur = r().slice(); cur[+x.dataset.b] = x.value === "" ? null : +x.value; set(cur); }));
    } else if (item.type === "rank") {
      const move = (from, to) => { const cur = r().slice(); const [m] = cur.splice(from, 1); cur.splice(to, 0, m); set(cur); renderStage(); };
      el.querySelectorAll("[data-up]").forEach((b) => (b.onclick = () => move(+b.dataset.up, +b.dataset.up - 1)));
      el.querySelectorAll("[data-down]").forEach((b) => (b.onclick = () => move(+b.dataset.down, +b.dataset.down + 1)));
    }
  }

  // ---------- screens ----------
  function setProgress(c, si) {
    if (!c) { progressText.textContent = ""; barFill.style.width = "0"; return; }
    const total = c.stages.length;
    const tag = isPractice(c) ? c.id : `Case ${c.id}`;
    progressText.textContent = si >= total ? `${tag} · done` : total > 1 ? `${tag} · Stage ${si + 1} of ${total}` : tag;
    barFill.style.width = Math.round((Math.min(si, total) / total) * 100) + "%";
  }

  function renderStart() {
    setProgress(null);
    const saved = loadSaved();
    appEl.innerHTML = `
      <section class="hero">
        <div class="eyebrow">${esc(CFG.unit || "")}</div>
        <h1>${esc(CFG.title || "Case Check-In")}</h1>
        <p class="lede">A case unfolds one stage at a time. Answer each question, say how confident you are, then lock your answers to see how you did and why. Your results go to your educator as a starting point for your next conversation. It’s a check-in, not a test.</p>
      </section>
      ${saved && saved.caseId ? `
        <div class="resume"><span>You have ${esc((caseById(saved.caseId) && label(caseById(saved.caseId))) || "Case " + saved.caseId)} in progress.</span>
          <button class="btn" id="resume">Resume</button><button class="btn ghost" id="discard">Start over</button></div>` : ""}
      <form class="panel" id="start-form" novalidate>
        <label class="field"><span>Your name</span><input id="f-name" autocomplete="name" required></label>
        <div class="field-row">
          <label class="field"><span>Role</span>
            <select id="f-role" required><option value="">Choose…</option>${(CFG.roles || []).map((r) => `<option>${esc(r)}</option>`).join("")}</select></label>
          <label class="field"><span>Orientation shift # <em>(optional)</em></span><input id="f-shift" inputmode="numeric"></label>
        </div>
        <fieldset class="field"><legend>Case</legend><div class="case-list">
          ${CASES.map((c, i) => `
            <label class="case-opt"><input type="radio" name="case" value="${esc(c.id)}" ${i === 0 ? "checked" : ""}>
              <span class="case-id">${esc(c.id)}</span>
              <span class="case-text"><strong>${esc(c.title)}</strong><small>${esc(c.concepts || "")}${c.minutes ? ` · about ${esc(c.minutes)} min` : ""}</small></span></label>`).join("")}
        </div></fieldset>
        <p class="err" id="start-err" hidden></p>
        <button class="btn primary" type="submit">Start case</button>
      </form>`;
    const resume = document.getElementById("resume");
    if (resume) resume.onclick = () => { S = saved; route(); };
    const discard = document.getElementById("discard");
    if (discard) discard.onclick = () => { clearSaved(); renderStart(); };
    document.getElementById("start-form").onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById("f-name").value.trim();
      const role = document.getElementById("f-role").value;
      const err = document.getElementById("start-err");
      if (!name || !role) { err.textContent = "Add your name and role to start."; err.hidden = false; return; }
      const caseId = (document.querySelector('input[name="case"]:checked') || {}).value;
      S = { name, role, shift: document.getElementById("f-shift").value.trim(), caseId, stage: 0, stages: [], startedAt: Date.now(), reflection: "", sent: false };
      save(); route();
    };
  }

  // Through-line: facts that stay true for the whole case (case.through) plus
  // anything earlier stages asked to keep (stage.keep). Pinned under the top bar;
  // open on wide screens, collapsed to one line on phones.
  function throughLine(c, si) {
    const lines = (c.through || []).concat(...c.stages.slice(0, si).map((s) => s.keep || []));
    if (!lines.length) return "";
    const wide = window.matchMedia("(min-width: 720px)").matches;
    const openPref = S && typeof S.thruOpen === "boolean" ? S.thruOpen : wide;
    return `<details class="thru" id="thru" ${openPref ? "open" : ""}>
      <summary><span class="thru-k">Patient</span><span class="thru-s">${esc(lines[0])}</span></summary>
      <ul>${lines.slice(1).map((t) => `<li>${esc(t)}</li>`).join("")}</ul></details>`;
  }
  function wireThrough() {
    const d = document.getElementById("thru");
    if (d) d.addEventListener("toggle", () => { S.thruOpen = d.open; save(); });
    const tb = document.querySelector(".topbar");
    if (tb) document.documentElement.style.setProperty("--topbar-h", tb.offsetHeight + "px");
  }

  function renderStage() {
    const c = caseById(S.caseId);
    const si = S.stage, st = c.stages[si];
    const a = S.stages[si] || (S.stages[si] = { resp: {}, confidence: "", committed: false });
    const practice = isPractice(c);
    if (practice && !a.iconf) a.iconf = {};
    const icOf = (it) => (practice ? a.iconf[it.id] || "" : undefined);
    itemsOf(st).forEach((it) => { if (a.resp[it.id] === undefined) a.resp[it.id] = initialResponse(it); });
    save();
    const locked = a.committed;
    setProgress(c, si);
    let stageScore = "";
    if (locked) {
      let p = 0, m = 0; itemsOf(st).forEach((it) => { const s = scoreItem(it, a.resp[it.id]); p += s.pts; m += s.max; });
      stageScore = `<div class="stage-score">${practice ? "Score" : "Stage score"} <strong>${p} / ${m}</strong>${practice ? "" : ` · your confidence ${esc(a.confidence)} / 5`}</div>`;
    }
    appEl.innerHTML = `
      ${throughLine(c, si)}
      <div class="case-head"><div class="eyebrow">${esc(label(c))}</div><h1>${esc(c.title)}</h1></div>
      <h2 class="stage-label">${esc(st.label)}</h2>
      ${(st.show || []).length ? `<div class="patient-box">${st.show.map((t) => `<p>${esc(t)}</p>`).join("")}</div>` : ""}
      ${stageScore}
      <div class="items">${itemsOf(st).map((it) => renderItem(it, a.resp[it.id], locked, icOf(it))).join("")}</div>
      ${locked ? `
        <div class="actions"><button class="btn primary" id="next">${si + 1 < c.stages.length ? "Next stage" : "See results"}</button></div>` : practice ? `
        <p class="err" id="stage-err" hidden></p>
        <div class="actions"><button class="btn primary" id="commit">Lock answers</button><span class="hint">Answer and rate each question. You’ll see the answers and why once you lock.</span></div>` : `
        <fieldset class="panel rate"><legend>How confident are you in these answers?</legend>
          ${[1, 2, 3, 4, 5].map((n) => `<label class="pill"><input type="radio" name="conf" value="${n}" ${String(a.confidence) === String(n) ? "checked" : ""}><span>${n}</span></label>`).join("")}
          <div class="scale-ends"><span>1 · guessing</span><span>5 · very confident</span></div></fieldset>
        <p class="err" id="stage-err" hidden></p>
        <div class="actions"><button class="btn primary" id="commit">Lock answers</button><span class="hint">You’ll see the answers and why once you lock.</span></div>`}`;

    wireThrough();
    if (!locked) {
      itemsOf(st).forEach((it) => wireItem(appEl.querySelector(`[data-item="${CSS.escape(it.id)}"]`), it, a));
      if (practice) itemsOf(st).forEach((it) => {
        const nm = "ic-" + it.id.replace(/\W/g, "");
        appEl.querySelectorAll(`input[name="${nm}"]`).forEach((x) => (x.onchange = () => { a.iconf[it.id] = x.value; save(); }));
      });
      appEl.querySelectorAll('input[name="conf"]').forEach((x) => (x.onchange = () => { a.confidence = x.value; save(); }));
      document.getElementById("commit").onclick = () => {
        const err = document.getElementById("stage-err");
        const miss = itemsOf(st).findIndex((it) => !answered(it, a.resp[it.id]));
        if (miss > -1) { err.textContent = `Question ${miss + 1} still needs an answer.`; err.hidden = false; appEl.querySelectorAll(".item")[miss].scrollIntoView({ block: "center" }); return; }
        const noConf = practice ? itemsOf(st).findIndex((it) => !a.iconf[it.id]) : -1;
        if (noConf > -1) { err.textContent = `Question ${noConf + 1}: how sure are you?`; err.hidden = false; appEl.querySelectorAll(".item")[noConf].scrollIntoView({ block: "center" }); return; }
        if (!practice && !a.confidence) { err.textContent = "Rate your confidence before you lock."; err.hidden = false; return; }
        a.committed = true; save(); renderStage(); window.scrollTo(0, 0);
      };
    } else {
      document.getElementById("next").onclick = () => { S.stage += 1; save(); route(); window.scrollTo(0, 0); };
    }
  }

  // Confidence vs result for practice sets. Question numbers match the order on screen.
  function calGrid(c, t) {
    const order = []; c.stages.forEach((st) => itemsOf(st).forEach((it) => order.push(it.id)));
    const qs = (list) => list.length ? list.map((it) => `Q${order.indexOf(it.id) + 1}` + (it.akat ? ` <small>${esc(it.akat)}</small>` : "")).join("<br>") : `<span class="none">none</span>`;
    const cell = (k, w, cls) => `<td class="${cls}"><strong>${t.cal[k][w].length}</strong><div>${qs(t.cal[k][w])}</div></td>`;
    return `<h3>How sure you were vs how you did</h3>
      <table class="cal">
        <thead><tr><th></th><th>Right</th><th>Missed</th></tr></thead>
        <tbody>
          <tr><th scope="row">Sure</th>${cell("sure", "r", "")}${cell("sure", "w", "warn")}</tr>
          <tr><th scope="row">Think so</th>${cell("think", "r", "")}${cell("think", "w", "")}</tr>
          <tr><th scope="row">Guessing</th>${cell("guess", "r", "lucky")}${cell("guess", "w", "")}</tr>
        </tbody>
      </table>
      <p class="cal-note"><strong>Review first:</strong> anything you were sure of and missed. That idea feels settled, so you won’t go back to it on your own. <strong>Then:</strong> anything you guessed right. You may not get that lucky on the exam.</p>`;
  }

  function renderDone() {
    const c = caseById(S.caseId);
    setProgress(c, c.stages.length);
    const t = tally(c);
    const pct = t.max ? Math.round((t.pts / t.max) * 100) : 0;
    const live = !!(CFG.flowUrl || "").trim();
    appEl.innerHTML = `
      <div class="case-head"><div class="eyebrow">${esc(label(c))} complete</div><h1>${esc(c.title)}</h1></div>
      <div class="panel summary">
        <div class="big-score"><strong>${t.pts} / ${t.max}</strong><span>${pct}%</span></div>
        <h3>By clinical judgment step</h3>
        ${STEPS.filter((s) => t.steps[s].max).map((s) => `<div class="sum-row"><span>${esc(STEP_LABEL[s])}</span><span>${t.steps[s].pts} / ${t.steps[s].max}</span></div>`).join("")}
        ${isPractice(c) ? calGrid(c, t) : `<h3>By stage</h3>
        ${c.stages.map((st, i) => `<div class="sum-row"><span>${esc(st.label)}</span><span>${t.stages[i].pts} / ${t.stages[i].max} · confidence ${esc(t.stages[i].confidence)}/5</span></div>`).join("")}`}
        ${t.flags.length ? `<h3 class="flag-h">Red flags to talk through</h3><ul class="flag-list">${t.flags.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      </div>
      <label class="field"><span>Anything you’d do differently next shift? <em>(optional, not scored)</em></span>
        <textarea id="reflect" rows="3">${esc(S.reflection || "")}</textarea></label>
      <div class="actions">
        ${live ? `<button class="btn primary" id="send" ${S.sent ? "disabled" : ""}>${S.sent ? "Sent to educator" : "Send to my educator"}</button>` : ""}
        <button class="btn" id="download">Download my results</button>
        <button class="btn ghost" id="again">Do another case</button>
      </div>
      <p class="status" id="send-status">${S.sent ? "Sent. Your educator will review it with you." : live ? "" : "Sending isn’t set up on this page yet. Download your results and give them to your educator."}</p>
      ${c.review ? `<p class="after">${esc(c.review)}</p>` : c.hubCards ? `<p class="after">Review this case’s concepts on the <a href="${esc(CFG.hubPathwayUrl)}" target="_blank" rel="noopener">CTICU Core Pathway</a>. Hub cards: ${esc(c.hubCards)}</p>` : ""}`;

    document.getElementById("reflect").oninput = (e) => { S.reflection = e.target.value; save(); };
    document.getElementById("download").onclick = () => {
      const d = record();
      const blob = new Blob([csvLine(COLS) + "\r\n" + csvLine(COLS.map((k) => d[k])) + "\r\n"], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url; link.download = `case-${c.id}-${S.name.replace(/\W+/g, "-")}.csv`;
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    };
    document.getElementById("again").onclick = () => { clearSaved(); S = null; renderStart(); };
    const send = document.getElementById("send");
    if (send) send.onclick = async () => {
      const status = document.getElementById("send-status");
      send.disabled = true; status.textContent = "Sending…";
      try {
        await sendToFlow(record());
        S.sent = true; save();
        send.textContent = "Sent to educator";
        status.textContent = "Sent. Your educator will review it with you.";
      } catch (err) {
        send.disabled = false;
        status.textContent = "That didn’t send. Download your results and give them to your educator.";
        console.error(err);
      }
    };
  }

  function route() {
    if (!S) return renderStart();
    const c = caseById(S.caseId);
    if (!c) { S = null; clearSaved(); return renderStart(); }
    if (S.stage >= c.stages.length) return renderDone();
    renderStage();
  }

  loadCases()
    .then(() => {
      if (!CASES.length) throw new Error(ASSIGNED.length ? "No cases match this link: " + ASSIGNED.join(", ") : "No cases listed");
      const saved = loadSaved();
      if (saved && saved.caseId && !caseById(saved.caseId)) clearSaved();
      renderStart();
    })
    .catch((err) => {
      console.error(err);
      appEl.innerHTML = `<p class="err">Couldn't load the cases (${esc(err.message)}). Check the link with your educator, then refresh.</p>`;
    });
})();
