/* =====================================================================
   DATOS DE LOS MÓDULOS INTERACTIVOS
   Tipos de contenido, fallas de señal, canales multicast, ubicaciones,
   puertos, menús de Manager, checklists y tutoriales del manual.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

/* ---------- Tipos de contenido (selector) ---------- */
OBSM.materials = [
  { id: 'imagen', nombre: 'Imagen o afiche', familia: 'Archivo local', icon: 'image', color: '#0B4F8C', dificultad: 1, foto: 'man.editor_video',
    tipo: 'Archivo local', formato: 'PNG o JPG de 1920 × 1080 px (16:9) [oficial]', duracion: 'La que defina en «Duración (seg)»; ejemplo de la guía: 20 s [oficial]',
    ajustes: 'Zoom 100 % y centrado con Pan X y Pan Y [oficial]', ruta: 'Carpeta que pueda abrirse desde el equipo que ejecuta OBS (ej.: C:\\ContenidoTV\\) [oficial]',
    usos: 'Avisos, afiches de bienvenida, comunicados y campañas.', precauciones: 'Mantenga los textos alejados del borde. Revise ortografía y vigencia antes de publicar.', cap: '11.2' },
  { id: 'video', nombre: 'Video', familia: 'Archivo local', icon: 'video', color: '#B26A00', dificultad: 2, foto: 'man.editor_video',
    tipo: 'Archivo local', formato: 'Video en 1920 × 1080 px; formato compatible con OBS (por ejemplo MP4) [verificar]', duracion: '«Detectar duración» cuando deba verse completo [oficial]',
    ajustes: 'Loop, Restart, Mute, volumen y segundo de inicio [oficial]', ruta: 'C:\\ContenidoTV\\video.mp4 en el ejemplo de la guía [oficial]',
    usos: 'Videos corporativos e institucionales.', precauciones: 'Use música con derechos de uso. Si el video queda en negro, vea el capítulo 11.7.', cap: '11.2' },
  { id: 'web', nombre: 'Página web o dashboard', familia: 'URL / Dashboard', icon: 'monitor', color: '#0B8F61', dificultad: 3, foto: 'man.editor_web',
    tipo: 'URL / Dashboard', formato: 'Fuente de navegador de 1920 × 1080 px a 30 fps en un lienzo Full HD [oficial]', duracion: 'Ejemplo de la guía: 30 s, de lunes a viernes [oficial]',
    ajustes: '«Mantener sesión activa», «Recargar al entrar» o Auto-refresh; Interactuar para iniciar sesión [oficial]', ruta: 'Enlace completo (https://…) [oficial]',
    usos: 'Tableros operativos, indicadores y páginas informativas.', precauciones: 'Inicie sesión solo con cuentas autorizadas. No muestre datos confidenciales en pantallas públicas [ACP].', cap: '11.3' },
  { id: 'cumple', nombre: 'Calendario de cumpleaños', familia: 'Constructor automático', icon: 'calendar', color: '#C0392B', dificultad: 2, foto: 'man.calendario',
    tipo: 'Escena generada por el Constructor Automático', formato: 'Fondo del mes 1920 × 1080 px y marcador PNG con transparencia [oficial]', duracion: 'La de la escena dentro del canal',
    ajustes: 'Plantilla automática o de 4, 5 o 6 semanas; posición, espaciado y escala del marcador [oficial]', ruta: 'Imagen de fondo e imagen del marcador seleccionadas con Buscar [oficial]',
    usos: 'Cumpleaños del mes de la División.', precauciones: 'Publique solo datos autorizados por los colaboradores [ACP].', cap: '13.2' },
  { id: 'contador', nombre: 'Contador regresivo', familia: 'Contadores', icon: 'clock', color: '#262B31', dificultad: 2, foto: 'man.calendario',
    tipo: 'Escena con fuentes de texto sincronizadas', formato: 'Fuentes de texto de días, horas, minutos y segundos (TXT_DIAS, TXT_HORAS…) [oficial]', duracion: 'La de la escena dentro del canal',
    ajustes: 'Fecha y hora del evento; reinicio anual opcional [oficial]', ruta: 'Escena de OBS seleccionada en el contador [oficial]',
    usos: 'Eventos corporativos, aniversarios y fechas límite.', precauciones: 'Las fuentes de texto deben existir antes en la escena [verificar].', cap: '13.6' }
];

/* ---------- Fallas de imagen, audio y servicio ---------- */
OBSM.defectCats = ['Recepción', 'Imagen', 'Audio', 'Conexión', 'Rotación'];
OBSM.defects = [
  { id: 'sin-senal', t: 'La cajilla no muestra imagen', alias: 'pantalla negra sin señal no hay canal no se ve', cat: 'Recepción', sev: 3, foto: 'caj.tvplayer', diag: 'cajilla-sin-imagen',
    desc: 'El canal se abre en Live TV pero la pantalla queda negra o con el mensaje de sin señal.',
    causas: ['El canal no está transmitiendo en Producción', 'La URI en TV Player no coincide con la dirección asignada', 'Ethernet desconectado o sin red en la cajilla', 'El multicast no llega a ese edificio (Redes)'] },
  { id: 'otro-edificio', t: 'Funciona en un edificio y en otro no', alias: 'otro edificio no llega pedro miguel gamboa corozal', cat: 'Recepción', sev: 2, foto: 'map.pm_gamboa', diag: 'otro-edificio',
    desc: 'El canal se ve en el edificio del equipo emisor pero no en otro edificio.',
    causas: ['El transporte multicast entre edificios no está habilitado', 'TTL insuficiente para atravesar la red', 'Punto Ethernet sin la configuración de red requerida'] },
  { id: 'imagen-congelada', t: 'Imagen congelada o con cortes', alias: 'se congela se pega pixelado cortes saltos', cat: 'Imagen', sev: 2, foto: 'man.produccion', diag: 'imagen-congelada',
    desc: 'La imagen se detiene, se pixela o se corta por momentos.',
    causas: ['El equipo emisor supera su capacidad de codificación', 'Bitrate alto para la red o la cajilla', 'Pérdida de paquetes en la red', 'Tamaño de paquete (pkt_size) distinto al acordado'] },
  { id: 'video-negro', t: 'El video se ve en negro', alias: 'video negro no aparece el video pantalla negra video', cat: 'Imagen', sev: 2, foto: 'man.editor_video', diag: 'video-no-aparece',
    desc: 'Las imágenes se ven pero la escena de video queda en negro.',
    causas: ['La escena quedó en Vista previa o el canal está sin transmitir', 'La fuente está oculta, detenida o el archivo ya no está disponible en el equipo de OBS', 'Si pasa solo al rotar, revise el estado de la lista, Manager y Autopilot'] },
  { id: 'encuadre', t: 'Imagen recortada o descentrada', alias: 'cortada recortada descentrada bordes zoom', cat: 'Imagen', sev: 1, foto: 'man.biblioteca',
    desc: 'Los bordes del afiche no se ven o la imagen está desplazada.',
    causas: ['Imagen con proporción distinta de 16:9', 'Zoom o Pan distintos de los valores de partida', 'Televisor con sobrebarrido (overscan) activado'] },
  { id: 'web-no-carga', t: 'La página web no carga', alias: 'dashboard no carga pagina en blanco sesion expirada login', cat: 'Imagen', sev: 2, foto: 'man.editor_web', diag: 'web-no-carga',
    desc: 'La escena de tipo URL se ve en blanco, con error o pidiendo iniciar sesión.',
    causas: ['Sesión vencida («Mantener sesión activa» desmarcada)', 'Sin acceso a la URL desde el equipo emisor', 'La página necesita interacción para iniciar sesión'] },
  { id: 'sin-audio', t: 'Hay imagen pero no hay audio', alias: 'sin sonido mudo no suena audio', cat: 'Audio', sev: 2, foto: 'obs.audio', diag: 'sin-audio',
    desc: 'El video se ve en el televisor pero no se escucha.',
    causas: ['Mute marcado o volumen en 0 en la escena', 'La fuente no usa la pista 1', 'Volumen del televisor o salida de audio HDMI'] },
  { id: 'audio-extra', t: 'Se escucha el micrófono o sonidos del equipo', alias: 'microfono ruido sonidos de windows audio extra', cat: 'Audio', sev: 2, foto: 'obs.audio',
    desc: 'En el canal se oyen el micrófono, notificaciones o sonidos del equipo emisor.',
    causas: ['Dispositivos de audio global habilitados en Ajustes → Audio'] },
  { id: 'no-conecta', t: 'Manager no conecta con OBS Studio', alias: 'desconectado websocket no conecta contraseña puerto 4455', cat: 'Conexión', sev: 3, foto: 'man.ajustes_ws', diag: 'manager-no-conecta',
    desc: 'Manager indica «Desconectado» o falla «Probar conexión».',
    causas: ['OBS Studio cerrado', 'Servidor WebSocket deshabilitado', 'Host, puerto o contraseña distintos', 'Acceso TCP bloqueado entre equipos'] },
  { id: 'rotacion-detenida', t: 'La rotación se detiene', alias: 'no cambia la escena se queda pegada rotacion autopilot', cat: 'Rotación', sev: 2, foto: 'man.inicio', diag: 'rotacion-detenida',
    desc: 'El canal muestra siempre la misma escena.',
    causas: ['Canal en pausa o detenido', 'Manager cerrado sin Autopilot v2 cargado en OBS', 'Lista con una sola escena o escenas fuera de horario'] }
];

/* ---------- Canales y direcciones multicast (guía v2.2.3) ---------- */
OBSM.canales = [
  { dir: '230.2.1.36:8000', canal: 'INO 550', estado: 'Registrado', nota: '' },
  { dir: '230.2.1.37:8000', canal: 'INI 2 721', estado: 'Registrado', nota: '' },
  { dir: '230.2.1.24:8000', canal: 'INIT', estado: 'Registrado', nota: 'Topografía' },
  { dir: '230.2.1.25:8000', canal: 'INIE', estado: 'Sin equipo', nota: 'Falta equipo' },
  { dir: '230.2.2.44:8000', canal: 'INIO 721', estado: 'Registrado', nota: '' },
  { dir: '230.2.1.31:8000', canal: 'INI 721', estado: 'Registrado', nota: '' }
];

/* ---------- Ubicaciones de recepción ---------- */
OBSM.ubicaciones = [
  { sector: 'Corozal Oeste', edif: '721', desc: 'Lobby (ubicación principal)', estado: 'verde', cajillas: '3 instaladas', mapa: 'map.corozal' },
  { sector: 'Corozal Oeste', edif: '550', desc: '2 televisores', estado: 'verde', cajillas: '2 instaladas', mapa: 'map.corozal' },
  { sector: 'Corozal Oeste', edif: '676-B', desc: '', estado: 'rojo', cajillas: '1 pendiente', mapa: 'map.corozal' },
  { sector: 'Pedro Miguel', edif: '9212', desc: 'Cartografía', estado: 'verde', cajillas: '1 instalada', mapa: 'map.pm_gamboa' },
  { sector: 'Pedro Miguel', edif: '79', desc: 'Lobby de Geodesia', estado: 'rojo', cajillas: '1 pendiente', mapa: 'map.pm_gamboa' },
  { sector: 'Gamboa', edif: '89', desc: '', estado: 'rojo', cajillas: '1 pendiente', mapa: 'map.pm_gamboa' }
];
OBSM.estadosUbicacion = { verde: ['green', 'Cajilla instalada'], rojo: ['red', 'Se contempla instalar'], amarillo: ['amber', 'Hay TV y Ethernet; falta la cajilla'] };

/* ---------- Puertos, protocolos y parámetros ---------- */
OBSM.puertos = [
  { s: 'Control de OBS Studio (WebSocket)', p: 'TCP 4455', d: 'Manager → OBS Studio', v: 'Predeterminado de OBS 28+; configurable', f: 'oficial' },
  { s: 'Canales de televisión', p: 'UDP 8000', d: 'Equipo emisor → grupo multicast → cajillas', v: 'Puerto de todas las direcciones registradas', f: 'oficial' },
  { s: 'Tamaño de paquete (pkt_size)', p: '1316 bytes', d: 'Salida FFmpeg / canal', v: '7 paquetes MPEG-TS de 188 bytes', f: 'oficial' },
  { s: 'TTL multicast', p: 'Según Redes', d: 'Canal multicast', v: 'Define cuántos saltos de red atraviesa', f: 'verificar' },
  { s: 'Contenedor', p: 'MPEG-TS (mpegts)', d: 'Salida al circuito IPTV', v: '', f: 'oficial' },
  { s: 'Video (salida manual)', p: 'mpeg2video · 10000 Kbps', d: 'Perfil FFmpeg de referencia', v: 'Fotogramas clave cada 120', f: 'oficial' },
  { s: 'Audio (salida manual)', p: 'MP2 · 192 Kbps · pista 1', d: 'Perfil FFmpeg de referencia', v: '48 kHz estéreo', f: 'oficial' },
  { s: 'Video (canal de ejemplo)', p: 'x264 · 2500 kbps · 1080p · 30 fps', d: 'Editor de canales de Manager', v: 'Punto de partida para pruebas', f: 'oficial' },
  { s: 'IGMP', p: 'Versión según la red', d: 'Cajilla → red', v: 'Set IGMP Version en TV Player', f: 'verificar' }
];

/* ---------- Menús de Manager ---------- */
OBSM.menuTree = [
  { t: 'Inicio', foto: 'man.inicio', hijos: ['Tarjetas: Canales activos · Escenas programadas · Dashboards · Estado de conexión', 'Acciones rápidas: Nuevo Canal · Conectar OBS · Importar Configuración · Ver Programación', 'Estado de OBS Studio: Configuración · Desconectar', 'Vista previa de canales'] },
  { t: 'Biblioteca de Escenas', foto: 'man.biblioteca', hijos: ['Agregar Nueva Escena · Editar Seleccionada · Eliminar Seleccionada', 'Ordenar (flechas) · Actualizar', 'Ajuste en vivo: Zoom · Pan X · Pan Y · Reset', 'Editor: Nombre · Tipo (Archivo local / URL / Dashboard) · Duración · Días activos · Solo entre horas'] },
  { t: 'Producción', foto: 'man.produccion', hijos: ['Nuevo Canal · URL de destino · TTL · pkt_size', 'Encoder · Bitrate · Resolución · FPS · Habilitado', 'Transmitir · Play · Anterior · Pausa/Reanudar · Siguiente · Detener · Diagnóstico', 'Playlist: Agregar · Quitar · Subir · Bajar · Editar duración'] },
  { t: 'Calendario de Cumpleaños y Contadores', foto: 'man.calendario', hijos: ['Constructor Automático de Escena: Nombre · Marcador · Fondo · Imagen del marcador · Día inicial · Construir Escena en OBS', 'Plantilla activa: Automática · 4 · 5 · 6 semanas', 'Mover Círculo a HOY · Iniciar Simulación · Leer del marcador OBS · Guardar Calibración', 'Contadores: Nuevo Contador · fecha y hora · anual · fuentes TXT_* · Iniciar Sincronización'] },
  { t: 'Ajustes', foto: 'man.ajustes_ws', hijos: ['Conexión WebSocket: Host / IP · Puerto · Contraseña · Probar conexión · Guardar y Conectar', 'Lanzamiento automático: ruta de obs64.exe · Autodetectar · Examinar', 'Calibración de capacidad: Re-calibrar este equipo', 'Plugin Source Record: Exportar paquete'] },
  { t: 'Logs', foto: 'man.inicio', hijos: ['Últimas 200 líneas, actualización cada 5 s', 'Archivo: %LOCALAPPDATA%\\OBS_Automation_Manager\\logs\\app.log'] }
];

/* ---------- Checklists ---------- */
OBSM.checklists = {
  'inicio-jornada': { t: 'Inicio de jornada', items: ['OBS Studio abierto en el equipo emisor', 'Manager conectado: estado OK y versión de OBS visible', 'Cada canal con Transmitir activo y la rotación en curso', 'Vista previa de los canales cambiando de escena', 'Barra de estado: Autopilot listo y Conectado', 'Al menos una pantalla por ubicación con imagen y audio'] },
  'antes-publicar': { t: 'Antes de publicar contenido', items: ['Contenido autorizado y vigente, sin errores de ortografía', 'Imagen o video en 1920 × 1080 px (16:9)', 'Archivo en una carpeta accesible desde el equipo de OBS', 'Escena creada en la Biblioteca con nombre claro y duración', 'Días activos y horario definidos', 'Escena agregada a la lista del canal correcto', 'Resultado comprobado en un televisor'] },
  'nueva-cajilla': { t: 'Puesta en servicio de una cajilla', items: ['Televisor con HDMI libre, alimentación y punto Ethernet', 'Cajilla conectada a Ethernet, corriente y HDMI', 'Conexión Ethernet verificada en Settings', 'Canal registrado en TV Player con la URI de la tabla', 'Imagen, audio y dos cambios de contenido confirmados', 'Ubicación actualizada en la tabla del manual'] },
  'despues-cambios': { t: 'Después de cambios o actualizaciones', items: ['Configuración exportada antes del cambio', 'Manager y OBS reconectados (estado OK)', 'Source Record presente en el equipo emisor', 'Canales aplicados en OBS y transmitiendo', 'Autopilot v2 listo', 'Comprobación en un televisor', 'Cambio anotado en el registro'] }
};

/* ---------- Tutoriales del manual (no proceden de la guía institucional) ---------- */
OBSM.tutorials = {
  'publicar-aviso': { t: 'Publicar un aviso nuevo en un canal', cap: 17, sec: '17.2', nivel: 'Básico', tiempo: '10 min', herr: ['Imagen 1920 × 1080 px', 'Equipo emisor'], pasos: [
    { t: 'Prepare la imagen', foto: 'man.biblioteca', txt: 'Guarde el afiche en 1920 × 1080 px en la carpeta de contenido del equipo emisor (por ejemplo, C:\\ContenidoTV).', av: [{ nivel: 'NOTA', txt: 'Use solo contenido autorizado y revise la ortografía antes de publicarlo.' }] },
    { t: 'Cree la escena', foto: 'man.editor_video', txt: 'En Biblioteca de Escenas pulse Agregar Nueva Escena, elija Archivo local, busque la imagen y defina la duración y los días activos.' },
    { t: 'Ajuste el encuadre', foto: 'man.biblioteca', txt: 'Seleccione la escena y, si hace falta, ajuste Zoom, Pan X y Pan Y. Parta de Zoom 100 %.' },
    { t: 'Agréguela al canal', foto: 'man.agregar_escenas', txt: 'En Producción elija el canal, pulse Agregar, marque la escena y confirme. Ordénela con las flechas.' },
    { t: 'Compruebe en el televisor', foto: 'caj.tvplayer', txt: 'Espere a que la rotación llegue a la escena y confirme en un televisor que se ve completa.' }
  ] },
  'respaldo-configuracion': { t: 'Respaldar y restaurar la configuración', cap: 17, sec: '17.5', nivel: 'Intermedio', tiempo: '5 min', herr: ['Carpeta institucional de respaldos'], pasos: [
    { t: 'Exporte la configuración', foto: 'man.inicio', txt: 'En la barra superior de Manager pulse Exportar y guarde el archivo con la fecha en el nombre.' },
    { t: 'Guarde el respaldo', foto: 'man.inicio', txt: 'Copie el archivo y la carpeta de contenido a una ubicación institucional con acceso restringido.', av: [{ nivel: 'NOTA', txt: 'El respaldo puede contener direcciones de red y nombres de escenas: no lo comparta fuera de la División.' }] },
    { t: 'Para restaurar', foto: 'man.inicio', txt: 'En un equipo con OBS y Manager instalados y conectados, pulse Importar y elija el archivo. Revise cada canal en Producción.' }
  ] },
  'prueba-vlc': { t: 'Comprobar un canal con VLC', cap: 14, sec: '14.6', nivel: 'Intermedio', tiempo: '5 min', herr: ['VLC autorizado en el equipo de prueba'], pasos: [
    { t: 'Confirme que el canal transmite', foto: 'man.produccion', txt: 'En Producción, el canal debe tener Transmitir activo.' },
    { t: 'Abra la ubicación de red', foto: 'man.canal_destino', txt: 'En VLC: Medio → Abrir ubicación de red. Escriba udp://@IP:PUERTO para multicast o udp://@:PUERTO para unicast.' },
    { t: 'Verifique imagen y audio', foto: 'man.inicio', txt: 'Confirme que la imagen y el audio coinciden con la vista previa del canal en Manager.' }
  ] }
};

