# Manual OBS Automation Manager

Manual de configuración y operación para la transmisión de **televisión digital INI**: OBS Studio, OBS Automation Manager 2.2.3 y cajillas IPTV.
División de Ingeniería · Canal de Panamá.

## Abrir o descargar el manual

- **[Abrir la página de inicio y descargas](https://kellyreyespro.github.io/OBS-MANAGER/)**
- **[Descargar la guía completa en PDF](https://kellyreyespro.github.io/OBS-MANAGER/guia/Manual_OBS_Completo.pdf)**: incluye un enlace y un código QR al manual HTML.
- **[Descargar el paquete completo (ZIP)](https://kellyreyespro.github.io/OBS-MANAGER/descargas/Manual_OBS_Completo.zip)**: HTML, imágenes y recursos, guía PDF y Word.
- **[Consultar el manual interactivo](https://kellyreyespro.github.io/OBS-MANAGER/manual/)**

Para consultar el paquete sin conexión, **extraiga todos los archivos del ZIP** y abra `INICIO.html` o `manual/index.html`. Los enlaces externos y el QR necesitan internet.

## Contenido

| Carpeta | Qué contiene |
|---|---|
| [`manual/`](manual/) | Manual interactivo: abra `manual/index.html` |
| [`manual/imagenes/`](manual/imagenes/) | Capturas de la guía, ordenadas por tema |
| [`guia/`](guia/) | Guía v2.2.3 en [PDF con enlace al HTML](guia/Manual_OBS_Completo.pdf) y [Word](guia/Guia_OBS_AutomationManager.docx) |

## Cómo verlo

- **En línea:** https://kellyreyespro.github.io/OBS-MANAGER/manual/
- **En su computadora:** pulse **Code → Download ZIP**, descomprima el archivo y abra `manual/index.html` con doble clic. Funciona sin internet y no requiere instalación.
- **Guía para leer o imprimir:** [PDF público](https://kellyreyespro.github.io/OBS-MANAGER/guia/Manual_OBS_Completo.pdf), con acceso al HTML desde la portada.

## Actualizar las descargas

Después de modificar el HTML, las imágenes o la guía original, regenere el PDF y el ZIP:

```sh
pip install -r scripts/requirements.txt
python scripts/build_downloads.py
```

Publique también los archivos generados `guia/Manual_OBS_Completo.pdf` y `descargas/Manual_OBS_Completo.zip`.

## Qué incluye el manual interactivo

- Capítulos desde la solicitud en Canal Desk hasta la operación diaria, con una sección a la vez.
- Guías paso a paso con la captura de cada paso: instalación, conexión por WebSocket, escenas, canales, cumpleaños, contadores y cajilla IPTV.
- Asistente de preguntas y diagnóstico por síntomas («la cajilla no muestra imagen», «no hay audio», «el video sale negro»…).
- Visor de la interfaz de Manager, OBS Studio y TV Player con puntos explicativos sobre las capturas.
- Generador y validador de direcciones `udp://` para Manager, TV Player y VLC, con la tabla de canales y ubicaciones.
- Rutinas de operación con checklists y registro exportable.
- Búsqueda con **Ctrl + K**, marcadores y tema claro u oscuro.

## Seguridad y privacidad

- No contiene contraseñas ni la clave de configuración de la cajilla: solicítelas al responsable autorizado.
- En las capturas se cubrieron nombres, cuentas de usuario, correos, números de solicitud y códigos de equipo.
- El manual es solo de consulta: no se conecta con OBS Studio, con Manager ni con las cajillas.
- El historial, los marcadores y las verificaciones se guardan solo en el navegador de quien usa el manual.

## Créditos

- Guía original v2.2.3: trabajo en equipo de la División INI, presentado por Kelly Reyes.
- OBS Automation Manager: [ioseluiz/obs_manager](https://github.com/ioseluiz/obs_manager). OBS Studio: [obsproject.com](https://obsproject.com).
- Imágenes satelitales de los mapas: Esri World Imagery (Vantor, Earthstar Geographics y comunidad GIS).

