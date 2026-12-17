/* Case H. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern.
   Built Dec 2026 for AKAT retest support (Patient Management, Heart Failure, Fluid and Electrolytes). New-grad tier only.
   Grounded in ANE B11-101 (Anesthesia to ICU Team Handoff).
   UNVERIFIED against Keck: post-cardiac-surgery K/Mg targets, mobility with an inotrope running. */
window.CHECKIN_ADD(
  {
    id: "H", title: "Low-EF CABG: arrival to day one",
    concepts: "OR-to-ICU handoff · Pain vs agitation · Low cardiac output · Diuresis, K and Mg · Early mobility",
    review: "Review in ECCO: Global Perspectives Part 2 (pain, agitation and delirium; organizing care; post-anesthesia recovery), Cardiovascular Part 3 (heart failure), Cardiovascular Part 4 (CABG, first 24 hours), Hemodynamic Part 2 (managing preload, afterload and contractility). Keck policy ANE B11-101 for the handoff.",
    through: [
      "71-year-old man · CABG ×3 on pump · pre-op EF 30%",
      "PMH: ischemic cardiomyopathy, type 2 diabetes, CKD 3 (baseline creatinine 1.5) · height 175 cm, weight 82 kg · NKDA",
      "Home meds include furosemide and carvedilol · A and V pacing wires in place"
    ],
    stages: [
      { label: "Stage 1 · OR arrival",
        show: [
          "Arriving intubated on propofol 30 mcg/kg/min, epinephrine 2 mcg/min and norepinephrine 4 mcg/min.",
          "In the room: the anesthesiologist, the CT surgery resident, the ICU NP and you.",
          "Transport monitor: HR 94 sinus · BP 102/60 · SpO₂ 97%."
        ],
        items: [
          { id: "H1.1", type: "single", step: "act",
            prompt: "The anesthesiologist starts giving report as you wheel in, before anything is connected to the ICU monitor. What do you do?",
            options: [
              { t: "Ask for a minute to connect monitoring and lines, then start the handoff with the ICU provider and you both listening", c: true },
              { t: "Listen while you connect things; you can catch what you miss later" },
              { t: "Let the NP take report and get the details from them afterward" },
              { t: "Step into the hallway with anesthesia for a quieter report", flag: "Leaves a fresh post-op patient on three infusions unwatched" }
            ],
            why: "Keck policy ANE B11-101: handoff begins after all necessary lines and monitors are connected and members of the ICU provider team and the ICU RN are present. Anesthesia starts the handoff, surgery covers history and surgical details, and the format runs from situation through recommendations to a team discussion. A report heard while you’re plugging in drips is a report you only half heard." },
          { id: "H1.2", type: "single", step: "prioritize",
            prompt: "Twenty minutes later, propofol is still 30. He is grimacing, fighting the vent and reaching for the tube. HR 112, BP 148/86. RASS +2, CPOT 6. What is your first step?",
            options: [
              { t: "Give the ordered opioid for pain, then reassess CPOT and RASS", c: true },
              { t: "Increase the propofol until he is calm" },
              { t: "Give midazolam for agitation", flag: "Benzodiazepine before pain is treated" },
              { t: "Restrain his hands and wait for extubation", flag: "Restraint without treating the cause" }
            ],
            why: "Analgesia first: a fresh sternotomy hurts, and CPOT 6 says so. More propofol sedates him without treating the pain and drops his BP. Hypertension and tachycardia after cardiac surgery also strain fresh grafts and suture lines, so treating the pain protects the surgery too. Reassess after each step so you can tell pain, agitation and delirium apart." }
        ] },
      { label: "Stage 2 · Hour 10 (0200)",
        show: [
          "Extubated at hour 6; now on 4 L nasal cannula. Epinephrine weaned off at hour 5; norepinephrine 4 mcg/min.",
          "HR 108 sinus · BP 92/58 (MAP 69) · CVP 15 · PAD 23 · CI 1.8 · SvO₂ 52%.",
          "Cool, mottled knees. Urine 20 mL/hr for the last 2 hours. Lactate 3.4 (was 1.8).",
          "Chest tubes 40 mL/hr, steady; tubing patent, no clots seen."
        ],
        keep: ["Hour 10: CI 1.8 · SvO₂ 52% · CVP 15 · PAD 23 · lactate 3.4 · urine 20 mL/hr"],
        items: [
          { id: "H2.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that point to low cardiac output.",
            options: [
              { t: "CI 1.8", c: true }, { t: "SvO₂ 52%", c: true }, { t: "MAP 69" },
              { t: "Cool, mottled knees", c: true }, { t: "Urine 20 mL/hr", c: true },
              { t: "Lactate 3.4 and rising", c: true }, { t: "Chest tubes 40 mL/hr, steady" }, { t: "On 4 L nasal cannula" }
            ],
            why: "Low CI, low SvO₂ (tissues pulling more oxygen from too little flow), cool mottled skin, low urine and a rising lactate all say flow is inadequate. MAP can look acceptable in low output because the body clamps down to hold pressure, so don’t let a MAP of 69 reassure you." },
          { id: "H2.2", type: "single", step: "analyze",
            prompt: "Filling pressures are high and output is low. Which explanation fits best?",
            options: [
              { t: "Left ventricular pump failure in a low-EF heart, with tamponade still to be ruled out", c: true },
              { t: "Hypovolemia from bleeding" },
              { t: "Vasoplegia after bypass" },
              { t: "An expected post-op course; recheck in the morning", flag: "Misses low output with a rising lactate" }
            ],
            why: "High CVP and PAD with a low CI in a 30% EF heart is pump failure: the ventricle can’t move the volume it has. Bleeding would drop filling pressures, and vasoplegia brings a high CI with a low SVR. Tamponade looks just like this, and steady chest tube output doesn’t exclude it, because clot can collect around the heart while the tubes keep draining. That’s why a bedside echo goes in the call." },
          { id: "H2.3", type: "single", step: "act",
            prompt: "What do you do now?",
            options: [
              { t: "Call the provider now with SBAR: CI 1.8, SvO₂ 52%, lactate 3.4, CVP 15, PAD 23, urine 20 mL/hr; anticipate an inotrope and a bedside echo", c: true },
              { t: "Give a 500 mL fluid bolus to raise the CI", flag: "Adds volume to a failing ventricle with high filling pressures" },
              { t: "Increase the norepinephrine to raise the MAP" },
              { t: "Repeat the cardiac output in an hour and call if it’s still low", flag: "Waits on a low-output state with a rising lactate" }
            ],
            why: "This is a call-now picture. Raising norepinephrine alone adds afterload to a weak ventricle and can drop output further. Volume won’t help when filling pressures are already high. The usual fixes are an inotrope (such as milrinone or dobutamine, or restarting epinephrine), afterload reduction once pressure allows, and ruling out tamponade. Lead with the numbers that show the trend." }
        ] },
      { label: "Stage 3 · POD 1, 1400",
        show: [
          "Milrinone 0.25 mcg/kg/min since 0300: CI 2.4, SvO₂ 65%, lactate 1.6. Norepinephrine off. PA catheter removed this morning.",
          "Furosemide infusion for volume overload: urine 250 mL/hr for 4 hours, net −1.4 L today.",
          "K 3.2 · Mg 1.6 · creatinine 1.6. New PVCs, including one 4-beat run.",
          "Awake, CAM-ICU negative, pain 3/10. Chest tubes and arterial line still in."
        ],
        items: [
          { id: "H3.1", type: "multi", step: "act",
            prompt: "Which actions fit the electrolytes and the ectopy? Select all that apply.",
            options: [
              { t: "Replace K and Mg per protocol and recheck", c: true },
              { t: "Report the 4-beat run and the falling K and Mg to the provider", c: true },
              { t: "Keep the defibrillator and pads ready at the bedside", c: true },
              { t: "Mention that milrinone can also be proarrhythmic", c: true },
              { t: "Give potassium as an IV push to correct it faster", flag: "IV potassium is never pushed" },
              { t: "Stop the furosemide infusion on your own" }
            ],
            why: "Brisk diuresis wastes K and Mg. After cardiac surgery, with milrinone running and K and Mg low, the risk of ventricular arrhythmias rises, and a 4-beat run is a warning. Replace per protocol (many post-cardiac protocols aim for K ≥ 4.0 and Mg ≥ 2.0; check Keck’s), recheck, and report the trend. Potassium is never given IV push. Changing the diuretic plan is the provider’s call, so you bring the data." },
          { id: "H3.2", type: "single", step: "act",
            prompt: "PT is on the schedule. What’s the plan for mobility today?",
            options: [
              { t: "Up to the chair today with PT and enough staff, guarding the chest tubes and arterial line, and stop if he becomes unstable", c: true },
              { t: "Bed rest until the milrinone is off" },
              { t: "Wait until the chest tubes are out" },
              { t: "Let him walk to the bathroom on his own", flag: "Unassisted with lines, an inotrope and sternal precautions" }
            ],
            why: "Early mobility (the E in ABCDEF) cuts delirium, atelectasis and deconditioning. Stable hemodynamics on low-dose milrinone, chest tubes and an arterial line aren’t reasons to stay in bed; they’re reasons to plan the move with enough hands. Use sternal precautions and stop for new arrhythmia, hypotension or symptoms. Check Keck’s mobility protocol for inotrope limits (not verified here)." }
        ] }
    ]
  }
);
