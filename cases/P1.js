/* Practice set 1. Original single-best-answer items in the style of a knowledge exam (not AACN items).
   Weighting: Patient Management 2 · Resp Failure/ARDS 2 · Heart Failure 1 · Neuro 1 · Fluid and Electrolytes 2.
   Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_ADD(
  {
    id: "P1", kind: "practice", title: "Practice set 1 · AKAT-style",
    concepts: "8 single-answer questions: patient management, ARDS, heart failure, neuro, electrolytes",
    review: "Missed one? Each rationale names the idea to review. The matching ECCO lessons: Global Perspectives Part 2, Pulmonary Part 1, Cardiovascular Part 3, Neurologic Part 1, Renal Part 1.",
    stages: [
      { label: "Set 1 · 8 questions",
        show: [],
        items: [
          { id: "P1.1", type: "single", step: "act", akat: "Patient Management",
            prompt: "Which patient is the best candidate for a spontaneous awakening trial this morning?",
            options: [
              { t: "On cisatracurium for severe ARDS" },
              { t: "On propofol, RASS −2, FiO₂ 0.40, no seizures or withdrawal", c: true },
              { t: "On a lorazepam infusion for alcohol withdrawal, with active tremor" },
              { t: "On propofol for an ICP of 24 that is being treated" }
            ],
            why: "The SAT safety screen excludes paralytics, active seizures or alcohol withdrawal, escalating sedation for agitation, raised ICP and active myocardial ischemia. The patient on propofol at RASS −2 with modest vent needs passes the screen." },
          { id: "P1.2", type: "single", step: "prioritize", akat: "Patient Management",
            prompt: "A ventilated patient is tense, grimacing and fighting the vent during turns. RASS 0, CPOT 5. What is the best first action?",
            options: [
              { t: "Increase the propofol" },
              { t: "Document it as a normal response to turning" },
              { t: "Give the ordered analgesic and reassess", c: true },
              { t: "Give a dexmedetomidine bolus" }
            ],
            why: "Analgesia first. CPOT ≥ 3 suggests pain. Treat pain before adding sedation, then reassess. Dexmedetomidine isn’t given as a bolus in the ICU because of bradycardia and hypotension." },
          { id: "P1.3", type: "single", step: "analyze", akat: "Respiratory Failure and ARDS",
            prompt: "Which finding is required by the Berlin definition of ARDS?",
            options: [
              { t: "Bilateral opacities on imaging not fully explained by effusion, collapse or nodules", c: true },
              { t: "Pulmonary artery wedge pressure above 18 mm Hg" },
              { t: "Onset within 30 days of the insult" },
              { t: "A P/F ratio below 100" }
            ],
            why: "Berlin: onset within 1 week, bilateral opacities, edema not fully explained by heart failure or fluid overload, and a P/F ≤ 300 on PEEP ≥ 5. A wedge pressure isn’t required. A P/F ≤ 100 is the severe category, not the cutoff for ARDS." },
          { id: "P1.4", type: "single", step: "act", akat: "Respiratory Failure and ARDS",
            prompt: "A woman is 160 cm tall and weighs 95 kg. Her predicted body weight is 52 kg. What is a lung-protective starting tidal volume?",
            options: [
              { t: "about 420 mL" },
              { t: "about 570 mL" },
              { t: "about 760 mL" },
              { t: "about 310 mL", c: true }
            ],
            why: "6 mL/kg × 52 kg PBW ≈ 310 mL. Tidal volume is set from predicted body weight (height and sex), never actual weight." },
          { id: "P1.5", type: "single", step: "recognize", akat: "Heart Failure",
            prompt: "Which presentation best fits a ‘cold and wet’ heart failure profile?",
            options: [
              { t: "Warm extremities, crackles, orthopnea, normal mentation" },
              { t: "Cool extremities, narrow pulse pressure, crackles, rising creatinine", c: true },
              { t: "Warm extremities, clear lungs, no edema" },
              { t: "Cool extremities, clear lungs, flat neck veins" }
            ],
            why: "‘Cold’ means poor perfusion (cool skin, narrow pulse pressure, worsening kidney function, confusion). ‘Wet’ means congestion (crackles, orthopnea, edema, JVD). Cold and wet often needs an inotrope as well as diuresis." },
          { id: "P1.6", type: "single", step: "recognize", akat: "Neurologic Assessment",
            prompt: "A patient opens his eyes only to pain, makes incomprehensible sounds and withdraws from pain. What is his GCS?",
            options: [
              { t: "6" },
              { t: "7" },
              { t: "8", c: true },
              { t: "9" }
            ],
            why: "Eyes to pain = 2, incomprehensible sounds = 2, withdraws from pain = 4. Total 8. A GCS of 8 or less is the usual flag that airway protection may be at risk." },
          { id: "P1.7", type: "single", step: "analyze", akat: "Fluid and Electrolytes",
            prompt: "Which electrolyte problem is most closely linked to torsades de pointes?",
            options: [
              { t: "Hypomagnesemia", c: true },
              { t: "Hypercalcemia" },
              { t: "Hypernatremia" },
              { t: "Hyperphosphatemia" }
            ],
            why: "Low magnesium (often with low potassium) prolongs the QT interval and sets up torsades. IV magnesium is the first-line treatment for torsades." },
          { id: "P1.8", type: "single", step: "act", akat: "Fluid and Electrolytes",
            prompt: "K is 6.8 with peaked T waves. Which drug acts first to protect the heart?",
            options: [
              { t: "Regular insulin with dextrose" },
              { t: "Sodium bicarbonate" },
              { t: "A potassium binder" },
              { t: "IV calcium (gluconate or chloride)", c: true }
            ],
            why: "Calcium stabilizes the cardiac membrane within minutes but doesn’t lower K. Insulin with dextrose (and sometimes albuterol) shifts K into cells. Binders, diuretics or dialysis remove it from the body." }
        ] }
    ]
  }
);
