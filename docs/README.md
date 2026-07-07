# Documentation

## Website

| File | Description |
|------|-------------|
| [`WEBSITE.md`](WEBSITE.md) | **Website guide** — pages, common updates, contact form, publishing |

## Business documents

| File | Description |
|------|-------------|
| `BUSINESS-PLAN.md` | Full operational & financial plan (source) |
| `BUSINESS-PLAN.pdf` | PDF export of the business plan |
| `Fractals-Folks-Arts-Investor-Deck.pptx` | Investor / partner / customer presentation |

## Regenerate files

From the project root:

```powershell
pip install python-pptx fpdf2
python scripts/build_business_plan_pdf.py
python scripts/build_investor_presentation.py
```

After editing `BUSINESS-PLAN.md`, run the PDF script again. The PowerPoint deck is generated from fixed slide content in `scripts/build_investor_presentation.py` — edit that script to change presentation text.
