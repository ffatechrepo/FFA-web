/**
 * Hidden Google Form fields for enquiry auto-fill.
 * These are NOT shown on the website — they send default values with each submission.
 *
 * SETUP (one time in Google Form editor):
 *   1. Add Short answer question: "Enrollment Status"
 *   2. Add Short answer question: "Mode of Enquiry"
 *   3. Run: powershell -File scripts/fetch-google-form-entries.ps1
 *   4. Paste the entry IDs below and save this file.
 */
(function () {
  "use strict";

  window.ENQUIRY_FORM_HIDDEN = {
    enrollmentStatus: {
      entryId: "",
      value: "Yet to Confirm",
    },
    modeOfEnquiry: {
      entryId: "",
      value: "Website",
    },
  };
})();
