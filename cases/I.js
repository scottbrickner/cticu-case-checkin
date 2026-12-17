/* Case I. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern.
   Built Dec 2026 for AKAT retest support (Neurologic Assessment, Fluid and Electrolytes, Heart Failure, Patient Management). New-grad tier only.
   UNVERIFIED against Keck: stroke alert activation name and steps, sodium monitoring protocol. */
window.CHECKIN_ADD(
  {
    id: "I", title: "Heart failure, a quiet delirium, and a falling sodium",
    concepts: "Hypoactive delirium · CAM-ICU · Hyponatremia · GCS · Stroke recognition",
    review: "Review in ECCO: Global Perspectives Part 2 (delirium), Neurologic Part 1 (assessment, sodium and osmolality), Neurologic Part 2 (stroke), Renal Part 1 (fluid and electrolyte disorders), Cardiovascular Part 3 (heart failure).",
    through: [
      "79-year-old woman · direct admit from cardiology clinic with decompensated heart failure (HFrEF, EF 25%) · ICU day 3",
      "PMH: atrial fibrillation on apixaban, hypertension, mild hearing loss · lives alone, independent at baseline",
      "IV furosemide twice daily · 1.5 L fluid restriction · net −3.8 L since admission"
    ],
    stages: [
      { label: "Stage 1 · Day 3, 1000",
        show: [
          "Night-shift report: ‘quiet night, slept a lot.’ She lies still with her eyes closed, opens them to your voice, and drifts off mid-answer.",
          "RASS −1. Her hearing aids and glasses are in her bag. Lorazepam 0.5 mg given at 0200 for sleep; diphenhydramine PRN on the MAR.",
          "CAM-ICU: she misses 4 of 10 letters, and answers ‘yes’ to ‘Will a stone float on water?’",
          "HR 84 AF · BP 108/62 · SpO₂ 95% on 2 L · T 36.8 °C."
        ],
        items: [
          { id: "I1.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that point to delirium rather than a quiet, sleepy patient.",
            options: [
              { t: "Drifts off mid-answer", c: true }, { t: "Misses 4 of 10 letters", c: true },
              { t: "Says a stone will float", c: true }, { t: "Slept a lot overnight" },
              { t: "HR 84 AF" }, { t: "SpO₂ 95% on 2 L" }, { t: "T 36.8 °C" }
            ],
            why: "CAM-ICU is positive with an acute change or fluctuation (she was independent at home), inattention (4 misses on the letters test), and either disorganized thinking (the stone question) or an altered level of consciousness (RASS not 0). She has all of them. A quiet patient who ‘slept a lot’ is the classic miss: hypoactive delirium is the most common subtype and the one most often overlooked." },
          { id: "I1.2", type: "multi", step: "act",
            prompt: "She has hypoactive delirium. What belongs in your plan? Select all that apply.",
            options: [
              { t: "Tell the provider, document the positive CAM-ICU, and ask for a medication review", c: true },
              { t: "Put in her hearing aids and glasses", c: true },
              { t: "Get her up to the chair and keep a day–night routine", c: true },
              { t: "Ask to stop the PRN lorazepam and diphenhydramine", c: true },
              { t: "Check labs for a cause, including sodium and glucose", c: true },
              { t: "Let her sleep today since she had a rough night" },
              { t: "Ask for haloperidol to treat the delirium" }
            ],
            why: "Treat delirium by finding causes and removing triggers. Benzodiazepines and anticholinergics like diphenhydramine are strong risk factors in older adults. Hearing aids, glasses, mobility, daytime light and night-time sleep all help. Antipsychotics haven’t been shown to shorten delirium and do nothing for the hypoactive type. Letting her sleep all day deepens the problem." }
        ] },
      { label: "Stage 2 · Day 3, 1600",
        show: [
          "Labs: Na 125 (132 on admission) · K 3.9 · glucose 140 · serum osmolality 262.",
          "Weight down 3.5 kg, but still 2+ leg edema, crackles at the bases and JVD.",
          "More confused than this morning. Headache and nausea; no vomiting, no seizure."
        ],
        keep: ["Day 3, 1600: Na 125 (admit 132) · osm 262 · edema, crackles, JVD · headache, nausea"],
        items: [
          { id: "I2.1", type: "dropdown", step: "analyze",
            prompt: "Complete the statement.",
            parts: ["This is ", { o: ["hypervolemic (dilutional)", "hypovolemic", "euvolemic"], a: 0 }, " hyponatremia, and her symptoms are ", { o: ["moderate", "absent", "severe"], a: 0 }, "."],
            why: "Low sodium with low osmolality, plus edema, crackles and JVD, is dilutional hyponatremia from heart failure: too much water for the sodium she has. Nausea, headache and new confusion are moderate symptoms. Vomiting, seizures, coma or respiratory distress would be severe and change the treatment urgently." },
          { id: "I2.2", type: "single", step: "evaluate",
            prompt: "The provider orders sodium checks every 4 hours. Which limit are you watching for?",
            options: [
              { t: "A rise of no more than about 8 mEq/L in 24 hours; call if it’s climbing faster", c: true },
              { t: "Get her to 135 by tonight", flag: "Overcorrection risks osmotic demyelination" },
              { t: "A rise of 20 mEq/L in 24 hours is fine while she has symptoms", flag: "Overcorrection risks osmotic demyelination" },
              { t: "No limit, since faster correction clears confusion sooner" }
            ],
            why: "Her hyponatremia has developed over days, so the brain has adapted. Correcting too fast risks osmotic demyelination, which can be devastating. Keep the rise to about 8–10 mEq/L in 24 hours, at the lower end for high-risk patients (low K, malnutrition, alcohol use, liver disease). Big diuresis can raise sodium faster than planned, so watch urine output alongside the numbers. Follow Keck’s orders and protocol for the exact limits (not verified here)." }
        ] },
      { label: "Stage 3 · Day 4, 0400",
        show: [
          "Na 127. Harder to wake: opens her eyes to your voice, asks ‘where am I, what day is it,’ follows commands with her right hand.",
          "New: her left arm drifts down within 5 seconds, and the left side of her face droops. She was last seen at her (already confused) baseline at 0200, during vitals.",
          "BP 168/94 · HR 96 AF · glucose 128 · SpO₂ 95%."
        ],
        items: [
          { id: "I3.1", type: "dropdown", step: "recognize",
            prompt: "Score her Glasgow Coma Scale.",
            parts: ["Eyes ", { o: ["2", "3", "4"], a: 1 }, " · Verbal ", { o: ["3", "4", "5"], a: 1 }, " · Motor ", { o: ["5", "6"], a: 1 }, " · Total ", { o: ["11", "12", "13", "14"], a: 2 }],
            why: "Eyes open to voice = 3. Confused conversation = 4 (talks in sentences but is disoriented). Obeys commands = 6, scored on the best side. Total 13. The GCS barely moved, yet the focal deficit is new, which is why a GCS alone is never a full neuro exam." },
          { id: "I3.2", type: "single", step: "act",
            prompt: "What do you do now?",
            options: [
              { t: "Activate the stroke alert now, with last known well 0200 and the glucose already checked", c: true },
              { t: "It fits her delirium; reassess at 0600", flag: "Focal deficits are never explained by delirium" },
              { t: "Ask to correct the sodium faster to clear her confusion", flag: "Overcorrection risk, and the deficit is focal" },
              { t: "Hold the apixaban and recheck in the morning" }
            ],
            why: "New arm drift and facial droop are a stroke until proven otherwise, even in a delirious patient and even on anticoagulation (AF still carries risk, and bleeding is also possible). Last known well is the last time she was seen at baseline, 0200, not when you found her. Glucose rules out a common mimic. Her apixaban affects treatment choices, so have the last dose time ready. Follow Keck’s in-house stroke alert process (activation details not verified here)." }
        ] }
    ]
  }
);
