/* =====================================================================
   DATOS POR VERIFICAR en el sistema real (equipo emisor, red y cajillas)
   o discrepancias detectadas al revisar la guía Word v2.2.3.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.verify = [
  // ---- Equipo emisor
  { id: 'V01', cat: 'Equipo emisor', dato: 'Código ED y ubicación del equipo emisor', ref: 'La guía pide el código del equipo en la solicitud; no indica cuál es el equipo emisor', como: 'Anotar el ED y el lugar (edificio 721) y fotografiarlo (OBS_033)', caps: '1.4, 17.5' },
  { id: 'V02', cat: 'Equipo emisor', dato: 'IP del equipo emisor', ref: 'Asignada por Redes (guía, Seguimiento de la solicitud)', como: 'Consultar con Redes o en «Mostrar información de conexión» de OBS', caps: '3.4, 8.2' },
  { id: 'V03', cat: 'Equipo emisor', dato: 'Versión de Windows (10/11, 64 bits)', ref: 'Requisito de Manager: Windows 10/11 x64 (README oficial)', como: 'Configuración → Sistema → Acerca de', caps: '1.5' },
  { id: 'V04', cat: 'Equipo emisor', dato: 'Capacidad calibrada (canales por codificador)', ref: 'Ajustes → Calibración de capacidad', como: 'Re-calibrar y anotar el resultado de x264, QSV, NVENC o AMF', caps: '9.1' },
  { id: 'V05', cat: 'Equipo emisor', dato: 'Codificador por hardware disponible (QSV, NVENC o AMF)', ref: 'Calibración por codificador (documentación de Manager)', como: 'Ver la lista de codificadores en el editor de canales', caps: '9.1, 12.4' },
  { id: 'V06', cat: 'Equipo emisor', dato: '¿OBS y Manager están en el mismo equipo?', ref: 'La guía contempla ambos casos (127.0.0.1 o IP)', como: 'Revisar Host / IP en Manager → Ajustes', caps: '8.3' },
  // ---- Versiones
  { id: 'V07', cat: 'Versiones', dato: 'Versión instalada de OBS Studio', ref: 'Imagen #15 de la guía: 33.0.1; Imagen #11: 33.0.3. Vigente al 14-12-2026: 33.0.3', como: 'OBS → Ayuda → Acerca de, o tarjeta Estado de conexión', caps: '5.2, 8.5' },
  { id: 'V08', cat: 'Versiones', dato: 'Versión instalada de Manager', ref: 'Guía: 2.2.3 (Latest al 12-11-2026)', como: 'Panel Estado de OBS Studio en Inicio', caps: '6.1' },
  { id: 'V09', cat: 'Versiones', dato: 'Versión de Source Record', ref: 'Incluida en Manager: 0.5.0', como: 'OBS → Herramientas o lista de complementos', caps: '6.4' },
  { id: 'V10', cat: 'Versiones', dato: 'Versión del script Autopilot', ref: 'Barra de estado de la Imagen #11: «Autopilot v2.2.0 listo»', como: 'Leer la barra de estado de Manager; Herramientas → Scripts en OBS', caps: '9.3' },
  // ---- Red y canales
  { id: 'V11', cat: 'Red y canales', dato: 'Direcciones multicast vigentes de los 6 canales', ref: 'Tabla de la guía (230.2.x.x:8000)', como: 'Confirmar con Redes y con Producción', caps: '15.1' },
  { id: 'V12', cat: 'Red y canales', dato: 'Canal INIE: equipo faltante', ref: 'Tabla de la guía: «INIE (Falta equipo)»', como: 'Confirmar qué equipo falta y la fecha prevista', caps: '15.1' },
  { id: 'V13', cat: 'Red y canales', dato: 'Valor de TTL por canal', ref: 'La guía indica «según Redes» sin valor', como: 'Consultar con Redes y anotar en el editor de canales', caps: '12.3, 18.2' },
  { id: 'V14', cat: 'Red y canales', dato: 'pkt_size por canal (1316 en la salida manual)', ref: 'Imagen #8: udp://IP:PUERTO?pkt_size=1316', como: 'Diagnóstico del canal en Producción', caps: '7.2, 12.3' },
  { id: 'V15', cat: 'Red y canales', dato: 'URL de destino de cada canal', ref: 'La sección «Configuración del flujo UDP multicast» de la guía no indica el valor', como: 'Producción → canal → URL de destino', caps: '7.3, 12.3' },
  { id: 'V16', cat: 'Red y canales', dato: 'Transporte multicast hasta Pedro Miguel y Gamboa', ref: 'Guía: «Falla entre edificios: pedir a Redes…»', como: 'Prueba en la cajilla del 9212', caps: '15.4' },
  { id: 'V17', cat: 'Red y canales', dato: 'Versión IGMP requerida', ref: 'TV Player ofrece Set IGMP Version', como: 'Consultar con Redes', caps: '14.7' },
  // ---- Perfil de señal
  { id: 'V18', cat: 'Perfil de la señal', dato: 'Codificador de los canales: MPEG-2 (FFmpeg) o x264 (Manager)', ref: 'Imagen #8: mpeg2video 10000 Kbps; editor de canales: x264 2500 kbps', como: 'Diagnóstico de cada canal; prueba de compatibilidad con las cajillas', caps: '1.6, 7.2, 12.4' },
  { id: 'V19', cat: 'Perfil de la señal', dato: 'Bitrate de video por canal', ref: '10000 Kbps (FFmpeg) frente a 2500 kbps (ejemplo de canal)', como: 'Diagnóstico; observar cortes con cada valor', caps: '7.2, 12.4' },
  { id: 'V20', cat: 'Perfil de la señal', dato: 'Intervalo de fotogramas clave', ref: 'Imagen #8: 120', como: 'Ajustes de salida o Diagnóstico', caps: '7.2' },
  { id: 'V21', cat: 'Perfil de la señal', dato: 'Bitrate y códec de audio', ref: 'Imagen #8: MP2 192 Kbps, pista 1', como: 'Ajustes de salida o Diagnóstico', caps: '7.2, 7.4' },
  { id: 'V22', cat: 'Perfil de la señal', dato: 'Frecuencia de cuadros: 60 fps (OBS) o 30 fps (canal)', ref: 'Imagen #10: 60 FPS; canal y web: 30 fps', como: 'OBS → Ajustes → Video y editor de canales', caps: '7.5, 12.4' },
  // ---- Cajillas
  { id: 'V23', cat: 'Cajillas', dato: 'Modelo de cajilla y menú (TV Config o Apps → TV Player)', ref: 'La guía menciona ambos según el modelo', como: 'Fotografiar el modelo y el menú (OBS_034)', caps: '4.4, 14.3' },
  { id: 'V24', cat: 'Cajillas', dato: 'Responsable de la clave de configuración de la cajilla', ref: 'La guía escribe la clave en texto plano; el manual la omite', como: 'Definir quién la custodia y cómo se entrega', caps: '2.3, 14.3' },
  { id: 'V25', cat: 'Cajillas', dato: 'Cantidad de cajillas instaladas por edificio', ref: 'Guía: 721 (3), 550 (2), 9212 (1); pendientes 676-B, 79 y 89', como: 'Recorrido de verificación', caps: '15.3, 15.4' },
  { id: 'V26', cat: 'Cajillas', dato: 'Perfil máximo que reproduce la cajilla (resolución, fps, códec)', ref: 'La guía pide «si el receptor admite ese perfil»', como: 'Prueba con 1080p30 y 1080p60', caps: '7.5, 12.4' },
  // ---- Contenido
  { id: 'V27', cat: 'Contenido', dato: 'Carpeta oficial de contenido en el equipo emisor', ref: 'Ejemplo de la guía: C:\\ContenidoTV\\', como: 'Revisar la ruta de las escenas en la Biblioteca', caps: '11.2, 17.5' },
  { id: 'V28', cat: 'Contenido', dato: 'Fuentes de texto TXT_* creadas para los contadores', ref: 'Imagen del contador (TXT_DIAS, TXT_HORAS…)', como: 'Revisar la escena del contador en OBS', caps: '13.6' },
  { id: 'V29', cat: 'Contenido', dato: 'Idioma de la interfaz de OBS Studio', ref: 'Las capturas muestran menús en inglés y ajustes en español', como: 'Revisar en el equipo emisor', caps: '5.4' },
  // ---- Contactos y documento
  { id: 'V30', cat: 'Contactos y documento', dato: 'Contacto de Redes para multicast y puertos', ref: 'La guía menciona a Redes sin contacto', como: 'Solicitar a la jefatura de la División', caps: '18.3' },
  { id: 'V31', cat: 'Contactos y documento', dato: 'Responsable del sistema en la División INI', ref: 'No indicado en la guía', como: 'Solicitar a la jefatura', caps: '1.7, 18.3' },
  { id: 'V32', cat: 'Contactos y documento', dato: 'Imagen #19 «Referencia vial del sector de Corozal Oeste»', ref: 'El pie existe en la guía, pero la imagen no se insertó', como: 'Obtener el mapa vial o retirar la referencia', caps: '15.3' },
  { id: 'V33', cat: 'Contactos y documento', dato: 'Permiso para publicar capturas con datos personales', ref: 'Imágenes #2, #3, #5 y #6 muestran nombres, usuarios y códigos', como: 'Difuminar antes de distribuir fuera de la División', caps: '2.5' }
];
