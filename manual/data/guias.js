/* GENERADO AUTOMÁTICAMENTE por _herramientas/importar_guias.js (2026-12-14) desde _herramientas/guias_fuente/*.json. No editar a mano.
   Procedimientos de la guía institucional «Manual de configuración y operación para la transmisión de televisión digital INI, versión 2.2.3» (División INI), reorganizados paso a paso. */
var OBSM = window.OBSM = window.OBSM || {};
OBSM.guias = {
 "solicitud-obs": {
  "t": "Solicitar OBS Studio en Canal Desk",
  "cap": 3,
  "sec": "3.2",
  "nivel": "Básico",
  "tiempo": "10 min",
  "intro": "Antes de instalar Manager 2.2.3 se necesita OBS Studio 28.0 o posterior en el equipo emisor. La instalación se solicita en el portal interno de Canal Desk como software autorizado.",
  "cuando": "Cuando el equipo que emitirá los canales aún no tiene OBS Studio, o tiene una versión anterior a la 28.",
  "herr": [
   "Sesión en el portal interno",
   "Código ED del equipo",
   "Nombre del aprobador"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Conserve el número de solicitud: Servicios de Telecomunicaciones (TDNT-ST) puede volver a pedir el código de la máquina antes de instalar."
   }
  ],
  "fuenteTitulo": "Procedimiento de petición, instalación y configuración › Solicitud de OBS Studio y datos de red",
  "actualizada": "2.2.3",
  "verificacion": "La solicitud aparece en Canal Desk con estado abierto o en curso y tiene número asignado.",
  "pasos": [
   {
    "t": "Abra Canal Desk",
    "txt": "Ingrese al portal interno del Canal de Panamá. En «Apps más usadas» elija Canal Desk y luego TecDesk.",
    "puntos": [],
    "foto": "cd.ruta",
    "desc": "Logotipo de Canal Desk y portal TecDesk resaltado en rojo.",
    "herr": [],
    "av": []
   },
   {
    "t": "Busque la categoría de software",
    "txt": "Seleccione «Explorar catálogo» o «Necesito algo» y abra «Administración de activos – Hardware y software».",
    "puntos": [],
    "foto": "cd.ruta",
    "desc": "Opción «Necesito algo» y tarjeta de Administración de activos.",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija la categoría y la aplicación",
    "txt": "Complete el formulario con la categoría «Instalación/asignación de software autorizado» y escriba OBS Studio como aplicación a instalar.",
    "puntos": [
     "Categoría: Instalación/asignación de software autorizado",
     "Aplicación a instalar: OBS Studio"
    ],
    "foto": "cd.form_sw",
    "desc": "Campos Categoría y Aplicación resaltados.",
    "herr": [],
    "av": []
   },
   {
    "t": "Indique solicitante, aprobador y equipo",
    "txt": "Indique el solicitante, el aprobador, el edificio y el código ED del equipo donde se instalará OBS Studio. En la justificación explique que es para la televisión digital de la División.",
    "puntos": [],
    "foto": "cd.form_sw",
    "desc": "Campo «ED del equipo» resaltado.",
    "herr": [],
    "av": []
   },
   {
    "t": "Envíe y guarde el número",
    "txt": "Pulse «Revisar y enviar». Anote el número de la solicitud para darle seguimiento.",
    "puntos": [],
    "foto": "cd.solicitud",
    "desc": "Ejemplo de solicitud registrada con su número y estado.",
    "herr": [],
    "av": []
   },
   {
    "t": "Coordine los datos de red",
    "txt": "Revise el correo de confirmación. En paralelo, coordine con Redes la IP del equipo emisor y el destino UDP de cada canal. Si habrá varios canales distintos, cada uno necesita su propio destino.",
    "puntos": [
     "IP del equipo emisor",
     "Grupo multicast y puerto de cada canal",
     "TTL y pkt_size (si Redes los define)"
    ],
    "foto": "cd.solicitud",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "solicitud-cajilla": {
  "t": "Solicitar la cajilla IPTV",
  "cap": 4,
  "sec": "4.2",
  "nivel": "Básico",
  "tiempo": "10 min",
  "intro": "La cajilla IPTV recibe el canal por la red y lo muestra en el televisor por HDMI. Se solicita en Canal Desk, en el catálogo de Electrónica y Telecomunicaciones.",
  "cuando": "Cuando se agregará un televisor nuevo al circuito o se reemplazará una cajilla.",
  "herr": [
   "Sesión en el portal interno",
   "Edificio, piso y punto de contacto"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Antes de pedirla, confirme que el punto tiene televisor con HDMI libre, alimentación y un punto Ethernet habilitado."
   }
  ],
  "fuenteTitulo": "Solicitud para obtener la cajilla IPTV",
  "actualizada": "2.2.3",
  "verificacion": "La solicitud queda registrada con su número; Telecomunicaciones coordina la entrega.",
  "pasos": [
   {
    "t": "Abra Cable TV",
    "txt": "En el catálogo de Canal Desk → TecDesk, abra Electrónica y Telecomunicaciones → Cable TV.",
    "puntos": [],
    "foto": "cd.cable_tv",
    "desc": "Tarjeta «Cable TV» con 5 días de cumplimiento estimado.",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija la subcategoría y el tipo",
    "txt": "Seleccione la subcategoría «Cajas de IPTV» y el tipo de solicitud «Instalación».",
    "puntos": [],
    "foto": "cd.form_cajilla",
    "desc": "Campos Subcategoría y Tipo de solicitud.",
    "herr": [],
    "av": []
   },
   {
    "t": "Indique el área y la ubicación",
    "txt": "Complete el área geográfica y la ubicación (Pacífico incluye Gamboa).",
    "puntos": [],
    "foto": "cd.form_cajilla",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Describa la instalación",
    "txt": "Indique la cantidad de cajillas, el edificio o piso y el punto de contacto. Confirme que el punto tiene televisor, HDMI, alimentación y Ethernet.",
    "puntos": [
     "Cantidad de cajillas",
     "Edificio o piso",
     "Punto de contacto",
     "TV, HDMI, alimentación y Ethernet"
    ],
    "foto": "cd.form_cajilla",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Envíe y coordine",
    "txt": "Envíe la solicitud y coordine la entrega y la instalación con Telecomunicaciones.",
    "puntos": [],
    "foto": "cd.cable_tv",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "instalar-obs": {
  "t": "Instalar y comprobar OBS Studio",
  "cap": 5,
  "sec": "5.1",
  "nivel": "Básico",
  "tiempo": "15 min",
  "intro": "Servicios de Telecomunicaciones instala OBS Studio de forma remota. Si soporte autoriza la instalación directa, se usa la descarga oficial de OBS Studio para Windows.",
  "cuando": "Después de aprobada la solicitud de OBS Studio.",
  "herr": [
   "Equipo emisor con Windows 10/11 de 64 bits"
  ],
  "av": [
   {
    "nivel": "ADVERTENCIA",
    "txt": "Instale solo con la confirmación de Telecomunicaciones o la autorización de soporte, y únicamente desde obsproject.com/download."
   }
  ],
  "fuenteTitulo": "Instalación de OBS Studio › Descargar OBS Studio desde el sitio oficial",
  "actualizada": "2.2.3",
  "verificacion": "OBS Studio 28 o posterior abre sin errores y muestra sus paneles principales.",
  "pasos": [
   {
    "t": "Espere la confirmación",
    "txt": "Espere la confirmación de la instalación remota de Servicios de Telecomunicaciones. Si soporte autoriza la instalación directa, use la descarga oficial de OBS Studio para Windows y siga el asistente.",
    "puntos": [],
    "foto": "cd.solicitud",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Compruebe la versión",
    "txt": "Abra OBS Studio desde el menú Inicio de Windows. En Ayuda → Acerca de, compruebe que es la versión 28 o posterior: incluye el servidor WebSocket.",
    "puntos": [],
    "foto": "obs.menu_file",
    "desc": "Menú de OBS Studio (la guía muestra los menús en inglés).",
    "herr": [],
    "av": []
   },
   {
    "t": "Revise los paneles",
    "txt": "Verifique que estén visibles los paneles Escenas, Fuentes, Mezclador de audio y Controles. Si falta uno, recupérelo desde el menú Docks.",
    "puntos": [],
    "foto": "man.inicio",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "instalar-manager": {
  "t": "Instalar OBS Automation Manager 2.2.3",
  "cap": 6,
  "sec": "6.1",
  "nivel": "Intermedio",
  "tiempo": "15 min",
  "intro": "Manager se descarga desde la página de versiones (Releases) de su repositorio en GitHub. Su instalador también instala el complemento Source Record en OBS Studio, necesario para que cada canal tenga su propia salida.",
  "cuando": "Con OBS Studio 28 o posterior ya instalado en el equipo.",
  "herr": [
   "Google Chrome",
   "Equipo emisor con OBS Studio"
  ],
  "av": [
   {
    "nivel": "ADVERTENCIA",
    "txt": "Descargue solo el archivo OBS_Automation_Manager_Setup_v2.2.3.exe de la página de versiones oficial. No ejecute instaladores de otras fuentes."
   },
   {
    "nivel": "NOTA",
    "txt": "Cierre OBS Studio y Manager antes de ejecutar el instalador."
   }
  ],
  "fuenteTitulo": "Descarga e instalación de OBS Automation Manager › Ejecutar el instalador y verificar Source Record",
  "actualizada": "2.2.3",
  "verificacion": "Source Record aparece en la lista de filtros de OBS Studio y Manager abre sin errores.",
  "pasos": [
   {
    "t": "Abra la página de versiones",
    "txt": "En Google Chrome abra el repositorio ioseluiz/obs_manager en GitHub. En la barra lateral derecha pulse Releases (Versiones) y abra la publicación v2.2.3, marcada «Latest».",
    "puntos": [],
    "foto": "gh.release",
    "desc": "Publicación v2.2.3 marcada «Latest».",
    "herr": [],
    "av": []
   },
   {
    "t": "Descargue el instalador",
    "txt": "En Assets (Activos) descargue OBS_Automation_Manager_Setup_v2.2.3.exe (unos 40 MB). Es la versión de Manager que se conecta por WebSocket a OBS Studio.",
    "puntos": [],
    "foto": "gh.assets",
    "desc": "Sección Activos con el instalador y el código fuente.",
    "herr": [],
    "av": [
     {
      "nivel": "NOTA",
      "txt": "No descargue «Source code (zip)» ni «(tar.gz)»: son el código fuente, no el instalador."
     }
    ]
   },
   {
    "t": "Si Windows lo bloquea",
    "txt": "Pida a soporte que compruebe el instalador y autorice su ejecución. Con la autorización: clic derecho → Propiedades → General → Seguridad: marque Desbloquear, pulse Aplicar y Aceptar.",
    "puntos": [],
    "foto": "win.desbloquear",
    "desc": "Propiedades con la casilla Desbloquear marcada.",
    "herr": [],
    "av": []
   },
   {
    "t": "Ejecute el asistente",
    "txt": "Con OBS Studio y Manager cerrados, haga doble clic en el instalador y siga el asistente hasta «Seleccione las Tareas Adicionales».",
    "puntos": [],
    "foto": "inst.source_record",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Mantenga Source Record",
    "txt": "Deje marcada «Instalar el plugin Source Record en OBS Studio». El complemento permite los canales con salida independiente. El acceso directo en el escritorio es opcional.",
    "puntos": [],
    "foto": "inst.source_record",
    "desc": "Tarea adicional de Source Record marcada.",
    "herr": [],
    "av": []
   },
   {
    "t": "Termine y abra OBS",
    "txt": "Pulse Siguiente, complete la instalación y vuelva a abrir OBS Studio.",
    "puntos": [],
    "foto": "inst.source_record",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Verifique Source Record",
    "txt": "En OBS Studio haga clic derecho en una escena → Filtros → Añadir y busque Source Record. Si OBS está en otro equipo, exporte el paquete desde Manager: Ajustes → Plugin Source Record → Exportar paquete.",
    "puntos": [],
    "foto": "obs.menu_file",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "configurar-salida-obs": {
  "t": "Configurar la salida, el audio y el video de OBS",
  "cap": 7,
  "sec": "7.2",
  "nivel": "Intermedio",
  "tiempo": "20 min",
  "intro": "El perfil FFmpeg permite enviar la señal manual de OBS al circuito IPTV. En la versión 2.2.3 cada canal de Manager usa su propia salida (Source Record), con la IP y el puerto que se escriben en Producción.",
  "cuando": "Al preparar el equipo emisor por primera vez o para hacer una prueba manual de salida.",
  "herr": [
   "OBS Studio abierto",
   "Dirección y puerto UDP de prueba asignados por Redes"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Use solo direcciones y puertos asignados por Redes."
   }
  ],
  "fuenteTitulo": "Configuración de salida y red en OBS Studio · Ajustes de audio y video",
  "actualizada": "2.2.3",
  "verificacion": "La señal manual se ve y se escucha en una cajilla o en VLC con la dirección de prueba.",
  "pasos": [
   {
    "t": "Abra los ajustes",
    "txt": "En OBS Studio abra File (Archivo) → Settings (Ajustes).",
    "puntos": [],
    "foto": "obs.menu_file",
    "desc": "Menú File con Settings resaltado.",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija la salida personalizada",
    "txt": "En Output (Salida) cambie el modo a Avanzado, abra la pestaña Recording (Grabación) y en Tipo elija «Salida personalizada (FFmpeg)».",
    "puntos": [],
    "foto": "obs.ffmpeg",
    "desc": "Salida en modo Avanzado con FFmpeg.",
    "herr": [],
    "av": []
   },
   {
    "t": "Escriba el destino y el contenedor",
    "txt": "En Tipo de salida de FFmpeg elija «Salida a URL». Escriba el destino con el formato udp://IP:PUERTO?pkt_size=1316 y elija el formato mpegts.",
    "puntos": [
     "Salida a URL",
     "udp://IP:PUERTO?pkt_size=1316",
     "Contenedor: mpegts"
    ],
    "foto": "obs.ffmpeg",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Ajuste video y audio",
    "txt": "Valores del perfil de referencia de la guía:",
    "puntos": [
     "Bitrate de video: 10000 Kbps",
     "Intervalo de fotogramas clave: 120",
     "Codificador de video: mpeg2video",
     "Bitrate de audio: 192 Kbps",
     "Pista de audio: 1",
     "Codificador de audio: mp2"
    ],
    "foto": "obs.ffmpeg",
    "desc": "",
    "herr": [],
    "av": [
     {
      "nivel": "NOTA",
      "txt": "Estos valores solo aparecen en la captura de la guía Word. Confírmelos con el responsable del sistema antes de usarlos (datos V18 a V21)."
     }
    ]
   },
   {
    "t": "Deshabilite el audio global",
    "txt": "En Ajustes → Audio deshabilite las entradas globales de micrófono y de audio del escritorio. En las propiedades avanzadas de audio del Mezclador, confirme que la fuente multimedia usa la pista 1.",
    "puntos": [],
    "foto": "obs.audio",
    "desc": "Dispositivos globales en «Deshabilitado».",
    "herr": [],
    "av": []
   },
   {
    "t": "Confirme el video",
    "txt": "En Ajustes → Video compruebe la resolución base y de salida. Para Full HD horizontal use 1920 × 1080 px y la frecuencia compatible con el receptor.",
    "puntos": [],
    "foto": "obs.video",
    "desc": "Resolución 1920x1080; la captura muestra 60 FPS.",
    "herr": [],
    "av": []
   },
   {
    "t": "Pruebe la salida",
    "txt": "Lleve la escena a Programa, pulse Iniciar grabación y compruebe la imagen y el audio. Para un canal de Manager, use Transmitir en Producción.",
    "puntos": [],
    "foto": "man.inicio",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "conectar-websocket": {
  "t": "Conectar Manager con OBS Studio por WebSocket",
  "cap": 8,
  "sec": "8.1",
  "nivel": "Intermedio",
  "tiempo": "10 min",
  "intro": "Manager controla OBS Studio mediante el servidor WebSocket incluido en OBS 28 o posterior. Ambos programas deben tener el mismo host, puerto y contraseña.",
  "cuando": "Después de instalar Manager, o si Manager indica «Desconectado».",
  "herr": [
   "OBS Studio y Manager abiertos"
  ],
  "av": [
   {
    "nivel": "ADVERTENCIA",
    "txt": "Mantenga la autenticación habilitada y no comparta la contraseña ni capturas con la información de conexión visible."
   }
  ],
  "fuenteTitulo": "Instrucciones para la conexión entre las dos aplicaciones",
  "actualizada": "2.2.3",
  "verificacion": "La tarjeta «Estado de Conexión» de Inicio indica OK con la versión de OBS Studio.",
  "pasos": [
   {
    "t": "Abra los ajustes del servidor",
    "txt": "En OBS Studio abra Tools (Herramientas) → WebSocket Server Settings (Ajustes del servidor WebSocket).",
    "puntos": [],
    "foto": "obs.tools",
    "desc": "Menú Tools con WebSocket Server Settings resaltado.",
    "herr": [],
    "av": []
   },
   {
    "t": "Habilite servidor y autenticación",
    "txt": "Marque «Habilitar servidor WebSocket» y «Habilitar autenticación». Confirme el puerto TCP (4455 de forma predeterminada) y pulse Aplicar.",
    "puntos": [],
    "foto": "obs.ws_ajustes",
    "desc": "Servidor y autenticación habilitados; puerto 4455.",
    "herr": [],
    "av": []
   },
   {
    "t": "Consulte la información de conexión",
    "txt": "Pulse «Mostrar información de conexión» y consulte el puerto y la contraseña. Si Manager se ejecuta en otro equipo, anote la IP del equipo con OBS.",
    "puntos": [],
    "foto": "obs.ws_info",
    "desc": "Ventana de información con los valores sensibles cubiertos.",
    "herr": [],
    "av": []
   },
   {
    "t": "Abra Ajustes en Manager",
    "txt": "En Manager abra Ajustes y localice Conexión WebSocket: Host / IP, Puerto y Contraseña.",
    "puntos": [],
    "foto": "man.ajustes_ws",
    "desc": "Campos de conexión y lanzamiento automático.",
    "herr": [],
    "av": []
   },
   {
    "t": "Escriba los datos",
    "txt": "En Host / IP escriba 127.0.0.1 o localhost si ambos programas están en el mismo equipo. Si OBS está en otro equipo, escriba la IP asignada por Redes. Escriba el mismo puerto y la contraseña.",
    "puntos": [],
    "foto": "man.ajustes_ws",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Lanzamiento automático (opcional)",
    "txt": "Si OBS está en el mismo equipo, puede indicar la ruta de obs64.exe (Autodetectar o Examinar) y marcar «Abrir OBS automáticamente si no está corriendo».",
    "puntos": [],
    "foto": "man.ajustes_ws",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Pruebe y guarde",
    "txt": "Pulse Probar conexión y luego Guardar y Conectar. En Inicio, el estado debe ser OK y mostrar la versión de OBS Studio.",
    "puntos": [],
    "foto": "man.estado_ok",
    "desc": "Estado de conexión OK.",
    "herr": [],
    "av": []
   }
  ]
 },
 "calibrar-capacidad": {
  "t": "Calibrar la capacidad del equipo emisor",
  "cap": 9,
  "sec": "9.1",
  "nivel": "Avanzado",
  "tiempo": "5 min",
  "intro": "La calibración mide cuántos canales puede sostener cada codificador en el equipo emisor. Manager usa ese resultado para avisar cuando se excede la capacidad.",
  "cuando": "La primera vez que Manager se conecta, después de cambiar hardware o drivers, o si hay cortes al emitir varios canales.",
  "herr": [
   "Manager conectado con OBS"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Haga la calibración fuera del horario de mayor audiencia: puede exigir al equipo durante unos minutos [ACP]."
   }
  ],
  "fuenteTitulo": "Calibración de capacidad",
  "actualizada": "2.2.3",
  "verificacion": "El editor de canales muestra el costo de cada canal y Manager no advierte exceso de capacidad.",
  "pasos": [
   {
    "t": "Acepte la calibración inicial",
    "txt": "Con OBS conectado, Manager puede preguntar «¿Calibrar ahora?». Acepte para medir el codificador.",
    "puntos": [],
    "foto": "man.estado_ok",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Re-calibre cuando haga falta",
    "txt": "También puede ejecutarla después desde Ajustes → Calibración de capacidad → Re-calibrar este equipo.",
    "puntos": [],
    "foto": "man.ajustes_ws",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Compruebe el costo de los canales",
    "txt": "En el editor de cada canal, revise el costo en unidades. Para emitir dos canales a la vez, confirme que el codificador admite esa carga.",
    "puntos": [],
    "foto": "man.canal_destino",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "crear-escena-archivo": {
  "t": "Crear una escena de imagen o video",
  "cap": 11,
  "sec": "11.2",
  "nivel": "Básico",
  "tiempo": "10 min",
  "intro": "La Biblioteca de Escenas prepara el contenido antes de agregarlo a cada canal. Una misma escena puede reutilizarse en varios canales.",
  "cuando": "Para publicar un afiche, aviso o video.",
  "herr": [
   "Archivo de imagen o video de 1920 × 1080 px",
   "Manager conectado"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Use contenido autorizado y guarde el archivo en una carpeta que pueda abrirse desde la computadora que ejecuta OBS."
   }
  ],
  "fuenteTitulo": "Uso de OBS Automation Manager › 1. Crear escenas en Biblioteca de Escenas › Imágenes o videos desde un archivo local",
  "actualizada": "2.2.3",
  "verificacion": "La escena aparece en la Biblioteca con su duración y programación, y se ve completa en el televisor.",
  "pasos": [
   {
    "t": "Agregue una escena",
    "txt": "Abra Biblioteca de Escenas → Agregar Nueva Escena. Escriba un nombre que permita reconocer el contenido al armar la lista del canal.",
    "puntos": [],
    "foto": "man.biblioteca",
    "desc": "Biblioteca con escenas de ejemplo y sus controles.",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija el archivo",
    "txt": "Elija Archivo local y pulse Buscar para seleccionar la imagen o el video.",
    "puntos": [],
    "foto": "man.editor_video",
    "desc": "Editor de escena con tipo Archivo local.",
    "herr": [],
    "av": []
   },
   {
    "t": "Defina duración y días",
    "txt": "Defina la duración en segundos y los días activos. Si hace falta, marque «Solo entre horas».",
    "puntos": [],
    "foto": "man.editor_video",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Configure el video",
    "txt": "Para videos, use Loop para repetir o Restart para empezar desde el inicio cada vez que se active la escena. Ajuste Mute, el volumen y el segundo de inicio. Use «Detectar duración» cuando el video deba verse completo.",
    "puntos": [],
    "foto": "man.editor_video",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Ajuste el encuadre",
    "txt": "Para ajustar en vivo, seleccione la escena en la tabla y mueva Zoom, Pan X o Pan Y. Parta de Zoom 100 % y revise el encuadre en el televisor.",
    "puntos": [
     "Diseñe a 1920 × 1080 px, 16:9",
     "Mantenga los títulos alejados del borde"
    ],
    "foto": "man.biblioteca",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "crear-escena-web": {
  "t": "Crear una escena de página web o dashboard",
  "cap": 11,
  "sec": "11.3",
  "nivel": "Intermedio",
  "tiempo": "10 min",
  "intro": "Una escena de tipo URL muestra una página web o un tablero dentro del canal, con una fuente de navegador de OBS.",
  "cuando": "Para mostrar tableros operativos o páginas informativas.",
  "herr": [
   "URL completa",
   "Cuenta autorizada, si el tablero requiere sesión"
  ],
  "av": [
   {
    "nivel": "ADVERTENCIA",
    "txt": "No muestre información confidencial en pantallas públicas. Inicie sesión solo con cuentas autorizadas."
   }
  ],
  "fuenteTitulo": "Página web o dashboard",
  "actualizada": "2.2.3",
  "verificacion": "La página se ve completa y actualizada en la vista previa del canal.",
  "pasos": [
   {
    "t": "Elija URL / Dashboard",
    "txt": "En una escena nueva elija URL / Dashboard y pegue el enlace completo.",
    "puntos": [],
    "foto": "man.editor_web",
    "desc": "Editor de escena web con URL, dimensiones y opciones.",
    "herr": [],
    "av": []
   },
   {
    "t": "Ajuste las dimensiones",
    "txt": "Ajuste el ancho, el alto y los FPS de la fuente de navegador: 1920 × 1080 px y 30 fps en un lienzo Full HD.",
    "puntos": [],
    "foto": "man.editor_web",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Mantenga la sesión",
    "txt": "Si el tablero requiere acceso, active «Mantener sesión activa». En OBS Studio seleccione la fuente y use Interactuar para iniciar sesión con la cuenta autorizada.",
    "puntos": [],
    "foto": "man.editor_web",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija la actualización",
    "txt": "Use «Recargar al entrar» o Auto-refresh según la frecuencia con que cambie la información. Ajuste Zoom, Pan X y Pan Y para encuadrar.",
    "puntos": [],
    "foto": "man.editor_web",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "crear-canal": {
  "t": "Crear un canal en Producción",
  "cap": 12,
  "sec": "12.2",
  "nivel": "Intermedio",
  "tiempo": "15 min",
  "intro": "Cada canal es una salida independiente con su propia dirección multicast y su propia lista de reproducción.",
  "cuando": "Para emitir un canal nuevo o reemplazar uno existente.",
  "herr": [
   "IP multicast y puerto asignados por Redes",
   "TTL y pkt_size, si Redes los define"
  ],
  "av": [
   {
    "nivel": "ADVERTENCIA",
    "txt": "Para emitir dos canales se necesitan dos IP multicast distintas. Si solo tiene una, solicite la segunda y su puerto a Redes."
   }
  ],
  "fuenteTitulo": "2. Crear y operar canales en Producción",
  "actualizada": "2.2.3",
  "verificacion": "El canal aparece en Producción con su URL de destino y codificación.",
  "pasos": [
   {
    "t": "Cree el canal",
    "txt": "En Inicio elija Nuevo Canal, o en Producción pulse Nuevo Canal. Escriba un nombre descriptivo y estable: identifica la escena contenedora en OBS Studio.",
    "puntos": [],
    "foto": "man.inicio",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Escriba la URL de destino",
    "txt": "En URL de destino escriba udp://IP:PUERTO con el grupo multicast y el puerto asignados. Para una salida unicast se usa la IP del receptor.",
    "puntos": [],
    "foto": "man.canal_destino",
    "desc": "Izquierda: unicast. Derecha: multicast con TTL y pkt_size.",
    "herr": [],
    "av": []
   },
   {
    "t": "Ajuste TTL y pkt_size",
    "txt": "Ajuste TTL y pkt_size según Redes. Si la aplicación ofrece campos separados, escriba cada valor una sola vez.",
    "puntos": [],
    "foto": "man.canal_destino",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija la codificación",
    "txt": "Seleccione Encoder, Bitrate, Resolución y FPS compatibles con los receptores y la capacidad del equipo. Punto de partida para pruebas: 1080p a 30 fps, si el receptor admite ese perfil.",
    "puntos": [
     "Ejemplo de la guía: x264, 2500 kbps, 1080p, 30 fps",
     "El editor indica el costo del canal en unidades"
    ],
    "foto": "man.canal_destino",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Deje Habilitado desmarcado",
    "txt": "La casilla Habilitado hace que el canal arranque al aplicar. Déjela desmarcada mientras prepara la lista de reproducción.",
    "puntos": [],
    "foto": "man.canal_destino",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Guarde el canal",
    "txt": "Guarde. La versión 2.2.3 aplica automáticamente los cambios al canal en OBS. Continúe con la guía «Armar la lista y transmitir».",
    "puntos": [],
    "foto": "man.produccion",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "playlist-transmitir": {
  "t": "Armar la lista del canal y transmitir",
  "cap": 12,
  "sec": "12.5",
  "nivel": "Básico",
  "tiempo": "10 min",
  "intro": "La lista de reproducción define qué escenas rota cada canal y por cuánto tiempo. Transmitir activa la salida UDP hacia las cajillas.",
  "cuando": "Después de crear un canal o al cambiar su contenido.",
  "herr": [
   "Canal creado",
   "Escenas en la Biblioteca"
  ],
  "av": [],
  "fuenteTitulo": "Lista de reproducción y salida a la red",
  "actualizada": "2.2.3",
  "verificacion": "La vista previa del canal cambia de escena y la cajilla muestra el canal.",
  "pasos": [
   {
    "t": "Agregue escenas",
    "txt": "En Producción elija el canal y pulse Agregar. Marque una o varias escenas; puede filtrar por nombre, usar Seleccionar todas o Ninguna. Una escena que ya está en el canal se puede volver a añadir.",
    "puntos": [],
    "foto": "man.agregar_escenas",
    "desc": "Diálogo de selección de escenas con filtro.",
    "herr": [],
    "av": []
   },
   {
    "t": "Defina la duración",
    "txt": "Deje la duración en 0 para respetar la duración de cada escena. Un valor mayor se aplica a todo el lote.",
    "puntos": [],
    "foto": "man.agregar_escenas",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Ordene la lista",
    "txt": "Use subir, bajar, Quitar o Editar duración para ajustar la lista.",
    "puntos": [],
    "foto": "man.produccion",
    "desc": "Playlist con tres escenas.",
    "herr": [],
    "av": []
   },
   {
    "t": "Transmita y reproduzca",
    "txt": "Pulse Transmitir para activar la salida UDP y Play para iniciar la rotación. Pausa deja visible un elemento; Reanudar continúa.",
    "puntos": [],
    "foto": "man.produccion",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Confirme la vista previa",
    "txt": "Confirme en Inicio que la vista previa del canal está «En vivo» y que la escena cambia. Luego pruebe en la cajilla.",
    "puntos": [],
    "foto": "man.inicio",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "cumpleanos": {
  "t": "Construir la escena de cumpleaños del mes",
  "cap": 13,
  "sec": "13.2",
  "nivel": "Intermedio",
  "tiempo": "20 min",
  "intro": "El Constructor Automático crea una escena con el fondo del mes y un marcador que se ubica en el día actual.",
  "cuando": "Al inicio de cada mes.",
  "herr": [
   "Fondo del mes de 1920 × 1080 px",
   "Marcador PNG con fondo transparente"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Publique solo los datos de cumpleaños autorizados por los colaboradores [ACP]."
   }
  ],
  "fuenteTitulo": "3. Constructor Automático de Escena para cumpleaños",
  "actualizada": "2.2.3",
  "verificacion": "El marcador queda sobre el día actual y la escena rota en el canal.",
  "pasos": [
   {
    "t": "Prepare las imágenes",
    "txt": "Prepare la imagen del mes y un marcador con fondo transparente en PNG. Para un canal Full HD, use un fondo horizontal de 1920 × 1080 px.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Complete el constructor",
    "txt": "En Calendario de Cumpleaños → Constructor Automático de Escena escriba el nombre de la escena y del marcador. Seleccione la Imagen de Fondo y la Imagen del Marcador. Elija el día inicial para la prueba.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "Constructor con nombre, marcador, fondo y plantillas.",
    "herr": [],
    "av": []
   },
   {
    "t": "Construya la escena",
    "txt": "Pulse Construir Escena en OBS. Manager crea la escena con el fondo y el marcador y la incorpora a la Biblioteca de Escenas.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Elija la plantilla",
    "txt": "En Plantilla activa elija Automática según el mes, o 4, 5 o 6 semanas según las filas del fondo. Ajuste la posición, el espaciado y el tamaño del marcador.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Pruebe y agregue al canal",
    "txt": "Simule varios días o use Mover Círculo a HOY para comprobar el marcador. Desde Producción → Agregar incluya la escena en el canal y compruebe el resultado en el televisor.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "contador": {
  "t": "Crear un contador para un evento",
  "cap": 13,
  "sec": "13.6",
  "nivel": "Básico",
  "tiempo": "5 min",
  "intro": "Un contador actualiza las fuentes de texto de una escena con los días, horas, minutos y segundos que faltan para un evento.",
  "cuando": "Para anunciar un evento corporativo o una fecha límite.",
  "herr": [
   "Escena de OBS con fuentes de texto para días, horas, minutos y segundos"
  ],
  "av": [],
  "fuenteTitulo": "Contadores para eventos",
  "actualizada": "2.2.3",
  "verificacion": "Los textos de la escena muestran la cuenta regresiva actualizada.",
  "pasos": [
   {
    "t": "Cree el contador",
    "txt": "En Contadores pulse Nuevo Contador e indique nombre, fecha y hora. Active la repetición anual si corresponde.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "Formulario del contador EVENTO CORPORATIVO.",
    "herr": [],
    "av": []
   },
   {
    "t": "Asigne las fuentes",
    "txt": "Seleccione la escena de OBS y las fuentes de texto de días, horas, minutos y segundos (por ejemplo TXT_DIAS, TXT_HORAS, TXT_MINUTOS y TXT_SEGUNDOS).",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Sincronice",
    "txt": "Pulse Iniciar Sincronización y compruebe que los valores cambian en la escena.",
    "puntos": [],
    "foto": "man.calendario",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "cajilla-tvplayer": {
  "t": "Registrar y probar un canal en la cajilla IPTV",
  "cap": 14,
  "sec": "14.4",
  "nivel": "Básico",
  "tiempo": "10 min",
  "intro": "En la cajilla, cada canal se registra en TV Player con su nombre y su URI udp://IP:PUERTO.",
  "cuando": "Al instalar una cajilla o cuando cambia la dirección de un canal.",
  "herr": [
   "Control remoto de la cajilla",
   "Dirección del canal (tabla del capítulo 15)",
   "Clave de configuración (la entrega el responsable autorizado)"
  ],
  "av": [
   {
    "nivel": "NOTA",
    "txt": "Antes de probar en el televisor, confirme en Producción que Transmitir está activo en el canal que se registrará."
   },
   {
    "nivel": "ADVERTENCIA",
    "txt": "No escriba la clave de la cajilla en documentos, capturas ni etiquetas. No es la contraseña de WebSocket."
   }
  ],
  "fuenteTitulo": "Recepción y prueba en la cajilla IPTV",
  "actualizada": "2.2.3",
  "verificacion": "El canal se ve y se escucha en Live TV y la rotación cambia el contenido.",
  "pasos": [
   {
    "t": "Conecte la cajilla",
    "txt": "Conecte la cajilla a Ethernet y a la corriente, y el cable HDMI al televisor. Seleccione la entrada correspondiente y verifique la conexión Ethernet en Settings.",
    "puntos": [],
    "foto": "caj.config",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Abra TV Player",
    "txt": "Abra TV Config o Apps → TV Player, según el modelo. Cuando la cajilla lo solicite, escriba la clave de configuración que le entregue el responsable autorizado.",
    "puntos": [],
    "foto": "caj.config",
    "desc": "Menú con TV Config y menú Apps con TV Player.",
    "herr": [],
    "av": []
   },
   {
    "t": "Agregue o edite el canal",
    "txt": "Pulse Add para agregar el canal, o el lápiz para editar uno existente.",
    "puntos": [],
    "foto": "caj.tvplayer",
    "desc": "Barra de TV Player con Add y campos de nombre y URI.",
    "herr": [],
    "av": []
   },
   {
    "t": "Escriba nombre y URI",
    "txt": "Escriba el nombre del canal y la URI con el formato udp://IP:PUERTO (por ejemplo, udp://230.2.1.36:8000 para INO 550). Pulse OK.",
    "puntos": [],
    "foto": "caj.tvplayer",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Compruebe en Live TV",
    "txt": "Vuelva a Live TV y seleccione el canal. Confirme la imagen, el audio y al menos dos cambios de contenido si hay rotación.",
    "puntos": [],
    "foto": "caj.tvplayer",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Si no hay imagen",
    "txt": "Confirme que el canal transmite, que la URI coincide con la salida asignada y que Ethernet está activo. Si el fallo es entre edificios, pida a Redes que compruebe el transporte multicast.",
    "puntos": [],
    "foto": "man.produccion",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 },
 "diagnostico-canal": {
  "t": "Revisar la continuidad de un canal",
  "cap": 16,
  "sec": "16.1",
  "nivel": "Intermedio",
  "tiempo": "10 min",
  "intro": "Diagnóstico, Logs y Autopilot v2 son las herramientas de Manager para confirmar y mantener la emisión.",
  "cuando": "Ante cortes, reconexiones o pantallas sin contenido.",
  "herr": [
   "Manager conectado"
  ],
  "av": [],
  "fuenteTitulo": "Continuidad del servicio y solución de problemas",
  "actualizada": "2.2.3",
  "verificacion": "El canal transmite sin errores en Logs y la rotación continúa.",
  "pasos": [
   {
    "t": "Abra Diagnóstico",
    "txt": "En Producción seleccione el canal y pulse Diagnóstico para revisar los valores efectivos de Source Record.",
    "puntos": [],
    "foto": "man.produccion",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Consulte Logs",
    "txt": "Abra Logs y busque errores o reconexiones a la hora del corte. El archivo completo está en %LOCALAPPDATA%\\OBS_Automation_Manager\\logs\\app.log.",
    "puntos": [],
    "foto": "man.inicio",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Confirme Autopilot",
    "txt": "Si la rotación debe seguir con Manager cerrado, confirme que Autopilot v2 está configurado en el OBS del emisor y verifique la continuidad desde una pantalla.",
    "puntos": [],
    "foto": "man.inicio",
    "desc": "",
    "herr": [],
    "av": []
   },
   {
    "t": "Escale si hace falta",
    "txt": "Si el fallo es de red o entre edificios, reporte a Redes la dirección del canal y el edificio afectado.",
    "puntos": [],
    "foto": "map.corozal",
    "desc": "",
    "herr": [],
    "av": []
   }
  ]
 }
};
OBSM.guiaFotos = [];
