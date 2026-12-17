/* Case A. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_ADD(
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
  }
);
