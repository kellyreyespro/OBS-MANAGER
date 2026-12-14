/* =====================================================================
   ÍNDICE COMPLETO DEL MANUAL — fuente única de datos
   Manual de configuración y operación de la televisión digital INI
   (OBS Studio + OBS Automation Manager 2.2.3 + cajillas IPTV)
   Marcadores en los ítems:
     [oficial]   documentado en la guía institucional v2.2.3 o en la documentación
                 oficial de OBS Studio / OBS Automation Manager (GitHub)
     [verificar] dato, ruta o valor que debe confirmarse en el equipo real
     [opcional]  función opcional
     [ACP]       recomendación institucional (sugerencia, no procede del software)
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.parts = [
  { id: 'I', titulo: 'Fundamentos', caps: [1, 2] },
  { id: 'II', titulo: 'Solicitudes e instalación', caps: [3, 4, 5, 6] },
  { id: 'III', titulo: 'Configuración y conexión', caps: [7, 8, 9] },
  { id: 'IV', titulo: 'Operación de contenidos', caps: [10, 11, 12, 13] },
  { id: 'V', titulo: 'Recepción y continuidad del servicio', caps: [14, 15, 16] },
  { id: 'VI', titulo: 'Gestión y anexos', caps: [17, 18] }
];

OBSM.chapters = [
  {
    n: 1, id: 'introduccion', icon: 'monitor', nivel: 'Todos', titulo: 'Introducción al sistema de televisión digital',
    resumen: 'Qué es el circuito de televisión digital de la División de Ingeniería, cómo viaja la señal y qué hace cada programa.',
    carpetas: ['01_Portada_Institucional', '06_Manager_Inicio'], portada: 'man.inicio',
    secciones: [
      { id: '1.1', t: 'Objetivo y alcance', items: ['Distribuir avisos, videos y contenido informativo a las pantallas de la División [oficial]', 'Actualizar la programación de cada canal desde el equipo emisor [oficial]', 'Público: operador de contenido, administrador del equipo emisor y personal de apoyo de Telecomunicaciones y Redes', 'Fuera del alcance: administración de la red institucional y reparación de cajillas o televisores'] },
      { id: '1.2', t: 'Cómo usar este manual', items: ['Rutas de lectura: operador de contenido (caps. 10–14), administrador (caps. 3–9) y soporte (caps. 15–16)', 'Simbología de seguridad: PELIGRO, ADVERTENCIA, PRECAUCIÓN y AVISO', 'Etiquetas: Oficial, Sugerencia ACP, Opcional y Por verificar', 'Búsqueda, asistente, marcadores y uso sin conexión'] },
      { id: '1.3', t: 'Del sistema anterior al circuito IPTV', items: ['Antes: equipos Raspberry Pi con scripts ejecutados manualmente y escritorio remoto (VNC) [oficial]', 'Ahora: sistema centralizado de IPTV con OBS Studio y OBS Automation Manager [oficial]', 'Ventajas: administración desde una sola aplicación, canales independientes y programación por días y horas', 'Destino de los equipos Raspberry Pi retirados [verificar]'] },
      { id: '1.4', t: 'Arquitectura y recorrido de la señal', items: ['OBS Studio prepara el video y el audio de cada canal [oficial]', 'Manager controla OBS Studio por WebSocket (TCP, puerto 4455 por defecto) [oficial]', 'Cada canal sale por UDP multicast con su propia dirección y puerto [oficial]', 'La cajilla IPTV recibe el canal asignado y lo muestra en el televisor por HDMI [oficial]', 'Recorrido: contenido → escena → canal → red → cajilla → televisor'] },
      { id: '1.5', t: 'Componentes de software', items: ['OBS Studio 28.0 o posterior, que ya incluye el servidor WebSocket [oficial]', 'OBS Automation Manager 2.2.3 para Windows 10/11 de 64 bits [oficial]', 'Complemento Source Record 0.5.0 (Exeldro, GPL-2.0), incluido en el instalador: un filtro por canal [oficial]', 'Script Autopilot v2 (Lua) que mantiene la rotación con Manager cerrado [oficial]', 'Versiones instaladas en el equipo emisor [verificar]'] },
      { id: '1.6', t: 'Perfil de la señal', items: ['Contenedor MPEG-TS [oficial]', 'Salida manual con FFmpeg: video MPEG-2 (mpeg2video) y audio MP2 [oficial]', 'Salida por canal de Manager: codificador, bitrate, resolución y FPS de cada canal (ejemplo: x264, 2500 kbps, 1080p, 30 fps) [oficial]', 'Perfil compatible con todas las cajillas instaladas [verificar]'] },
      { id: '1.7', t: 'Roles y responsabilidades', items: ['Solicitante y aprobador de las solicitudes en Canal Desk [oficial]', 'Servicios de Telecomunicaciones (TDNT-ST): instalación de OBS Studio y de las cajillas [oficial]', 'Redes: IP del equipo emisor, grupos multicast, puertos y transporte entre edificios [oficial]', 'Operador de contenido de la División [ACP]', 'Responsable del equipo emisor y custodio de las contraseñas [ACP]'] }
    ]
  },
  {
    n: 2, id: 'seguridad', icon: 'shield', nivel: 'Todos', titulo: 'Seguridad informática y buenas prácticas',
    resumen: 'Reglas para operar el sistema sin exponer contraseñas, datos personales ni la red institucional.',
    carpetas: ['05_Conexion_WebSocket'], portada: 'obs.ws_info', modulos: [{ sec: '2.1', m: 'senales' }],
    secciones: [
      { id: '2.1', t: 'Simbología y avisos del manual', items: ['Palabras de señal usadas en el manual (ANSI Z535 / ISO 3864)', 'AVISO: prácticas que pueden afectar el servicio o los datos, sin riesgo de lesiones', 'CONSEJO: buenas prácticas que mejoran el resultado'] },
      { id: '2.2', t: 'Software autorizado', items: ['Instalar solo software aprobado mediante Canal Desk [oficial]', 'Descargar Manager únicamente desde la página oficial de versiones (GitHub Releases) [oficial]', 'Desbloquear el instalador solo con la autorización de soporte [oficial]', 'Comparar la suma SHA-256 del instalador con la publicada en GitHub [ACP]'] },
      { id: '2.3', t: 'Contraseñas y credenciales', items: ['Mantener habilitada la autenticación del servidor WebSocket [oficial]', 'Generar una contraseña robusta y no enviarla por correo ni chat [ACP]', 'La clave de configuración de la cajilla se entrega solo al personal autorizado; no se escribe en documentos ni capturas [ACP]', 'Cambiar las contraseñas cuando cambie el personal responsable [ACP]'] },
      { id: '2.4', t: 'Red institucional', items: ['No abrir puertos ni cambiar la configuración de red sin la coordinación de Redes [ACP]', 'Si Manager y OBS están en equipos distintos, Redes habilita el acceso TCP al puerto de WebSocket [oficial]', 'El transporte multicast entre edificios lo habilita Redes [oficial]', 'Usar solo las direcciones y puertos asignados a cada canal [oficial]'] },
      { id: '2.5', t: 'Datos personales y capturas', items: ['Difuminar nombres, correos, números de solicitud y códigos de equipo en capturas que salgan de la División [ACP]', 'Calendario de cumpleaños: publicar solo datos autorizados por los colaboradores [ACP]', 'Tableros web: iniciar sesión solo con cuentas autorizadas [oficial]', 'Desde la versión 2.1.0, Manager oculta las credenciales en los registros (logs) [oficial]'] },
      { id: '2.6', t: 'Contenido autorizado', items: ['Usar imágenes, videos y música con derechos de uso [ACP]', 'Revisar la ortografía y la vigencia de los avisos antes de publicarlos [ACP]', 'Retirar el contenido vencido de la programación [ACP]'] },
      { id: '2.7', t: 'Seguridad eléctrica y física', items: ['La instalación física de cajillas y televisores la realiza Telecomunicaciones [oficial]', 'No abrir cajillas ni fuentes de alimentación; no manipular tomas eléctricas [ACP]', 'No forzar soportes de televisores montados en pared [ACP]'] }
    ]
  },
  {
    n: 3, id: 'solicitud-obs', icon: 'clipboard', nivel: 'Básico', titulo: 'Solicitud de OBS Studio y datos de red',
    resumen: 'Cómo pedir la instalación de OBS Studio en Canal Desk y qué datos de red coordinar antes de configurar los canales.',
    carpetas: ['02_Solicitudes_CanalDesk'], portada: 'cd.ruta',
    secciones: [
      { id: '3.1', t: 'Acceso a Canal Desk y TecDesk', items: ['Portal interno del Canal de Panamá → Apps más usadas → Canal Desk → TecDesk [oficial]', 'Explorar catálogo o «Necesito algo» → Administración de activos – Hardware y software [oficial]', 'Requisito de Manager 2.2.3: OBS Studio 28.0 o posterior [oficial]'] },
      { id: '3.2', t: 'Formulario de Administración de activos', items: ['Categoría: Instalación/asignación de software autorizado [oficial]', 'Aplicación a instalar: OBS Studio [oficial]', 'Solicitante, aprobador, ubicación o edificio y código ED del equipo [oficial]', 'Tipo de solicitud: Instalación; justificación: televisión digital de la División [oficial]', 'Enviar con «Revisar y enviar» y conservar el número de solicitud [oficial]'] },
      { id: '3.3', t: 'Seguimiento de la solicitud', items: ['Revisar el correo de confirmación [oficial]', 'TDNT-ST puede volver a pedir el código de la máquina antes de instalar [oficial]', 'Tiempo de cumplimiento estimado que muestra el catálogo: 5 días [oficial]', 'Consultar el progreso en «Mis elementos» de Canal Desk'] },
      { id: '3.4', t: 'Datos de red que se deben coordinar', items: ['IP del equipo emisor [oficial]', 'Destino UDP (grupo multicast y puerto) de cada canal [oficial]', 'Cantidad de canales distintos y edificios donde se recibirán [oficial]', 'Valores de TTL y pkt_size que define Redes [verificar]'] }
    ]
  },
  {
    n: 4, id: 'solicitud-cajilla', icon: 'box', nivel: 'Básico', titulo: 'Solicitud de la cajilla IPTV',
    resumen: 'Cómo pedir la instalación de una cajilla IPTV y qué debe tener el punto de recepción.',
    carpetas: ['02_Solicitudes_CanalDesk'], portada: 'cd.form_cajilla',
    secciones: [
      { id: '4.1', t: 'Ruta en el catálogo', items: ['Canal Desk → TecDesk → Electrónica y Telecomunicaciones → Cable TV [oficial]', 'Cumplimiento estimado: 5 días [oficial]'] },
      { id: '4.2', t: 'Formulario de Cable TV', items: ['Subcategoría: Cajas de IPTV; tipo de solicitud: Instalación [oficial]', 'Área geográfica (Pacífico incluye el área de Gamboa) y ubicación [oficial]', 'Descripción detallada: cantidad de cajillas, edificio o piso y punto de contacto [oficial]', 'Documentos adjuntos opcionales (foto del punto) [opcional]'] },
      { id: '4.3', t: 'Requisitos del punto de instalación', items: ['Televisor con entrada HDMI libre [oficial]', 'Toma de alimentación cercana [oficial]', 'Punto Ethernet habilitado por Redes [oficial]', 'Soporte o mueble para la cajilla, sin obstruir la ventilación [ACP]'] },
      { id: '4.4', t: 'Entrega, instalación y registro', items: ['Coordinar la entrega y la instalación con Telecomunicaciones [oficial]', 'Registrar la cajilla en la lista de ubicaciones del manual [ACP]', 'Modelo de cajilla y menús disponibles (TV Config o Apps → TV Player) [verificar]'] }
    ]
  },
  {
    n: 5, id: 'instalacion-obs', icon: 'download', nivel: 'Básico', titulo: 'Instalación de OBS Studio',
    resumen: 'Instalación remota o directa de OBS Studio, comprobación de la versión y paneles principales.',
    carpetas: ['02_Solicitudes_CanalDesk', '04_Configuracion_OBS'], portada: 'obs.menu_file',
    secciones: [
      { id: '5.1', t: 'Instalación remota o directa', items: ['Esperar la confirmación de instalación remota de Servicios de Telecomunicaciones [oficial]', 'Si soporte autoriza la instalación directa: descarga oficial en obsproject.com/download y asistente de instalación [oficial]', 'Versión vigente al 14-12-2026: OBS Studio 33.0.3 para Windows 10 y 11 [oficial]'] },
      { id: '5.2', t: 'Comprobar la versión', items: ['Abrir OBS Studio desde el menú Inicio de Windows [oficial]', 'Ayuda → Acerca de (Help → About) [oficial]', 'OBS Studio 28 o posterior incluye el servidor WebSocket [oficial]', 'Versión instalada en el equipo emisor [verificar]'] },
      { id: '5.3', t: 'Paneles de la interfaz', items: ['Escenas, Fuentes, Mezclador de audio y Controles visibles [oficial]', 'Vista previa y Programa; Modo Estudio y Transición', 'Menú Docks para recuperar un panel cerrado'] },
      { id: '5.4', t: 'Idioma de la interfaz', items: ['Las capturas de la guía muestran menús en inglés (File, Tools) y ajustes en español [oficial]', 'El manual indica ambos nombres: Settings (Ajustes), Tools (Herramientas) [ACP]', 'Idioma configurado en el equipo emisor [verificar]'] }
    ]
  },
  {
    n: 6, id: 'instalacion-manager', icon: 'download', nivel: 'Intermedio', titulo: 'Instalación de OBS Automation Manager y Source Record',
    resumen: 'Descarga de la versión 2.2.3 desde GitHub, desbloqueo del instalador y verificación del complemento Source Record.',
    carpetas: ['03_Instalacion_Manager'], portada: 'inst.source_record',
    secciones: [
      { id: '6.1', t: 'Descarga desde GitHub Releases', items: ['Repositorio ioseluiz/obs_manager en GitHub, abierto en Google Chrome [oficial]', 'Releases (Versiones) en la barra lateral derecha → publicación v2.2.3, marcada «Latest» (12 de noviembre) [oficial]', 'Assets (Activos): OBS_Automation_Manager_Setup_v2.2.3.exe, 40 MB [oficial]', 'No descargar el código fuente (zip o tar.gz) [ACP]'] },
      { id: '6.2', t: 'Si Windows bloquea el instalador', items: ['Pedir a soporte que compruebe el instalador y autorice su ejecución [oficial]', 'Clic derecho → Propiedades → General → Seguridad: Desbloquear [oficial]', 'Aplicar, Aceptar y doble clic para iniciar el asistente [oficial]'] },
      { id: '6.3', t: 'Asistente de instalación', items: ['Cerrar OBS Studio y Manager antes de instalar [oficial]', 'En «Seleccione las Tareas Adicionales», mantener marcada «Instalar el plugin Source Record en OBS Studio» [oficial]', 'Acceso directo en el escritorio [opcional]', 'Completar la instalación y volver a abrir OBS Studio [oficial]'] },
      { id: '6.4', t: 'Verificar Source Record', items: ['Clic derecho en una escena de OBS → Filtros → Añadir → Source Record [oficial]', 'Source Record es necesario para los canales con salida independiente [oficial]', 'Versión incluida en Manager: Source Record 0.5.0 [oficial]'] },
      { id: '6.5', t: 'OBS Studio instalado en otro equipo', items: ['En Manager: Ajustes → Plugin Source Record → Exportar paquete [oficial]', 'Seguir las instrucciones del paquete en el equipo emisor [oficial]', 'Requisito del complemento en ese equipo: Visual C++ 2019 redistribuible [verificar]'] },
      { id: '6.6', t: 'Actualizaciones de Manager', items: ['Nuevas versiones en GitHub Releases [oficial]', 'Desde la 2.2.2, Manager actualiza el script autopilot_v2.lua en el OBS local [oficial]', 'Exportar la configuración antes de actualizar [ACP]', 'Actualizar fuera del horario de mayor audiencia y comprobar en un televisor [ACP]'] }
    ]
  },
  {
    n: 7, id: 'config-obs', icon: 'sliders', nivel: 'Intermedio', titulo: 'Salida, audio y video en OBS Studio',
    resumen: 'Perfil FFmpeg de la salida manual, relación con la salida por canal de Manager y ajustes de audio y video.',
    carpetas: ['04_Configuracion_OBS'], portada: 'obs.ffmpeg', modulos: [{ sec: '7.2', m: 'perfil-senal' }],
    secciones: [
      { id: '7.1', t: 'Abrir los ajustes de OBS', items: ['File (Archivo) → Settings (Ajustes) [oficial]', 'Los cambios se confirman con Aplicar y Aceptar [oficial]'] },
      { id: '7.2', t: 'Salida manual con FFmpeg (perfil de referencia)', items: ['Salida (Output): Modo de salida Avanzado [oficial]', 'Pestaña Grabación (Recording); Tipo: Salida personalizada (FFmpeg) [oficial]', 'Tipo de salida de FFmpeg: Salida a URL; destino udp://IP:PUERTO?pkt_size=1316 [oficial]', 'Contenedor mpegts; bitrate de video 10000 Kbps; fotogramas clave cada 120 [oficial]', 'Codificador de video mpeg2video; audio MP2 a 192 Kbps en la pista 1 [oficial]', 'Valores de bitrate e intervalo de fotogramas clave para el circuito actual [verificar]'] },
      { id: '7.3', t: 'Salida por canal desde Manager', items: ['En la versión 2.2.3, la IP y el puerto de cada canal se escriben en la URL de destino, en Producción [oficial]', 'Cada canal usa su propio filtro Source Record [oficial]', 'El perfil FFmpeg queda para la salida manual y las pruebas; no reemplaza la emisión por canal [oficial]'] },
      { id: '7.4', t: 'Audio', items: ['Ajustes → Audio: deshabilitar las entradas globales de micrófono y audio de escritorio [oficial]', 'Frecuencia de muestreo 48 kHz y canales estéreo [oficial]', 'Propiedades avanzadas de audio del Mezclador: la fuente multimedia usa la pista 1 [oficial]'] },
      { id: '7.5', t: 'Video', items: ['Ajustes → Video: lienzo y salida de 1920 × 1080 px para Full HD horizontal (16:9) [oficial]', 'La captura muestra 60 FPS; los canales de ejemplo usan 30 fps [verificar]', 'Usar la frecuencia compatible con el receptor [oficial]'] },
      { id: '7.6', t: 'Prueba de la salida manual', items: ['Llevar la escena a Programa [oficial]', 'Pulsar Iniciar grabación y comprobar imagen y audio en una cajilla o en VLC [oficial]', 'Para un canal de Manager, usar Transmitir en Producción [oficial]', 'Detener la grabación al terminar la prueba [ACP]'] }
    ]
  },
  {
    n: 8, id: 'conexion-websocket', icon: 'link', nivel: 'Intermedio', titulo: 'Conexión WebSocket entre OBS Studio y Manager',
    resumen: 'Habilitar el servidor WebSocket en OBS Studio, vincular Manager y resolver los fallos de conexión.',
    carpetas: ['05_Conexion_WebSocket'], portada: 'obs.ws_ajustes',
    secciones: [
      { id: '8.1', t: 'Habilitar el servidor WebSocket', items: ['Tools (Herramientas) → WebSocket Server Settings (Ajustes del servidor WebSocket) [oficial]', 'Marcar Habilitar servidor WebSocket y Habilitar autenticación [oficial]', 'Puerto TCP 4455 de forma predeterminada; pulsar Aplicar [oficial]', 'Alertas en la bandeja del sistema [opcional]'] },
      { id: '8.2', t: 'Información de conexión', items: ['Mostrar información de conexión: IP del servidor, puerto y contraseña [oficial]', 'Si Manager está en otro equipo, anotar la IP del equipo que ejecuta OBS [oficial]', 'No compartir capturas con la contraseña ni el QR de conexión visibles [ACP]'] },
      { id: '8.3', t: 'Datos de conexión en Manager', items: ['Manager → Ajustes → Conexión WebSocket: Host / IP, Puerto y Contraseña [oficial]', 'Mismo equipo: 127.0.0.1 o localhost [oficial]', 'Equipos distintos: IP del equipo con OBS asignada por Redes [oficial]'] },
      { id: '8.4', t: 'Lanzamiento automático de OBS', items: ['Ruta de obs64.exe: Autodetectar o Examinar [opcional]', 'Abrir OBS automáticamente si no está corriendo [opcional]', 'Solo aplica cuando OBS está en el mismo equipo [oficial]'] },
      { id: '8.5', t: 'Probar y guardar la conexión', items: ['Probar conexión y luego Guardar y Conectar [oficial]', 'En Inicio, el estado debe ser OK y mostrar la versión de OBS [oficial]', 'Confirmar en el equipo emisor que Source Record está instalado [oficial]'] },
      { id: '8.6', t: 'Si no conecta', items: ['OBS Studio abierto y servidor WebSocket habilitado [oficial]', 'Host, puerto y contraseña iguales en ambos programas [oficial]', 'Si OBS está en otro equipo: acceso TCP coordinado con Redes [oficial]', 'Consultar la pestaña Logs de Manager [oficial]'] }
    ]
  },
  {
    n: 9, id: 'capacidad-continuidad', icon: 'pulse', nivel: 'Avanzado', titulo: 'Capacidad del equipo, Autopilot y respaldo',
    resumen: 'Calibrar cuántos canales soporta el equipo emisor, mantener la rotación con Autopilot v2 y respaldar la configuración.',
    carpetas: ['06_Manager_Inicio'], portada: 'man.inicio',
    secciones: [
      { id: '9.1', t: 'Calibración de capacidad', items: ['Mide cuántos canales sostiene cada codificador (x264, QSV, NVENC, AMF) en este equipo [oficial]', 'Al conectar, Manager puede preguntar «¿Calibrar ahora?» [oficial]', 'Ajustes → Calibración de capacidad → Re-calibrar este equipo [oficial]', 'Cada canal muestra su costo en unidades (ejemplo: 1 unidad, baseline) [oficial]', 'Capacidad medida en el equipo emisor de la División [verificar]'] },
      { id: '9.2', t: 'Vigilancia de la carga', items: ['Si se excede la capacidad, Manager avisa y no reduce la calidad por su cuenta [oficial]', 'Un vigilante revisa el retraso de codificación (encoding_lag) cada 10 s [oficial]', 'Para dos canales a la vez, confirmar que el codificador admite esa carga [oficial]'] },
      { id: '9.3', t: 'Autopilot v2', items: ['Script Lua residente en OBS: mantiene la rotación si se cierra Manager o se pierde la conexión [oficial]', 'Desde la 2.2.2 Manager actualiza el script y desde la 2.2.3 el script se recarga solo [oficial]', 'Carga del script obs_scripts/autopilot_v2.lua en OBS (Herramientas → Scripts) [verificar]', 'La barra de estado indica «Autopilot v2.2.0 listo · 2 canales» [verificar]'] },
      { id: '9.4', t: 'Migración desde la versión 1.x', items: ['Al actualizar desde v1.x, el asistente puede reunir las escenas anteriores en un «Canal Legacy» [oficial]', 'Revisar las listas de cada canal en Producción después de migrar [oficial]'] },
      { id: '9.5', t: 'Exportar e importar la configuración', items: ['Botones Exportar e Importar de la barra superior de Manager [oficial]', 'Respaldo antes de cada actualización y una vez al mes [ACP]', 'Guardar los respaldos en una carpeta institucional con acceso restringido [ACP]'] }
    ]
  },
  {
    n: 10, id: 'manager-inicio', icon: 'home', nivel: 'Básico', titulo: 'Pantalla de inicio y navegación de Manager',
    resumen: 'Qué muestra la pantalla de inicio, cómo se navega por la aplicación y cómo leer la barra de estado.',
    carpetas: ['06_Manager_Inicio'], portada: 'man.inicio', modulos: [{ sec: '10.1', m: 'componentes' }, { sec: '10.4', m: 'menu-manager' }],
    secciones: [
      { id: '10.1', t: 'Tarjetas de resumen', items: ['Canales activos (de los configurados) [oficial]', 'Escenas programadas y dashboards (escenas tipo URL) [oficial]', 'Estado de conexión con la versión de OBS Studio [oficial]'] },
      { id: '10.2', t: 'Acciones rápidas', items: ['Nuevo Canal: crear un canal de pantalla [oficial]', 'Conectar OBS: vincular con OBS Studio [oficial]', 'Importar Configuración: cargar canales y escenas [oficial]', 'Ver Programación: administrar horarios [oficial]'] },
      { id: '10.3', t: 'Estado de OBS Studio y vista previa', items: ['Versión de OBS y de Manager, dirección (127.0.0.1:4455), perfil, escenas cargadas y tiempo conectado [oficial]', 'Vista previa de cada canal con la marca «En vivo» y la escena actual [oficial]', 'La vista previa incluye ffplay desde la versión 2.1.0 [oficial]'] },
      { id: '10.4', t: 'Barra lateral y barra superior', items: ['Inicio, Calendario de Cumpleaños, Biblioteca de Escenas, Contadores, Producción y Logs [oficial]', 'Ajustes, Conectado/Conectar OBS, Exportar e Importar [oficial]'] },
      { id: '10.5', t: 'Barra de estado', items: ['Canvas 1920×1080 [oficial]', 'Estado de Autopilot y número de canales [oficial]', 'Conectado (verde) o Desconectado (rojo) [oficial]'] }
    ]
  },
  {
    n: 11, id: 'biblioteca', icon: 'layers', nivel: 'Básico', titulo: 'Biblioteca de Escenas',
    resumen: 'Crear y ajustar las escenas de imagen, video y páginas web que luego se agregan a cada canal.',
    carpetas: ['07_Biblioteca_Escenas'], portada: 'man.biblioteca', modulos: [{ sec: '11.1', m: 'materiales' }],
    secciones: [
      { id: '11.1', t: 'Agregar una escena', items: ['Biblioteca de Escenas → Agregar Nueva Escena [oficial]', 'Nombre que permita reconocer el contenido al armar la lista del canal [oficial]', 'Convención sugerida: MAYÚSCULAS_CON_GUION_BAJO, como en los ejemplos [ACP]', 'Una misma escena se puede reutilizar en varios canales [oficial]'] },
      { id: '11.2', t: 'Imagen o video desde un archivo local', items: ['Tipo Archivo local → Buscar [oficial]', 'Ruta que pueda abrirse desde la computadora que ejecuta OBS (ejemplo: C:\\ContenidoTV\\) [oficial]', 'Video: Loop para repetir, Restart para empezar cada vez, Mute, volumen y segundo de inicio [oficial]', 'Detectar duración cuando el video deba verse completo [oficial]'] },
      { id: '11.3', t: 'Página web o dashboard', items: ['Tipo URL / Dashboard con el enlace completo [oficial]', 'Ancho, alto y FPS de la fuente de navegador: 1920 × 1080 px y 30 fps en un lienzo Full HD [oficial]', 'Mantener sesión activa si el tablero requiere acceso; iniciar sesión con Interactuar en OBS [oficial]', 'Recargar al entrar o Auto-refresh según la frecuencia de actualización [oficial]'] },
      { id: '11.4', t: 'Duración y programación', items: ['Duración (seg) de cada escena [oficial]', 'Días activos y, si hace falta, Solo entre horas [oficial]', 'La columna Programación muestra «Siempre» o los días (por ejemplo, L-V) [oficial]'] },
      { id: '11.5', t: 'Ajustes de la imagen', items: ['Diseñar a 1920 × 1080 px, en proporción 16:9 [oficial]', 'Mantener títulos y elementos importantes alejados del borde [oficial]', 'Partir de Zoom 100 % y centrar con Pan X (horizontal) y Pan Y (vertical) [oficial]', 'Ajuste en vivo: seleccionar la escena y mover los controles; Reset para volver [oficial]', 'Revisar el encuadre en el televisor [oficial]'] },
      { id: '11.6', t: 'Editar, eliminar y ordenar', items: ['Editar Seleccionada y Eliminar Seleccionada [oficial]', 'Flechas para cambiar el orden en la biblioteca [oficial]', 'Botón de actualización para releer las escenas de OBS [oficial]'] },
      { id: '11.7', t: 'Si el video no aparece', items: ['En OBS Studio, seleccione la escena del video. Con Modo Estudio activo, pulse Transición para verla en Programa.', 'En Manager → Producción, pulse Transmitir si la salida del canal está apagada. Use Play si la lista está detenida.', 'Si la escena sigue negra en OBS, revise visibilidad, ruta y reproducción de la Fuente multimedia en el equipo emisor.', 'Si la imagen se ve en OBS, compruebe el canal en VLC y la dirección de TV Player. Si falla solo al rotar, revise la versión de Manager y de Autopilot.'] }
    ]
  },
  {
    n: 12, id: 'produccion', icon: 'video', nivel: 'Intermedio', titulo: 'Canales en Producción',
    resumen: 'Crear canales con su dirección multicast, armar la lista de reproducción y controlar la emisión.',
    carpetas: ['08_Produccion_Canales'], portada: 'man.produccion', modulos: [{ sec: '12.3', m: 'generador' }],
    secciones: [
      { id: '12.1', t: 'Antes de crear un canal', items: ['Cada canal usa su propia IP multicast [oficial]', 'Para emitir dos canales se necesitan dos IP multicast distintas asignadas por Redes [oficial]', 'Si solo tiene una, solicite la segunda y su puerto [oficial]'] },
      { id: '12.2', t: 'Crear el canal', items: ['Inicio → Nuevo Canal, o Producción → Nuevo Canal [oficial]', 'Nombre descriptivo y estable: identifica la escena contenedora en OBS Studio [oficial]'] },
      { id: '12.3', t: 'URL de destino y parámetros multicast', items: ['URL de destino: udp://IP:PUERTO con el grupo multicast y el puerto asignados [oficial]', 'Salida unicast: IP del receptor [oficial]', 'TTL y pkt_size según Redes; si la aplicación ofrece campos separados, escribir cada valor una sola vez [oficial]'] },
      { id: '12.4', t: 'Codificación del canal', items: ['Encoder, Bitrate, Resolución y FPS compatibles con los receptores y con la capacidad del equipo [oficial]', 'Punto de partida para pruebas: 1080p a 30 fps, si el receptor admite ese perfil [oficial]', 'El editor indica el costo del canal en unidades de capacidad [oficial]'] },
      { id: '12.5', t: 'Lista de reproducción', items: ['Producción → elegir el canal → Agregar [oficial]', 'Marcar una o varias escenas; filtrar por nombre, Seleccionar todas o Ninguna [oficial]', 'Duración 0 = respetar la duración de cada escena; un valor mayor se aplica al lote [oficial]', 'Una escena que ya está en el canal se puede volver a añadir [oficial]', 'Quitar, subir, bajar y Editar duración [oficial]'] },
      { id: '12.6', t: 'Transmitir y controlar la rotación', items: ['La versión 2.2.3 aplica automáticamente los cambios al canal en OBS [oficial]', 'Transmitir activa la salida UDP; Play inicia la rotación [oficial]', 'Pausa deja visible un elemento; Reanudar continúa; anterior, siguiente y Detener [oficial]', 'Casilla Habilitado: arranca la transmisión al aplicar; dejarla desmarcada mientras se prepara la lista [oficial]', 'Confirmar la vista previa del canal en Inicio [oficial]'] },
      { id: '12.7', t: 'Direcciones que se usan en cada equipo', items: ['Manager → Conexión WebSocket: IP del equipo emisor o 127.0.0.1 [oficial]', 'Manager → Producción: IP multicast y puerto UDP del canal [oficial]', 'Cajilla → TV Player: udp://IP:PUERTO [oficial]', 'VLC: udp://@IP:PUERTO (multicast) o udp://@:PUERTO (unicast) [oficial]'] },
      { id: '12.8', t: 'Diagnóstico del canal', items: ['Botón Diagnóstico: valores efectivos del filtro Source Record [oficial]', 'Estado «No aplicado en OBS» mientras el canal no se ha aplicado [oficial]'] }
    ]
  },
  {
    n: 13, id: 'cumpleanos-contadores', icon: 'calendar', nivel: 'Intermedio', titulo: 'Calendario de cumpleaños y contadores',
    resumen: 'Construir la escena automática de cumpleaños del mes y sincronizar contadores regresivos para eventos.',
    carpetas: ['09_Cumpleanos_Contadores'], portada: 'man.calendario',
    secciones: [
      { id: '13.1', t: 'Preparar las imágenes', items: ['Fondo horizontal del mes de 1920 × 1080 px para un canal Full HD [oficial]', 'Marcador en PNG con fondo transparente [oficial]', 'Datos de cumpleaños autorizados por los colaboradores [ACP]'] },
      { id: '13.2', t: 'Constructor Automático de Escena', items: ['Calendario de Cumpleaños → Constructor Automático de Escena [oficial]', 'Nombre de la Escena, Nombre del Marcador, Imagen de Fondo e Imagen del Marcador [oficial]', 'Día inicial para la prueba [opcional]', 'Construir Escena en OBS: crea la escena y la agrega a la Biblioteca [oficial]'] },
      { id: '13.3', t: 'Plantilla activa', items: ['Automática según el mes, o 4, 5 o 6 semanas según las filas del fondo [oficial]', 'Posición X/Y, espaciado horizontal ΔX y vertical ΔY, escala y compensación de la fila 0 [oficial]'] },
      { id: '13.4', t: 'Probar y calibrar', items: ['Iniciar Simulación de varios días o Mover Círculo a HOY [oficial]', 'Leer del marcador OBS y Guardar Calibración [oficial]', 'Exportar e importar los ajustes del calendario [oficial]', 'El marcador se recoloca solo a medianoche [oficial]'] },
      { id: '13.5', t: 'Incluir la escena en un canal', items: ['Producción → Agregar → escena del calendario [oficial]', 'Comprobar el resultado en el televisor [oficial]', 'Cambiar el fondo al inicio de cada mes [ACP]'] },
      { id: '13.6', t: 'Contadores para eventos', items: ['Contadores → Nuevo Contador: nombre, fecha y hora [oficial]', 'Reiniciar anualmente si la fecha ya pasó [opcional]', 'Escena de OBS y fuentes de texto de días, horas, minutos y segundos (TXT_DIAS, TXT_HORAS…) [oficial]', 'Iniciar Sincronización [oficial]', 'Las fuentes de texto deben existir antes en la escena [verificar]'] }
    ]
  },
  {
    n: 14, id: 'cajilla', icon: 'monitor', nivel: 'Básico', titulo: 'Recepción y prueba en la cajilla IPTV',
    resumen: 'Conectar la cajilla, registrar el canal en TV Player y comprobar imagen y audio en el televisor.',
    carpetas: ['10_Cajilla_IPTV'], portada: 'caj.tvplayer',
    secciones: [
      { id: '14.1', t: 'Antes de probar', items: ['En Producción, Transmitir activo en el canal que se registrará [oficial]', 'Tener a mano el nombre del canal y su URI udp://IP:PUERTO [oficial]'] },
      { id: '14.2', t: 'Conexión física', items: ['Cajilla conectada a Ethernet y a la corriente [oficial]', 'HDMI al televisor y entrada correspondiente seleccionada [oficial]', 'Conexión Ethernet verificada en Settings de la cajilla [oficial]'] },
      { id: '14.3', t: 'TV Config y TV Player', items: ['Según el modelo: TV Config o Apps → TV Player [oficial]', 'La cajilla pide su clave de configuración: solicitarla al responsable autorizado [oficial]', 'La clave de la cajilla no es la contraseña de WebSocket [oficial]'] },
      { id: '14.4', t: 'Registrar el canal', items: ['Add para agregar o el lápiz para editar [oficial]', 'Nombre del canal y URI con el formato udp://IP:PUERTO [oficial]', 'OK para guardar [oficial]'] },
      { id: '14.5', t: 'Comprobar en Live TV', items: ['Volver a Live TV y seleccionar el canal [oficial]', 'Confirmar imagen, audio y al menos dos cambios de contenido si hay rotación [oficial]'] },
      { id: '14.6', t: 'Prueba con VLC', items: ['Multicast: udp://@IP:PUERTO [oficial]', 'Unicast: udp://@:PUERTO [oficial]', 'VLC instalado y autorizado en el equipo de prueba [verificar]'] },
      { id: '14.7', t: 'Otras funciones de TV Player', items: ['Import, Delete, Delete All, Change password y Set IGMP Version [oficial]', 'Continue Play para reanudar el último canal [oficial]', 'Versión IGMP requerida por la red [verificar]'] }
    ]
  },
  {
    n: 15, id: 'canales-ubicaciones', icon: 'route', nivel: 'Todos', titulo: 'Direcciones multicast y ubicaciones',
    resumen: 'Tabla de canales con su dirección, puntos de recepción instalados y pendientes, y mapas.',
    carpetas: ['11_Ubicaciones_Mapas'], portada: 'map.corozal', modulos: [{ sec: '15.1', m: 'canales' }, { sec: '15.2', m: 'ubicaciones' }],
    secciones: [
      { id: '15.1', t: 'Tabla de direcciones de los canales', items: ['Para TV Player se antepone udp:// a la dirección de la tabla [oficial]', 'Ejemplo para INO 550: udp://230.2.1.36:8000 [oficial]', 'Seis direcciones registradas, una de ellas sin equipo (INIE) [oficial]'] },
      { id: '15.2', t: 'Ubicaciones y estado', items: ['Verde: cajilla o cajillas instaladas [oficial]', 'Rojo: se tiene contemplado instalar cajillas [oficial]', 'Amarillo: hay televisor y Ethernet, falta la cajilla [oficial]', 'Ubicación principal: lobby del edificio 721, Corozal Oeste [oficial]'] },
      { id: '15.3', t: 'Corozal Oeste', items: ['Edificio 721: 3 cajillas instaladas [oficial]', 'Edificio 550: 2 televisores y 2 cajillas instaladas [oficial]', 'Edificio 676-B: 1 cajilla pendiente [oficial]', 'Referencia vial del sector (Imagen #19 de la guía, faltante) [verificar]'] },
      { id: '15.4', t: 'Pedro Miguel y Gamboa', items: ['Pedro Miguel, edificio 9212 (Cartografía): 1 cajilla instalada [oficial]', 'Pedro Miguel, edificio 79 (lobby de Geodesia): 1 cajilla pendiente [oficial]', 'Gamboa, edificio 89: 1 cajilla pendiente [oficial]', 'Transporte multicast hasta Pedro Miguel y Gamboa [verificar]'] },
      { id: '15.5', t: 'Ampliar el servicio a una nueva ubicación', items: ['Confirmar televisor, HDMI, alimentación y Ethernet [oficial]', 'Solicitar la cajilla (capítulo 4) [oficial]', 'Confirmar con Redes que el multicast llega al edificio [oficial]', 'Actualizar la tabla de ubicaciones [ACP]'] }
    ]
  },
  {
    n: 16, id: 'diagnostico', icon: 'alert', nivel: 'Intermedio', titulo: 'Continuidad del servicio y solución de problemas',
    resumen: 'Herramientas de diagnóstico, registros y casos frecuentes con su solución, y cuándo escalar.',
    carpetas: ['08_Produccion_Canales', '13_Diagnostico_Fallas'], portada: 'man.produccion', modulos: [{ sec: '16.4', m: 'diagnostico' }, { sec: '16.4', m: 'defectos' }],
    secciones: [
      { id: '16.1', t: 'Diagnóstico en Producción', items: ['Revisar los valores efectivos de Source Record con Diagnóstico [oficial]', 'Confirmar la URL de destino, el codificador y el estado del canal [oficial]'] },
      { id: '16.2', t: 'Registros (Logs)', items: ['Pestaña Logs: últimas 200 líneas, actualizadas cada 5 s [oficial]', 'Archivo %LOCALAPPDATA%\\OBS_Automation_Manager\\logs\\app.log (rotación de 5 archivos de 1 MB) [oficial]', 'Consultar Logs si la emisión presenta cortes o reconexiones [oficial]'] },
      { id: '16.3', t: 'Continuidad con Autopilot', items: ['Configurar Autopilot v2 en el OBS del emisor si la rotación debe seguir con Manager cerrado [oficial]', 'Verificar la continuidad desde una pantalla [oficial]', 'Recarga del script local cuando el Lua en ejecución ya es compatible (2.2.3) [oficial]'] },
      { id: '16.4', t: 'Problemas frecuentes', items: ['La cajilla abre el canal sin imagen: canal transmitiendo, URI igual a la salida asignada y Ethernet activo [oficial]', 'Falla entre edificios: pedir a Redes que compruebe el transporte multicast [oficial]', 'Manager no conecta: OBS abierto, WebSocket habilitado y datos iguales [oficial]', 'Video en negro: escena en Programa o rotación con fuentes reiniciadas [oficial]'] },
      { id: '16.5', t: 'Cuándo escalar', items: ['Redes: direcciones, multicast, acceso TCP y puntos Ethernet [oficial]', 'TDNT-ST: instalación de software y cajillas [oficial]', 'Desarrollador de Manager: errores de la aplicación (GitHub del proyecto) [verificar]', 'Registrar el incidente en el historial del manual [ACP]'] }
    ]
  },
  {
    n: 17, id: 'operacion', icon: 'calendar', nivel: 'Básico', titulo: 'Operación diaria y mantenimiento del servicio',
    resumen: 'Rutinas para mantener los canales al aire: inicio de jornada, publicación de contenido, revisiones y respaldos.',
    carpetas: ['12_Equipo_Emisor'], portada: 'man.inicio', modulos: [{ sec: '17.1', m: 'checklist:inicio-jornada' }, { sec: '17.2', m: 'checklist:antes-publicar' }, { sec: '17.3', m: 'mantenimiento' }],
    secciones: [
      { id: '17.1', t: 'Inicio de jornada', items: ['OBS Studio y Manager abiertos y conectados [ACP]', 'Canales transmitiendo y rotación activa [ACP]', 'Comprobar al menos una pantalla por ubicación [ACP]'] },
      { id: '17.2', t: 'Publicar o cambiar contenido', items: ['Contenido en 1920 × 1080 px y autorizado [oficial]', 'Escena creada en la Biblioteca y agregada al canal [oficial]', 'Comprobar el resultado en el televisor [oficial]'] },
      { id: '17.3', t: 'Calendario de revisiones', items: ['Frecuencias sugeridas por la División (no proceden del software) [ACP]', 'Registro de cada revisión con fecha y responsable [ACP]', 'Exportar el historial en CSV o JSON [ACP]'] },
      { id: '17.4', t: 'Actualización de versiones', items: ['OBS Studio: solicitar la actualización por Canal Desk [oficial]', 'Manager: nueva versión desde GitHub Releases, con respaldo previo [ACP]', 'Probar en un televisor después de actualizar [ACP]'] },
      { id: '17.5', t: 'Respaldo y recuperación', items: ['Exportar la configuración de Manager [oficial]', 'Copia de la carpeta de contenido (por ejemplo, C:\\ContenidoTV) [ACP]', 'Procedimiento de reinstalación: capítulos 5, 6, 8 e Importar configuración [ACP]'] },
      { id: '17.6', t: 'Registro de cambios e incidentes', items: ['Anotar cambios de canales, direcciones y versiones [ACP]', 'Anotar cortes, causa y solución [ACP]'] }
    ]
  },
  {
    n: 18, id: 'anexos', icon: 'book', nivel: 'Todos', titulo: 'Anexos',
    resumen: 'Glosario, puertos y parámetros, contactos, referencias y control de versiones del manual.',
    carpetas: ['01_Portada_Institucional'], portada: 'obs.ffmpeg', modulos: [{ sec: '18.2', m: 'puertos' }],
    secciones: [
      { id: '18.1', t: 'Glosario', items: ['IPTV, multicast, unicast, UDP, TTL y pkt_size', 'MPEG-TS, MPEG-2, MP2, bitrate y FPS', 'WebSocket, escena, fuente, filtro, Source Record y Autopilot', 'Lienzo, Vista previa, Programa y Modo Estudio'] },
      { id: '18.2', t: 'Puertos y parámetros', items: ['WebSocket: TCP 4455 [oficial]', 'Canales: UDP 8000 en las direcciones registradas [oficial]', 'pkt_size 1316 en la salida manual (7 paquetes MPEG-TS de 188 bytes) [oficial]', 'TTL por canal según Redes [verificar]'] },
      { id: '18.3', t: 'Contactos y canales de soporte', items: ['Canal Desk → TecDesk para solicitudes [oficial]', 'Servicios de Telecomunicaciones (TDNT-ST) [oficial]', 'Redes: contacto para multicast y puertos [verificar]', 'Responsable del sistema en la División INI [verificar]'] },
      { id: '18.4', t: 'Referencias', items: ['Repositorio y versiones de OBS Automation Manager (GitHub) [oficial]', 'Descarga y guía de control remoto de OBS Studio (obsproject.com) [oficial]', 'Complemento Source Record (foro de OBS) [oficial]'] },
      { id: '18.5', t: 'Control de versiones del manual', items: ['Guía 2.2.3: trabajo en equipo de la División INI, presentado por Kelly Reyes [oficial]', 'Edición mejorada de la guía Word (14-12-2026) y manual interactivo Fase 1, v0.2 [ACP]'] }
    ]
  }
];

