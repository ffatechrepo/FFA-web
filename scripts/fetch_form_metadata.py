import re
import urllib.request

URL = (
    "https://docs.google.com/forms/d/e/"
    "1FAIpQLSegSNLr-bYmkP5v9lrl9agkFT2UIWUffwEU9FciCUu6Oyq-xQ/viewform"
)

html = urllib.request.urlopen(URL, timeout=20).read().decode("utf-8", "replace")
opts = list(dict.fromkeys(re.findall(r'data-value="([^"]+)"', html)))
entries = list(dict.fromkeys(re.findall(r"entry\.\d+", html)))
spreadsheet_refs = re.findall(r"spreadsheets/d/[a-zA-Z0-9_-]+", html)

print("course_options:", opts)
print("entry_ids:", entries)
print("spreadsheet_refs:", spreadsheet_refs[:5])
