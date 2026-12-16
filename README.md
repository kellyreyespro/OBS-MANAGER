# Manual OBS Automation Manager

Manual de configuración y operación para la transmisión de **televisión digital INI**: OBS Studio, OBS Automation Manager 2.2.3 y cajillas IPTV.
División de Ingeniería · Canal de Panamá.

## Abrir en línea

- **[Guía principal de entrega v2.2.3](https://kellyreyespro.github.io/OBS-MANAGER/Guia_OBS_AutomationManager_v2.2.3.html)** y **[edición pública en Word](https://kellyreyespro.github.io/OBS-MANAGER/Guia_OBS_AutomationManager_v2.2.3_publica.docx)**.
- **[Solución de problemas paso a paso](https://kellyreyespro.github.io/OBS-MANAGER/manual/#/diagnostico)** para OBS Studio, Manager y recepción IPTV.

- **[Manual HTML interactivo](https://kellyreyespro.github.io/OBS-MANAGER/manual/)** para instalar, configurar, operar y diagnosticar el circuito.
- **[Simulador de OBS Automation Manager](https://kellyreyespro.github.io/OBS-MANAGER/simulador.html)** para practicar con escenas y canales de ejemplo.
- **[Documentación técnica](https://kellyreyespro.github.io/OBS-MANAGER/documentacion.html)** con arquitectura, flujo de operación y referencias.
- **[Aplicación de Windows](https://github.com/ioseluiz/obs_manager/releases)** desde el repositorio compartido de la aplicación.

## Abrir o descargar la guía

- **[Abrir la página de inicio y descargas](https://kellyreyespro.github.io/OBS-MANAGER/)**
- **[Descargar el PDF de la edición anterior](https://kellyreyespro.github.io/OBS-MANAGER/guia/Manual_OBS_Completo.pdf)**: incluye un enlace y un código QR al manual HTML.
- **[Descargar el HTML actualizado (ZIP)](https://github.com/kellyreyespro/OBS-MANAGER/archive/refs/heads/main.zip)**: HTML, imágenes y recursos.

Para consultar el paquete sin conexión, **extraiga todos los archivos del ZIP** y abra `manual/index.html`. Los enlaces externos y el QR necesitan internet.

## Contenido

| Carpeta | Qué contiene |
|---|---|
| [`manual/`](manual/) | Manual interactivo: abra `manual/index.html` |
| [`manual/imagenes/`](manual/imagenes/) | Capturas de la guía, ordenadas por tema |
| [`simulador.html`](simulador.html) | Demostración local en JavaScript con conexión, escenas, rotación y emisión simuladas |
| [`documentacion.html`](documentacion.html) | Arquitectura, instalación, operación y referencias al código fuente |
| [`guia/`](guia/) | Edición anterior en [PDF](guia/Manual_OBS_Completo.pdf) y [Word](guia/Guia_OBS_AutomationManager_v2.2.3_Mejorada.docx) |

## Cómo verlo

- **En línea:** https://kellyreyespro.github.io/OBS-MANAGER/manual/
- **En su computadora:** pulse **Code → Download ZIP**, descomprima el archivo y abra `manual/index.html` con doble clic. Funciona sin internet y no requiere instalación.
- **Guía para leer o imprimir:** [PDF público de la edición anterior](https://kellyreyespro.github.io/OBS-MANAGER/guia/Manual_OBS_Completo.pdf), con acceso al HTML desde la portada.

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
- El manual y la edición pública de la guía son de consulta. La edición pública reserva las claves, los destinos internos y las capturas de formularios con datos internos.
- El historial, los marcadores y las verificaciones se guardan solo en el navegador de quien usa el manual.

## Créditos

- Guía original v2.2.3: trabajo en equipo de la División INI, presentado por Kelly Reyes.
- OBS Automation Manager: [ioseluiz/obs_manager](https://github.com/ioseluiz/obs_manager). OBS Studio: [obsproject.com](https://obsproject.com).
- Imágenes satelitales de los mapas: Esri World Imagery (Vantor, Earthstar Geographics y comunidad GIS).
