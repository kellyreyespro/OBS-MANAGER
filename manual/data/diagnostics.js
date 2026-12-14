/* =====================================================================
   ASISTENTE DE DIAGNÓSTICO — árboles de decisión
   Nodo pregunta: { q, op: [{ t, go }] }
   Nodo resultado: { tipo: 'accion' | 'ok' | 'escalar' | 'stop', txt, go? }
   Basados en la guía v2.2.3 («Continuidad del servicio y solución de
   problemas») y en la documentación oficial de Manager. Borrador: se
   validará en la Fase 2.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.diagCats = [
  { id: 'recepcion', t: 'Recepción en la cajilla', icon: 'monitor' },
  { id: 'conexion', t: 'Conexión OBS ↔ Manager', icon: 'link' },
  { id: 'contenido', t: 'Contenido y rotación', icon: 'layers' },
  { id: 'instalacion', t: 'Instalación', icon: 'download' }
];

OBSM.diagTrees = [
  {
    id: 'cajilla-sin-imagen', categoria: 'recepcion', titulo: 'La cajilla abre el canal pero no muestra imagen', foto: 'caj.tvplayer',
    sintomas: ['pantalla negra', 'sin señal', 'no se ve el canal', 'cajilla sin imagen'],
    nodos: {
      inicio: { q: '¿El canal tiene Transmitir activo en Producción?', op: [{ t: 'Sí', go: 'uri' }, { t: 'No', go: 'transmitir' }, { t: 'No lo sé', go: 'revisar' }] },
      revisar: { tipo: 'accion', txt: 'En el equipo emisor abra Manager → Producción y seleccione el canal. Si el botón Transmitir no está activo, el canal no sale a la red.', go: 'inicio' },
      transmitir: { tipo: 'accion', txt: 'Pulse Transmitir y luego Play. Espere unos segundos y vuelva a probar en la cajilla.', go: 'tras-transmitir' },
      'tras-transmitir': { q: '¿Ya se ve la imagen?', op: [{ t: 'Sí', go: 'ok' }, { t: 'No', go: 'uri' }] },
      uri: { q: '¿La URI registrada en TV Player es exactamente la dirección del canal (udp://IP:PUERTO de la tabla)?', op: [{ t: 'Sí, coincide', go: 'ethernet' }, { t: 'No coincide o no estoy seguro', go: 'corregir-uri' }] },
      'corregir-uri': { tipo: 'accion', txt: 'En la cajilla abra TV Config o Apps → TV Player, pulse el lápiz del canal y escriba la URI de la tabla (capítulo 15), sin espacios. Pulse OK y pruebe en Live TV.', go: 'tras-uri' },
      'tras-uri': { q: '¿Ya se ve la imagen?', op: [{ t: 'Sí', go: 'ok' }, { t: 'No', go: 'ethernet' }] },
      ethernet: { q: '¿La cajilla tiene Ethernet conectado y la conexión aparece activa en Settings?', op: [{ t: 'Sí', go: 'otro' }, { t: 'No', go: 'cable' }] },
      cable: { tipo: 'accion', txt: 'Revise que el cable esté bien conectado en la cajilla y en la toma de red. No manipule equipos de red ni tomas eléctricas: si el punto no tiene red, avise a Telecomunicaciones.', go: 'ethernet' },
      otro: { q: '¿Otro televisor del mismo edificio sí muestra el canal?', op: [{ t: 'Sí', go: 'cajilla' }, { t: 'No, ninguno', go: 'red' }] },
      cajilla: { tipo: 'escalar', txt: 'El canal llega al edificio pero no a esta cajilla. Reporte a Telecomunicaciones (TDNT-ST) el edificio, el televisor y la URI probada.' },
      red: { tipo: 'escalar', txt: 'Use Diagnóstico en Producción para confirmar el destino del canal. Si es correcto, pida a Redes que compruebe el transporte multicast hasta el edificio.' },
      ok: { tipo: 'ok', txt: 'El canal se recibe. Confirme el audio y al menos dos cambios de contenido.' }
    }
  },
  {
    id: 'otro-edificio', categoria: 'recepcion', titulo: 'El canal se ve en un edificio y en otro no', foto: 'map.pm_gamboa',
    sintomas: ['otro edificio', 'pedro miguel', 'gamboa', 'no llega'],
    nodos: {
      inicio: { q: '¿La cajilla del edificio que falla tiene la misma URI que una que sí funciona?', op: [{ t: 'Sí', go: 'red' }, { t: 'No', go: 'uri' }] },
      uri: { tipo: 'accion', txt: 'Corrija la URI en TV Player con la dirección de la tabla (capítulo 15) y pruebe de nuevo.', go: 'tras' },
      tras: { q: '¿Ya se ve?', op: [{ t: 'Sí', go: 'ok' }, { t: 'No', go: 'red' }] },
      red: { tipo: 'escalar', txt: 'Pida a Redes que compruebe el transporte multicast hasta ese edificio y el valor de TTL del canal. Indique la dirección del canal y el edificio.' },
      ok: { tipo: 'ok', txt: 'Problema resuelto. Actualice la tabla de ubicaciones si cambió algo.' }
    }
  },
  {
    id: 'manager-no-conecta', categoria: 'conexion', titulo: 'Manager no conecta con OBS Studio', foto: 'man.ajustes_ws',
    sintomas: ['desconectado', 'websocket', 'probar conexión falla', 'no conecta'],
    nodos: {
      inicio: { q: '¿OBS Studio está abierto en el equipo emisor?', op: [{ t: 'Sí', go: 'ws' }, { t: 'No', go: 'abrir' }] },
      abrir: { tipo: 'accion', txt: 'Abra OBS Studio (o active en Manager → Ajustes el lanzamiento automático de obs64.exe) y vuelva a conectar.', go: 'inicio' },
      ws: { q: 'En OBS: Tools → WebSocket Server Settings, ¿están marcadas «Habilitar servidor WebSocket» y «Habilitar autenticación»?', op: [{ t: 'Sí', go: 'datos' }, { t: 'No', go: 'habilitar' }] },
      habilitar: { tipo: 'accion', txt: 'Márquelas, confirme el puerto (4455 por defecto) y pulse Aplicar.', go: 'datos' },
      datos: { q: '¿Host, puerto y contraseña en Manager → Ajustes coinciden con «Mostrar información de conexión» de OBS?', op: [{ t: 'Sí', go: 'mismo' }, { t: 'No', go: 'corregir' }] },
      corregir: { tipo: 'accion', txt: 'Escriba los datos correctos (127.0.0.1 si OBS está en el mismo equipo), pulse Probar conexión y luego Guardar y Conectar.', go: 'tras' },
      tras: { q: '¿El estado es OK?', op: [{ t: 'Sí', go: 'ok' }, { t: 'No', go: 'mismo' }] },
      mismo: { q: '¿OBS y Manager están en el mismo equipo?', op: [{ t: 'Sí', go: 'logs' }, { t: 'No, en equipos distintos', go: 'redes' }] },
      redes: { tipo: 'escalar', txt: 'El acceso TCP al puerto de WebSocket entre equipos lo habilita Redes. No abra puertos ni cambie el firewall por su cuenta.' },
      logs: { tipo: 'escalar', txt: 'Revise la pestaña Logs y entregue el extracto del error al responsable del sistema.' },
      ok: { tipo: 'ok', txt: 'Manager quedó conectado. Confirme que los canales siguen transmitiendo.' }
    }
  },
  {
    id: 'rotacion-detenida', categoria: 'contenido', titulo: 'La rotación se detiene o no cambia la escena', foto: 'man.produccion',
    sintomas: ['no cambia', 'se queda pegada', 'siempre la misma escena', 'autopilot'],
    nodos: {
      inicio: { q: '¿Manager está abierto y conectado?', op: [{ t: 'Sí', go: 'pausa' }, { t: 'No, está cerrado', go: 'autopilot' }] },
      autopilot: { q: '¿Autopilot v2 está cargado en OBS (la barra de estado de Manager lo indicaba «listo»)?', op: [{ t: 'Sí', go: 'abrir' }, { t: 'No / no lo sé', go: 'cargar' }] },
      cargar: { tipo: 'accion', txt: 'Abra Manager y conéctelo: desde la 2.2.2 actualiza el script autopilot_v2.lua en el OBS local. Configure Autopilot v2 si la rotación debe seguir con Manager cerrado.', go: 'pausa' },
      abrir: { tipo: 'escalar', txt: 'Abra Manager, revise Logs y reporte el caso: Autopilot debería mantener la rotación con Manager cerrado.' },
      pausa: { q: '¿El canal está en pausa o detenido en Producción?', op: [{ t: 'Sí', go: 'reanudar' }, { t: 'No', go: 'lista' }] },
      reanudar: { tipo: 'accion', txt: 'Pulse Reanudar o Play.', go: 'ok' },
      lista: { q: '¿La lista tiene más de una escena vigente (días y horas activos)?', op: [{ t: 'Sí', go: 'logs' }, { t: 'No', go: 'agregar' }] },
      agregar: { tipo: 'accion', txt: 'Agregue escenas o revise «Días activos» y «Solo entre horas» en la Biblioteca.', go: 'ok' },
      logs: { tipo: 'escalar', txt: 'Revise Logs y Diagnóstico y reporte el caso con el extracto del registro.' },
      ok: { tipo: 'ok', txt: 'La rotación continúa. Compruebe en la vista previa que las escenas cambian.' }
    }
  },
  {
    id: 'video-no-aparece', categoria: 'contenido', titulo: 'El video no aparece o queda en negro', foto: 'man.editor_video',
    sintomas: ['video negro', 'no aparece el video', 'video no se ve'],
    nodos: {
      inicio: { tipo: 'accion', txt: 'En OBS Studio, seleccione la escena del video en Escenas. Con Modo Estudio activo, pulse Transición y mire Programa. Luego abra Manager → Producción, seleccione el canal y pulse Transmitir si la salida está apagada. Pulse Play si la lista está detenida.', go: 'donde' },
      donde: { q: '¿Dónde sigue faltando el video?', op: [{ t: 'En OBS Studio', go: 'ruta' }, { t: 'Solo en la cajilla o el televisor', go: 'cajilla' }, { t: 'Solo al entrar el video en la rotación', go: 'rotacion' }, { t: 'Ya se ve', go: 'ok' }] },
      ruta: { q: '¿La Fuente multimedia está visible y el archivo abre en el equipo que ejecuta OBS?', op: [{ t: 'Sí', go: 'reproducir' }, { t: 'No / no lo sé', go: 'buscar' }] },
      buscar: { tipo: 'accion', txt: 'En Fuentes, active el icono del ojo y confirme que otra fuente no tape el video. Compruebe la ruta en el equipo de OBS. Si el archivo se movió, vuelva a elegirlo en Manager → Biblioteca de Escenas y guarde.', go: 'reproducir' },
      reproducir: { tipo: 'accion', txt: 'Reinicie la reproducción. Compruebe Reiniciar al entrar y el bucle si corresponde. Si sigue negro, pruebe un MP4 conocido en la misma escena. Si la decodificación por hardware está habilitada en la Fuente multimedia, pruebe temporalmente sin ella y restaure el ajuste si no mejora.', go: 'resultado' },
      rotacion: { tipo: 'accion', txt: 'Confirme que la escena está en la lista y que el canal sigue transmitiendo. Manager 2.2.1 corrigió un problema con fuentes multimedia inactivas al rotar. En equipos con Autopilot, confirme la versión del script y revise los registros del rotador.', go: 'resultado' },
      cajilla: { tipo: 'escalar', txt: 'Con imagen en OBS y salida activa en Manager, revise que la dirección y el puerto de TV Player coincidan con el canal. Pruebe el mismo canal en VLC desde un equipo conectado a la red autorizada. Si en VLC se ve, revise TV Player, Ethernet y la entrada HDMI de la cajilla. Si tampoco se ve en VLC, consulte con Redes.' },
      resultado: { q: '¿Se recuperó el video?', op: [{ t: 'Sí', go: 'ok' }, { t: 'No', go: 'logs' }] },
      logs: { tipo: 'escalar', txt: 'Anote hora, canal, escena y formato del video. Revise Logs de Manager y Ayuda → Archivos de registro en OBS Studio. Adjunte el error exacto a soporte y oculte datos de acceso.' },
      ok: { tipo: 'ok', txt: 'Confirme imagen y audio en el televisor y que el video vuelva a reproducirse en la siguiente vuelta de la lista.' }
    }
  },
  {
    id: 'web-no-carga', categoria: 'contenido', titulo: 'La página web o dashboard no carga', foto: 'man.editor_web',
    sintomas: ['página en blanco', 'dashboard', 'sesión expirada', 'login'],
    nodos: {
      inicio: { q: '¿La URL abre en un navegador del equipo emisor?', op: [{ t: 'Sí', go: 'sesion' }, { t: 'No', go: 'acceso' }] },
      acceso: { tipo: 'escalar', txt: 'El equipo emisor no tiene acceso a esa página. Consulte con el dueño del tablero o con Redes.' },
      sesion: { q: '¿La página pide iniciar sesión?', op: [{ t: 'Sí', go: 'interactuar' }, { t: 'No', go: 'recargar' }] },
      interactuar: { tipo: 'accion', txt: 'Marque «Mantener sesión activa» en la escena e inicie sesión con Interactuar en OBS Studio, con una cuenta autorizada.', go: 'ok' },
      recargar: { tipo: 'accion', txt: 'Active «Recargar al entrar» o Auto-refresh y confirme ancho 1920, alto 1080 y 30 fps.', go: 'ok' },
      ok: { tipo: 'ok', txt: 'Compruebe la escena en la vista previa y en un televisor.' }
    }
  },
  {
    id: 'sin-audio', categoria: 'recepcion', titulo: 'Hay imagen pero no hay audio', foto: 'obs.audio',
    sintomas: ['sin sonido', 'mudo', 'no suena'],
    nodos: {
      inicio: { q: '¿La escena del video tiene Mute desmarcado y volumen mayor que 0?', op: [{ t: 'Sí', go: 'pista' }, { t: 'No', go: 'mute' }] },
      mute: { tipo: 'accion', txt: 'Edite la escena en la Biblioteca: desmarque Mute y ajuste el volumen.', go: 'pista' },
      pista: { q: 'En el Mezclador de OBS → Propiedades avanzadas de audio, ¿la fuente usa la pista 1?', op: [{ t: 'Sí', go: 'tv' }, { t: 'No', go: 'marcar' }] },
      marcar: { tipo: 'accion', txt: 'Marque la pista 1 para la fuente multimedia.', go: 'tv' },
      tv: { tipo: 'ok', txt: 'Revise también el volumen del televisor y que no esté silenciado. Si persiste, use Diagnóstico en Producción.' }
    }
  },
  {
    id: 'instalador-bloqueado', categoria: 'instalacion', titulo: 'Windows bloquea el instalador de Manager', foto: 'win.desbloquear',
    sintomas: ['bloqueado', 'smartscreen', 'no deja instalar', 'desbloquear'],
    nodos: {
      inicio: { q: '¿Descargó el instalador desde GitHub Releases del repositorio oficial (v2.2.3)?', op: [{ t: 'Sí', go: 'soporte' }, { t: 'No / no estoy seguro', go: 'descargar' }] },
      descargar: { tipo: 'stop', txt: 'No ejecute el archivo. Bórrelo y descargue OBS_Automation_Manager_Setup_v2.2.3.exe desde la página de versiones oficial (capítulo 6.1).' },
      soporte: { q: '¿Soporte comprobó el instalador y autorizó su ejecución?', op: [{ t: 'Sí', go: 'desbloquear' }, { t: 'No', go: 'pedir' }] },
      pedir: { tipo: 'escalar', txt: 'Solicite a soporte que compruebe el instalador y autorice su ejecución. No desactive protecciones de Windows por su cuenta.' },
      desbloquear: { tipo: 'accion', txt: 'Clic derecho en el archivo → Propiedades → General → Seguridad: marque Desbloquear, pulse Aplicar y Aceptar, y ejecútelo.', go: 'ok' },
      ok: { tipo: 'ok', txt: 'Siga el asistente y mantenga marcada la instalación del plugin Source Record.' }
    }
  }
];

/* Casos previstos para la Fase 2 [texto, categoría] */
OBSM.diagPending = [
  ['Imagen congelada o pixelada', 'recepcion'],
  ['La cajilla pide una clave que no se conoce', 'recepcion'],
  ['El equipo emisor supera su capacidad de codificación', 'contenido'],
  ['El contador no se actualiza', 'contenido'],
  ['El marcador del calendario no está en el día de hoy', 'contenido'],
  ['Source Record no aparece en los filtros', 'instalacion'],
  ['OBS Studio en otro equipo: paquete de Source Record', 'instalacion'],
  ['Sesión desconocida en las sesiones conectadas de WebSocket', 'conexion']
];

