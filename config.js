/* All tunables live here. index.html and app.js never need editing to
   change where responses go or what the page is called. */
window.CHECKIN_CONFIG = {
  title: "CTICU Case Check-In",
  unit: "5 West CVICU",

  // FormSubmit form ID (the random string from the activation email).
  // Leave "" until activated: the page then runs in local mode, and the
  // learner can only download their answers. A stale or wrong ID fails
  // silently into local mode, so keep this in sync with the device copy.
  formSubmitId: "",

  // Subject token the Power Automate trigger filters on. Keep it unique
  // across all FormSubmit forms (no em-dashes or other punctuation).
  subjectToken: "CTICU CASE CHECKIN",

  // Shown on the start screen as the role choices.
  roles: ["Experienced hire", "New graduate (RNRP)", "Float pool", "Other"],

  // Minimum characters per answer before a stage can be committed.
  minAnswerChars: 15,

  // Links out to the public Hub pathway for review after a case.
  hubPathwayUrl: "https://scottbrickner.github.io/ctsurg-hub/pathways/cticu-core/"
};
