/* All tunables live here. index.html and app.js never need editing to
   change where responses go or what the page is called. */
window.CHECKIN_CONFIG = {
  title: "CTICU Case Check-In",
  unit: "5 West CVICU",

  // Power Automate "When an HTTP request is received" URL (Who can trigger:
  // Anyone). Leave "" until the flow exists: the page then runs in local
  // mode and learners can only download their answers.
  flowUrl: "https://314957a90d79eb7ba14f25821aff01.0d.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/17/workflows/a70145b47f8d4246b262dc794aede68c/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=fMu-eAsUygm1ykqjVZU7cupUmwJu-j4ZVAvdclHN1gg",

  // Shared key the flow checks before it creates a list item. It sits in
  // public page source, so it only filters out junk; it is not security.
  // Must match the value in the flow's Condition step.
  flowKey: "5W-CASE-CHECKIN",

  // Legacy FormSubmit route (unused when flowUrl is set).
  formSubmitId: "",
  subjectToken: "CTICU CASE CHECKIN",

  // Shown on the start screen as the role choices.
  roles: ["Experienced hire", "New graduate (RNRP)", "Float pool", "Other"],

  // Minimum characters per answer before a stage can be committed.
  minAnswerChars: 15,

  // Links out to the public Hub pathway for review after a case.
  hubPathwayUrl: "https://scottbrickner.github.io/ctsurg-hub/pathways/cticu-core/"
};
