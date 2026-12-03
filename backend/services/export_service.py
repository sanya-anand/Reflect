"""Service for exporting journal entries to various formats."""

from typing import List
from models.journal import JournalEntry
from fpdf import FPDF
from pathlib import Path
from fpdf.enums import XPos, YPos
import io


def export_all_to_txt(entries: List[JournalEntry]) -> str:
    return "\n\n========================================\n\n".join([export_to_txt(e) for e in entries])


def export_all_to_markdown(entries: List[JournalEntry]) -> str:
    return "\n\n---\n\n".join([export_to_markdown(e) for e in entries])


FONT_PATH = Path(__file__).resolve().parent.parent / "assets" / "fonts" / "DejaVuSans.ttf"


def _new_pdf() -> FPDF:
    pdf = FPDF()
    pdf.add_font("DejaVu", "", str(FONT_PATH))
    return pdf


def _render_entry(pdf: FPDF, entry) -> None:
    nl = dict(new_x=XPos.LMARGIN, new_y=YPos.NEXT)
    pdf.add_page()
    pdf.set_font("DejaVu", size=16)
    pdf.multi_cell(0, 10, entry.title or "Untitled", **nl)
    pdf.set_font("DejaVu", size=10)
    pdf.cell(0, 6, f"Date: {entry.created_at.strftime('%B %d, %Y at %I:%M %p')}", **nl)
    if entry.emotion:
        pdf.cell(0, 6, f"Emotion: {entry.emotion.capitalize()} ({int((entry.confidence or 0) * 100)}%)", **nl)
    if entry.tags:
        pdf.cell(0, 6, f"Tags: {entry.tags}", **nl)
    pdf.ln(5)
    pdf.line(10, pdf.get_y(), 200, pdf.get_y())
    pdf.ln(5)
    pdf.set_font("DejaVu", size=12)
    pdf.multi_cell(0, 8, entry.content, **nl)


def export_all_to_pdf(entries) -> bytes:
    pdf = _new_pdf()
    if not entries:
        pdf.add_page()
        pdf.set_font("DejaVu", size=12)
        pdf.cell(0, 10, "No journals to export.")
        return bytes(pdf.output())
    for e in entries:
        _render_entry(pdf, e)
    return bytes(pdf.output())


def export_to_pdf(entry) -> bytes:
    pdf = _new_pdf()
    _render_entry(pdf, entry)
    return bytes(pdf.output())

def export_to_txt(entry: JournalEntry) -> str:
    """Export a single journal entry to plain text."""
    date_str = entry.created_at.strftime("%Y-%m-%d %H:%M:%S")
    
    lines = [
        f"Title: {entry.title}",
        f"Date: {date_str}",
        f"Emotion: {entry.emotion or 'None'} (Confidence: {entry.confidence or 0.0:.2f})",
        f"Tags: {entry.tags or 'None'}",
        "-" * 40,
        "",
        entry.content
    ]
    return "\n".join(lines)


def export_to_markdown(entry: JournalEntry) -> str:
    """Export a single journal entry to markdown format."""
    date_str = entry.created_at.strftime("%B %d, %Y")
    
    md = f"# {entry.title}\n\n"
    md += f"**Date:** {date_str}  \n"
    if entry.emotion:
        md += f"**Emotion:** {entry.emotion.capitalize()} ({int((entry.confidence or 0) * 100)}%)  \n"
    if entry.tags:
        tags = " ".join([f"`{t.strip()}`" for t in entry.tags.split(",") if t.strip()])
        md += f"**Tags:** {tags}  \n"
        
    md += "\n---\n\n"
    md += entry.content
    
    return md



