/* CTICU Case Check-In: objective, auto-scored unfolding cases.
   Item types (NGN-style): highlight, matrix, dropdown, single, multi, rank.
   Steps: recognize, analyze, prioritize, act, evaluate.
   Scoring: highlight/multi = +1 per correct pick, -1 per wrong pick, floor 0;
   matrix/dropdown = 1 per row/blank; single = 0/1; rank = 1 per item in the
   right position. Options with `flag` record a red flag when chosen.
   Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_CASES = {
  version: 2,
  cases: [
  {
    id: "A", title: "Routine CABG: the first six hours",
    concepts: "1 CPB and its aftermath · 2 Determinants of cardiac output · 6 Vasoactive pharmacology · 8 Respiratory care and early extubation",
    hubCards: "Cardiopulmonary Bypass (CPB); Vasoplegia Post-CPB; Cardiac Output and Cardiac Index; SVR / PVR; Inotropes vs. Pressors vs. Inodilators; Atelectasis / Mucus Plugging; CABG Surgery Card",
    stages: [
      { label: "Stage 1 · ICU arrival (hour 0)",
        show: [
          "64-year-old man, CABG ×3 (LIMA–LAD, SVG–OM, SVG–PDA), on pump. CPB 98 min, cross-clamp 72 min. Pre-op EF 50%.",
          "Arrives intubated on propofol 20 mcg/kg/min and norepinephrine 4 mcg/min. A and V wires in place, pacer off.",
          "Temp 35.6 °C · HR 88 sinus · BP 104/58 (MAP 72) · CVP 9 · CI 2.4 · SvO₂ 68%.",
          "Chest tube output 80 mL first hour. Hgb 9.6 · K 4.1 · Mg 1.6 · glucose 168."
        ],
        items: [
          { id: "A1.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that are outside the usual post-op target and need action now.",
            options: [
              { t: "Temp 35.6 °C", c: true }, { t: "HR 88 sinus" }, { t: "MAP 72" }, { t: "CVP 9" },
              { t: "CI 2.4" }, { t: "SvO₂ 68%" }, { t: "Chest tube 80 mL first hour" }, { t: "Hgb 9.6" },
              { t: "Mg 1.6", c: true }, { t: "Glucose 168" }
            ],
            why: "Hypothermia needs controlled rewarming: it drives coagulopathy, arrhythmia and high SVR. Mg below the post-op target (≥ 2.0) is replaced per protocol, with K. The rest sit within usual post-op targets but still get trended." },
          { id: "A1.2", type: "matrix", step: "analyze",
            prompt: "For each finding, is it an expected effect of bypass in the next 6 hours, or something to investigate?",
            cols: ["Expected after bypass", "Investigate now"],
            rows: [
              { t: "BP and SVR fall as the patient rewarms", a: 0 },
              { t: "Glucose runs high", a: 0 },
              { t: "K and Mg drift low", a: 0 },
              { t: "Chest tube output of 300 mL in one hour", a: 1 },
              { t: "New weakness on one side once sedation is lightened", a: 1 },
              { t: "Mild coagulopathy on arrival labs", a: 0 }
            ],
            why: "Bypass causes inflammation and vasodilation, a stress glucose rise, electrolyte shifts and mild coagulopathy. Heavy chest tube output and a new focal deficit are not routine: they point to bleeding and stroke." },
          { id: "A1.3", type: "single", step: "act",
            prompt: "Mg is 1.6 mg/dL. What do you do?",
            options: [
              { t: "Replace Mg per the electrolyte protocol and recheck", c: true },
              { t: "Wait for morning labs" },
              { t: "Give potassium instead; Mg will follow" },
              { t: "Nothing: Mg only matters if the patient is in AF", flag: "Ignores low Mg after bypass, a set-up for arrhythmia" }
            ],
            why: "Low Mg after bypass raises the risk of atrial and ventricular arrhythmias. Replace per protocol now, with K, and recheck." }
        ] },
      { label: "Stage 2 · Hour 2, after rewarming",
        show: [
          "Temp 36.9 °C · HR 96 sinus · BP 82/44 (MAP 56) · CVP 8 · PAD 13 · CI 3.1 · SVR 620 · SvO₂ 72%.",
          "Norepinephrine now 8 mcg/min (was 4). Chest tube 40 mL/hr, steady. Urine 60 mL/hr."
        ],
        items: [
          { id: "A2.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that explain the problem.",
            options: [
              { t: "Temp 36.9 °C" }, { t: "HR 96 sinus" }, { t: "MAP 56", c: true }, { t: "CVP 8" }, { t: "PAD 13" },
              { t: "CI 3.1" }, { t: "SVR 620", c: true }, { t: "SvO₂ 72%" }, { t: "Norepinephrine doubled to 8 mcg/min", c: true },
              { t: "Chest tube 40 mL/hr, steady" }, { t: "Urine 60 mL/hr" }
            ],
            why: "Low MAP with a low SVR and a rising pressor requirement is the problem. Filling pressures, CI, SvO₂, output and urine are reassuring." },
          { id: "A2.2", type: "matrix", step: "analyze",
            prompt: "Given these numbers, how likely is each cause?",
            cols: ["Likely", "Unlikely"],
            rows: [
              { t: "Vasoplegia (vasodilatory shock after bypass)", a: 0 },
              { t: "Hypovolemia from bleeding", a: 1 },
              { t: "Tamponade", a: 1 },
              { t: "Pump failure", a: 1 }
            ],
            why: "Normal filling, a high-normal CI and steady output rule against bleeding and tamponade; a CI of 3.1 rules against pump failure. Low SVR with good flow is vasoplegia, worsened by rewarming." },
          { id: "A2.3", type: "dropdown", step: "prioritize",
            prompt: "Complete the statement.",
            parts: ["The patient is most likely experiencing ", { o: ["vasoplegia", "hypovolemia", "tamponade", "cardiogenic shock"], a: 0 }, ", shown by ", { o: ["a low SVR with a high-normal CI", "low CVP and PAD", "rising CVP with a falling CI", "a low CI with a high SVR"], a: 0 }, "."],
            why: "Vasoplegia: tone is the problem, not volume or contractility." },
          { id: "A2.4", type: "single", step: "act",
            prompt: "Within your orders, what is your first action?",
            options: [
              { t: "Titrate norepinephrine toward the MAP goal and reassess after each change", c: true },
              { t: "Give a 1 L crystalloid bolus" },
              { t: "Start an inotrope", flag: "Inotrope for a vasodilatory picture with CI already adequate" },
              { t: "Hold the norepinephrine until rewarming is complete", flag: "Lets MAP 56 stand" }
            ],
            why: "The fix is tone: titrate the vasopressor within order parameters. Filling is adequate, so a large bolus isn't first. CI is already 3.1, so an inotrope adds tachycardia without fixing the problem." },
          { id: "A2.5", type: "multi", step: "evaluate",
            prompt: "Which of these should prompt you to call the provider? Select all that apply.",
            options: [
              { t: "Norepinephrine nearing the ordered maximum", c: true },
              { t: "MAP stays below goal despite titration", c: true },
              { t: "Lactate rising on the repeat", c: true },
              { t: "CI 3.1" },
              { t: "Urine 60 mL/hr" }
            ],
            why: "Call when the dose approaches the ordered limit, the goal isn't met, or perfusion markers worsen. The provider may add vasopressin or other agents." }
        ] },
      { label: "Stage 3 · Hour 5, weaning",
        show: [
          "Norepinephrine 2 mcg/min, MAP 74. Propofol off; RASS 0, follows commands, strong grip.",
          "Pressure-support trial: RR 16, Vt 480 mL. ABG 7.38 / 41 / PaO₂ 110 on FiO₂ 40%. Temp 37.1 °C. Chest tube 30 mL/hr."
        ],
        items: [
          { id: "A3.1", type: "multi", step: "evaluate",
            prompt: "Which of these would make you pause extubation? Select all that apply.",
            options: [
              { t: "Chest tube output rises to 150 mL/hr", c: true },
              { t: "Norepinephrine back up to 10 mcg/min", c: true },
              { t: "Temp 35.4 °C", c: true },
              { t: "Can't follow commands", c: true },
              { t: "Incisional pain controlled with a PRN" },
              { t: "PaCO₂ 41" }
            ],
            why: "Extubate when hemodynamics are stable on low support, bleeding is controlled, the patient is normothermic and awake, and gas exchange is adequate. Controlled pain and a normal PaCO₂ aren't reasons to wait." },
          { id: "A3.2", type: "single", step: "act",
            prompt: "After extubation, what best prevents the most common respiratory complication?",
            options: [
              { t: "Pain control plus incentive spirometry, cough and early mobility", c: true },
              { t: "Keep the patient flat to protect the sternum" },
              { t: "A fluid bolus to thin secretions" },
              { t: "Hold all opioids so the patient stays alert", flag: "Uncontrolled pain limits cough and deep breathing" }
            ],
            why: "Atelectasis is the most common problem. Pain limits cough and incentive spirometry, so pain control is a respiratory intervention." }
        ] }
    ]
  },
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
  },
  {
    id: "C", title: "Aortic arch repair: BP limits, kidneys, and neuro",
    concepts: "1 CPB and its aftermath (including circulatory arrest) · 9 Renal, electrolytes and glucose · 10 Procedure-specific care",
    hubCards: "Aortic Ascending / Arch Surgery Card; Deep Hypothermic Circulatory Arrest (DHCA); AKI / Oliguria; Hyperkalemia; Hyperglycemia / Insulin Management; Acute Stroke Recognition and Response; NIH Stroke Scale; Spinal Cord Ischemia.",
    stages: [
      { label: "Stage 1 · ICU arrival",
        show: [
          "58-year-old man, ascending aorta and hemiarch replacement for acute type A dissection. Circulatory arrest 22 min; CPB 190 min. Residual distal dissection on the pre-op CT.",
          "Surgeon’s order: SBP goal ≤ 120. Arrives on nicardipine and propofol.",
          "Temp 34.8 °C · HR 92 sinus · BP 128/70 · CVP 10 · CI 2.6.",
          "K 5.4 · glucose 240 on insulin infusion · lactate 4.2. Pupils equal and reactive."
        ],
        items: [
          { id: "C1.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that need action now.",
            options: [
              { t: "Temp 34.8 °C", c: true }, { t: "HR 92 sinus" }, { t: "BP 128/70", c: true }, { t: "CVP 10" }, { t: "CI 2.6" },
              { t: "K 5.4", c: true }, { t: "Glucose 240", c: true }, { t: "Lactate 4.2", c: true }, { t: "Pupils equal and reactive" }
            ],
            why: "SBP is above the ordered ceiling, he is cold, K and glucose are high, and lactate shows a perfusion debt. HR, CVP, CI and pupils are acceptable." },
          { id: "C1.2", type: "dropdown", step: "analyze",
            prompt: "Complete the statement.",
            parts: ["After this repair the BP goal is a ", { o: ["ceiling", "floor"], a: 0 }, ", because ", { o: ["fresh aortic suture lines and a residual dissection can bleed or extend", "the grafts need high perfusion pressure", "the patient has LVH"], a: 0 }, "."],
            why: "High pressure stresses the suture lines and the residual false lumen. Bypass patients usually have a MAP floor; aortic patients have a ceiling." },
          { id: "C1.3", type: "single", step: "act",
            prompt: "K is 5.4. What do you do?",
            options: [
              { t: "Hold potassium replacement, trend K and watch the ECG", c: true },
              { t: "Replace potassium per protocol", flag: "Gives potassium with K 5.4" },
              { t: "Give an insulin bolus now" },
              { t: "No action; it will correct with urine output" }
            ],
            why: "Cardioplegia, hemolysis and acidosis raise K after a long pump run. Stop K sources, trend it and watch the ECG; treatment is per orders." },
          { id: "C1.4", type: "multi", step: "act",
            prompt: "What do the long pump run and circulatory arrest add to your first hour? Select all that apply.",
            options: [
              { t: "Neuro checks as soon as sedation allows", c: true },
              { t: "Pulse, limb and abdominal checks for malperfusion", c: true },
              { t: "Slow, controlled rewarming", c: true },
              { t: "Close watch on bleeding and coags", c: true },
              { t: "Let SBP run 140–150 to protect brain perfusion", flag: "Breaks the ordered BP ceiling after aortic repair" },
              { t: "Rewarm as fast as possible to 37 °C" }
            ],
            why: "Arch patients carry higher stroke, malperfusion and bleeding risk. Rewarm in a controlled way; rapid rewarming worsens vasodilation and can overshoot." }
        ] },
      { label: "Stage 2 · Hour 4",
        show: [
          "Urine 15, 10, 12 mL/hr over three hours. Creatinine 1.6 (baseline 0.9). K 5.9.",
          "MAP 80 · CVP 10 · CI 2.5. Left foot cooler than the right, with a weaker pulse. Abdomen soft."
        ],
        items: [
          { id: "C2.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that need action.",
            options: [
              { t: "Urine 10–15 mL/hr × 3 h", c: true }, { t: "Creatinine 1.6 (baseline 0.9)", c: true }, { t: "K 5.9", c: true },
              { t: "MAP 80" }, { t: "CVP 10" }, { t: "CI 2.5" }, { t: "Left foot cooler, weaker pulse", c: true }, { t: "Abdomen soft" }
            ],
            why: "Oliguria with rising creatinine and K, plus a new limb perfusion change. Hemodynamics are adequate." },
          { id: "C2.2", type: "matrix", step: "analyze",
            prompt: "How do you rate each possible cause of the low urine output?",
            cols: ["Check or consider now", "Less likely with these data"],
            rows: [
              { t: "Foley obstruction", a: 0 },
              { t: "Renal malperfusion from the residual dissection", a: 0 },
              { t: "Acute kidney injury from the long pump run and circulatory arrest", a: 0 },
              { t: "Hypovolemia", a: 1 }
            ],
            why: "Always check the Foley first. With CVP 10 and CI 2.5, hypovolemia is less likely. The cool left foot raises malperfusion; the long pump run raises AKI." },
          { id: "C2.3", type: "multi", step: "act",
            prompt: "Which actions are appropriate now? Select all that apply.",
            options: [
              { t: "Check Foley patency", c: true },
              { t: "Notify the provider with the urine trend and the limb finding", c: true },
              { t: "12-lead ECG for K 5.9", c: true },
              { t: "Stop potassium sources", c: true },
              { t: "Give a 2 L fluid bolus" },
              { t: "Start a potassium infusion", flag: "Gives potassium with K 5.9 and oliguria" }
            ],
            why: "Rule out obstruction, escalate the trend and the new pulse deficit together (SBAR), and protect against hyperkalemia." },
          { id: "C2.4", type: "single", step: "analyze",
            prompt: "Which finding most points to malperfusion rather than kidney injury alone?",
            options: [
              { t: "The cooler left foot with a weaker pulse", c: true },
              { t: "Creatinine 1.6" }, { t: "K 5.9" }, { t: "CVP 10" }
            ],
            why: "A new one-sided limb change suggests the residual dissection is compromising flow, which may be affecting the kidneys too." }
        ] },
      { label: "Stage 3 · Hour 8",
        show: [ "Sedation lightened. Opens eyes to voice, moves the right arm and leg on command, does not move the left arm or leg." ],
        items: [
          { id: "C3.1", type: "single", step: "prioritize",
            prompt: "What is the most likely explanation?",
            options: [
              { t: "Stroke", c: true }, { t: "Spinal cord ischemia" }, { t: "Residual sedation" }, { t: "Peripheral nerve injury" }
            ],
            why: "One-sided arm-and-leg weakness after arch surgery is a stroke until proven otherwise." },
          { id: "C3.2", type: "multi", step: "act",
            prompt: "What do you do right now? Select all that apply.",
            options: [
              { t: "Full neuro exam and NIHSS", c: true },
              { t: "Establish last known well", c: true },
              { t: "Notify the ICU team or attending now for stroke activation per unit practice", c: true },
              { t: "Keep BP within the ordered range", c: true },
              { t: "Check glucose", c: true },
              { t: "Recheck at the next scheduled neuro check", flag: "Delays escalation of a new deficit" },
              { t: "Raise BP above the ordered ceiling", flag: "Breaks the ordered BP ceiling after aortic repair" }
            ],
            why: "Time matters: exam, last known well, and escalate immediately. Keep BP within orders and rule out hypoglycemia." },
          { id: "C3.3", type: "single", step: "analyze",
            prompt: "What would spinal cord ischemia look like instead?",
            options: [
              { t: "Weakness in both legs, with the arms spared", c: true },
              { t: "Weakness in one arm only" },
              { t: "Facial droop" },
              { t: "Weakness on one side, arm and leg" }
            ],
            why: "The spinal cord serves both legs below the level of injury, so ischemia shows as paraparesis with the arms spared." }
        ] }
    ]
  }
  ]
};
