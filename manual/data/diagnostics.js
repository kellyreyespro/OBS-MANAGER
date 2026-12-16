/* =====================================================================
   ASISTENTE DE DIAGNÓSTICO — árboles de decisión
   Nodo pregunta: { q, op: [{ t, go }] }
   Nodo resultado: { tipo: 'accion' | 'ok' | 'escalar' | 'stop', txt, go? }
   Referencias: guía de entrega v2.2.3, documentación pública de OBS Studio
   y documentación de OBS Automation Manager.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.diagCats = [
  { id: 'recepcion', t: 'Recepción en la cajilla', icon: 'monitor' },
  { id: 'conexion', t: 'Conexión OBS ↔ Manager', icon: 'link' },
  { id: 'contenido', t: 'Contenido y rotación', icon: 'layers' },
  { id: 'studio', t: 'OBS Studio', icon: 'monitor' },
  { id: 'instalacion', t: 'Instalación', icon: 'download' }
];

OBSM.diagTrees = [
  {
    id: 'cajilla-sin-imagen', categoria: 'recepcion', titulo: 'La cajilla abre el canal pero no muestra imagen', foto: 'caj.tvplayer',
    sintomas: ['pantalla negra', 'sin señal', 'no se ve el canal', 'cajilla sin imagen'],
    nodos: {
      inicio: { q: '¿El canal tiene Transmitir activo en Producción?', op: [{ t: 'Sí', go: 'uri' }, { t: 'No', go: 'transmitir' }, { t: 'No lo sé', go: 'revisar' }] },
      revisar: { tipo: 'accion', txt: 'En el equipo emisor abra Manager → Producción y seleccione el canal. Si el botón Transmitir no está activo, el canal no sale a la red.', go: 'inicio' },
      transmitir: { tipo: 'accion', txt: 'En Manager → Producción, pulse Transmitir para activar la salida UDP del canal. Pulse Play si desea iniciar la rotación. Espere unos segundos y vuelva a probar en la cajilla.', go: 'tras-transmitir' },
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


/* Casos guiados complementarios de la versión 2.2.3. */
OBSM.diagTrees.push(...[
  {
    "id": "obs-previa-negra",
    "categoria": "studio",
    "titulo": "OBS Studio muestra la escena negra en la vista previa",
    "foto": "obs.video",
    "sintomas": [
      "vista previa negra",
      "programa negro",
      "fuente invisible"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. En Escenas, seleccione la escena del contenido. En Fuentes, compruebe que el icono de visibilidad esté activo y que una capa opaca no cubra la fuente.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. Abra Propiedades de la fuente. Si es un archivo, confirme en el equipo que ejecuta OBS que la ruta siga disponible y que el video pueda abrirse.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. Si la fuente queda fuera del lienzo, abra su menú contextual → Transformar → Ajustar a la pantalla. Si usa Modo Estudio, haga la prueba en una escena de prueba y use Transición para llevarla de Vista previa a Programa.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Si aparece en Programa pero la cajilla sigue en negro, vuelva a Manager → Producción y confirme Transmitir en el canal correspondiente.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "La fuente se ve en la vista de OBS. Si corresponde, verifique imagen en el receptor."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Registre el tipo de fuente, si se ve en Vista previa o Programa, y el mensaje de OBS. Si falla solo el televisor, use el diagnóstico de la cajilla."
      }
    }
  },
  {
    "id": "ffmpeg-no-sale",
    "categoria": "studio",
    "titulo": "La salida manual FFmpeg de OBS Studio no llega al receptor",
    "foto": "obs.ffmpeg",
    "sintomas": [
      "ffmpeg sin señal",
      "iniciar grabación no envía",
      "mpeg-ts"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. Identifique la ruta de prueba. Si está operando un canal de Manager 2.2.3, vaya a Producción y utilice Transmitir. Use los pasos siguientes para la salida manual documentada en la guía.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. En OBS, abra Ajustes → Salida. Seleccione modo Avanzado → Grabación → Salida personalizada (FFmpeg) → Salida a URL. Revise el destino UDP aprobado, contenedor MPEG-TS, video MPEG-2 y audio MP2.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. Coloque la escena de prueba en Programa y pulse Iniciar grabación. Confirme imagen y audio en un receptor de prueba. Evite emitir al mismo destino simultáneamente desde la salida manual y desde Manager.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Detenga la grabación al terminar la prueba. Conserve el perfil de referencia de la instalación.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "La recepción manual muestra imagen y audio."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Si OBS rechaza el inicio, anote el error del registro local. Si OBS arranca y el receptor no recibe, confirme destino y transporte con Redes."
      }
    }
  },
  {
    "id": "obs-mezclador-sin-nivel",
    "categoria": "studio",
    "titulo": "El medidor de audio de OBS Studio no se mueve",
    "foto": "obs.audio",
    "sintomas": [
      "mezclador sin nivel",
      "pista 1",
      "audio monitorización"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. En Fuentes, seleccione la fuente multimedia de la escena activa y reproduzca un archivo de prueba con audio. Para este perfil institucional, el audio viene de la fuente multimedia.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. En Mezclador, quite el silencio y revise primero que el medidor de la fuente se mueva. En Manager compruebe Mute y volumen si el video fue creado en Biblioteca.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. Abra Propiedades avanzadas de audio. Seleccione la pista usada por la salida, pista 1 en el perfil de esta guía. Si la fuente está en Solo monitorización (silenciar salida), seleccione una opción que también envíe audio a la salida.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Pruebe el sonido en un receptor autorizado. Ajuste el nivel sin dejar que sature en rojo.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "Hay actividad en el medidor y audio en el receptor."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Si el medidor se mueve pero el televisor sigue sin audio, revise la pista elegida por el canal y el volumen del receptor."
      }
    }
  },
  {
    "id": "studio-codificadores",
    "categoria": "studio",
    "titulo": "OBS Studio muestra «Faltan codificadores» o el encoder no está disponible",
    "foto": "obs.video",
    "sintomas": [
      "faltan codificadores",
      "encoder no disponible",
      "failed to start output"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 3. Anote el mensaje completo y la versión de OBS. Si la instalación está incompleta o la alerta impide abrir OBS, solicite a soporte verificar el paquete oficial instalado.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 3. Si OBS abre, revise la lista de codificadores de Ajustes → Salida o del canal en Manager. Use solamente un codificador que aparezca disponible y que se haya validado en este equipo.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 3. En un canal de prueba, calibre la capacidad antes de agregar salidas. Si el codificador de hardware sigue ausente, pida a soporte que valide el controlador y la compatibilidad de la GPU.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "OBS abre y una salida de prueba inicia con un codificador compatible."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Comparta con soporte el texto exacto del mensaje, la versión de OBS y el nombre del codificador seleccionado."
      }
    }
  },
  {
    "id": "sobrecarga-codificacion",
    "categoria": "studio",
    "titulo": "Imagen congelada o pixelada y posible sobrecarga",
    "foto": "man.produccion",
    "sintomas": [
      "pixelada",
      "imagen congelada",
      "fotogramas perdidos",
      "sobrecarga",
      "estadísticas"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. Compare un receptor que funciona con el que falla. Si la vista previa de OBS también falla, revise la fuente y el equipo emisor antes de cambiar parámetros de red.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. En OBS abra Ver → Estadísticas y observe los fotogramas perdidos por renderizado o codificación durante una prueba controlada. Anote hora, canal y número de salidas activas.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. En Manager, abra Ajustes → Calibración de capacidad. Si hay sobrecarga sostenida, acuerde con el responsable una prueba de menor resolución, FPS o bitrate según la capacidad medida y la compatibilidad del receptor.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Si el emisor está estable y solo falla una ubicación, coordine con Redes la revisión del enlace, del destino y del transporte multicast.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "La señal se mantiene estable durante al menos dos cambios de escena."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Adjunte los contadores de Estadísticas, la hora y el receptor afectado al diagnóstico de soporte o Redes."
      }
    }
  },
  {
    "id": "websocket-10061",
    "categoria": "conexion",
    "titulo": "Manager indica WinError 10061 o conexión rechazada",
    "foto": "man.ajustes_ws",
    "sintomas": [
      "winerror 10061",
      "connection refused",
      "conexión rechazada",
      "se agota el tiempo"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. Abra OBS Studio en el equipo emisor. En Herramientas → Ajustes del servidor WebSocket, confirme que el servidor y la autenticación estén habilitados.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. Anote el puerto TCP configurado, 4455 de forma predeterminada. En Manager → Ajustes escriba 127.0.0.1 si ambos programas están en el mismo equipo, o el host autorizado del equipo emisor si están separados.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. Escriba el puerto y la contraseña del servidor. Pulse Probar conexión. Si responde, use Guardar y Conectar y revise que Inicio indique OK.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Si aparece un error de autenticación, revise la contraseña por el canal autorizado. Si reaparece 10061, revise que OBS esté escuchando en el puerto configurado. Si la conexión es remota, solicite a Redes la verificación de ese acceso TCP.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "Manager muestra estado OK y se abre su vista previa del canal."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Anote si falló con rechazo, tiempo agotado o autenticación. Comparta el diagnóstico sin la contraseña ni datos de sesión."
      }
    }
  },
  {
    "id": "source-record-ausente",
    "categoria": "instalacion",
    "titulo": "Source Record no aparece o Manager indica que falta el complemento",
    "foto": "inst.source_record",
    "sintomas": [
      "falta source record",
      "plugin no aparece",
      "udp_out no disponible"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. En OBS Studio, abra Filtros desde una escena y pulse Añadir. Compruebe si aparece Source Record.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. Si OBS está instalado en el mismo equipo, revise que el instalador v2.2.3 tuviera marcada la tarea de Source Record. En OBS portable, revise Ajustes → Plugin Source Record → Instalar en este OBS desde Manager.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. Si OBS corre en otro equipo, desde Manager → Ajustes → Plugin Source Record use Exportar paquete. El responsable del emisor instala el complemento según las instrucciones incluidas.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Cierre y vuelva a abrir OBS en el mantenimiento autorizado. Confirme que el filtro aparece y vuelva a probar la conexión desde Manager.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "El filtro está disponible en OBS y el canal de prueba puede habilitar su salida."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Entregue a soporte la versión de OBS, el tipo de instalación y el mensaje de carga del complemento."
      }
    }
  },
  {
    "id": "contador-sincronizacion",
    "categoria": "contenido",
    "titulo": "El contador se queda fijo o muestra unidades incorrectas",
    "foto": "man.calendario",
    "sintomas": [
      "contador fijo",
      "no actualiza contador",
      "fuente de texto"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 3. En Manager → Contadores, abra el contador. Confirme fecha, hora y repetición anual si corresponde.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 3. Verifique en OBS que la escena y las fuentes de texto de días, horas, minutos y segundos existan. En Manager reasigne las fuentes si fueron renombradas.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 3. Pulse Iniciar Sincronización y revise el cambio de segundos en OBS. Si avanza allí pero no se ve en pantalla, agregue la escena a la lista activa del canal y compruebe su emisión.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "Se actualizan las unidades correctas en OBS y en el canal de prueba."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Revise Logs de Manager y registre el nombre de la escena y de la fuente que no se actualiza."
      }
    }
  },
  {
    "id": "calendario-dia",
    "categoria": "contenido",
    "titulo": "El marcador de cumpleaños apunta al día equivocado",
    "foto": "man.calendario",
    "sintomas": [
      "marcador incorrecto",
      "círculo en otro día",
      "calendario mal alineado"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. Compruebe la fecha del equipo emisor y que la imagen de fondo sea la del mes vigente.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. Abra Calendario de Cumpleaños → Plantilla activa. Seleccione Auto según el mes o las filas de 4, 5 o 6 semanas que realmente tiene la imagen.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. Ajuste posición, espaciado y escala del marcador de la plantilla activa. Use Mover Círculo a HOY. Si el emisor está en prueba, simule días de distintas filas y guarde la calibración.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Confirme en la escena del canal que se muestra el fondo y el marcador actualizados.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "El círculo coincide con el día en la escena y en el televisor."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Registre el mes, la plantilla activa y el desplazamiento observado antes de solicitar apoyo."
      }
    }
  },
  {
    "id": "autopilot-continua",
    "categoria": "contenido",
    "titulo": "La rotación no continúa después de cerrar Manager",
    "foto": "man.produccion",
    "sintomas": [
      "autopilot no toma control",
      "cerrar manager",
      "lua no funciona"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. Con Manager abierto, verifique que el canal esté transmitiendo y que Play haya iniciado la rotación. Revise el estado de Autopilot v2 en Ajustes.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. En el OBS emisor abra Herramientas → Scripts. Confirme que esté registrado autopilot_v2.lua de la versión correspondiente. Para un servidor remoto, use el paquete exportado desde Manager.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. En un canal de prueba, confirme que Manager indica Autopilot listo. Cierre Manager después de comprobar el flujo, deje OBS abierto y observe si continúa la lista durante un intervalo que cubra dos cambios.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Reabra Manager y compruebe que se reconecta y reconoce el estado del canal.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "OBS mantiene la emisión y la rotación del canal de prueba al cerrar Manager."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Si se detiene, revise el registro del script Lua y los Logs de Manager con la hora del cierre, versión del script y nombre del canal."
      }
    }
  },
  {
    "id": "canales-cruzados",
    "categoria": "recepcion",
    "titulo": "Dos televisores muestran el mismo canal o aparece contenido cruzado",
    "foto": "man.canal_destino",
    "sintomas": [
      "canales iguales",
      "mismo multicast",
      "canal cruzado"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 4. En Producción, abra cada canal por separado. Compare la lista de escenas con lo que se esperaba ver.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 4. Confirme con Redes que los canales distintos tengan destinos multicast distintos en esta instalación. Revise grupo, puerto y parámetros asignados. Si TTL o pkt_size tienen campo propio, ingrese cada valor una vez.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 4. En cada cajilla, compare la URI registrada en TV Player con el canal que le corresponde. Corrija nombre y URI en el receptor autorizado.",
        "go": "paso-4"
      },
      "paso-4": {
        "tipo": "accion",
        "txt": "Paso 4 de 4. Pruebe cada canal por separado y después ambos a la vez. Confirme el contenido distinto en los dos televisores.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "Cada receptor muestra la lista que le corresponde."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Si los destinos y las listas son distintos pero el contenido se cruza, recopile el resultado de Diagnóstico en Producción e informe a Redes."
      }
    }
  },
  {
    "id": "cajilla-acceso-config",
    "categoria": "recepcion",
    "titulo": "TV Config pide la clave de configuración",
    "foto": "caj.config",
    "sintomas": [
      "clave cajilla",
      "pin tv player",
      "no puedo editar uri"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 3. Identifique el modelo de cajilla y entre por TV Config o Apps → TV Player, según corresponda.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 3. Solicite la clave de configuración al responsable autorizado de la cajilla. Utilice el acceso de TV Config para editar el receptor y la contraseña del servidor OBS para conectar Manager por WebSocket.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 3. Después de ingresar por la vía autorizada, edite o agregue el canal con el nombre y la URI asignados. Guarde, abra Live TV y pruebe el canal.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "El canal quedó guardado y se reproduce en el televisor."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Si no tiene la autorización o la clave vigente, solicite la configuración a Telecomunicaciones."
      }
    }
  },
  {
    "id": "websocket-sesion-desconocida",
    "categoria": "conexion",
    "titulo": "OBS Studio muestra una sesión WebSocket desconocida",
    "foto": "obs.ws_ajustes",
    "sintomas": [
      "sesión desconocida",
      "cliente websocket ajeno",
      "conexión no reconocida"
    ],
    "nodos": {
      "inicio": {
        "tipo": "accion",
        "txt": "Paso 1 de 3. Abra Herramientas → Ajustes del servidor WebSocket y revise la lista de sesiones conectadas. Compare las entradas con el equipo de Manager y otros clientes autorizados.",
        "go": "paso-2"
      },
      "paso-2": {
        "tipo": "accion",
        "txt": "Paso 2 de 3. Anote la hora y el identificador de la sesión, sin copiar credenciales ni publicarlas. Confirme con el responsable si se trata de una conexión esperada.",
        "go": "paso-3"
      },
      "paso-3": {
        "tipo": "accion",
        "txt": "Paso 3 de 3. Si sigue sin reconocerse, comuníquelo al administrador para que decida la contención y, si corresponde, actualice las credenciales y vuelva a vincular los clientes autorizados.",
        "go": "verificar"
      },
      "verificar": {
        "q": "¿La prueba confirmó que se resolvió el problema?",
        "op": [
          {
            "t": "Sí",
            "go": "ok"
          },
          {
            "t": "Todavía no",
            "go": "escalar"
          }
        ]
      },
      "ok": {
        "tipo": "ok",
        "txt": "El responsable confirmó que solo hay clientes autorizados."
      },
      "escalar": {
        "tipo": "escalar",
        "txt": "Reporte la sesión por el canal institucional con hora y servidor. La gestión de acceso corresponde al responsable autorizado."
      }
    }
  }
]);
OBSM.diagPending = [];

