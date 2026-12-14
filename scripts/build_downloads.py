from html import escape
from io import BytesIO
import os
from pathlib import Path, PurePosixPath
import sys
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZIP_DEFLATED

if os.environ.get('OBS_PDF_DEPENDENCIES'):
    sys.path.insert(0, os.environ['OBS_PDF_DEPENDENCIES'])
import pymupdf as pdf
import zxingcpp as qr

ROOT = Path(os.environ.get('OBS_MANUAL_ROOT', Path(__file__).resolve().parents[1]))
SOURCE = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'guia/Guia_OBS_AutomationManager.docx'
URL = 'https://kellyreyespro.github.io/OBS-MANAGER/manual/'
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
WM = '{http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing}'
SAFE_PHOTOS = {
    'image3.png': 'OBS_003_Formulario_Solicitud_OBS_Studio.png',
    'image4.png': 'OBS_004_Solicitud_Software_Registrada_Ejemplo.png',
    'image6.png': 'OBS_006_Formulario_Solicitud_Cajilla_IPTV.png',
    'image9.png': 'OBS_009_Propiedades_Instalador_Desbloquear_Marcado.png',
}
stylesheet = '''
body { font-family: sans-serif; font-size: 10pt; color: #20313e; }
p { line-height: 1.35; margin: 0 0 8pt; }
h1 { font-size: 17pt; color: #123a55; margin: 12pt 0 7pt; page-break-after: avoid; }
h2 { font-size: 12pt; color: #174e68; margin: 10pt 0 5pt; page-break-after: avoid; }
a { color: #005c83; }
figure { margin: 8pt 0; text-align: center; page-break-inside: avoid; }
.caption { font-size: 9pt; color: #526471; margin: 0 0 12pt; text-align: center; }
.note { padding: 7pt; background: #eaf4f7; }
.bullet { margin-left: 12pt; }
.step { margin-left: 9pt; }
table { width: 100%; border-collapse: collapse; margin-bottom: 10pt; }
td { border: 1px solid #c5d0d7; padding: 5pt; vertical-align: top; }
td p { font-size: 9pt; margin: 0; }
'''


def package_source():
    archive = pdf.Archive()
    safe_media = {}
    with ZipFile(SOURCE) as original:
        body = ET.fromstring(original.read('word/document.xml')).find(W + 'body')
        rels = {r.get('Id'): r.get('Target') for r in ET.fromstring(original.read('word/_rels/document.xml.rels'))}
        for path in sorted(set(rels.values())):
            if not path.startswith('media/'):
                continue
            name = PurePosixPath(path).name
            raw = original.read('word/' + path)
            if name in SAFE_PHOTOS:
                raw = next((ROOT / 'manual/imagenes').rglob(SAFE_PHOTOS[name])).read_bytes()
                safe_media['word/' + path] = raw
            archive.add(raw, name)
        safe_docx = BytesIO()
        with ZipFile(safe_docx, 'w', ZIP_DEFLATED) as edited:
            for item in original.infolist():
                edited.writestr(item, safe_media.get(item.filename) or original.read(item))
    return body, rels, archive, safe_docx.getvalue()


def inline(el, rels):
    tag = el.tag
    if tag == W + 't':
        return escape(el.text or '')
    if tag == W + 'br':
        return '<br>'
    if tag == W + 'tab':
        return ' '
    if tag == W + 'drawing':
        blip = el.find('.//' + A + 'blip')
        extent = el.find('.//' + WM + 'extent')
        if blip is None or extent is None:
            return ''
        name = PurePosixPath(rels[blip.get(R + 'embed')]).name
        width = int(extent.get('cx')) / 12700
        height = int(extent.get('cy')) / 12700
        scale = min(1, 490 / width, 320 / height)
        return f'<img src="{escape(name)}" width="{width*scale:.1f}pt" height="{height*scale:.1f}pt">'
    inner = ''.join(inline(child, rels) for child in el)
    if tag == W + 'hyperlink':
        url = rels.get(el.get(R + 'id'), '')
        if url.startswith('https://'):
            return f'<a href="{escape(url, quote=True)}">{inner}</a>'
    if tag == W + 'r':
        props = el.find(W + 'rPr')
        if props is not None:
            for prop, html in [('i', 'em'), ('b', 'strong')]:
                attr = props.find(W + prop)
                if attr is not None and attr.get(W + 'val', '1') not in ('0', 'false'):
                    inner = f'<{html}>{inner}</{html}>'
    return inner


def paragraph(el, rels):
    text = inline(el, rels)
    if not text.strip():
        return ''
    marker = el.find('./' + W + 'pPr/' + W + 'pStyle')
    style = marker.get(W + 'val', '') if marker is not None else ''
    tag, cls = {
        'ManualKellyh1': ('h1', ''), 'ManualKellyh2': ('h2', ''),
        'ManualKellyimg': ('figure', ''), 'ManualKellycaption': ('p', 'caption'),
        'ManualKellybullet': ('p', 'bullet'), 'ManualKellystep': ('p', 'step'),
        'ManualKellynote': ('p', 'note'),
    }.get(style, ('p', ''))
    if '<img ' in text:
        tag = 'figure'
    return f'<{tag} class="{cls}">{text}</{tag}>'


def render_guide(body, rels, archive):
    blocks = list(body)
    start = next(i for i, el in enumerate(blocks) if ''.join(el.itertext()).strip() == 'Introducción')
    html = []
    for el in blocks[start:]:
        if el.tag == W + 'p':
            html.append(paragraph(el, rels))
        elif el.tag == W + 'tbl':
            html.append('<table>' + ''.join('<tr>' + ''.join('<td>' + ''.join(paragraph(p, rels) for p in cell.findall(W + 'p')) + '</td>' for cell in row.findall(W + 'tc')) + '</tr>' for row in el.findall(W + 'tr')) + '</table>')
    story = pdf.Story(''.join(html), user_css=stylesheet, archive=archive)
    def rectangle(_number, _filled):
        return pdf.Rect(0, 0, 612, 792), pdf.Rect(51, 43, 561, 747), None
    return story.write_with_links(rectangle)


def cover(doc):
    page = doc.new_page(width=612, height=792)
    navy, teal, gray = (0.055, 0.17, 0.25), (0.02, 0.37, 0.45), (0.26, 0.35, 0.40)
    white = (1, 1, 1)
    page.draw_rect(pdf.Rect(0, 0, 612, 259), color=None, fill=navy)
    page.insert_image(pdf.Rect(52, 35, 155, 100), filename=ROOT / 'manual/assets/img/logo-acp-blanco.png')
    page.insert_text((178, 63), 'DIVISIÓN DE INGENIERÍA', fontname='hebo', fontsize=11, color=white)
    page.insert_text((178, 81), 'Canal de Panamá', fontsize=10, color=white)
    page.insert_text((52, 147), 'Manual de configuración y operación', fontname='hebo', fontsize=24, color=white)
    page.insert_text((52, 180), 'Televisión digital INI', fontname='hebo', fontsize=32, color=white)
    page.insert_text((52, 219), 'OBS Automation Manager 2.2.3', fontsize=15, color=white)
    page.insert_text((52, 308), 'Manual completo y acceso interactivo', fontname='hebo', fontsize=18, color=navy)
    page.insert_textbox(pdf.Rect(52, 323, 558, 368), 'Las páginas siguientes contienen la guía de la División de Ingeniería, presentada por Kelly Reyes. Abra la versión HTML para consultar el asistente de diagnóstico y las descargas.', fontsize=11, color=gray)
    button = pdf.Rect(52, 380, 275, 417)
    page.draw_rect(button, color=None, fill=teal)
    page.insert_text((67, 404), 'Abrir manual interactivo', fontname='hebo', fontsize=13, color=white)
    page.insert_link({'kind': pdf.LINK_URI, 'from': button, 'uri': URL})
    page.insert_text((52, 443), URL, fontsize=9, color=teal)
    page.insert_link({'kind': pdf.LINK_URI, 'from': pdf.Rect(52, 430, 405, 448), 'uri': URL})
    svg = qr.write_barcode_to_svg(qr.create_barcode(URL, qr.BarcodeFormat.QRCode), scale=4)
    with pdf.open(stream=svg.encode(), filetype='svg') as image:
        with pdf.open('pdf', image.convert_to_pdf()) as code:
            page.show_pdf_page(pdf.Rect(44, 476, 175, 607), code, 0)
    page.insert_text((185, 529), 'Escanee el QR para abrir', fontname='hebo', fontsize=11, color=navy)
    page.insert_text((185, 548), 'la versión HTML en su teléfono.', fontsize=11, color=gray)
    page.insert_text((52, 733), 'Trabajo en equipo por la División INI', fontsize=10, color=gray)
    page.insert_text((52, 749), 'Presentado por Kelly Reyes', fontname='hebo', fontsize=10, color=navy)


body, rels, archive, safe_docx = package_source()
guide = render_guide(body, rels, archive)
with pdf.open() as full:
    cover(full)
    full.insert_pdf(guide)
    full.set_metadata({'title': 'Manual OBS Automation Manager 2.2.3', 'author': 'División INI · Kelly Reyes'})
    for index, page in enumerate(full):
        if index:
            page.insert_text((52, 770), f'Televisión digital INI                                         Guía 2.2.3  /  {index + 1}', fontsize=9, color=(0.32, 0.38, 0.44))
    full.save(ROOT / 'guia/Manual_OBS_Completo.pdf', garbage=4, deflate=True)
    (ROOT / 'guia/Guia_OBS_AutomationManager.docx').write_bytes(safe_docx)
    guide.close()
    thumb = full[0].get_pixmap(matrix=pdf.Matrix(.7, .7), alpha=False)
    cover_jpg = ROOT / 'manual/assets/img/guia-portada.jpg'
    thumb.save(cover_jpg, jpg_quality=85)
    print(f'{len(full)} páginas en el PDF')

zip_path = ROOT / 'descargas/Manual_OBS_Completo.zip'
with ZipFile(zip_path, 'w', ZIP_DEFLATED, compresslevel=6) as package:
    package.writestr('INICIO.html', '<!doctype html><html lang="es"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=manual/index.html"><title>Manual OBS</title><a href="manual/index.html">Abrir el manual</a></html>')
    package.writestr('LEAME.txt', 'Extraiga todo y abra INICIO.html en su navegador. El PDF y la guía Word están en la carpeta guia. Los enlaces externos requieren internet.\n')
    paths = [ROOT / 'README.md', ROOT / 'guia/Manual_OBS_Completo.pdf']
    paths += sorted(p for p in (ROOT / 'manual').rglob('*') if p.is_file())
    for path in paths:
        package.write(path, path.relative_to(ROOT).as_posix())
    package.writestr('guia/Guia_OBS_AutomationManager.docx', safe_docx)

