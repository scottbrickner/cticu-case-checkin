/* Case B. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_ADD(
  {
    id: "B", title: "AVR: pacing, POAF, and arrest after sternotomy",
    concepts: "2 Determinants of cardiac output · 5 Epicardial pacing · 7 Post-op arrhythmias and arrest after cardiac surgery",
    hubCards: "AVR / Aortic Root Surgery Card; Epicardial Pacer Wire Routine Management; Symptomatic Bradyarrhythmia / Heart Block; POAF; VT / VF; Emergent Bedside Sternotomy. CALS interactive pathway (CT Surgery Education Hub).",
    stages: [
      { label: "Stage 1 · POD 0, hour 3",
        show: [
          "71-year-old woman, bioprosthetic AVR for severe aortic stenosis. Echo: concentric LVH, EF 60%. A and V wires.",
          "Pacer DDD at 80; thresholds tested on arrival. Underlying rhythm: sinus 58 with intermittent 2:1 AV block.",
          "Now: ventricular pacing spikes are intermittently not followed by a QRS. BP drops to 86/50 with those beats."
        ],
        items: [
          { id: "B1.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that need action.",
            options: [
              { t: "EF 60%" }, { t: "Concentric LVH" }, { t: "Pacer DDD at 80" },
              { t: "Underlying 2:1 AV block", c: true }, { t: "V spikes not followed by a QRS", c: true }, { t: "BP 86/50 with those beats", c: true }
            ],
            why: "She is pacing-dependent (2:1 block underneath), the pacer is intermittently not capturing, and it is costing her blood pressure." },
          { id: "B1.2", type: "dropdown", step: "prioritize",
            prompt: "Complete the statement.",
            parts: ["The monitor shows ", { o: ["ventricular failure to capture", "failure to sense", "oversensing", "normal pacing"], a: 0 }, ", most likely because ", { o: ["output is below the capture threshold or a connection is loose", "sensitivity is set too high", "the pacer is in the wrong mode"], a: 0 }, "."],
            why: "A spike without a QRS is failure to capture: too little output for the current threshold, or a poor connection." },
          { id: "B1.3", type: "multi", step: "act",
            prompt: "Which actions are appropriate now? Select all that apply.",
            options: [
              { t: "Check cable and wire connections", c: true },
              { t: "Increase ventricular output per policy and orders", c: true },
              { t: "Notify the provider", c: true },
              { t: "Have transcutaneous pacing ready as backup", c: true },
              { t: "Turn the pacer off to see her underlying rhythm", flag: "Pacing-dependent patient with 2:1 block and hypotension" },
              { t: "Switch to VVI to save battery" }
            ],
            why: "Fix capture fast and keep a backup ready. Turning off pacing in a pacing-dependent patient with hypotension is dangerous." },
          { id: "B1.4", type: "single", step: "analyze",
            prompt: "Why does this patient do better AV paced than V paced?",
            options: [
              { t: "AV pacing keeps atrial kick for a stiff, hypertrophied ventricle", c: true },
              { t: "AV pacing uses less battery" },
              { t: "AV pacing prevents atrial fibrillation" },
              { t: "AV pacing lowers afterload" }
            ],
            why: "A stiff LVH ventricle depends on atrial contraction to fill. Keeping AV synchrony protects stroke volume." }
        ] },
      { label: "Stage 2 · POD 1, 0300",
        show: [
          "Pacer in backup mode; intrinsic sinus rhythm 76.",
          "Sudden atrial fibrillation with rapid ventricular response, 148. BP 92/60 (MAP 70). Alert, reports palpitations, no chest pain.",
          "Last K 3.6, Mg 1.7."
        ],
        items: [
          { id: "B2.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that need action.",
            options: [
              { t: "AF with RVR, 148", c: true }, { t: "MAP 70" }, { t: "Alert" }, { t: "No chest pain" },
              { t: "K 3.6", c: true }, { t: "Mg 1.7", c: true }
            ],
            why: "New AF with a fast rate needs treatment, and low K and Mg feed it. The stability findings (MAP, mentation, no chest pain) tell you how fast to move." },
          { id: "B2.2", type: "matrix", step: "analyze",
            prompt: "Which pathway does each presentation point to?",
            cols: ["Unstable: synchronized cardioversion", "Stable: rate or rhythm control per provider"],
            rows: [
              { t: "AF 148 with hypotension and poor perfusion", a: 0 },
              { t: "AF 148 with new chest pain", a: 0 },
              { t: "AF 148 with new confusion", a: 0 },
              { t: "AF 148, MAP 70, alert, palpitations only", a: 1 }
            ],
            why: "Instability (hypotension with poor perfusion, ischemic chest pain, altered mentation) means cardioversion per protocol and orders. This patient is stable." },
          { id: "B2.3", type: "multi", step: "act",
            prompt: "Which actions are appropriate now? Select all that apply.",
            options: [
              { t: "12-lead ECG", c: true },
              { t: "Notify the provider", c: true },
              { t: "Replace K and Mg per protocol", c: true },
              { t: "Reassess stability frequently", c: true },
              { t: "Give adenosine to convert the AF" },
              { t: "Atrial overdrive pacing to convert the AF" }
            ],
            why: "Confirm, notify, correct electrolytes, watch for instability. Adenosine doesn't convert AF, and atrial overdrive pacing is used for flutter, not AF." },
          { id: "B2.4", type: "single", step: "analyze",
            prompt: "Why might this patient tolerate AF worse than most?",
            options: [
              { t: "Losing atrial kick in a stiff LVH ventricle, with less filling time at a fast rate", c: true },
              { t: "Bioprosthetic valves cause AF" },
              { t: "Her EF is low" },
              { t: "AF raises afterload" }
            ],
            why: "Her stiff ventricle relies on atrial kick, and a fast rate shortens filling time further. Her EF is preserved." }
        ] },
      { label: "Stage 3 · POD 1, 0345",
        show: [ "After AF treatment starts, the patient becomes unresponsive. Monitor: ventricular fibrillation. Arterial line waveform flat." ],
        items: [
          { id: "B3.1", type: "rank", step: "act",
            prompt: "Put the first actions in order (first at the top).",
            options: [
              { t: "Call for help and the arrest team" },
              { t: "Defibrillate: up to three sequential shocks" },
              { t: "Start compressions if no return of circulation" },
              { t: "Prepare for emergent resternotomy (team, sternotomy cart)" }
            ],
            why: "CALS (Cardiac Advanced Life Support, for arrest after cardiac surgery): shock early, up to three times, then compressions, with resternotomy prepared in parallel so the chest can be opened within about 5 minutes. Follow the unit CALS protocol." },
          { id: "B3.2", type: "single", step: "analyze",
            prompt: "How does CALS for VF differ from standard ACLS?",
            options: [
              { t: "Up to three shocks are given before starting compressions", c: true },
              { t: "Standard-dose epinephrine is given immediately", flag: "CALS avoids early standard-dose epinephrine unless the senior clinician directs it" },
              { t: "Compressions are never used after a sternotomy", flag: "Compressions are used if shocks fail" },
              { t: "Amiodarone is never used" }
            ],
            why: "CALS shocks first (up to three), avoids early standard-dose epinephrine unless directed, and adds emergent resternotomy." },
          { id: "B3.3", type: "multi", step: "act",
            prompt: "What is the nurse’s role while the team prepares to reopen the chest? Select all that apply.",
            options: [
              { t: "Bring the sternotomy and code carts", c: true },
              { t: "Clear the bedside", c: true },
              { t: "Call the surgical team", c: true },
              { t: "Record times", c: true },
              { t: "Remove the chest tubes", flag: "Not a nursing action in arrest" },
              { t: "Turn off all infusions", flag: "Stops pressors and sedation without an order" }
            ],
            why: "Prepare the space and the team, and keep the timeline. Surgical steps belong to the surgeon." }
        ] }
    ]
  }
);
