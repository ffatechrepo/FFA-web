/**
 * FFA website enquiries → FFA-Database
 *
 * FLOW:
 *   Website → Google Form → Enquiry Details (new row)
 *
 * Auto-fills on each NEW submission (only if cells are empty):
 *   Enrollment Status → "Yet to Confirm"
 *   Mode of Enquiry    → "Website"
 *
 * You can manually change any row later (Enrolled, Inperson, etc.)
 * without errors — do NOT use ARRAYFORMULA for these columns.
 *
 * ONE-TIME SETUP
 * 1. Open FFA-Database → Extensions → Apps Script → paste this file → Save.
 * 2. Run removeEnquiryFormulas() to clear broken ARRAYFORMULA cells.
 * 3. Run setupEnquiryPipeline() → Review permissions → Allow.
 * 4. Submit a test enquiry on the website.
 *
 * OPTIONAL: run backfillEnquiryDetails() once for older empty rows.
 */

var PIPELINE = {
  ENQUIRY_SHEETS: ['Enquiry Details', 'Form_Responses2'],
  ENROLLMENT_STATUS_VALUE: 'Yet to Confirm',
  MODE_OF_ENQUIRY_VALUE: 'Website',
  ENROLLMENT_STATUS_HEADER: 'Enrollment Status',
  MODE_OF_ENQUIRY_HEADER: 'Mode of Enquiry',
  TIMESTAMP_HEADERS: ['Timestamp', 'Date', 'Submitted', 'Submitted At']
};

/**
 * Run once: removes ARRAYFORMULA from Enrollment Status / Mode of Enquiry.
 * ARRAYFORMULA blocks manual edits and causes #REF! errors.
 */
function removeEnquiryFormulas() {
  var sheet = getEnquirySheet_();
  var headers = getHeaderRow_(sheet);
  assertRequiredHeaders_(headers);

  var enrollmentCol = headers.indexOf(PIPELINE.ENROLLMENT_STATUS_HEADER) + 1;
  var modeCol = headers.indexOf(PIPELINE.MODE_OF_ENQUIRY_HEADER) + 1;

  sheet.getRange(2, enrollmentCol).clearContent();
  sheet.getRange(2, modeCol).clearContent();

  Logger.log('Cleared formulas in row 2 of columns: ' + enrollmentCol + ', ' + modeCol);
  Logger.log('You can now type Enrolled / Inperson manually without #REF! errors.');
}

/**
 * Preferred setup: trigger + backfill only (no ARRAYFORMULA).
 */
function setupEnquiryPipeline() {
  var sheet = getEnquirySheet_();
  var headers = getHeaderRow_(sheet);
  assertRequiredHeaders_(headers);

  removeEnquiryFormulas();
  var updated = backfillEnquiryDetails_(sheet, headers);
  installFormSubmitTrigger_();

  Logger.log('Enquiry pipeline ready on spreadsheet: ' + sheet.getParent().getName());
  Logger.log('Target sheet: ' + sheet.getName());
  Logger.log('Rows backfilled: ' + updated);
}

/**
 * Fills defaults when a new Google Form response arrives.
 */
function onFormSubmit(e) {
  if (!e || !e.range) {
    return;
  }

  fillDefaultColumnsOnRow_(e.range.getSheet(), e.range.getRow());
}

function backfillEnquiryDetails() {
  var sheet = getEnquirySheet_();
  var headers = getHeaderRow_(sheet);
  assertRequiredHeaders_(headers);
  Logger.log('Rows updated: ' + backfillEnquiryDetails_(sheet, headers));
}

function backfillEnquiryDetails_(sheet, headers) {
  var enrollmentCol = headers.indexOf(PIPELINE.ENROLLMENT_STATUS_HEADER) + 1;
  var modeCol = headers.indexOf(PIPELINE.MODE_OF_ENQUIRY_HEADER) + 1;
  var timestampCol = findHeaderIndex_(headers, PIPELINE.TIMESTAMP_HEADERS) + 1;
  var lastRow = sheet.getLastRow();
  var updated = 0;

  for (var row = 2; row <= lastRow; row++) {
    if (timestampCol > 0 && !normalizeCell_(sheet.getRange(row, timestampCol).getValue())) {
      continue;
    }

    var enrollmentCell = sheet.getRange(row, enrollmentCol);
    var modeCell = sheet.getRange(row, modeCol);
    var changed = false;

    if (!normalizeCell_(enrollmentCell.getValue())) {
      enrollmentCell.setValue(PIPELINE.ENROLLMENT_STATUS_VALUE);
      changed = true;
    }

    if (!normalizeCell_(modeCell.getValue())) {
      modeCell.setValue(PIPELINE.MODE_OF_ENQUIRY_VALUE);
      changed = true;
    }

    if (changed) {
      updated++;
    }
  }

  return updated;
}

function fillDefaultColumnsOnRow_(sheet, row) {
  var headers = getHeaderRow_(sheet);
  assertRequiredHeaders_(headers);

  var enrollmentCol = headers.indexOf(PIPELINE.ENROLLMENT_STATUS_HEADER) + 1;
  var modeCol = headers.indexOf(PIPELINE.MODE_OF_ENQUIRY_HEADER) + 1;
  var enrollmentCell = sheet.getRange(row, enrollmentCol);
  var modeCell = sheet.getRange(row, modeCol);

  if (!normalizeCell_(enrollmentCell.getValue())) {
    enrollmentCell.setValue(PIPELINE.ENROLLMENT_STATUS_VALUE);
  }

  if (!normalizeCell_(modeCell.getValue())) {
    modeCell.setValue(PIPELINE.MODE_OF_ENQUIRY_VALUE);
  }
}

function getEnquirySheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  for (var i = 0; i < PIPELINE.ENQUIRY_SHEETS.length; i++) {
    var sheet = ss.getSheetByName(PIPELINE.ENQUIRY_SHEETS[i]);
    if (sheet) {
      return sheet;
    }
  }

  throw new Error(
    'Missing enquiry sheet. Expected one of: ' + PIPELINE.ENQUIRY_SHEETS.join(', ')
  );
}

function assertRequiredHeaders_(headers) {
  if (headers.indexOf(PIPELINE.ENROLLMENT_STATUS_HEADER) < 0) {
    throw new Error('Missing column header: ' + PIPELINE.ENROLLMENT_STATUS_HEADER);
  }
  if (headers.indexOf(PIPELINE.MODE_OF_ENQUIRY_HEADER) < 0) {
    throw new Error('Missing column header: ' + PIPELINE.MODE_OF_ENQUIRY_HEADER);
  }
}

function getHeaderRow_(sheet) {
  var lastColumn = Math.max(sheet.getLastColumn(), 1);
  return sheet.getRange(1, 1, 1, lastColumn).getValues()[0].map(function (header) {
    return String(header || '').trim();
  });
}

function findHeaderIndex_(headers, candidates) {
  for (var i = 0; i < candidates.length; i++) {
    var index = headers.indexOf(candidates[i]);
    if (index >= 0) {
      return index;
    }
  }
  return -1;
}

function normalizeCell_(value) {
  return String(value === undefined || value === null ? '' : value).trim();
}

function installFormSubmitTrigger_() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === 'onFormSubmit') {
      ScriptApp.deleteTrigger(trigger);
    }
  });

  ScriptApp.newTrigger('onFormSubmit')
    .forSpreadsheet(SpreadsheetApp.getActive())
    .onFormSubmit()
    .create();
}
