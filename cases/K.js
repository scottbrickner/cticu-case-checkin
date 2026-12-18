/* Case K. Field reference: cases/README.md. Teaching values only; at the bedside, orders and Keck policy govern.
   Built Dec 2026 for new-grad RLP Domain C (recognize and escalate): small changes in a patient whose
   hemodynamics still look fine, then sepsis with DIC. New-grad tier only.
   Grounded in NA 10-127A (Clinician Communication) and CP 1-204 (reassessment).
   UNVERIFIED against Keck: sepsis screening tool and bundle wording, mottling scoring, DIC lab panel and
   product thresholds, HIT workup, central line removal practice. */
window.CHECKIN_ADD(
  {
    id: "K", title: "Small changes, good numbers: sepsis to DIC",
    concepts: "Trends that hide behind a good MAP · Temperature that falls · Mottling and perfusion · Sepsis SBAR · DIC: clotting and bleeding at once",
    review: "Review on the 5 West Hub: sepsis and shock cards, Post-Op Bleeding Workup. Packet: Call now. Keck sepsis screening and escalation pathway (confirm current tool). NA 10-127A for documenting each call and the response.",
    through: [
      "72-year-old man · CABG ×3 · POD 4 · in 5 West ICU awaiting step-down bed",
      "PMH: type 2 diabetes, obesity (BMI 34), hypertension · weight 104 kg · NKDA",
      "Right IJ central line (day 5) · Foley (day 4) · chest tubes out POD 2 · sternal and left leg vein-harvest incisions"
    ],
    stages: [
      { label: "Stage 1 · POD 4, 0800",
        show: [
          "Night shift: “Quiet night. Spiked to 38.2 at 2000, came down on its own.” No acetaminophen given.",
          "Now: temp 36.1 · HR 92 (78 yesterday) · BP 118/56 (MAP 74) · RR 22 · SpO₂ 94% on 2 L.",
          "Faint lacy mottling over both knees; hands cool. He answers questions a beat slower than yesterday.",
          "Urine 35 mL/hr (60 yesterday). Glucose 238 (150s yesterday). AM labs: WBC 15.8 (11.2) · platelets 142 (210)."
        ],
        keep: ["0800: temp 38.2 → 36.1 without acetaminophen · HR 78 → 92 · knee mottling · UO 60 → 35 · platelets 210 → 142 · MAP 74"],
        items: [
          { id: "K1.1", type: "highlight", step: "recognize",
            prompt: "Tap the findings that are a change worth acting on, even though the MAP looks fine.",
            options: [
              { t: "Temp 38.2 → 36.1 with no antipyretic", c: true },
              { t: "HR 78 → 92", c: true },
              { t: "Faint mottling over both knees", c: true },
              { t: "Slower to answer than yesterday", c: true },
              { t: "Urine 60 → 35 mL/hr", c: true },
              { t: "Platelets 210 → 142", c: true },
              { t: "MAP 74" },
              { t: "SpO₂ 94% on 2 L, same as yesterday" },
              { t: "Pain 3/10 at the sternum" }
            ],
            why: "Any one of these could be explained away. Together they are a trend: a fever that fell without treatment (a falling temperature can be a worse sign than a fever), a rising heart rate and respiratory rate, mottling, slower thinking, less urine, a rising WBC and falling platelets. The MAP is the last thing to change, not the first. Glucose climbing without a diet change is another quiet flag." },
          { id: "K1.2", type: "single", step: "prioritize",
            prompt: "He’s talking, the MAP is 74 and rounds are at 1000. What do you do?",
            options: [
              { t: "Finish a focused reassessment (cap refill, mottling, mentation, lines and incisions) and call the provider now with the trend", c: true },
              { t: "Bring it up at rounds at 1000; his numbers are fine", flag: "Waits two hours on a sepsis picture because the MAP is normal" },
              { t: "Document the mottling and recheck vitals at 1200", flag: "Charts the finding instead of acting on it" },
              { t: "Ask your preceptor whether this is worth a call" }
            ],
            why: "Early sepsis is a call now, not at rounds: treatment that starts hours earlier changes outcomes. Look before you call so you can give the provider the whole picture, including the central line and incisions, because a source matters. Run it past your preceptor if you like, but lead with your plan: “I’m calling the team about a possible early sepsis picture.”" },
          { id: "K1.3", type: "dropdown", step: "act",
            prompt: "Complete the SBAR.",
            parts: ["“I’m worried about early sepsis. His temperature went from ",
              { o: ["38.2 to 36.1 without acetaminophen", "38.2 to normal", "back down overnight"], a: 0 },
              ", he’s newly mottled at the knees, HR is up to 92, urine is down to 35 an hour, and platelets dropped from 210 to 142. ",
              { o: ["Could you come evaluate him now? I’d anticipate a lactate and cultures.", "I just wanted you to be aware.", "Should I keep watching?"], a: 0 }, "”"],
            why: "Name your concern first, then give the trend in numbers. “Back to normal” hides the most important change: a temperature that fell on its own after a fever. End with a clear ask so the provider knows what you need." }
        ] },
      { label: "Stage 2 · POD 4, 1200",
        show: [
          "The provider saw him at 0830: blood and urine cultures sent, lactate 3.1, broad-spectrum antibiotics started, 1 L lactated Ringer’s given.",
          "Now: temp 35.8 · HR 108 · MAP 66 · RR 26. Mottling has spread to mid-thigh.",
          "The lower third of the sternal incision is red, with cloudy drainage on the dressing.",
          "Oozing at the central line site through a fresh dressing. Labs: platelets 88 · INR 1.6 · fibrinogen pending."
        ],
        keep: ["1200: lactate 3.1 · MAP 66 · mottling to mid-thigh · sternal incision red with cloudy drainage · platelets 88 · INR 1.6 · line site oozing"],
        items: [
          { id: "K2.1", type: "matrix", step: "analyze",
            prompt: "Sort each finding: is it telling you about perfusion and sepsis, or about clotting?",
            cols: ["Sepsis and perfusion", "Clotting is failing"],
            rows: [
              { t: "Mottling spread from knees to mid-thigh", a: 0 },
              { t: "Lactate 3.1", a: 0 },
              { t: "Red sternal incision with cloudy drainage", a: 0 },
              { t: "Oozing at the central line site", a: 1 },
              { t: "Platelets 210 → 142 → 88", a: 1 },
              { t: "INR 1.6, not on anticoagulation", a: 1 }
            ],
            why: "Two problems are running together. Perfusion is getting worse and there is a likely source in the sternal wound. At the same time, platelets are falling, the INR is rising without a blood thinner, and a line site is oozing: clotting factors and platelets are being used up. That pattern in a septic patient points to disseminated intravascular coagulation (DIC)." },
          { id: "K2.2", type: "multi", step: "act",
            prompt: "What do you do now? Select all that apply.",
            options: [
              { t: "Call the provider again now with the new findings and the trend since 0800", c: true },
              { t: "Anticipate DIC labs: fibrinogen, D-dimer, PT/INR, aPTT, smear", c: true },
              { t: "Bleeding precautions: minimize sticks, hold pressure on the line site, no IM injections", c: true },
              { t: "Ask whether the surgical team should see the sternal wound", c: true },
              { t: "Ask before giving the scheduled subcutaneous heparin", c: true },
              { t: "Wait for the 1600 lactate before calling again", flag: "Sits on a worsening picture between scheduled labs" },
              { t: "Hold the antibiotics until the cultures come back", flag: "Delays sepsis treatment" }
            ],
            why: "A second call is not a nuisance call: the picture changed. Name both problems. The sternal wound may be the source and needs the surgeon. Falling platelets after cardiac surgery also make the team think about heparin-induced thrombocytopenia (HIT), so check before giving scheduled heparin. Document each call and the response in Clinician Communication." }
        ] },
      { label: "Stage 3 · POD 4, 1600",
        show: [
          "Norepinephrine started at 1300, now 8 mcg/min for MAP 60. HR 118. Temp 35.6. Newly confused, pulling at lines.",
          "Petechiae on the chest and arms. Pink urine in the Foley. Oozing from the old chest tube sites.",
          "Labs: platelets 52 · INR 2.1 · fibrinogen 110 · D-dimer markedly elevated · lactate 4.6."
        ],
        items: [
          { id: "K3.1", type: "single", step: "analyze",
            prompt: "What best explains the bleeding?",
            options: [
              { t: "DIC from sepsis: widespread clotting has used up platelets and fibrinogen, so he now bleeds", c: true },
              { t: "Surgical bleeding that needs a return to the OR", flag: "Misses the systemic picture: oozing from every site, not one" },
              { t: "Low platelets from the antibiotic alone" },
              { t: "Too much fluid diluted his clotting factors" }
            ],
            why: "Bleeding from many sites at once (lines, old tube sites, urine, skin) with low platelets and fibrinogen, a long INR and a very high D-dimer is consumption: DIC. It is treated by treating the cause (the infection and the source) and supporting the patient, with products as ordered for bleeding. A single surgical bleed doesn’t make petechiae and pink urine." },
          { id: "K3.2", type: "multi", step: "act",
            prompt: "What do you do? Select all that apply.",
            options: [
              { t: "Get the provider to the bedside now and tell the charge RN", c: true },
              { t: "Prepare for products as ordered (platelets, cryoprecipitate, plasma)", c: true },
              { t: "Ask about source control: the surgical team for the sternal wound, and whether the central line should come out", c: true },
              { t: "Escalate up the chain of command if you don’t get a timely response", c: true },
              { t: "Document each call, time and response in Clinician Communication", c: true },
              { t: "Apply soft restraints and wait for the provider to call back", flag: "Treats new confusion as behavior instead of worsening shock" }
            ],
            why: "This is full escalation: shock on a pressor, new confusion, and bleeding from DIC. Bring the team to the bedside, get products ready, and push for source control, because DIC won’t settle until the infection does. If the response isn’t timely, use the chain of command (2-100B). New confusion here is a perfusion problem, not a behavior problem." },
          { id: "K3.3", type: "single", step: "evaluate",
            prompt: "Looking back, which finding was the earliest clear reason to call?",
            options: [
              { t: "At 0800: the temperature fell from 38.2 to 36.1 without treatment, with new mottling and a rising heart rate", c: true },
              { t: "At 1200: the MAP dropped to 66" },
              { t: "At 1300: norepinephrine was needed" },
              { t: "At 1600: the petechiae appeared" }
            ],
            why: "The story was there at 0800, hiding behind a MAP of 74. A fever that fades on its own, new mottling, a creeping heart rate, less urine and falling platelets are small on their own and loud together. Calling then gave the team the earliest chance to treat. A good MAP is not the same as a stable patient." }
        ] }
    ]
  }
);
