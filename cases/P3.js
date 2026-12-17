/* Practice set 3. Original single-best-answer items in the style of a knowledge exam (not AACN items).
   Weighting: Patient Management 2 · Resp Failure/ARDS 2 · Heart Failure 1 · Neuro 2 · Fluid and Electrolytes 1.
   Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_ADD(
  {
    id: "P3", kind: "practice", title: "Practice set 3 · AKAT-style",
    concepts: "8 single-answer questions: patient management, ARDS, heart failure, neuro, electrolytes",
    review: "Missed one? Each rationale names the idea to review. The matching ECCO lessons: Global Perspectives Parts 1 and 2, Pulmonary Parts 1 and 2, Cardiovascular Part 3, Neurologic Parts 1 and 2, Renal Part 1.",
    stages: [
      { label: "Set 3 · 8 questions",
        show: [],
        items: [
          { id: "P3.1", type: "single", step: "evaluate", akat: "Patient Management",
            prompt: "Which finding is a reason to hold a planned mobility session?",
            options: [
              { t: "A positive CAM-ICU this morning" },
              { t: "An endotracheal tube in place" },
              { t: "Norepinephrine increased twice in the last 2 hours", c: true },
              { t: "FiO₂ 0.40 and PEEP 8, stable" }
            ],
            why: "A rising vasopressor need means the patient is unstable right now. A tube, modest vent settings and delirium aren’t reasons to skip mobility, and moving helps delirium." },
          { id: "P3.2", type: "single", step: "act", akat: "Patient Management",
            prompt: "You’re taking a ventilated patient on norepinephrine to CT. What matters most before you leave?",
            options: [
              { t: "Pause the norepinephrine during the move so the lines don’t tangle" },
              { t: "Transport monitor, enough drip volume, emergency airway equipment, and a qualified RN and RT going along", c: true },
              { t: "Disconnect the arterial line to simplify the move" },
              { t: "Deepen sedation to RASS −5 for the trip" }
            ],
            why: "Safe transport means the same monitoring and support as at the bedside: continuous monitoring (including the arterial line), enough infusion volume, airway and emergency equipment, and trained staff. Never pause a vasopressor for convenience." },
          { id: "P3.3", type: "single", step: "analyze", akat: "Respiratory Failure and ARDS",
            prompt: "ABG on 2 L nasal cannula: 7.24 / PaCO₂ 68 / PaO₂ 70 / HCO₃ 28. What does it show?",
            options: [
              { t: "Acute hypercapnic (type 2) respiratory failure", c: true },
              { t: "Acute hypoxemic (type 1) respiratory failure" },
              { t: "Metabolic acidosis" },
              { t: "A fully compensated chronic respiratory acidosis" }
            ],
            why: "pH below 7.35 with a high PaCO₂ is respiratory acidosis. The pH is still low, so it isn’t fully compensated: this is acute (or acute-on-chronic) hypercapnic failure. PaO₂ 70 on 2 L isn’t the main problem." },
          { id: "P3.4", type: "single", step: "evaluate", akat: "Respiratory Failure and ARDS",
            prompt: "During prone positioning, which is a priority nursing assessment?",
            options: [
              { t: "Hold all enteral feeds for the whole prone session" },
              { t: "Turn the patient supine for 30 minutes every 2 hours" },
              { t: "Expect the SpO₂ to fall and don’t act on it" },
              { t: "Pressure points on the face, chest and knees, and ETT position after every turn", c: true }
            ],
            why: "The main prone complications are pressure injuries (face, chest, knees, genitals), ETT displacement or kinking, and line dislodgement. Check tube position and breath sounds after every turn. Feeds can often continue per protocol, and sessions run 16 hours or more." },
          { id: "P3.5", type: "single", step: "act", akat: "Heart Failure",
            prompt: "What is an important nursing consideration with milrinone?",
            options: [
              { t: "It is a strong vasoconstrictor used to raise MAP" },
              { t: "It is safe to give boluses whenever the BP drops" },
              { t: "It causes vasodilation and hypotension, and builds up when kidney function is poor", c: true },
              { t: "It reliably slows the heart rate" }
            ],
            why: "Milrinone is an inodilator: it raises contractility and dilates vessels, so hypotension is common. It’s cleared by the kidneys, so doses are cut in kidney dysfunction. It can also cause arrhythmias." },
          { id: "P3.6", type: "single", step: "analyze", akat: "Neurologic Assessment",
            prompt: "Which feature points to delirium rather than dementia?",
            options: [
              { t: "Acute onset with fluctuating attention", c: true },
              { t: "Gradual decline over months" },
              { t: "Attention preserved in the early stage" },
              { t: "An irreversible course" }
            ],
            why: "Delirium comes on over hours to days and fluctuates, with inattention as its core feature. Dementia develops slowly with attention intact early. Patients with dementia are at high risk of delirium on top of it." },
          { id: "P3.7", type: "single", step: "recognize", akat: "Neurologic Assessment",
            prompt: "A patient wakes at 0600 with new right-sided weakness. She was last seen normal at 2300. What is her last known well time?",
            options: [
              { t: "0600, when the weakness was found" },
              { t: "2300", c: true },
              { t: "The time of her CT scan" },
              { t: "The time the stroke alert was called" }
            ],
            why: "Last known well is the last time she was seen at her baseline, not when the deficit was found. It drives treatment windows, so record it exactly." },
          { id: "P3.8", type: "single", step: "recognize", akat: "Fluid and Electrolytes",
            prompt: "Which finding suggests hypocalcemia?",
            options: [
              { t: "Peaked T waves" },
              { t: "Polyuria and constipation" },
              { t: "Tingling around the mouth and a positive Chvostek or Trousseau sign", c: true },
              { t: "Absent deep tendon reflexes" }
            ],
            why: "Low calcium makes nerves and muscles irritable: tingling around the mouth and fingers, cramps, Chvostek and Trousseau signs, and a prolonged QT. It’s common after massive transfusion (citrate). Peaked T waves suggest high K; absent reflexes suggest high Mg." }
        ] }
    ]
  }
);
