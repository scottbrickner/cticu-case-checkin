/* Case content. Loaded as a script (not fetched) so the page also works
   when opened straight from a folder. Rubric and critical misses are NOT here. */
window.CHECKIN_CASES = {
  "version": 1,
  "cases": [
    {
      "id": "A",
      "title": "Routine CABG: the first six hours",
      "concepts": "1 CPB and its aftermath · 2 Determinants of cardiac output · 6 Vasoactive pharmacology · 8 Respiratory care and early extubation",
      "hubCards": "Cardiopulmonary Bypass (CPB); Vasoplegia Post-CPB; Cardiac Output and Cardiac Index; SVR / PVR; Inotropes vs. Pressors vs. Inodilators; Atelectasis / Mucus Plugging; CABG Surgery Card",
      "stages": [
        {
          "label": "Stage 1 · ICU arrival (hour 0)",
          "show": [
            "64-year-old man, CABG ×3 (LIMA–LAD, SVG–OM, SVG–PDA), on pump. CPB 98 min, cross-clamp 72 min. Pre-op EF 50%.",
            "Arrives intubated on propofol 20 mcg/kg/min and norepinephrine 4 mcg/min. A and V wires in place, pacer off.",
            "Temp 35.6 °C · HR 88 sinus · BP 104/58 (MAP 72) · CVP 9 · PAD 14 · CI 2.4 · SVR 980 · SvO₂ 68%.",
            "Chest tube output 80 mL first hour. Hgb 9.6 · K 4.1 · glucose 168 · lactate 2.1."
          ],
          "questions": [
            {
              "q": "What did bypass do to this patient that you expect to show up over the next six hours?",
              "consider": "Inflammatory response and vasodilation; hemodilution; coagulopathy (platelet dysfunction, residual heparin); hypothermia and vasodilation on rewarming; fluid shifts; hyperglycemia; K and Mg shifts; myocardial stunning."
            },
            {
              "q": "Put your first-hour priorities in order and say why.",
              "consider": "Hemodynamics against the ordered goals; bleeding (output, character, tube patency); warming; arrival labs (ABG, CBC, coags, lytes, glucose); sedation and vent; pacer checked and ready. Order is driven by what kills fastest."
            },
            {
              "q": "Which of these numbers would you trend most closely, and what would change your plan?",
              "consider": "Chest tube output and trend, MAP, CI and SvO₂ together, temperature, lactate. A rising pressor need, falling CI, or rising output changes the plan."
            }
          ]
        },
        {
          "label": "Stage 2 · Hour 2, after rewarming",
          "show": [
            "Temp 36.9 °C · HR 96 sinus · BP 82/44 (MAP 56) · CVP 8 · PAD 13 · CI 3.1 · SVR 620 · SvO₂ 72%.",
            "Norepinephrine now 8 mcg/min. Chest tube 40 mL/hr, steady. Urine 60 mL/hr. Lactate 2.4."
          ],
          "questions": [
            {
              "q": "What is the hemodynamic picture? Name what it is and what it is not.",
              "consider": "Vasodilatory picture (vasoplegia, worsened by rewarming): normal filling, high-normal CI, low SVR. Not hypovolemia (filling adequate, CI high), not pump failure (CI adequate), not tamponade (output steady, CI high)."
            },
            {
              "q": "What do you do within your orders, and when do you call?",
              "consider": "Titrate the vasopressor within order parameters to the MAP goal; recheck after each change; call when the dose nears the ordered maximum or requirement keeps rising. Provider may add vasopressin or other agents. Avoid reflexive large boluses when filling is adequate."
            },
            {
              "q": "Why would an inotrope be the wrong first move here?",
              "consider": "CI is already adequate. The problem is vascular tone, not contractility; an inotrope adds tachycardia and arrhythmia risk without fixing tone."
            }
          ]
        },
        {
          "label": "Stage 3 · Hour 5, weaning",
          "show": [
            "Norepinephrine 2 mcg/min, MAP 74. Propofol off; RASS 0, follows commands, strong grip.",
            "Pressure-support trial: RR 16, Vt 480 mL. ABG 7.38 / 41 / PaO₂ 110 on FiO₂ 40%. Temp 37.1 °C. Chest tube 30 mL/hr."
          ],
          "questions": [
            {
              "q": "Is he ready to extubate? Walk through what you check and what would make you pause.",
              "consider": "Hemodynamically stable on low, stable support; bleeding controlled; normothermic; awake, follows commands, strength; acceptable weaning parameters and ABG per the unit fast-track protocol. Pause for rising bleeding, rising pressors, hypothermia, or poor mental status."
            },
            {
              "q": "After extubation, what are you watching for in the next few hours, and what does pain have to do with it?",
              "consider": "Atelectasis, hypoxemia, hypercarbia, secretions, signs of reintubation. Uncontrolled incision pain limits cough and incentive spirometry, so pain control is a respiratory intervention."
            }
          ]
        }
      ]
    },
    {
      "id": "B",
      "title": "AVR: pacing, POAF, and arrest after sternotomy",
      "concepts": "2 Determinants of cardiac output · 5 Epicardial pacing · 7 Post-op arrhythmias and arrest after cardiac surgery",
      "hubCards": "AVR / Aortic Root Surgery Card; Epicardial Pacer Wire Routine Management; Symptomatic Bradyarrhythmia / Heart Block; POAF; VT / VF; Emergent Bedside Sternotomy. CALS interactive pathway (CT Surgery Education Hub).",
      "stages": [
        {
          "label": "Stage 1 · POD 0, hour 3",
          "show": [
            "71-year-old woman, bioprosthetic AVR for severe aortic stenosis. Echo: concentric LVH, EF 60%. A and V wires.",
            "Pacer DDD at 80; thresholds tested on arrival. Underlying rhythm: sinus 58 with intermittent 2:1 AV block.",
            "Now: ventricular pacing spikes are intermittently not followed by a QRS. BP drops to 86/50 with those beats."
          ],
          "questions": [
            {
              "q": "Why are conduction problems common after AVR?",
              "consider": "The aortic annulus sits next to the AV node and His bundle; edema, sutures and debridement there can cause transient or permanent heart block."
            },
            {
              "q": "What is happening on the monitor, and what do you do?",
              "consider": "Ventricular failure to capture. Check the patient; check connections and the wires; increase ventricular output per policy and orders; notify the provider; have transcutaneous pacing ready as backup; recheck thresholds with the provider when stable."
            },
            {
              "q": "Why does this patient do better AV paced than V paced?",
              "consider": "A stiff, hypertrophied ventricle depends on atrial kick for filling. AV pacing keeps atrial–ventricular synchrony and stroke volume."
            }
          ]
        },
        {
          "label": "Stage 2 · POD 1, 0300",
          "show": [
            "Pacer in backup mode; intrinsic sinus rhythm 76.",
            "Sudden atrial fibrillation with rapid ventricular response, 148. BP 92/60 (MAP 70). Alert, reports palpitations, no chest pain.",
            "Morning labs pending; last K 3.6, Mg 1.7."
          ],
          "questions": [
            {
              "q": "Why is atrial fibrillation so common after cardiac surgery, and when does it usually show up?",
              "consider": "Inflammation, atrial manipulation, sympathetic surge, fluid shifts, electrolyte depletion; most often around POD 2–3, earlier is common."
            },
            {
              "q": "What do you do first, and what decides how aggressive the response is?",
              "consider": "Assess stability (BP, perfusion, mentation, chest pain); 12-lead; notify provider; replace K and Mg per protocol; rate or rhythm control per provider. Unstable → synchronized cardioversion per protocol and orders."
            },
            {
              "q": "Why might this particular patient tolerate AF worse than most?",
              "consider": "Loss of atrial kick in a stiff LVH ventricle drops filling and cardiac output; a fast rate shortens filling time further."
            }
          ]
        },
        {
          "label": "Stage 3 · POD 1, 0345",
          "show": [
            "After treatment for AF is started, the patient becomes unresponsive. Monitor: ventricular fibrillation. Arterial line waveform flat."
          ],
          "questions": [
            {
              "q": "Walk through your first two minutes. How does arrest after cardiac surgery differ from standard ACLS?",
              "consider": "Call for help and the arrest team; defibrillate immediately — CALS allows up to three sequential shocks before starting compressions; if no return of circulation, start compressions and prepare for emergent resternotomy (team, sternotomy cart). Standard-dose epinephrine is not given early unless directed by the senior clinician. Follow the unit CALS protocol."
            },
            {
              "q": "What is the nurse’s role while the team prepares to reopen the chest?",
              "consider": "Defibrillation and compressions as assigned; bring the sternotomy and code carts; clear the bedside; call the surgical team; prepare blood products and medications per orders; record times."
            }
          ]
        }
      ]
    },
    {
      "id": "C",
      "title": "Aortic arch repair: BP limits, kidneys, and neuro",
      "concepts": "1 CPB and its aftermath (including circulatory arrest) · 9 Renal, electrolytes and glucose · 10 Procedure-specific care",
      "hubCards": "Aortic Ascending / Arch Surgery Card; Deep Hypothermic Circulatory Arrest (DHCA); AKI / Oliguria; Hyperkalemia; Hyperglycemia / Insulin Management; Acute Stroke Recognition and Response; NIH Stroke Scale; Spinal Cord Ischemia.",
      "stages": [
        {
          "label": "Stage 1 · ICU arrival",
          "show": [
            "58-year-old man, ascending aorta and hemiarch replacement for acute type A dissection. Circulatory arrest 22 min; CPB 190 min. Residual distal dissection on the pre-op CT.",
            "Surgeon’s order: SBP goal ≤ 120. Arrives on nicardipine and propofol.",
            "Temp 34.8 °C · HR 92 sinus · BP 128/70 · CVP 10 · CI 2.6. Chest tube 150 mL first hour.",
            "K 5.4 · Mg 1.9 · glucose 240 on insulin infusion · lactate 4.2. Urine 30 mL/hr. Pupils equal and reactive."
          ],
          "questions": [
            {
              "q": "Why does this patient have a strict BP limit when the bypass patient in Case A had a minimum?",
              "consider": "Fresh aortic suture lines and a residual distal dissection: high pressure risks bleeding and extending the dissection. The goal here is a ceiling."
            },
            {
              "q": "What does the long pump run and circulatory arrest add to your first-hour priorities?",
              "consider": "Higher bleeding and coagulopathy risk; slow, controlled rewarming; neuro checks as soon as sedation allows (stroke risk); malperfusion surveillance (pulses, limbs, abdomen, urine output, lactate) because the false lumen may still feed organs."
            },
            {
              "q": "K is 5.4 and glucose 240. What explains each, and what do you do?",
              "consider": "K: cardioplegia, hemolysis, acidosis, reduced urine output — hold K replacement, trend, watch the ECG. Glucose: stress response and bypass — titrate insulin per protocol; hyperglycemia raises infection and neuro risk."
            }
          ]
        },
        {
          "label": "Stage 2 · Hour 4",
          "show": [
            "Urine 15, 10, 12 mL/hr over three hours. Creatinine 1.6 (baseline 0.9). K 5.9. Lactate 3.8.",
            "MAP 80 · CVP 10 · CI 2.5. Left foot cooler than right, with a weaker pulse. Abdomen soft."
          ],
          "questions": [
            {
              "q": "Build the differential for the falling urine output.",
              "consider": "Check the Foley first (obstruction). Then low perfusion; renal malperfusion from the residual dissection; acute kidney injury from the long bypass and circulatory arrest. The cool left foot points toward malperfusion."
            },
            {
              "q": "Which findings do you escalate now, and how?",
              "consider": "Oliguria with rising creatinine, rising K, and a new pulse deficit in one leg: notify the provider promptly with the trend and the limb finding (SBAR). These may need imaging or surgical review."
            },
            {
              "q": "K is now 5.9. What do you look for and prepare?",
              "consider": "12-lead for peaked T waves or conduction change; stop potassium sources; prepare treatment per orders (calcium, insulin with dextrose, other measures); recheck. Dialysis or CRRT may follow if the kidneys don’t recover."
            }
          ]
        },
        {
          "label": "Stage 3 · Hour 8",
          "show": [
            "Sedation lightened. Patient opens eyes to voice, moves the right arm and leg on command, does not move the left arm or leg."
          ],
          "questions": [
            {
              "q": "What do you suspect, and what do you do right now?",
              "consider": "Possible stroke (embolic or malperfusion after arch surgery). Neuro exam and NIHSS; establish last known well; notify the ICU team or attending immediately for stroke activation per unit practice; keep BP within the ordered range; glucose check."
            },
            {
              "q": "How would the exam look different if this were spinal cord ischemia instead?",
              "consider": "Spinal cord ischemia affects both legs (paraparesis) with arms spared. One-sided arm-and-leg weakness points to the brain."
            }
          ]
        }
      ]
    }
  ]
};
