# Lists Google Form questions and entry IDs for contact.html hidden fields.
$ErrorActionPreference = "Stop"

$formViewUrl = "https://docs.google.com/forms/d/e/1FAIpQLSegSNLr-bYmkP5v9lrl9agkFT2UIWUffwEU9FciCUu6Oyq-xQ/viewform"
$tmpPath = Join-Path $PSScriptRoot "..\.tmp-form-live.html"

Invoke-WebRequest -Uri $formViewUrl -OutFile $tmpPath | Out-Null
$content = Get-Content -Raw $tmpPath

if ($content -notmatch 'FB_PUBLIC_LOAD_DATA_\s*=\s*(\[.*?\]);') {
  throw "Could not read Google Form field data."
}

$data = $Matches[1]
$questionPattern = '\[\d+,"([^"]+)",[^\]]*\[\[(\d+),'

Write-Host ""
Write-Host "Google Form fields"
Write-Host "=================="
Write-Host ""

$foundEnrollment = $false
$foundMode = $false

[regex]::Matches($data, $questionPattern) | ForEach-Object {
  $title = $_.Groups[1].Value
  $entryId = $_.Groups[2].Value
  Write-Host ("{0,-28} entry.{1}" -f $title, $entryId)

  if ($title -eq "Enrollment Status") { $foundEnrollment = $true }
  if ($title -eq "Mode of Enquiry") { $foundMode = $true }
}

Write-Host ""

if (-not $foundEnrollment -or -not $foundMode) {
  Write-Host "Missing required Google Form questions."
  Write-Host "Add these two Short answer questions in Google Form (not visible on website):"
  Write-Host "  1. Enrollment Status"
  Write-Host "  2. Mode of Enquiry"
  Write-Host ""
  Write-Host "Then run this script again and update enquiry-form-config.js with the entry IDs."
  exit 1
}

Write-Host "Both required questions are present. Update enquiry-form-config.js with the entry IDs above."
Write-Host ""
