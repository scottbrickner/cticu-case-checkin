/* CTICU Case Check-In
   Unfolding cases, one stage at a time: answer -> commit -> see what an
   experienced CTICU nurse would consider -> rate yourself -> next stage.
   On finish, responses go to FormSubmit (-> Outlook -> Power Automate ->
   SharePoint) when config.formSubmitId is set; otherwise local download only.
   Educator rubric and critical misses are deliberately NOT in this page. */

(() => {
  "use strict";
  const CFG = window.CHECKIN_CONFIG || {};
  const appEl = document.getElementById("app");
  const progressText = document.getElementById("progress-text");
  const barFill = document.getElementById("stage-bar-fill");
  const SAVE_KEY = "cticu.checkin.inprogress";
  const MAX_STAGES = 3, MAX_Q = 3;
  const SELF = { got: "Got the key points", some: "Got some of it", missed: "Missed key points" };

  let CASES = [];
  let S = null; // session state

  // ---------- utils ----------
  function esc(s) {
    return s == null ? "" : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function save() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) {} }
  function loadSaved() { try { return JSON.parse(localStorage.getItem(SAVE_KEY) || "null"); } catch (e) { return null; } }
  function clearSaved() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  function caseById(id) { return CASES.find((c) => c.id === id); }

  // ---------- CSV: one column definition feeds both the download and csv_row ----------
  // Rule from the static-form-to-sharepoint pattern: every field quoted
  // unconditionally, because the flow splits on the '","' boundary.
  const CSV_COLS = (() => {
    const cols = ["submitted_at", "name", "role", "orientation_shift", "case_id", "case_title", "minutes"];
    for (let s = 1; s <= MAX_STAGES; s++) {
      cols.push(`s${s}_confidence`);
      for (let q = 1; q <= MAX_Q; q++) cols.push(`s${s}_q${q}`);
      cols.push(`s${s}_self_rating`);
    }
    return cols;
  })();
  const COL_LABELS = (() => {
    const m = { submitted_at: "Submitted at", name: "Name", role: "Role", orientation_shift: "Orientation shift", case_id: "Case", case_title: "Case title", minutes: "Minutes" };
    for (let s = 1; s <= MAX_STAGES; s++) {
      m[`s${s}_confidence`] = `Stage ${s} confidence (1-5)`;
      for (let q = 1; q <= MAX_Q; q++) m[`s${s}_q${q}`] = `Stage ${s} Q${q}`;
      m[`s${s}_self_rating`] = `Stage ${s} self-rating`;
    }
    return m;
  })();
  function csvCell(x) { return '"' + String(x == null ? "" : x).replace(/"/g, '""') + '"'; }
  function csvLine(arr) { return arr.map(csvCell).join(","); }
  function csvHeader() { return csvLine(CSV_COLS); }
  function csvRow(d) { return csvLine(CSV_COLS.map((c) => d[c])); }

  function payload() {
    const c = caseById(S.caseId);
    const d = {
      submitted_at: new Date().toISOString(), name: S.name, role: S.role, orientation_shift: S.shift,
      case_id: c.id, case_title: c.title, minutes: Math.max(1, Math.round((Date.now() - S.startedAt) / 60000)),
    };
    c.stages.forEach((st, si) => {
      const a = S.stages[si] || {};
      d[`s${si + 1}_confidence`] = a.confidence || "";
      st.questions.forEach((_, qi) => { d[`s${si + 1}_q${qi + 1}`] = (a.answers || [])[qi] || ""; });
      d[`s${si + 1}_self_rating`] = a.self ? SELF[a.self] : "";
    });
    CSV_COLS.forEach((k) => { if (d[k] == null) d[k] = ""; }); // every key always present for the flow schema
    return d;
  }

  // ---------- sending ----------
  // Power Automate HTTP trigger. Tries a normal JSON POST first so the page
  // can confirm success. If the browser blocks reading the reply (no CORS
  // headers from the flow), falls back to a fire-and-forget text/plain POST;
  // the flow parses either shape with json(string(triggerBody())).
  async function sendToFlow(d) {
    const url = CFG.flowUrl.trim();
    const body = JSON.stringify(Object.assign({ key: CFG.flowKey || "" }, d));
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (!res.ok) throw new Error("Flow returned " + res.status);
      return "confirmed";
    } catch (err) {
      if (err instanceof TypeError) { // network/CORS: the request may still have gone through
        await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body });
        return "unconfirmed";
      }
      throw err;
    }
  }

  async function sendToFormSubmit(d, c) {
    const body = {};
    CSV_COLS.forEach((k) => (body[COL_LABELS[k]] = d[k]));
    body._subject = `${CFG.subjectToken} ${c.id} ${S.name}`;
    body._template = "table";
    body._captcha = "false";
    body.csv_header = csvHeader();
    // custom sentinels: the flow slices between these, not FormSubmit's markup
    body.csv_row = "[[CSV]]" + csvRow(d) + "[[/CSV]]";
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CFG.formSubmitId.trim())}`, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || String(json.success) === "false") throw new Error(json.message || res.status);
  }

  // ---------- screens ----------
  function setProgress(c, si) {
    if (!c) { progressText.textContent = ""; barFill.style.width = "0"; return; }
    const total = c.stages.length;
    progressText.textContent = si >= total ? `Case ${c.id} · done` : `Case ${c.id} · Stage ${si + 1} of ${total}`;
    barFill.style.width = Math.round((Math.min(si, total) / total) * 100) + "%";
  }

  function renderStart() {
    setProgress(null);
    const saved = loadSaved();
    appEl.innerHTML = `
      <section class="hero">
        <div class="eyebrow">${esc(CFG.unit || "")}</div>
        <h1>${esc(CFG.title || "Case Check-In")}</h1>
        <p class="lede">A case unfolds one stage at a time. For each stage, write what you would think and do, commit your answers, then compare them with what an experienced CTICU nurse would consider. Your answers go to your educator to talk through together. This is a check-in, not a test.</p>
      </section>
      ${saved && saved.caseId ? `
        <div class="resume">
          <span>You have Case ${esc(saved.caseId)} in progress.</span>
          <button class="btn" id="resume">Resume</button>
          <button class="btn ghost" id="discard">Start over</button>
        </div>` : ""}
      <form class="panel" id="start-form" novalidate>
        <label class="field"><span>Your name</span><input id="f-name" autocomplete="name" required></label>
        <div class="field-row">
          <label class="field"><span>Role</span>
            <select id="f-role" required><option value="">Choose…</option>${(CFG.roles || []).map((r) => `<option>${esc(r)}</option>`).join("")}</select>
          </label>
          <label class="field"><span>Orientation shift # <em>(optional)</em></span><input id="f-shift" inputmode="numeric"></label>
        </div>
        <fieldset class="field"><legend>Case</legend>
          <div class="case-list">
            ${CASES.map((c, i) => `
              <label class="case-opt">
                <input type="radio" name="case" value="${esc(c.id)}" ${i === 0 ? "checked" : ""}>
                <span class="case-id">${esc(c.id)}</span>
                <span class="case-text"><strong>${esc(c.title)}</strong><small>${esc(c.concepts)}</small></span>
              </label>`).join("")}
          </div>
        </fieldset>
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
      S = { name, role, shift: document.getElementById("f-shift").value.trim(), caseId, stage: 0, phase: "answer", stages: [], startedAt: Date.now(), sent: false };
      save(); route();
    };
  }

  function renderStage() {
    const c = caseById(S.caseId);
    const si = S.stage;
    const st = c.stages[si];
    const a = S.stages[si] || (S.stages[si] = { answers: [], confidence: "", self: "" });
    const committed = S.phase === "reveal";
    setProgress(c, si);

    appEl.innerHTML = `
      <div class="case-head">
        <div class="eyebrow">Case ${esc(c.id)}</div>
        <h1>${esc(c.title)}</h1>
      </div>
      <h2 class="stage-label">${esc(st.label)}</h2>
      <div class="patient-box">${st.show.map((t) => `<p>${esc(t)}</p>`).join("")}</div>

      <ol class="q-list">
        ${st.questions.map((q, qi) => `
          <li class="q">
            <label class="q-text" for="ans-${qi}">${esc(q.q)}</label>
            ${committed
              ? `<div class="answer-locked">${esc(a.answers[qi] || "")}</div>
                 <div class="consider"><span class="consider-label">What an experienced CTICU nurse would consider</span>${esc(q.consider)}</div>`
              : `<textarea id="ans-${qi}" rows="4" placeholder="What you see, what it means, what you would do, and why">${esc(a.answers[qi] || "")}</textarea>`}
          </li>`).join("")}
      </ol>

      ${committed ? `
        <fieldset class="panel rate">
          <legend>Compared with that, how did you do on this stage?</legend>
          ${Object.entries(SELF).map(([k, v]) => `
            <label class="pill"><input type="radio" name="self" value="${k}" ${a.self === k ? "checked" : ""}><span>${esc(v)}</span></label>`).join("")}
        </fieldset>
        <p class="err" id="stage-err" hidden></p>
        <div class="actions"><button class="btn primary" id="next">${si + 1 < c.stages.length ? "Next stage" : "Finish case"}</button></div>
      ` : `
        <fieldset class="panel rate">
          <legend>Before you see the expert view: how confident are you in these answers?</legend>
          ${[1, 2, 3, 4, 5].map((n) => `
            <label class="pill"><input type="radio" name="conf" value="${n}" ${String(a.confidence) === String(n) ? "checked" : ""}><span>${n}</span></label>`).join("")}
          <div class="scale-ends"><span>1 · guessing</span><span>5 · very confident</span></div>
        </fieldset>
        <p class="err" id="stage-err" hidden></p>
        <div class="actions"><button class="btn primary" id="commit">Commit answers</button><span class="hint">Answers lock when you commit.</span></div>
      `}`;

    if (!committed) {
      st.questions.forEach((_, qi) => {
        const ta = document.getElementById(`ans-${qi}`);
        ta.oninput = () => { a.answers[qi] = ta.value; save(); };
      });
      document.querySelectorAll('input[name="conf"]').forEach((r) => (r.onchange = () => { a.confidence = r.value; save(); }));
      document.getElementById("commit").onclick = () => {
        const min = CFG.minAnswerChars || 15;
        const short = st.questions.findIndex((_, qi) => (a.answers[qi] || "").trim().length < min);
        const err = document.getElementById("stage-err");
        if (short >= 0) { err.textContent = `Question ${short + 1} needs a fuller answer before you commit.`; err.hidden = false; document.getElementById(`ans-${short}`).focus(); return; }
        if (!a.confidence) { err.textContent = "Rate your confidence before you commit."; err.hidden = false; return; }
        S.phase = "reveal"; save(); renderStage(); window.scrollTo(0, 0);
      };
    } else {
      document.querySelectorAll('input[name="self"]').forEach((r) => (r.onchange = () => { a.self = r.value; save(); }));
      document.getElementById("next").onclick = () => {
        if (!a.self) { const err = document.getElementById("stage-err"); err.textContent = "Rate how you did before moving on."; err.hidden = false; return; }
        S.stage += 1; S.phase = "answer"; save(); route(); window.scrollTo(0, 0);
      };
    }
  }

  function renderDone() {
    const c = caseById(S.caseId);
    setProgress(c, c.stages.length);
    const live = !!((CFG.flowUrl || "").trim() || (CFG.formSubmitId || "").trim());
    appEl.innerHTML = `
      <div class="case-head">
        <div class="eyebrow">Case ${esc(c.id)} complete</div>
        <h1>${esc(c.title)}</h1>
      </div>
      <div class="panel summary">
        ${c.stages.map((st, si) => {
          const a = S.stages[si] || {};
          return `<div class="sum-row"><span>${esc(st.label)}</span><span>Confidence ${esc(a.confidence)} / 5</span><span>${esc(SELF[a.self] || "")}</span></div>`;
        }).join("")}
      </div>
      <div class="actions">
        ${live ? `<button class="btn primary" id="send" ${S.sent ? "disabled" : ""}>${S.sent ? "Sent to educator" : "Send to my educator"}</button>` : ""}
        <button class="btn" id="download">Download my answers</button>
        <button class="btn ghost" id="again">Do another case</button>
      </div>
      <p class="status" id="send-status">${S.sent ? "Sent. Your educator will review it with you." : live ? "" : "Sending isn't set up on this page yet. Download your answers and give them to your educator."}</p>
      <p class="after">Review the concepts from this case on the <a href="${esc(CFG.hubPathwayUrl)}" target="_blank" rel="noopener">CTICU Core Pathway</a>. Hub cards used here: ${esc(c.hubCards)}</p>`;

    document.getElementById("download").onclick = () => {
      const blob = new Blob([csvHeader() + "\r\n" + csvRow(payload()) + "\r\n"], { type: "text/csv" });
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
      const d = payload();
      try {
        if ((CFG.flowUrl || "").trim()) {
          await sendToFlow(d);
        } else {
          await sendToFormSubmit(d, c);
        }
        S.sent = true; save();
        send.textContent = "Sent to educator";
        status.textContent = "Sent. Your educator will review it with you.";
      } catch (err) {
        send.disabled = false;
        status.textContent = "That didn't send. Download your answers and give them to your educator.";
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

  CASES = (window.CHECKIN_CASES && window.CHECKIN_CASES.cases) || [];
  if (CASES.length) renderStart();
  else appEl.innerHTML = `<p class="err">Couldn't load the cases. Check that cases.js is next to index.html, then refresh.</p>`;
})();
