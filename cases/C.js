/* Case C. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern. */
window.CHECKIN_ADD(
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
);
