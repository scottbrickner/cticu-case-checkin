/* Case J. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern.
   Built Dec 2026 for new-grad RLP Domain C (recognize and escalate) and A (fresh post-op recovery). New-grad tier only.
   Grounded in ANE B11-101 (Anesthesia to ICU Team Handoff) and NA 10-127A (Clinician Communication).
   UNVERIFIED against Keck: the call thresholds (taught as surgeon-stated, as they vary by surgeon), chest tube
   milking/stripping practice, ACT and coagulation targets, emergent resternotomy roles and cart location. */
window.CHECKIN_ADD(
  {
    id: "J", title: "Post-op bleeding: the trend you chart past",
    concepts: "Call thresholds set at handoff · Chest tube output trends · Stop charting and act · SBAR for bleeding · Tamponade when output stops",
    review: "Review on the 5 West Hub: Post-Op Bleeding Workup, Late Post-Op Tamponade, Emergent Bedside Sternotomy, Chest Tube Routine Management. Packet: Call now. Keck policy ANE B11-101 for the handoff; NA 10-127A for documenting the call.",
    through: [
      "66-year-old woman · AVR (bioprosthetic) + CABG ×1 · CPB 168 min · cross-clamp 121 min",
      "PMH: hypertension, CAD, CKD 2 · weight 70 kg · clopidogrel stopped 3 days before surgery (surgery moved up)",
      "Mediastinal and left pleural chest tubes to suction · A and V pacing wires"
    ],
    stages: [
      { label: "Stage 1 · OR arrival and the first hour",
        show: [
          "Arrives intubated on propofol 25 mcg/kg/min and norepinephrine 3 mcg/min. HR 88 sinus · BP 118/64 (MAP 82) · CVP 9.",
          "Anesthesia: protamine given; last ACT 132 (baseline 118). Platelets 96 in the OR. Temp 35.4 °C. Cell saver 650 mL returned, 1 unit PRBC.",
          "First 15 minutes: 70 mL dark red drainage from the mediastinal tube as she settles."
        ],
        keep: ["Surgeon’s call threshold: more than 150 mL in any hour, 100 mL/hr two hours running, or output that suddenly stops · call the CT surgery fellow"],
        items: [
          { id: "J1.1", type: "highlight", step: "recognize",
            prompt: "Tap the handoff details that raise this patient’s risk of bleeding.",
            options: [
              { t: "CPB 168 minutes", c: true },
              { t: "Clopidogrel stopped only 3 days ago", c: true },
              { t: "Temp 35.4 °C", c: true },
              { t: "Platelets 96", c: true },
              { t: "ACT 132, above her baseline of 118", c: true },
              { t: "Bioprosthetic rather than mechanical valve" },
              { t: "Extubation planned within 6 hours" },
              { t: "Norepinephrine 3 mcg/min" }
            ],
            why: "Long bypass consumes and dilutes platelets and clotting factors. Clopidogrel needs about 5 days off to wear out, so her platelets work less well than the count suggests. Hypothermia slows the clotting cascade. An ACT above baseline can mean heparin is still on board. None of these means she will bleed; together they mean you watch the chest tubes closely." },
          { id: "J1.2", type: "single", step: "act",
            prompt: "Handoff is wrapping up and the surgical resident is heading for the door. Which question do you make sure gets answered first?",
            options: [
              { t: "“What chest tube output means you want a call now, and who do I call?”", c: true },
              { t: "“When do you want her extubated?”" },
              { t: "“When are you rounding in the morning?”" },
              { t: "None; you’ll page if anything looks off", flag: "Leaves without a call threshold on a high-bleeding-risk patient" }
            ],
            why: "Thresholds vary by surgeon and by case, so ask, don’t guess. ANE B11-101 ends the handoff with a team discussion of concerns and questions; this is the one to ask before they leave. Write the answer on the back of the Report Sheet under My triggers. It’s now pinned in the patient bar for the rest of this case." },
          { id: "J1.3", type: "matrix", step: "analyze",
            prompt: "In the first hour, which findings are expected and which are worth acting on now?",
            cols: ["Expected early", "Act now"],
            rows: [
              { t: "70 mL of dark drainage in the first 15 minutes as she’s moved and settled", a: 0 },
              { t: "Output that turns bright red and warm in the tubing", a: 1 },
              { t: "BP falling from 118 to 96 as she rewarms, with output steady at 40 mL/hr", a: 0 },
              { t: "Output of 160 mL in the first full hour", a: 1 },
              { t: "Chest tube output stops completely while she becomes tachycardic", a: 1 }
            ],
            why: "Some dark drainage on arrival is blood that pooled during transfer. A falling BP while rewarming with steady output is usually vasodilation. Bright red, warm drainage is fresh bleeding. 160 mL in an hour crosses this surgeon’s threshold. Output that stops while the patient worsens can mean clotted tubes and blood collecting around the heart." }
        ] },
      { label: "Stage 2 · Hour 3, while you catch up on charting",
        show: [
          "You’re back-charting the first hours in iView. Chest tube output by hour: 120 mL → 160 mL → 210 mL. Bright red, tubing warm.",
          "HR 96 → 112 · MAP 72 → 63 · norepinephrine increased 3 → 6 mcg/min per titration order · CVP 9 → 5.",
          "Hgb 10.8 → 8.9 · platelets 88 · temp 35.8 °C · ACT 128 · fibrinogen pending."
        ],
        keep: ["Hour 3: CT 120 → 160 → 210 mL/hr, bright red · Hgb 8.9 (was 10.8) · MAP 63 on norepinephrine 6 · CVP 5"],
        items: [
          { id: "J2.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that together say she is bleeding.",
            options: [
              { t: "Chest tube output rising three hours in a row", c: true },
              { t: "Bright red, warm drainage", c: true },
              { t: "HR climbing from 96 to 112", c: true },
              { t: "Norepinephrine needed to go up to hold the MAP", c: true },
              { t: "CVP falling from 9 to 5", c: true },
              { t: "Hgb down from 10.8 to 8.9", c: true },
              { t: "Temp 35.8 °C" },
              { t: "ACT 128" }
            ],
            why: "Any one value could have another explanation. Together, a rising output trend, fresh blood, a climbing heart rate, falling filling pressures, a rising pressor need and a falling Hgb are hemorrhage. A pressor can hold the MAP while volume drains out of the chest, so a steady MAP on more norepinephrine is not reassurance. The trend is the finding: 160 mL already crossed the threshold an hour ago." },
          { id: "J2.2", type: "single", step: "prioritize",
            prompt: "You still have two hours of iView to catch up. What do you do?",
            options: [
              { t: "Stop charting, go to the bedside, and call the CT surgery fellow now with SBAR", c: true },
              { t: "Finish charting so the record is accurate, then call", flag: "Delays the call on active bleeding past the threshold" },
              { t: "Increase the norepinephrine further and recheck output in an hour", flag: "Treats the number and masks ongoing blood loss" },
              { t: "Tell your preceptor and let them decide whether to call" }
            ],
            why: "A finding past the threshold stops the task. Charting can be done late; this can’t. Check the patient and the tubes, then call. Telling your preceptor is fine, but you make the call: state what you’re doing (“I’m calling the fellow about her chest tube output”) rather than asking whether to. Document the call in Clinician Communication afterward (NA 10-127A): who, when, what, and the response." },
          { id: "J2.3", type: "dropdown", step: "act",
            prompt: "Complete the SBAR opening.",
            parts: ["“This is the ICU RN for bed 12, AVR and CABG, hour 3. Her chest tube output has been ",
              { o: ["120, 160 and 210 mL the last three hours, bright red", "about 160 mL an hour", "a little high but stable"], a: 0 },
              ", her Hgb is ", { o: ["8.9, down from 10.8", "8.9", "stable"], a: 0 },
              ", and I’ve gone up on norepinephrine from 3 to 6 to hold a MAP of 63. ",
              { o: ["I think she’s actively bleeding. I need you to come see her now.", "Just letting you know.", "Do you want me to keep watching?"], a: 0 }, "”"],
            why: "Lead with the trend and the numbers, not a summary word like “high.” Give the pressor change, because it hides how much volume she has lost. End with a clear ask. A call that ends with “just letting you know” invites “keep watching.”" },
          { id: "J2.4", type: "multi", step: "act",
            prompt: "While the fellow is on the way, what do you prepare or do within your orders? Select all that apply.",
            options: [
              { t: "Send the ordered labs or ask for them: CBC, coags, fibrinogen, ACT", c: true },
              { t: "Confirm blood is available and ready to hang", c: true },
              { t: "Warm the patient (forced-air warmer, warmed products)", c: true },
              { t: "Check the tubing for clots and keep the chest tubes draining per unit practice", c: true },
              { t: "Give protamine because the ACT is above baseline", flag: "A medication without an order" },
              { t: "Clamp the chest tubes to slow the bleeding", flag: "Blood collects around the heart: tamponade" }
            ],
            why: "Get the data the team will ask for, get blood ready, and reverse what you can within your orders (warming helps clotting). Keep the tubes draining: clamping or clot in the tubing doesn’t stop the bleeding, it hides it in the chest. Protamine, products and factor replacement need an order, often guided by the labs or a viscoelastic test." }
        ] },
      { label: "Stage 3 · Hour 4",
        show: [
          "Two units PRBC running. The fellow is 10 minutes out.",
          "Chest tube output this hour: 20 mL (was 210). Clot visible in the mediastinal tubing.",
          "HR 128 · MAP 52 on norepinephrine 12 · CVP 16 (was 5) · urine 5 mL this hour. She’s restless and more difficult to arouse."
        ],
        items: [
          { id: "J3.1", type: "single", step: "analyze",
            prompt: "Output dropped from 210 to 20 mL. What is the most likely explanation?",
            options: [
              { t: "Tamponade: the tubes have clotted and blood is collecting around the heart", c: true },
              { t: "The bleeding has stopped; the transfusion is working", flag: "Reads a dangerous drop in output as good news" },
              { t: "Vasoplegia after bypass" },
              { t: "Pump failure from a long cross-clamp" }
            ],
            why: "A sudden drop in output with a rising CVP, falling MAP, rising pressor need and falling urine is tamponade until proven otherwise. Bleeding that stops gets better, not worse: HR falls, the MAP improves and pressors come down. Here everything is worse. A sudden stop was also on the surgeon’s call list." },
          { id: "J3.2", type: "multi", step: "act",
            prompt: "What do you do now? Select all that apply.",
            options: [
              { t: "Call the fellow back: “Output stopped, CVP 16, MAP 52, I think she’s tamponading. I need you now.”", c: true },
              { t: "Call for help: charge RN and the ICU provider to the bedside", c: true },
              { t: "Bring the emergent sternotomy cart to the bedside and prepare per unit protocol", c: true },
              { t: "Check the chest tube tubing for clots and restore drainage per unit practice", c: true },
              { t: "Be ready for CALS if she arrests", c: true },
              { t: "Give a large fluid bolus and recheck in 30 minutes", flag: "Delays the call while she tamponades" },
              { t: "Wait for the fellow to arrive before calling anyone else", flag: "Delays help for a likely tamponade" }
            ],
            why: "This is a call-for-help moment. Tamponade after cardiac surgery is treated by opening the chest, sometimes at the bedside, so the cart, the team and CALS readiness come to her. Restoring drainage can buy time but doesn’t replace the surgeon. Afterward, document each call, time and response in Clinician Communication." }
        ] }
    ]
  }
);
