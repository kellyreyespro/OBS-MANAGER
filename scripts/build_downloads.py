"""Genera el PDF con acceso al HTML y el paquete sin conexión.

Instalación: pip install -r scripts/requirements.txt
Ejecución desde cualquier carpeta: python scripts/build_downloads.py
"""
from io import BytesIO
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

from pypdf import PdfReader, PdfWriter
from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.graphics.shapes import Drawing
from reportlab.graphics import renderPDF
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
URL = "https://kellyreyespro.github.io/OBS-MANAGER/manual/"
SOURCE = ROOT / "guia/Guia_OBS_AutomationManager_v2.2.3_Mejorada.pdf"
PDF = ROOT / "guia/Manual_OBS_Completo.pdf"
ZIP = ROOT / "descargas/Manual_OBS_Completo.zip"


def build_pdf():
    source = PdfReader(SOURCE)
    stream = BytesIO()
    c = canvas.Canvas(stream, pagesize=A4)
    width, height = A4
    c.setFillColor(colors.HexColor("#102f47"))
    c.rect(0, height - 245, width, 245, fill=1, stroke=0)
    c.drawImage(str(ROOT / "manual/assets/img/logo-acp-blanco.png"),
                44, height - 98, width=110, height=63, mask="auto", preserveAspectRatio=True)
    c.setFillColor(colors.white)
    c.setFont("Helvetica", 10)
    c.drawString(179, height - 61, "DIVISIÓN DE INGENIERÍA")
    c.drawString(179, height - 78, "Televisión digital INI")
    c.setFont("Helvetica-Bold", 29)
    c.drawString(44, height - 153, "Manual OBS")
    c.drawString(44, height - 190, "Automation Manager")
    c.setFont("Helvetica", 11)
    c.drawString(44, height - 219, "Guía de configuración y operación · Versión 2.2.3")
    c.setFillColor(colors.HexColor("#142d40"))
    c.setFont("Helvetica-Bold", 18)
    c.drawString(44, height - 292, "Continúe con el manual interactivo")
    c.setFont("Helvetica", 11)
    for line, y in zip([
        "Consulte los capítulos, las guías paso a paso, las imágenes",
        "y el asistente de diagnóstico en la versión HTML.",
        "Haga clic en el enlace o escanee el QR con su teléfono."
    ], [height - 319, height - 337, height - 361]):
        c.drawString(44, y, line)
    c.setFillColor(colors.HexColor("#145d83"))
    c.setFont("Helvetica-Bold", 10)
    c.drawString(44, height - 389, URL)
    c.linkURL(URL, (44, height - 395, width - 44, height - 376), relative=0)
    qr = QrCodeWidget(URL, barLevel="M")
    x, y, x2, y2 = qr.getBounds()
    size = 155
    drawing = Drawing(size, size, transform=[size/(x2-x), 0, 0, size/(y2-y), 0, 0])
    drawing.add(qr)
    renderPDF.draw(drawing, c, (width-size)/2, height - 576)
    c.setFillColor(colors.HexColor("#526979"))
    c.setFont("Helvetica", 9)
    c.drawCentredString(width/2, height - 598, "El enlace y el código QR requieren conexión a internet.")
    c.setFillColor(colors.HexColor("#142d40"))
    c.setFont("Helvetica-Bold", 13)
    c.drawString(44, height - 648, "¿Desea consultarlo sin conexión?")
    c.setFont("Helvetica", 10)
    for line, y in zip([
        "Descargue el paquete completo desde la página del manual.",
        "Extraiga el ZIP y abra INICIO.html o manual/index.html.",
        f"La guía original completa comienza en la siguiente página ({len(source.pages)} páginas)."
    ], [height - 672, height - 690, height - 720]):
        c.drawString(44, y, line)
    c.setFillColor(colors.HexColor("#526979"))
    c.setFont("Helvetica", 9)
    c.drawString(44, 47, "Guía original: División INI · Presentado por Kelly Reyes")
    c.save()
    stream.seek(0)
    writer = PdfWriter()
    writer.append(PdfReader(stream))
    writer.append(source)
    writer.add_metadata({"/Title": "Manual OBS Automation Manager - Guía completa",
                         "/Author": "División INI - Kelly Reyes",
                         "/Subject": "Guía v2.2.3 con enlace y QR al manual interactivo"})
    with PDF.open("wb") as f:
        writer.write(f)
    output = PdfReader(PDF)
    assert len(output.pages) == len(source.pages) + 1
    assert URL in output.pages[0].extract_text()
    assert all(a.extract_text() == b.extract_text()
               for a, b in zip(source.pages, output.pages[1:]))


def build_zip():
    ZIP.parent.mkdir(exist_ok=True)
    paths = [ROOT / "descargas.css", ROOT / "README.md"]
    paths += sorted(p for folder in (ROOT / "manual", ROOT / "guia")
                    for p in folder.rglob("*") if p.is_file())
    # El ZIP no se incluye a sí mismo; se conservan las rutas relativas del HTML.
    # INICIO abre directamente el manual; no muestra una descarga ZIP inexistente.
    start = ('<!doctype html><html lang="es"><meta charset="utf-8">'
             '<meta http-equiv="refresh" content="0;url=manual/index.html">'
             '<title>Manual OBS Automation Manager</title>'
             '<a href="manual/index.html">Abrir el manual interactivo</a></html>')
    with ZipFile(ZIP, "w", ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr("INICIO.html", start)
        z.writestr("LEAME.txt", "MANUAL OBS AUTOMATION MANAGER\n\n"
                   "1. Extraiga TODOS los archivos del ZIP en una carpeta.\n"
                   "2. Abra INICIO.html o manual/index.html en su navegador.\n"
                   "3. El PDF y el Word se encuentran en la carpeta guia.\n\n"
                   "El manual HTML funciona sin internet. Sus enlaces externos y el QR requieren conexión.\n"
                   f"Versión en línea: {URL}\n")
        for p in paths:
            z.write(p, p.relative_to(ROOT).as_posix())
    with ZipFile(ZIP) as z:
        assert z.testzip() is None
        assert "manual/index.html" in z.namelist()
        assert "guia/Manual_OBS_Completo.pdf" in z.namelist()


if __name__ == "__main__":
    build_pdf()
    build_zip()
    print(f"PDF: {PDF.name} ({PDF.stat().st_size:,} bytes)")
    print(f"ZIP: {ZIP.name} ({ZIP.stat().st_size:,} bytes)")
