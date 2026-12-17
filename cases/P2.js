/* Practice set 2. Original single-best-answer items in the style of a knowledge exam (not AACN items).
   Weighting: Patient Management 2 · Resp Failure/ARDS 2 · Heart Failure 2 · Neuro 1 · Fluid and Electrolytes 1.
   Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_ADD(
  {
    id: "P2", kind: "practice", title: "Practice set 2 · AKAT-style",
    concepts: "8 single-answer questions: patient management, ARDS, heart failure, neuro, electrolytes",
    review: "Missed one? Each rationale names the idea to review. The matching ECCO lessons: Global Perspectives Parts 1 and 2, Pulmonary Parts 1 and 2, Cardiovascular Part 3, Neurologic Part 1, Renal Part 1.",
    stages: [
      { label: "Set 2 · 8 questions",
        show: [],
        items: [
          { id: "P2.1", type: "single", step: "act", akat: "Patient Management",
            prompt: "Which action is part of a ventilator bundle to prevent ventilator-associated events?",
            options: [
              { t: "Change the ventilator circuit every 48 hours" },
              { t: "Keep sedation deep (RASS −4) to prevent self-extubation" },
              { t: "Keep the head of the bed at 30–45°", c: true },
              { t: "Instill saline before every suction pass" }
            ],
            why: "Bundles include head of bed 30–45°, daily SAT and SBT, light sedation, oral care and early mobility. Circuits are changed only when soiled or broken. Deep sedation prolongs ventilation, and routine saline instillation isn’t recommended." },
          { id: "P2.2", type: "single", step: "recognize", akat: "Patient Management",
            prompt: "Which statement about hypoactive delirium is correct?",
            options: [
              { t: "It is the most common subtype and the one most often missed", c: true },
              { t: "Haloperidol is the first-line treatment" },
              { t: "A patient at RASS −1 is too sedated for a CAM-ICU" },
              { t: "It carries a better prognosis than hyperactive delirium" }
            ],
            why: "Hypoactive delirium looks like a quiet, sleepy patient, so it’s often missed, and it’s linked to worse outcomes. CAM-ICU can be done at RASS −3 and above. No drug has been shown to treat delirium; the work is finding causes and removing triggers." },
          { id: "P2.3", type: "single", step: "act", akat: "Respiratory Failure and ARDS",
            prompt: "Plateau pressure is 34 cm H₂O with a tidal volume of 6 mL/kg PBW. What is the usual next step?",
            options: [
              { t: "Increase the tidal volume to improve CO₂ clearance" },
              { t: "Raise PEEP by 5 cm H₂O" },
              { t: "Lower the respiratory rate" },
              { t: "Lower the tidal volume in 1 mL/kg steps, to as low as 4 mL/kg, to bring plateau to 30 or less", c: true }
            ],
            why: "The ARDSNet approach keeps plateau ≤ 30. If it’s higher, tidal volume comes down 1 mL/kg at a time to a minimum of 4 mL/kg PBW, accepting a higher PaCO₂. The rate is often raised to help with CO₂." },
          { id: "P2.4", type: "single", step: "analyze", akat: "Respiratory Failure and ARDS",
            prompt: "In ARDS, why does turning up the FiO₂ often do little for the PaO₂?",
            options: [
              { t: "Hemoglobin is already fully saturated" },
              { t: "Blood passes through collapsed or flooded alveoli that never meet the oxygen (shunt), so recruiting them with PEEP helps more", c: true },
              { t: "The main problem is dead space, which oxygen can’t fix" },
              { t: "High FiO₂ causes immediate oxygen toxicity" }
            ],
            why: "ARDS causes shunt: blood passes alveoli that are collapsed or full of fluid. Extra oxygen can’t reach those alveoli, so FiO₂ alone helps little. PEEP and prone positioning reopen alveoli and improve matching." },
          { id: "P2.5", type: "single", step: "evaluate", akat: "Heart Failure",
            prompt: "A patient with acute decompensated heart failure is on IV furosemide. Which is the best way to judge whether the diuresis is working?",
            options: [
              { t: "A single BNP level" },
              { t: "Blood pressure alone" },
              { t: "Daily weights, strict intake and output, and symptoms", c: true },
              { t: "Edema on exam alone" }
            ],
            why: "Daily weights (same scale, same time) and strict intake and output, read alongside breathing and congestion, track decongestion best. Check K, Mg and creatinine as diuresis goes on." },
          { id: "P2.6", type: "single", step: "act", akat: "Heart Failure",
            prompt: "A patient with HFrEF now has low output and a soft BP. Which home medication would the team most likely hold first?",
            options: [
              { t: "Carvedilol", c: true },
              { t: "Atorvastatin" },
              { t: "Apixaban" },
              { t: "Pantoprazole" }
            ],
            why: "Beta-blockers lower heart rate and contractility, which a low-output heart can’t spare. Guideline therapy is usually continued in heart failure unless there is low output or hypotension, and this is that exception." },
          { id: "P2.7", type: "single", step: "recognize", akat: "Neurologic Assessment",
            prompt: "What is the earliest sign of rising intracranial pressure?",
            options: [
              { t: "A change in level of consciousness", c: true },
              { t: "Cushing’s triad" },
              { t: "A fixed, dilated pupil" },
              { t: "Decerebrate posturing" }
            ],
            why: "Restlessness, confusion or new drowsiness comes first. Cushing’s triad (high BP with a wide pulse pressure, bradycardia, irregular breathing), a blown pupil and posturing are late signs of herniation." },
          { id: "P2.8", type: "single", step: "analyze", akat: "Fluid and Electrolytes",
            prompt: "Which lab picture fits SIADH?",
            options: [
              { t: "High serum sodium with dilute urine" },
              { t: "Low serum sodium, low serum osmolality, concentrated urine, and the patient looks euvolemic", c: true },
              { t: "Low serum sodium with dehydration and high urine output" },
              { t: "Low serum sodium with edema, crackles and JVD" }
            ],
            why: "SIADH retains water: low sodium and osmolality with urine that is too concentrated, in a patient who looks euvolemic. High sodium with dilute urine is diabetes insipidus. Low sodium with dehydration suggests cerebral salt wasting or volume loss. Low sodium with edema is dilutional, as in heart failure." }
        ] }
    ]
  }
);
