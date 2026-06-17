"""
Apply consistent Cover (slide 1) + Content header (slide 3) theme
to Tamyuz DEP status deck for senior management.
"""

from __future__ import annotations

import tempfile
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE_TYPE
from pptx.util import Inches, Pt

SRC = Path(
    r"d:\DhayalBackUp\Tamyuz\WSR\Tamyuz\Intellect DEP - Tamyuz Project Status Update V1.0.pptx"
)
OUT = SRC.with_name(
    "Intellect DEP - Tamyuz Project Status Update V1.0 - Senior Management.pptx"
)

HDR_LEFT = Inches(0.17)
HDR_TOP = Inches(0.08)
HDR_LEFT_W = Inches(1.45)
HDR_LEFT_H = Inches(0.43)
HDR_RIGHT_W = Inches(2.51)
HDR_RIGHT_H = Inches(0.57)

TITLE_LEFT = Inches(0.17)
TITLE_TOP = Inches(0.48)
TITLE_WIDTH = Inches(9.38)
TITLE_FONT = "Lato"
TITLE_SIZE = Pt(24)

# Neutral slide canvas (matches OBJECT layout feel)
SLIDE_BG = RGBColor(248, 249, 251)


def remove_shape(shape) -> None:
    el = shape._element
    el.getparent().remove(el)


def set_slide_background(slide) -> None:
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = SLIDE_BG


def is_full_bleed_background(shape, slide_width, slide_height) -> bool:
    if shape.shape_type != MSO_SHAPE_TYPE.PICTURE:
        return False
    return (
        shape.left == 0
        and shape.top == 0
        and abs(shape.width - slide_width) < 1000
        and abs(shape.height - slide_height) < 1000
    )


def is_template_footer_bar(shape, slide_width) -> bool:
    if shape.shape_type != MSO_SHAPE_TYPE.PICTURE:
        return False
    top_in = shape.top / 914400
    height_in = shape.height / 914400
    width_in = shape.width / 914400
    slide_w_in = slide_width / 914400
    return top_in > 6.2 and height_in < 0.5 and width_in > slide_w_in * 0.85


def has_header_logos(slide) -> bool:
    left = right = False
    for shape in slide.shapes:
        if shape.shape_type != MSO_SHAPE_TYPE.PICTURE:
            continue
        top = shape.top / 914400
        h = shape.height / 914400
        w = shape.width / 914400
        left_pos = shape.left / 914400
        if top < 0.2 and h < 0.6 and left_pos < 0.5 and w < 2:
            left = True
        if top < 0.2 and h < 0.7 and left_pos > 9.5 and w > 2:
            right = True
    return left and right


def extract_header_images(slide, tmp: Path) -> tuple[Path, Path]:
    left_path = right_path = None
    for shape in slide.shapes:
        if shape.shape_type != MSO_SHAPE_TYPE.PICTURE:
            continue
        left_in = shape.left / 914400
        if left_in < 0.5 and shape.top / 914400 < 0.2:
            left_path = tmp / f"hdr_left.{shape.image.ext}"
            left_path.write_bytes(shape.image.blob)
        elif left_in > 9.5 and shape.top / 914400 < 0.2:
            right_path = tmp / f"hdr_right.{shape.image.ext}"
            right_path.write_bytes(shape.image.blob)
    if not left_path or not right_path:
        raise RuntimeError("Could not extract header images from slide 3")
    return left_path, right_path


def add_header_logos(slide, slide_width, left_img: Path, right_img: Path) -> None:
    right_left = slide_width - HDR_RIGHT_W - Inches(0.12)
    slide.shapes.add_picture(str(left_img), HDR_LEFT, HDR_TOP, HDR_LEFT_W, HDR_LEFT_H)
    slide.shapes.add_picture(str(right_img), right_left, HDR_TOP, HDR_RIGHT_W, HDR_RIGHT_H)


def style_title_paragraph(paragraph) -> None:
    paragraph.font.name = TITLE_FONT
    paragraph.font.size = TITLE_SIZE
    paragraph.font.bold = True


def normalize_content_title(slide) -> None:
    candidates = []
    for shape in slide.shapes:
        if not shape.has_text_frame:
            continue
        text = shape.text.strip()
        if not text or len(text) > 120:
            continue
        top_in = shape.top / 914400
        if top_in > 1.0:
            continue
        if text.lower() in {"thank you!"}:
            continue
        candidates.append((top_in, len(text), shape))

    if not candidates:
        return

    candidates.sort(key=lambda x: (x[0], -x[1]))
    shape = candidates[0][2]
    shape.left = TITLE_LEFT
    shape.top = TITLE_TOP
    shape.width = TITLE_WIDTH
    tf = shape.text_frame
    tf.word_wrap = True
    for para in tf.paragraphs:
        if para.text.strip():
            style_title_paragraph(para)


def fix_cover_slide(slide) -> None:
    for shape in slide.shapes:
        if not shape.has_text_frame:
            continue
        for para in shape.text_frame.paragraphs:
            for run in para.runs:
                run.text = run.text.replace("11rh", "11th")


def apply_content_theme(slide, slide_width, slide_height, left_img, right_img, *, strip_template: bool) -> None:
    if strip_template:
        to_remove = []
        for shape in list(slide.shapes):
            if is_full_bleed_background(shape, slide_width, slide_height):
                to_remove.append(shape)
            elif is_template_footer_bar(shape, slide_width):
                to_remove.append(shape)
        for shape in to_remove:
            remove_shape(shape)
        set_slide_background(slide)

    if not has_header_logos(slide):
        add_header_logos(slide, slide_width, left_img, right_img)


def main() -> Path:
    if not SRC.exists():
        raise FileNotFoundError(f"Source not found: {SRC}")

    prs = Presentation(str(SRC))
    theme_slide = prs.slides[2]
    slide_w = prs.slide_width
    slide_h = prs.slide_height

    with tempfile.TemporaryDirectory() as tmpdir:
        left_img, right_img = extract_header_images(theme_slide, Path(tmpdir))

        fix_cover_slide(prs.slides[0])

        for idx in range(1, len(prs.slides)):
            slide = prs.slides[idx]
            layout_name = slide.slide_layout.name
            strip = layout_name == "Blank"

            apply_content_theme(
                slide,
                slide_w,
                slide_h,
                left_img,
                right_img,
                strip_template=strip,
            )

            if idx != 7:
                normalize_content_title(slide)

        OUT.parent.mkdir(parents=True, exist_ok=True)
        prs.save(str(OUT))

    return OUT


if __name__ == "__main__":
    path = main()
    print(f"Created: {path}")
