/* Case library registry. One entry per case or practice set.
   The page loads only the files it needs:
     no ?cases=        -> every entry with listed: true
     ?cases=G,H,P1     -> exactly those, in that order (listed or not)
   Bump an entry's v when its file changes (GitHub Pages caches hard).
   Tags drive the NPD catalog; they are not shown to learners.
   Tag vocab: cases/README.md. */
window.CHECKIN_REGISTRY = [
  { id: "A", file: "cases/A.js", v: 1, kind: "case", listed: true, minutes: 30,
    title: "Routine CABG: the first six hours",
    tags: { akat: ["Hemodynamics", "Invasive Ventilation"], rlp: ["A"], benner: ["advanced beginner", "competent"],
            patient: "CT surgical", ecco: ["Cardiovascular 4", "Hemodynamic 2"], topics: ["CPB", "vasoplegia", "early extubation"], tiers: ["core"] } },
  { id: "B", file: "cases/B.js", v: 1, kind: "case", listed: true, minutes: 30,
    title: "AVR: pacing, POAF, and arrest after sternotomy",
    tags: { akat: ["Acute Coronary Syndrome", "Multisystem Disorders"], rlp: ["A", "C"], benner: ["advanced beginner", "competent"],
            patient: "CT surgical", ecco: ["Cardiovascular 2", "Cardiovascular 4"], topics: ["epicardial pacing", "POAF", "CALS"], tiers: ["core"] } },
  { id: "C", file: "cases/C.js", v: 1, kind: "case", listed: true, minutes: 30,
    title: "Aortic arch repair: BP limits, kidneys, and neuro",
    tags: { akat: ["Acute Kidney Injury", "Fluid and Electrolytes", "Neurologic Assessment", "Glycemic Control"], rlp: ["A", "C"], benner: ["advanced beginner", "competent"],
            patient: "CT surgical", ecco: ["Cardiovascular 2", "Renal 1", "Neurologic 2"], topics: ["DHCA", "AKI", "spinal cord ischemia"], tiers: ["core"] } },

  /* D–F reserved for the CTS Orientation Pathway scenarios. */

  { id: "G", file: "cases/G.js", v: 1, kind: "case", listed: false, minutes: 25,
    title: "Pneumonia to ARDS: the first four days",
    tags: { akat: ["Respiratory Failure and ARDS", "Patient Management", "Oxygenation and Ventilation", "Invasive Ventilation", "Fluid and Electrolytes"],
            rlp: ["C"], benner: ["advanced beginner"], patient: "General ICU",
            ecco: ["Pulmonary 1", "Pulmonary 2", "Global Perspectives 2"], topics: ["ARDS", "P/F ratio", "lung-protective ventilation", "prone positioning", "SAT/SBT", "delirium", "VAE prevention", "conservative fluids"], tiers: ["core"] } },
  { id: "H", file: "cases/H.js", v: 1, kind: "case", listed: false, minutes: 25,
    title: "Low-EF CABG: arrival to day one",
    tags: { akat: ["Patient Management", "Heart Failure", "Hemodynamics", "Fluid and Electrolytes"],
            rlp: ["A", "B", "C"], benner: ["advanced beginner"], patient: "CT surgical",
            ecco: ["Global Perspectives 2", "Cardiovascular 3", "Cardiovascular 4", "Hemodynamic 2"], topics: ["OR-to-ICU handoff", "pain vs agitation", "low cardiac output", "inotropes", "diuresis K/Mg", "early mobility"], tiers: ["core"] } },
  { id: "I", file: "cases/I.js", v: 1, kind: "case", listed: false, minutes: 20,
    title: "Heart failure, a quiet delirium, and a falling sodium",
    tags: { akat: ["Neurologic Assessment", "Fluid and Electrolytes", "Heart Failure", "Patient Management"],
            rlp: ["C"], benner: ["advanced beginner"], patient: "General ICU",
            ecco: ["Neurologic 1", "Renal 1", "Cardiovascular 3", "Global Perspectives 2"], topics: ["hypoactive delirium", "CAM-ICU", "hyponatremia", "GCS", "stroke recognition"], tiers: ["core"] } },

  { id: "J", file: "cases/J.js", v: 1, kind: "case", listed: false, minutes: 25,
    title: "Post-op bleeding: the trend you chart past",
    tags: { akat: ["Hemodynamics", "Transfusion Management", "Multisystem Disorders"],
            rlp: ["A", "C"], benner: ["advanced beginner"], patient: "CT surgical",
            ecco: ["Cardiovascular 4", "Hemodynamic 2"], topics: ["chest tube output", "post-op bleeding", "call thresholds", "SBAR", "tamponade", "emergent resternotomy"], tiers: ["core"] } },

  { id: "K", file: "cases/K.js", v: 1, kind: "case", listed: false, minutes: 25,
    title: "Small changes, good numbers: sepsis to DIC",
    tags: { akat: ["Multisystem Disorders", "Hemodynamics", "Transfusion Management", "Patient Management"],
            rlp: ["C"], benner: ["advanced beginner"], patient: "CT surgical",
            ecco: ["Multisystem 1", "Hematology and Immunology 1", "Cardiovascular 4"], topics: ["sepsis", "subtle deterioration", "mottling", "falling temperature", "DIC", "HIT", "sternal wound infection", "SBAR"], tiers: ["core"] } },

  { id: "P1", file: "cases/P1.js", v: 1, kind: "practice", listed: false, minutes: 12,
    title: "Practice set 1 · AKAT-style",
    tags: { akat: ["Patient Management", "Respiratory Failure and ARDS", "Heart Failure", "Neurologic Assessment", "Fluid and Electrolytes"],
            rlp: [], benner: ["advanced beginner"], patient: "Mixed", ecco: ["Global Perspectives 2", "Pulmonary 1"], topics: ["exam practice"], tiers: ["core"] } },
  { id: "P2", file: "cases/P2.js", v: 1, kind: "practice", listed: false, minutes: 12,
    title: "Practice set 2 · AKAT-style",
    tags: { akat: ["Patient Management", "Respiratory Failure and ARDS", "Heart Failure", "Neurologic Assessment", "Fluid and Electrolytes"],
            rlp: [], benner: ["advanced beginner"], patient: "Mixed", ecco: ["Global Perspectives 2", "Pulmonary 1"], topics: ["exam practice"], tiers: ["core"] } },
  { id: "P3", file: "cases/P3.js", v: 1, kind: "practice", listed: false, minutes: 12,
    title: "Practice set 3 · AKAT-style",
    tags: { akat: ["Patient Management", "Respiratory Failure and ARDS", "Heart Failure", "Neurologic Assessment", "Fluid and Electrolytes"],
            rlp: [], benner: ["advanced beginner"], patient: "Mixed", ecco: ["Global Perspectives 2", "Pulmonary 1"], topics: ["exam practice"], tiers: ["core"] } }
];
