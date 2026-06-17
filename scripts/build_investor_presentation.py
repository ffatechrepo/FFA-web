"""Generate FRACTALs-FOLKs & ARTs investor / partner / customer deck (.pptx)."""

from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.util import Inches, Pt

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "Fractals-Folks-Arts-Investor-Deck.pptx"
LOGO = ROOT / "assets" / "logo.png"
LOGO_TITLE = ROOT / "assets" / "logo-title.png"
SLIDE_W = 13.333

# Brand palette
CREAM = RGBColor(251, 244, 234)
PAPER = RGBColor(255, 250, 242)
BROWN = RGBColor(43, 33, 24)
BROWN_MID = RGBColor(93, 46, 23)
TERRACOTTA = RGBColor(182, 83, 52)
OCHRE = RGBColor(212, 148, 67)
OLIVE = RGBColor(77, 87, 49)
OLIVE_DEEP = RGBColor(39, 48, 24)
WHITE = RGBColor(255, 255, 255)
MUTED = RGBColor(92, 74, 58)


def set_slide_bg(slide, color: RGBColor) -> None:
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_logo(
    slide,
    *,
    width: float = 1.35,
    top: float = 0.55,
    center: bool = True,
    left: float | None = None,
) -> float:
    """Add logo image; returns vertical space used below logo (inches)."""
    if not LOGO.exists():
        return 0.0

    height = width
    logo_left = (SLIDE_W - width) / 2 if center and left is None else (left or 0.7)
    slide.shapes.add_picture(
        str(LOGO),
        Inches(logo_left),
        Inches(top),
        width=Inches(width),
        height=Inches(height),
    )

    used = top + height + 0.15

    if LOGO_TITLE.exists() and center:
        title_w = 4.2
        title_h = 0.55
        title_left = (SLIDE_W - title_w) / 2
        slide.shapes.add_picture(
            str(LOGO_TITLE),
            Inches(title_left),
            Inches(used),
            width=Inches(title_w),
            height=Inches(title_h),
        )
        used += title_h + 0.2

    return used


def add_logo_mark(slide, *, width: float = 0.5, right: float = 0.45, top: float = 0.35) -> None:
    """Small logo watermark (top-right) on content slides."""
    if not LOGO.exists():
        return
    left = SLIDE_W - right - width
    slide.shapes.add_picture(
        str(LOGO),
        Inches(left),
        Inches(top),
        width=Inches(width),
        height=Inches(width),
    )


def add_title_block(slide, title: str, subtitle: str = "", *, light: bool = False) -> None:
    title_color = WHITE if light else BROWN
    sub_color = RGBColor(230, 220, 205) if light else MUTED
    box = slide.shapes.add_textbox(Inches(0.7), Inches(0.55), Inches(11.9), Inches(1.2))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(34)
    p.font.bold = True
    p.font.color.rgb = title_color
    p.font.name = "Calibri"
    if subtitle:
        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(16)
        p2.font.color.rgb = sub_color
        p2.space_before = Pt(8)


def add_accent_bar(slide, top: float = 0.35) -> None:
    shape = slide.shapes.add_shape(
        1, Inches(0.7), Inches(top), Inches(1.4), Inches(0.08)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = OCHRE
    shape.line.fill.background()


def add_bullets(slide, items: list[str], left=0.9, top=1.85, width=11.5, height=4.8, *, light=False):
    box = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = box.text_frame
    tf.word_wrap = True
    color = CREAM if light else BROWN
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = item
        p.level = 0
        p.font.size = Pt(18 if not light else 17)
        p.font.color.rgb = color
        p.space_after = Pt(10)
        p.font.name = "Calibri"


def add_two_column(slide, left_title, left_items, right_title, right_items):
    add_bullets(slide, [left_title, *left_items], left=0.75, top=1.75, width=5.6, height=4.5)
    add_bullets(slide, [right_title, *right_items], left=6.65, top=1.75, width=5.6, height=4.5)


def slide_cover(prs: Presentation) -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, OLIVE_DEEP)
    content_top = add_logo(slide, width=1.45, top=0.65, center=True)
    add_accent_bar(slide, content_top + 0.15)
    box = slide.shapes.add_textbox(Inches(0.7), Inches(content_top + 0.35), Inches(11.5), Inches(2.5))
    tf = box.text_frame
    p = tf.paragraphs[0]
    p.text = "FRACTALs-FOLKs & ARTs"
    p.font.size = Pt(44)
    p.font.bold = True
    p.font.color.rgb = WHITE
    p.font.name = "Calibri"
    p2 = tf.add_paragraph()
    p2.text = "Structured Art Education · Heritage · Excellence"
    p2.font.size = Pt(20)
    p2.font.color.rgb = OCHRE
    p2.space_before = Pt(12)
    p3 = tf.add_paragraph()
    p3.text = "Investor · Partner · Customer Presentation"
    p3.font.size = Pt(16)
    p3.font.color.rgb = CREAM
    p3.space_before = Pt(24)
    foot = slide.shapes.add_textbox(Inches(0.7), Inches(6.5), Inches(11), Inches(0.6))
    fp = foot.text_frame.paragraphs[0]
    fp.text = "Chennai · MSME Registered · ISO 9001:2015 · www.fractalsfolksarts.com"
    fp.font.size = Pt(12)
    fp.font.color.rgb = RGBColor(200, 195, 180)


def slide_section(prs: Presentation, title: str, subtitle: str = "") -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, TERRACOTTA)
    add_logo(slide, width=1.0, top=0.85, center=True)
    box = slide.shapes.add_textbox(Inches(0.8), Inches(3.15), Inches(11.4), Inches(2))
    tf = box.text_frame
    p = tf.paragraphs[0]
    p.text = title
    p.font.size = Pt(40)
    p.font.bold = True
    p.font.color.rgb = WHITE
    if subtitle:
        p2 = tf.add_paragraph()
        p2.text = subtitle
        p2.font.size = Pt(18)
        p2.font.color.rgb = CREAM
        p2.space_before = Pt(14)


def slide_content(prs: Presentation, title: str, subtitle: str, bullets: list[str]) -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, PAPER)
    add_logo_mark(slide)
    add_accent_bar(slide)
    add_title_block(slide, title, subtitle)
    add_bullets(slide, bullets)


def slide_content_dark(prs: Presentation, title: str, subtitle: str, bullets: list[str]) -> None:
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide, OLIVE)
    add_logo_mark(slide)
    add_accent_bar(slide)
    add_title_block(slide, title, subtitle, light=True)
    add_bullets(slide, bullets, light=True)


def build() -> Path:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    slide_cover(prs)

    slide_section(prs, "The Opportunity", "Growing demand for credible, structured creative education")

    slide_content(
        prs,
        "Problem & Opportunity",
        "Parents and learners want more than casual hobby classes",
        [
            "Families seek safe, structured after-school enrichment beyond academics",
            "Adults want stress relief and skill-building with visible progress",
            "Indian folk art interest is rising — few studios offer heritage + modern painting together",
            "Market gap: trusted, certified academies with small batches and clear learning pathways",
            "Chengalpattu–Vandalur corridor: growing residential base, underserved quality art studios",
        ],
    )

    slide_content(
        prs,
        "Our Solution",
        "Foundation to Mastery — Where Creativity Meets Tradition",
        [
            "ISO-certified, MSME-registered art academy with structured curriculum",
            "Programs: Kids (3+), Painting (acrylic/oil/watercolor/sketch), Indian Folk & Tanjore",
            "Personalized mentoring, project-based learning, student showcases & exhibitions",
            "Trial-to-enrolment funnel via website, phone, and Instagram",
            "Studio: Polacheri, Chennai — hands-on community + cultural authenticity",
        ],
    )

    slide_content_dark(
        prs,
        "Credentials & Trust",
        "Built for parents, institutions, and partners",
        [
            "Government of India MSME registered — UDYAM-TN-12-0085713",
            "ISO 9001:2015 certified quality management for teaching processes",
            "Founder: 8+ years art education; Fine Arts + ongoing MFA; structured methodology",
            "Student exhibitions, community programs, and documented learning progress",
            "Ideal partner for schools, corporates, and cultural initiatives",
        ],
    )

    slide_section(prs, "Programs & Revenue", "Multiple streams · Recurring enrolments · Seasonal upside")

    slide_content(
        prs,
        "Core Programs",
        "Designed for retention and upsell",
        [
            "Kids Art Classes (3+): colouring, drawing, colour pencil, oil pastel, poster colour",
            "Painting Courses: acrylic, oil, watercolor, pencil, charcoal, pastel",
            "Folk & Traditional: Madhubani, Warli, Tanjore (modular specialisation)",
            "Premium: 1:1 mentoring, portfolio prep, private group sessions",
            "Seasonal: summer/holiday camps · B2B school & corporate workshops",
        ],
    )

    slide_content(
        prs,
        "Pricing Framework (Illustrative)",
        "Flexible tiers — materials as add-on for premium modules",
        [
            "Kids group: ₹2,500 – ₹3,500 / month (8 sessions, max 8–10 students)",
            "Adult foundation: ₹3,500 – ₹5,000 / month · Advanced: ₹5,000 – ₹7,000",
            "Folk/Tanjore module: ₹4,500 – ₹8,000 per 6–8 week cycle",
            "Summer camp: ₹3,500 – ₹6,000 per child · Corporate workshop: ₹8K – ₹25K / event",
            "Trial class: ₹299 – ₹499 (creditable toward enrolment)",
        ],
    )

    slide_content_dark(
        prs,
        "Business Model",
        "Service-led · Asset-light · Scalable through batches & partnerships",
        [
            "Primary revenue: monthly/term tuition fees (recurring)",
            "Secondary: camps, workshops, material kits, 1:1 sessions",
            "B2B: schools, apartments, corporates, cultural organisations",
            "Future: online batches, curriculum licensing, franchise-ready SOPs",
            "Key metrics: utilisation, trial conversion, retention, ARPU",
        ],
    )

    slide_section(prs, "Market & Positioning", "Differentiated · Defensible · Community-led")

    slide_two_col_slide = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide_two_col_slide, PAPER)
    add_logo_mark(slide_two_col_slide)
    add_accent_bar(slide_two_col_slide)
    add_title_block(slide_two_col_slide, "SWOT Snapshot", "Strategic clarity for partners & investors")
    left = slide_two_col_slide.shapes.add_textbox(Inches(0.75), Inches(1.8), Inches(5.7), Inches(4.8))
    right = slide_two_col_slide.shapes.add_textbox(Inches(6.85), Inches(1.8), Inches(5.7), Inches(4.8))
    for box, heading, lines in [
        (
            left,
            "Strengths & Opportunities",
            [
                "ISO + MSME credibility",
                "Folk + fine art niche",
                "Founder-led quality",
                "School/corporate workshops",
                "Camps & online expansion",
            ],
        ),
        (
            right,
            "Weaknesses & Threats (Mitigated)",
            [
                "Single location → second slot/online",
                "Capacity → assistant instructor",
                "Seasonality → camps & corporate",
                "Competition → certification + showcases",
                "Cost inflation → term fees & kits",
            ],
        ),
    ]:
        tf = box.text_frame
        p = tf.paragraphs[0]
        p.text = heading
        p.font.bold = True
        p.font.size = Pt(20)
        p.font.color.rgb = OLIVE
        for line in lines:
            bp = tf.add_paragraph()
            bp.text = f"• {line}"
            bp.font.size = Pt(16)
            bp.font.color.rgb = BROWN
            bp.space_before = Pt(6)

    slide_section(prs, "Operations", "ISO-aligned delivery · Repeatable · Measurable")

    slide_content(
        prs,
        "Operational Excellence",
        "How we deliver consistently",
        [
            "Batch schedule: kids (weekday PM), adults (evening/weekend), folk modules (Saturday)",
            "Max 8–10 students per batch — quality over volume",
            "SOPs: enquiry → trial → enrolment → attendance → progress → showcase",
            "Monthly parent updates; term portfolios; exhibition calendar",
            "Tech: website enquiries, WhatsApp batches, fee tracking, Google Maps presence",
        ],
    )

    slide_section(prs, "Financial Highlights", "Illustrative projections — replace with audited actuals")

    slide_content(
        prs,
        "Financial Summary (Year 1–3)",
        "Mid-case illustration from business plan",
        [
            "Year 1 revenue target: ₹18 – ₹24 lakh · EBITDA margin 15–25% (months 7–12)",
            "Break-even: ~27–32 paying students at ~₹3,200 ARPU (mid-case opex ₹85K/mo)",
            "Year 2: ~45 avg students · ~₹30 lakh revenue · camps + B2B workshops",
            "Year 3: ~60 students · ~₹42 lakh revenue · assistant + online pilot",
            "Startup investment range: ₹2.5 – ₹6.3 lakh (studio, materials, marketing, working capital)",
        ],
    )

    slide_content_dark(
        prs,
        "Use of Funds / Partnership Ask",
        "Optional — customise per meeting",
        [
            "Studio expansion or second classroom for parallel batches",
            "Marketing & local brand build (maps, social, school outreach)",
            "Curriculum kits for Tanjore/folk modules and summer camps",
            "Hire assistant instructor + part-time admin for scale",
            "Partners: schools, corporates, cultural NGOs, franchise-ready territories",
        ],
    )

    slide_section(prs, "Growth Roadmap", "12-month execution")

    slide_content(
        prs,
        "Roadmap — Next 12 Months",
        "",
        [
            "Q1: Launch batches, SOPs, trial funnel — target 20+ students",
            "Q2: First showcase, school outreach, break-even path",
            "Q3: Summer camp + folk module — peak revenue quarter",
            "Q4: Retention drive, Year 2 calendar, reserve fund & online pilot",
            "Ongoing: Instagram portfolio, student exhibitions, ISO-quality records",
        ],
    )

    slide_section(prs, "For Customers", "Why families choose us")

    slide_content(
        prs,
        "Customer Value",
        "Parents · Children · Adult learners",
        [
            "Safe, encouraging studio with certified, structured teaching",
            "Clear progression from first stroke to advanced artistry",
            "Indian folk heritage plus modern painting skills",
            "Small batches, personal attention, visible progress each term",
            "Book a trial: fractalsfolksarts@gmail.com · +91 84388 04147",
        ],
    )

    slide_cover_cta = prs.slides.add_slide(prs.slide_layouts[6])
    set_slide_bg(slide_cover_cta, OLIVE_DEEP)
    cta_top = add_logo(slide_cover_cta, width=1.15, top=0.7, center=True)
    box = slide_cover_cta.shapes.add_textbox(Inches(0.8), Inches(cta_top + 0.25), Inches(11.5), Inches(3))
    tf = box.text_frame
    p = tf.paragraphs[0]
    p.text = "Let’s Build Creative Excellence Together"
    p.font.size = Pt(36)
    p.font.bold = True
    p.font.color.rgb = WHITE
    for line in [
        "Address: No. 4, Aksh Garden, DABC Main Road, Polacheri, Chennai - 600127",
        "Email: fractalsfolksarts@gmail.com",
        "Phone: +91 84388 04147 | +91 73388 84147",
        "Web: www.fractalsfolksarts.com | Instagram: fractalsfolksarts",
        "",
        "Enquire for: enrolment | partnerships | workshops | investment",
    ]:
        bp = tf.add_paragraph()
        bp.text = line
        bp.font.size = Pt(16)
        bp.font.color.rgb = CREAM
        bp.space_before = Pt(10)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(OUT))
    return OUT


if __name__ == "__main__":
    path = build()
    print(f"Created: {path}")
