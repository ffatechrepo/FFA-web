"""Generate PDF from docs/BUSINESS-PLAN.md."""

import re
from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parents[1]
MD = ROOT / "docs" / "BUSINESS-PLAN.md"
OUT = ROOT / "docs" / "BUSINESS-PLAN.pdf"

# Colors (RGB)
OLIVE = (77, 87, 49)
BROWN = (43, 33, 24)
TERRACOTTA = (182, 83, 52)
MUTED = (92, 74, 58)


class PlanPDF(FPDF):
    def header(self):
        if self.page_no() == 1:
            return
        self.set_font("Helvetica", "I", 8)
        self.set_text_color(*MUTED)
        self.cell(0, 8, "FRACTALs-FOLKs & ARTs - Business Plan", align="L")
        self.ln(4)

    def footer(self):
        self.set_y(-12)
        self.set_font("Helvetica", "I", 8)
        self.set_text_color(*MUTED)
        self.cell(0, 8, f"Page {self.page_no()}", align="C")

    @property
    def content_w(self) -> float:
        return self.w - self.l_margin - self.r_margin

    def chapter_title(self, text: str) -> None:
        self.ln(4)
        self.set_font("Helvetica", "B", 14)
        self.set_text_color(*OLIVE)
        self.multi_cell(self.content_w, 8, text)
        self.ln(2)

    def sub_title(self, text: str) -> None:
        self.ln(2)
        self.set_font("Helvetica", "B", 11)
        self.set_text_color(*TERRACOTTA)
        self.multi_cell(self.content_w, 7, text)
        self.ln(1)

    def body(self, text: str) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*BROWN)
        self.multi_cell(self.content_w, 5.5, text)
        self.ln(1)

    def bullet(self, text: str) -> None:
        self.set_font("Helvetica", "", 10)
        self.set_text_color(*BROWN)
        self.multi_cell(self.content_w, 5.5, f"  -  {text}")
        self.ln(0.5)


def ascii_safe(text: str) -> str:
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    replacements = {
        "₹": "Rs. ",
        "–": "-",
        "—": "-",
        "•": "-",
        "·": "|",
        "’": "'",
        "‘": "'",
        "“": '"',
        "”": '"',
        "…": "...",
        "→": "->",
        "←": "<-",
    }
    for old, new in replacements.items():
        text = text.replace(old, new)
    return text.encode("latin-1", "replace").decode("latin-1").strip()


def parse_table(lines: list[str], start: int) -> tuple[list[list[str]], int]:
    rows = []
    i = start
    while i < len(lines) and "|" in lines[i]:
        if re.match(r"^\s*\|?[\s\-:|]+\|?\s*$", lines[i]):
            i += 1
            continue
        cells = [ascii_safe(c.strip()) for c in lines[i].strip().strip("|").split("|")]
        rows.append(cells)
        i += 1
    return rows, i


def render_table(pdf: PlanPDF, rows: list[list[str]]) -> None:
    if not rows:
        return
    col_count = max(len(r) for r in rows)
    width = (pdf.w - pdf.l_margin - pdf.r_margin) / col_count
    pdf.set_font("Helvetica", "", 8)
    for ri, row in enumerate(rows):
        if ri == 0:
            pdf.set_fill_color(240, 235, 225)
            pdf.set_text_color(*OLIVE)
            pdf.set_font("Helvetica", "B", 8)
        else:
            pdf.set_fill_color(255, 252, 246)
            pdf.set_text_color(*BROWN)
            pdf.set_font("Helvetica", "", 8)
        for ci in range(col_count):
            cell = row[ci] if ci < len(row) else ""
            pdf.cell(width, 6, cell[:80], border=1, fill=True)
        pdf.ln()
    pdf.ln(2)


def build() -> Path:
    lines = [ascii_safe(line) for line in MD.read_text(encoding="utf-8").splitlines()]

    pdf = PlanPDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    pdf.add_page()
    pdf.set_margins(18, 18, 18)

    # Cover
    pdf.set_font("Helvetica", "B", 22)
    pdf.set_text_color(*OLIVE)
    pdf.ln(25)
    w = pdf.content_w
    pdf.multi_cell(w, 10, "FRACTALs-FOLKs & ARTs")
    pdf.set_font("Helvetica", "", 14)
    pdf.set_text_color(*TERRACOTTA)
    pdf.multi_cell(w, 8, "Business Plan")
    pdf.ln(8)
    pdf.set_font("Helvetica", "", 10)
    pdf.set_text_color(*MUTED)
    pdf.multi_cell(
        w,
        6,
        "Operational & Financial Plan\n"
        "MSME UDYAM-TN-12-0085713 - ISO 9001:2015\n"
        "Chennai - www.fractalsfolksarts.com",
    )
    pdf.add_page()

    i = 0
    while i < len(lines):
        line = lines[i].rstrip()

        if not line or line == "---":
            i += 1
            continue

        if line.startswith("# "):
            pdf.chapter_title(ascii_safe(line[2:]))
            i += 1
            continue

        if line.startswith("## "):
            pdf.chapter_title(ascii_safe(line[3:]))
            i += 1
            continue

        if line.startswith("### "):
            pdf.sub_title(ascii_safe(line[4:]))
            i += 1
            continue

        if line.startswith("> "):
            pdf.set_font("Helvetica", "I", 9)
            pdf.set_text_color(*MUTED)
            pdf.multi_cell(pdf.content_w, 5, ascii_safe(line[2:]))
            pdf.ln(1)
            i += 1
            continue

        if line.startswith("|"):
            rows, i = parse_table(lines, i)
            render_table(pdf, rows)
            continue

        if line.startswith("- [ ]"):
            pdf.bullet(ascii_safe(line[6:]) + " (pending)")
            i += 1
            continue

        if line.startswith("- "):
            pdf.bullet(ascii_safe(line[2:]))
            i += 1
            continue

        if line.startswith("```"):
            i += 1
            block = []
            while i < len(lines) and not lines[i].startswith("```"):
                block.append(lines[i])
                i += 1
            if block:
                pdf.set_font("Courier", "", 8)
                pdf.set_text_color(*MUTED)
                pdf.multi_cell(pdf.content_w, 4.5, ascii_safe("\n".join(block)))
                pdf.ln(2)
            i += 1
            continue

        if line.strip():
            pdf.body(ascii_safe(line))
        i += 1

    OUT.parent.mkdir(parents=True, exist_ok=True)
    pdf.output(str(OUT))
    return OUT


if __name__ == "__main__":
    path = build()
    print(f"Created: {path}")
