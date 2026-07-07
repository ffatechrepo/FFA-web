# One-time Google setup for FFA enquiry auto-fill.
$ErrorActionPreference = "Stop"

$repoRoot = Split-Path $PSScriptRoot -Parent
$codePath = Join-Path $repoRoot "google-apps-script\enquiry-sync\Code.gs"
$formEditUrl = "https://docs.google.com/forms/d/e/1FAIpQLSegSNLr-bYmkP5v9lrl9agkFT2UIWUffwEU9FciCUu6Oyq-xQ/edit"
$defaultSheetUrl = "https://docs.google.com/spreadsheets/d/1_p3UAce4BED4759mpYqzgJrDJHfcCz8O59vVTA2C0y0/edit"

Write-Host ""
Write-Host "FFA enquiry auto-fill setup"
Write-Host "==========================="
Write-Host ""

if (-not (Test-Path $codePath)) {
  throw "Apps Script file not found: $codePath"
}

Get-Content -Raw $codePath | Set-Clipboard
Write-Host "[1/4] Copied Apps Script to your clipboard."
Write-Host ""

$sheetUrl = Read-Host "Paste your FFA-Database Google Sheets URL (press Enter for saved link)"
if (-not $sheetUrl.Trim()) {
  $sheetUrl = $defaultSheetUrl
}

if ($sheetUrl.Trim()) {
  if ($sheetUrl -match "spreadsheets/d/([a-zA-Z0-9_-]+)") {
    $sheetId = $Matches[1]
    Start-Process "https://docs.google.com/spreadsheets/d/$sheetId/edit"
    Write-Host "[2/4] Opened FFA-Database in your browser."
  } else {
    Write-Host "[2/4] Could not read a spreadsheet ID from that URL. Open FFA-Database manually."
  }
} else {
  Write-Host "[2/4] Open FFA-Database in Google Sheets manually."
}

Write-Host ""
Write-Host "[3/4] In Google Form editor (opened in browser):"
Write-Host "      Add two Short answer questions (exact titles):"
Write-Host "        - Enrollment Status"
Write-Host "        - Mode of Enquiry"
Write-Host "      Save the form."
Write-Host ""
Write-Host "      Then run: powershell -File scripts/fetch-google-form-entries.ps1"
Write-Host "      Copy the entry IDs into enquiry-form-config.js"
Write-Host ""
Write-Host "      OPTIONAL Apps Script (auto-fill + email notifications):"
Write-Host "      FFA-Database -> Extensions -> Apps Script -> paste Code.gs -> Save"
Write-Host "      Run setupEnquiryPipeline() then testEnquiryNotification()"
Write-Host "      Check fractalsfolksarts@gmail.com for the test email."
Write-Host ""
Write-Host "      QUICK alternative (no script): Google Form -> Responses tab"
Write-Host "      -> three-dot menu -> Get email notifications for new responses"
Write-Host ""
Write-Host "[4/4] Submit a test enquiry on the website."
Write-Host "      Check Form_Responses2 for:"
Write-Host "        Enrollment Status = Yet to Confirm"
Write-Host "        Mode of Enquiry    = Website"
Write-Host ""

Start-Process $formEditUrl
