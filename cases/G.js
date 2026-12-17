/* Case G. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern.
   Built Dec 2026 for AKAT retest support (Respiratory Failure/ARDS, Patient Management). New-grad tier only.
   UNVERIFIED against Keck: prone positioning procedure, SAT/SBT protocol wording, sedation restart dose. */
window.CHECKIN_ADD(
  {
    id: "G", title: "Pneumonia to ARDS: the first four days",
    concepts: "Respiratory failure and ARDS · Lung-protective ventilation · SAT/SBT and delirium · Fluids",
    review: "Review in ECCO: Pulmonary Part 1 (Respiratory failure; ARDS), Pulmonary Part 2 (mechanical ventilation, spontaneous awakening trials, weaning), Global Perspectives Part 2 (pain, agitation and delirium; ABCDEF bundle).",
    through: [
      "58-year-old woman · direct ICU admit, transferred from an outside hospital with community-acquired pneumonia (day 2 of antibiotics)",
      "PMH: hypertension, obesity · height 163 cm, weight 90 kg · NKDA · full code",
      "Outside echo: EF 60%, no valve disease · BNP normal"
    ],
    stages: [
      { label: "Stage 1 · ICU arrival",
        show: [
          "High-flow nasal cannula 60 L/min, FiO₂ 0.80. Speaking 2–3 words at a time, using her neck muscles to breathe.",
          "T 38.9 °C · HR 118 sinus tachycardia · BP 108/64 (MAP 79) · RR 34 · SpO₂ 89%.",
          "ABG: 7.46 / PaCO₂ 32 / PaO₂ 58 / HCO₃ 22. Lactate 2.4.",
          "Chest x-ray: new bilateral infiltrates, not fully explained by effusion or collapse."
        ],
        keep: ["Arrival: HFNC 60 L/min, FiO₂ 0.80 · PaO₂ 58 · RR 34 · bilateral infiltrates"],
        items: [
          { id: "G1.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that tell you she is failing high-flow and heading toward intubation.",
            options: [
              { t: "T 38.9 °C" }, { t: "RR 34", c: true }, { t: "SpO₂ 89% on FiO₂ 0.80", c: true },
              { t: "Speaking 2–3 words, using neck muscles", c: true }, { t: "PaCO₂ 32" },
              { t: "PaO₂ 58 on FiO₂ 0.80", c: true }, { t: "MAP 79" }, { t: "Lactate 2.4" }
            ],
            why: "Rising work of breathing (RR 34, accessory muscles, broken sentences) and poor oxygenation on near-maximal high-flow mean she is failing it. A quick check is the ROX index: (SpO₂ ÷ FiO₂) ÷ RR = (89 ÷ 0.80) ÷ 34 ≈ 3.3; below about 3.9 predicts high-flow failure. A low PaCO₂ is the expected response to hypoxemia. A PaCO₂ that climbs back to ‘normal’ while she tires is the warning sign. Fever and lactate matter for sepsis care but don’t tell you she is failing the device." },
          { id: "G1.2", type: "dropdown", step: "analyze",
            prompt: "Complete the statement.",
            parts: ["Her P/F ratio is about ", { o: ["73", "145", "290", "58"], a: 0 }, ". If it stays there once she is on PEEP of at least 5 cm H₂O, she meets the Berlin definition for ", { o: ["mild", "moderate", "severe"], a: 2 }, " ARDS."],
            why: "P/F = PaO₂ ÷ FiO₂ = 58 ÷ 0.80 ≈ 73. Berlin severity is graded on PEEP or CPAP ≥ 5: mild 201–300, moderate 101–200, severe ≤ 100. The other Berlin criteria: onset within a week of the insult, bilateral opacities, and edema not fully explained by heart failure or fluid overload (her echo and BNP help with that). Berlin can’t formally grade her on high-flow; the 2023 global definition can, using SpO₂/FiO₂ on high-flow of 30 L/min or more. Orientation content and exams built on ECCO still use Berlin." }
        ] },
      { label: "Stage 2 · Hour 6, intubated",
        show: [
          "Intubated in the ICU for worsening work of breathing. Propofol 40 mcg/kg/min + fentanyl 75 mcg/hr, RASS −4.",
          "Vent: volume control, Vt 330 mL, RR 28, PEEP 12, FiO₂ 0.70. Peak 38 · plateau 31 cm H₂O.",
          "ABG: 7.31 / PaCO₂ 52 / PaO₂ 64. SpO₂ 92%.",
          "Norepinephrine 6 mcg/min, MAP 68. Net fluid balance +3.2 L since admission."
        ],
        keep: ["Hour 6: Vt 330 · PEEP 12 · FiO₂ 0.70 · plateau 31 · P/F ≈ 91 · norepinephrine 6 · net +3.2 L"],
        items: [
          { id: "G2.1", type: "single", step: "analyze",
            prompt: "Her predicted body weight (PBW) is 55 kg. Which tidal volume matches lung-protective ventilation?",
            options: [
              { t: "330 mL (6 mL/kg PBW)", c: true },
              { t: "440 mL (8 mL/kg PBW)" },
              { t: "540 mL (6 mL/kg of her actual weight)", flag: "Sets tidal volume from actual weight: about 10 mL/kg PBW for her" },
              { t: "720 mL (8 mL/kg of her actual weight)", flag: "Sets tidal volume from actual weight: about 13 mL/kg PBW for her" }
            ],
            why: "Tidal volume comes from predicted body weight, which depends on height and sex, not actual weight. Women: 45.5 + 0.91 × (height in cm − 152.4) = 55 kg for her. Target 6 mL/kg PBW (range 4–8). Lungs don’t grow with body weight, so 6 mL/kg of 90 kg nearly doubles the stretch on every breath." },
          { id: "G2.2", type: "matrix", step: "analyze",
            prompt: "Check each value against lung-protective goals.",
            cols: ["Within goal", "Outside goal"],
            rows: [
              { t: "Tidal volume 330 mL (6 mL/kg PBW)", a: 0 },
              { t: "Plateau pressure 31 cm H₂O", a: 1 },
              { t: "Driving pressure (plateau − PEEP) 19 cm H₂O", a: 1 },
              { t: "pH 7.31 with PaCO₂ 52", a: 0 },
              { t: "PaO₂ 64, SpO₂ 92%", a: 0 }
            ],
            why: "Goals: plateau ≤ 30 cm H₂O (measured with an inspiratory hold; peak pressure doesn’t tell you what the alveoli feel), driving pressure ideally < 15, PaO₂ 55–80 or SpO₂ 88–95%. A pH of 7.30–7.45 is acceptable, so a high PaCO₂ is tolerated to protect the lung (permissive hypercapnia). Plateau 31 and driving pressure 19 are the numbers to bring to the team: the usual fix is to lower tidal volume step by step, down to 4 mL/kg PBW." },
          { id: "G2.3", type: "single", step: "prioritize",
            prompt: "After 12 hours on optimized settings, her P/F is still about 90 on FiO₂ 0.70 and PEEP 12. Which therapy has the strongest evidence for lowering mortality, so you should anticipate it?",
            options: [
              { t: "Prone positioning for at least 16 hours a day", c: true },
              { t: "Inhaled nitric oxide" },
              { t: "Raise the tidal volume to blow off CO₂", flag: "Abandons lung protection" },
              { t: "High-frequency oscillatory ventilation" }
            ],
            why: "In moderate–severe ARDS (P/F < 150 on FiO₂ ≥ 0.6 and PEEP ≥ 5), early prone positioning for 16 hours or more a day lowered mortality (PROSEVA). Inhaled nitric oxide can raise PaO₂ but hasn’t improved survival, and routine high-frequency oscillation may cause harm. Nursing pieces: enough trained staff for the turn, ETT and lines secured, eye and skin protection, and checking tube position and breath sounds after each turn. Use Keck’s prone positioning procedure for the team and checklist (not verified in this case)." }
        ] },
      { label: "Stage 3 · Day 4, 0700",
        show: [
          "Proned for three sessions; supine since yesterday. Vent: PEEP 8, FiO₂ 0.40, PaO₂ 84 (P/F 210).",
          "Off norepinephrine for 24 hours. MAP 78 · HR 92.",
          "Propofol 30 mcg/kg/min + fentanyl 50 mcg/hr, RASS −3. No paralytic since day 2.",
          "Net +6.1 L since admission; weight up 5 kg. Creatinine 0.9 · urine 0.8 mL/kg/hr.",
          "Head of bed at 15° after her bath."
        ],
        items: [
          { id: "G3.1", type: "multi", step: "act",
            prompt: "Build this morning’s plan. Select all that apply.",
            options: [
              { t: "Run the SAT safety screen and, if she passes, lighten sedation per protocol", c: true },
              { t: "If the SAT goes well, screen her for a spontaneous breathing trial", c: true },
              { t: "Ask the team about diuresis now that she is off vasopressors", c: true },
              { t: "Raise the head of the bed to 30–45°", c: true },
              { t: "Hold the SAT until her P/F is over 300" },
              { t: "Change the ventilator circuit, since it’s day 4" },
              { t: "Give a fluid bolus to keep urine above 1 mL/kg/hr", flag: "Adds fluid to a positive-balance ARDS patient who is off pressors" }
            ],
            why: "Pairing the daily spontaneous awakening trial with a spontaneous breathing trial (the A and B of the ABCDEF bundle) shortens time on the vent; she doesn’t need a perfect P/F to start, and FiO₂ 0.40 with PEEP 8 meets most SBT screens. Once shock has resolved, a conservative fluid strategy gives more ventilator-free days (FACTT), so a +6 L balance is a conversation to start, with K and Mg checks once diuresis begins. Head of bed 30–45° is part of the ventilator bundle. Circuits are changed only when soiled or broken, not on a schedule." },
          { id: "G3.2", type: "single", step: "evaluate",
            prompt: "Thirty minutes into the SAT she is RASS +2: pulling at the ET tube, not following commands, CAM-ICU positive. HR 112, BP 156/88. What do you do?",
            options: [
              { t: "Stay at the bedside to keep the tube safe, check pain (CPOT) and other causes, and if agitation persists, restart sedation at half the previous dose per protocol and tell the team", c: true },
              { t: "Give lorazepam 2 mg IV to settle her", flag: "Benzodiazepines worsen delirium" },
              { t: "Restart propofol at the full previous dose" },
              { t: "Apply restraints and step out to get help", flag: "Leaves an agitated, intubated patient alone" }
            ],
            why: "Sustained agitation is a failed SAT. Protect the airway first, then look for pain, hypoxia and other causes before calling it just agitation. If sedation is needed, restart at half the previous dose and titrate to the target RASS, then try again tomorrow. The positive CAM-ICU goes to the team: delirium is treated by finding causes, mobilizing, keeping a sleep routine and limiting deliriogenic drugs. The PADIS guideline favors propofol or dexmedetomidine over benzodiazepines. Check the dose step in Keck’s sedation protocol (not verified here)." }
        ] }
    ]
  }
);
