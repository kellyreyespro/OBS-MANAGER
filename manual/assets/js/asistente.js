/* =====================================================================
   Asistente del manual: entiende consultas en lenguaje natural, con
   errores de escritura o palabras coloquiales, y recomienda guías,
   diagnósticos, defectos y capítulos del propio manual.
   - Funciona sin internet: todo se calcula en el navegador.
   - No inventa respuestas: solo enlaza contenido existente del manual.
   - Dictado por voz OPCIONAL (servicio del navegador, con aviso previo).
   - «Escuchar» usa las voces instaladas en el equipo.
   ===================================================================== */
(function () {
  'use strict';
  const H = window.OBSM, esc = H.esc, ic = H.icon, W = H.W, norm = H.norm;

  /* ---------- Texto: limpieza, raíces y distancia de edición ---------- */
  const STOP = new Set(('a al algo alguien alguna algun algunos ante antes aqui asi aun cada como con contra cual cuales cuando de del desde donde dos ' +
    'el ella ellas ellos en entre era es esa ese eso esta estan este esto estoy fue ha han hace hacer hago hay la las le les lo los mas me mi mis mucho ' +
    'muy necesito ni nos o os otra otro para pero poco por porque puedo puede pueden que quiero se sea ser sin sobre solo son su sus tambien tengo tiene ' +
    'todo tu un una uno unos unas y ya yo favor ayuda ayudame hola buenas buenos dias tardes noches quisiera saber deberia debo cosa cosas ' +
    'equipo sistema esto eso ahi alli entonces hice hizo pasa pasando sale salio tiene ver veo raro rara raros raras extrano extrana mal bien bueno buena nada siempre nunca vez veces rato poquito demasiado bastante cuanto cuanta lugar parte forma manera tipo usar uso usa sirve funciona funcionar hoy ayer ahora luego despues mientras durante').split(' '));
  STOP.delete('sale'); // «no sale» es significativo
  const words = (s) => norm(s).replace(/[^a-z0-9ñ\s-]/g, ' ').split(/[\s-]+/).filter(Boolean);
  const stem = (w) => {
    if (w.length <= 3) return w;
    let r = w.replace(/(amientos|imientos|amiento|imiento|aciones|uciones|adoras|adores|ciones|mente|acion|ucion|adora|ador|ando|iendo|aron|ieron|ados|adas|idos|idas|ado|ada|ido|ida|cion|ar|er|ir|an|en|es|os|as|a|o|e|s)$/, '');
    if (r.length < 3) r = w.replace(/(es|s)$/, '').replace(/[aeo]$/, '');
    return r.length >= 2 ? r : w;
  };
  const phon = (w) => w.replace(/h/g, '').replace(/qu/g, 'k').replace(/c(?=[aou])/g, 'k').replace(/[zc](?=[ei])/g, 's').replace(/z/g, 's')
    .replace(/v/g, 'b').replace(/ll/g, 'y').replace(/x/g, 'ks').replace(/(.)\1+/g, '$1');
  function dist(a, b, max) { // Damerau-Levenshtein restringida con corte
    const la = a.length, lb = b.length; if (Math.abs(la - lb) > max) return max + 1;
    let p2 = null, p1 = Array.from({ length: lb + 1 }, (_, j) => j);
    for (let i = 1; i <= la; i++) {
      const c = [i]; let mn = i;
      for (let j = 1; j <= lb; j++) {
        let v = Math.min(p1[j] + 1, c[j - 1] + 1, p1[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (p2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c.push(v); if (v < mn) mn = v;
      }
      if (mn > max) return max + 1;
      p2 = p1; p1 = c;
    }
    return p1[lb];
  }

  /* ---------- Conceptos: cómo lo dice la gente → qué buscar en el manual ----------
     t: disparadores (palabras o frases, sin tildes); q: términos del manual;
     go: enlaces preferentes (solo si existen); caps: capítulos relacionados;
     no: palabras que anulan el concepto; nota: aviso que se muestra siempre. */
  const C = [
    { id: 'seguridad', n: 'Seguridad informática', seg: true, t: ['contrasena', 'clave', 'password', 'credencial', 'credenciales', 'hackeo', 'virus', 'antivirus', 'firewall', 'cortafuegos', 'desactivar el antivirus', 'abrir puerto', 'abrir puertos', 'datos personales', 'privacidad', 'filtrar', 'compartir clave'], q: ['seguridad', 'contrasena', 'autenticacion', 'datos personales'], go: ['#/cap/2', '#/cap/2/2.2'], caps: [2], nota: 'clave' },
    { id: 'websocket', n: 'Conexión OBS ↔ Manager', t: ['no conecta', 'no se conecta', 'desconectado', 'desconecta', 'conexion', 'conectar', 'websocket', 'web socket', 'socket', 'puerto 4455', '4455', 'probar conexion', 'guardar y conectar', 'estado ok', 'no enlaza', 'vincular', 'host', 'localhost'], q: ['websocket', 'conexion', 'probar conexion', 'puerto'], go: ['#/diagnostico/manager-no-conecta', '#/guia/conectar-websocket', '#/cap/8'], caps: [8], no: ['cajilla', 'ethernet'] },
    { id: 'cajilla', n: 'Cajilla sin imagen', t: ['cajilla', 'cajita', 'decodificador', 'set top box', 'iptv', 'no se ve', 'no veo', 'pantalla negra', 'sin senal', 'no hay senal', 'no sale el canal', 'no aparece el canal', 'televisor', 'tele', 'tv', 'no muestra', 'no muestra imagen', 'en negro'], q: ['cajilla', 'tv player', 'live tv', 'sin imagen'], go: ['#/diagnostico/cajilla-sin-imagen', '#/guia/cajilla-tvplayer', '#/cap/14'], caps: [14] },
    { id: 'tvplayer', n: 'TV Player y registro de canales', t: ['tv player', 'tvplayer', 'live tv', 'registrar canal', 'agregar canal en la cajilla', 'uri', 'configurar cajilla', 'igmp', 'lista de canales', 'cambiar de canal'], q: ['tv player', 'uri', 'live tv', 'canal'], go: ['#/guia/cajilla-tvplayer', '#/cap/14'], caps: [14], nota: 'clave' },
    { id: 'edificio', n: 'Otro edificio no recibe', fuerte: true, t: ['otro edificio', 'en otro edificio', 'edificio', 'edificios', 'pedro miguel', 'gamboa', 'corozal', 'no llega', 'solo funciona aqui', 'en un lado si', 'ttl'], q: ['multicast', 'ttl', 'ubicaciones', 'edificio'], go: ['#/diagnostico/otro-edificio', '#/canales', '#/cap/15'], caps: [15] },
    { id: 'direccion', n: 'Direcciones multicast', t: ['direccion', 'direcciones', 'ip', 'udp', 'puerto 8000', '8000', '230.2', 'multicast', 'unicast', 'url de destino', 'tabla de canales', 'pkt size', 'pkt_size', 'vlc'], q: ['direccion', 'udp', 'multicast', 'url de destino'], go: ['#/comparador', '#/canales', '#/cap/12/12.3'], caps: [12, 15] },
    { id: 'audio', n: 'Sin audio', t: ['sin audio', 'no hay audio', 'no se oye', 'no se escucha', 'no oigo', 'sin sonido', 'no suena', 'no hay sonido', 'sonido', 'audio', 'volumen', 'mute', 'silencio', 'mudo', 'muteado'], q: ['audio', 'mute', 'volumen'], go: ['#/diagnostico/sin-audio', '#/cap/7'], caps: [7, 11] },
    { id: 'videonegro', n: 'Video en negro o no aparece', t: ['video negro', 'video en negro', 'sale negro', 'sale en negro', 'se ve negro', 'queda negro', 'queda en negro', 'no aparece el video', 'no se ve el video', 'el video no sale', 'video no carga', 'mp4', 'reproducir video', 'restart', 'loop'], q: ['video', 'archivo local', 'detectar duracion'], go: ['#/diagnostico/video-no-aparece', '#/guia/crear-escena-archivo', '#/cap/11'], caps: [11] },
    { id: 'web', n: 'Páginas web y dashboards', t: ['pagina web', 'web', 'dashboard', 'tablero', 'url', 'navegador', 'iniciar sesion', 'login', 'no carga la pagina', 'pagina en blanco', 'refrescar', 'auto refresh', 'interactuar'], q: ['url', 'dashboard', 'fuente de navegador', 'sesion'], go: ['#/guia/crear-escena-web', '#/diagnostico/web-no-carga', '#/cap/11/11.3'], caps: [11] },
    { id: 'rotacion', n: 'Rotación y playlist', t: ['rotacion', 'rota', 'no cambia', 'se queda pegado', 'se queda en una escena', 'playlist', 'lista de reproduccion', 'orden de escenas', 'play', 'pausa', 'detenido', 'se detuvo', 'autopilot', 'piloto automatico'], q: ['playlist', 'rotacion', 'autopilot'], go: ['#/diagnostico/rotacion-detenida', '#/guia/playlist-transmitir', '#/cap/12'], caps: [9, 12] },
    { id: 'canal', n: 'Crear o editar un canal', t: ['crear canal', 'nuevo canal', 'canal nuevo', 'agregar canal', 'editar canal', 'produccion', 'transmitir', 'encoder', 'bitrate', 'resolucion', 'fps'], q: ['canal', 'produccion', 'transmitir', 'encoder'], go: ['#/guia/crear-canal', '#/guia/playlist-transmitir', '#/cap/12'], caps: [12] },
    { id: 'escena', n: 'Escenas y Biblioteca', t: ['escena', 'escenas', 'biblioteca', 'aviso', 'afiche', 'imagen', 'poner una imagen', 'publicar', 'publicar un aviso', 'comunicado', 'zoom', 'encuadre', 'duracion'], q: ['escena', 'biblioteca', 'archivo local'], go: ['#/guia/publicar-aviso', '#/guia/crear-escena-archivo', '#/cap/11'], caps: [11] },
    { id: 'cumple', n: 'Cumpleaños', t: ['cumpleanos', 'cumple', 'calendario', 'marcador', 'fondo del mes', 'mes'], q: ['cumpleanos', 'calendario', 'marcador'], go: ['#/guia/cumpleanos', '#/cap/13'], caps: [13] },
    { id: 'contador', n: 'Contadores regresivos', t: ['contador', 'cuenta regresiva', 'regresivo', 'faltan dias', 'evento', 'aniversario'], q: ['contador', 'regresivo'], go: ['#/guia/contador', '#/cap/13/13.6'], caps: [13] },
    { id: 'instalar', n: 'Instalación de OBS y Manager', t: ['instalar', 'instalacion', 'instalador', 'setup', 'exe', 'descargar', 'descarga', 'github', 'release', 'releases', 'actualizar', 'actualizacion', 'nueva version', 'version', 'bloqueado', 'smartscreen', 'desbloquear'], q: ['instalacion', 'instalador', 'releases', 'source record'], go: ['#/guia/instalar-manager', '#/guia/instalar-obs', '#/diagnostico/instalador-bloqueado'], caps: [5, 6], nota: 'oficial' },
    { id: 'source', n: 'Source Record', t: ['source record', 'sourcerecord', 'plugin', 'complemento', 'filtro', 'grabar fuente'], q: ['source record', 'filtro'], go: ['#/guia/instalar-manager', '#/cap/6'], caps: [6] },
    { id: 'salida', n: 'Salida, audio y video de OBS', t: ['salida', 'ffmpeg', 'grabacion', 'salida personalizada', 'mpegts', 'mpeg2', 'mp2', '1920', '1080', 'resolucion', 'lienzo', '60 fps', '30 fps', 'configurar obs', 'ajustes de obs'], q: ['ffmpeg', 'salida', 'video', 'audio'], go: ['#/guia/configurar-salida-obs', '#/cap/7'], caps: [7] },
    { id: 'capacidad', n: 'Capacidad del equipo', t: ['capacidad', 'calibrar', 'calibracion', 'lento', 'se traba', 'tranca', 'lag', 'encoding lag', 'cpu', 'procesador', 'muchos canales', 'cuantos canales', 'sobrecarga', 'saturado'], q: ['capacidad', 'calibracion', 'encoder'], go: ['#/guia/calibrar-capacidad', '#/cap/9'], caps: [9] },
    { id: 'solicitud', n: 'Solicitudes en Canal Desk', t: ['solicitud', 'solicitar', 'pedir', 'canal desk', 'canaldesk', 'ticket', 'formulario', 'pedir obs', 'pedir cajilla', 'tecnologia'], q: ['solicitud', 'canal desk', 'formulario'], go: ['#/guia/solicitud-obs', '#/guia/solicitud-cajilla', '#/cap/3'], caps: [3, 4] },
    { id: 'respaldo', n: 'Respaldo y logs', t: ['respaldo', 'respaldar', 'backup', 'exportar', 'importar', 'restaurar', 'logs', 'log', 'registro de errores', 'app log', 'historial'], q: ['respaldo', 'exportar', 'logs'], go: ['#/guia/respaldo-configuracion', '#/cap/17'], caps: [9, 17] },
    { id: 'operacion', n: 'Operación diaria', t: ['rutina', 'diario', 'diaria', 'cada dia', 'cada cuanto', 'revisar', 'revision', 'checklist', 'inicio de jornada', 'mantenimiento', 'operacion'], q: ['operacion', 'checklist', 'rutina'], go: ['#/mantenimiento', '#/cap/17'], caps: [17] },
    { id: 'interfaz', n: 'Pantallas de Manager', t: ['inicio', 'menu', 'menus', 'barra lateral', 'ajustes', 'boton', 'donde esta', 'pantalla de manager'], q: ['inicio', 'ajustes', 'menu'], go: ['#/componentes', '#/menu', '#/cap/10'], caps: [10] },
    { id: 'energia', n: 'Energía y equipos', t: ['humo', 'olor a quemado', 'chispa', 'chispas', 'quemado', 'corto', 'cortocircuito', 'enchufe', 'toma', 'corriente', 'electricidad', 'descarga electrica'], q: ['seguridad'], go: ['#/cap/2'], caps: [2], nota: 'electrica', fuerte: true }
  ];
  C.forEach((c) => { c.tw = c.t.map((x) => words(x)); c.go = c.go || []; c.caps = c.caps || []; c.no = c.no || []; });

  const NOTAS = {
    seg: '<b class="sig">ADVERTENCIA</b><p>No comparta contraseñas, claves de la cajilla ni capturas con datos personales. No desactive el antivirus ni el firewall y no abra puertos: coordine cualquier cambio con Tecnología y Redes. Consulte el <a href="#/cap/2">capítulo 2 · Seguridad informática</a>.</p>',
    clave: '<b class="sig">AVISO</b><p>La clave de configuración de la cajilla y la contraseña de WebSocket no se publican en el manual. Solicítelas al responsable autorizado.</p>',
    oficial: '<b class="sig">ADVERTENCIA</b><p>Descargue OBS Studio y Manager solo de sus sitios oficiales (obsproject.com y la página de Releases del repositorio) y en un equipo autorizado.</p>',
    electrica: '<b class="sig">PELIGRO</b><p>Si hay humo, chispas u olor a quemado en el equipo emisor, el televisor o la cajilla: no lo toque, avise de inmediato al responsable del área y a Mantenimiento. No abra equipos ni tomas eléctricas.</p>'
  };

  /* ---------- Índice enriquecido (se construye una vez) ---------- */
  const DIAG_FOTO = {}; (H.diagTrees || []).forEach((t) => { DIAG_FOTO[t.id] = t.foto || ''; });
  const PESO = { 'Guías paso a paso': 1.3, 'Diagnóstico': 1.35, 'Fallas': 1.15, 'Capítulos': 1.05, 'Secciones': 0.9, 'Enlaces': 0.8, 'Canales': 1.0, 'Controles de la interfaz': 0.9, 'Tipos de contenido': 0.9, 'Operación': 0.9, 'Imágenes': 0.35 };
  const ORDEN = ['Diagnóstico', 'Guías paso a paso', 'Fallas', 'Capítulos', 'Secciones', 'Canales', 'Controles de la interfaz', 'Operación', 'Tipos de contenido', 'Enlaces', 'Imágenes'];
  let IDX = null, VOCAB = null, PHON = null, STEMS = null;
  function fotoDe(x) {
    const h = x.href || '';
    let m;
    if ((m = h.match(/^#\/guia\/(.+)$/))) { const g = H.guide(m[1]); return g ? H.guideCover(g) : ''; }
    if ((m = h.match(/^#\/defectos\?d=(.+)$/))) { const d = H.defects.find((y) => y.id === m[1]); return d ? d.foto : ''; }
    if ((m = h.match(/^#\/materiales\?m=(.+)$/))) { const d = H.materials.find((y) => y.id === m[1]); return d ? d.foto : ''; }
    if ((m = h.match(/^#\/componentes\?c=(.+)$/))) { const c = H.components.find((y) => y.id === m[1]); return c ? c.foto : ''; }
    if ((m = h.match(/^#\/diagnostico\/(.+)$/))) return DIAG_FOTO[m[1]] || '';
    if ((m = h.match(/^#\/cap\/(\d+)\/([\d.]+)$/))) { const p = H.photosForSection(m[2]); return p.length ? p[0].k : ''; }
    if ((m = h.match(/^#\/cap\/(\d+)$/))) { const c = H.chapterByNum[m[1]]; if (c && c.portada) return c.portada; const p = H.photos.find((y) => parseInt(y.sec, 10) === +m[1] && y.tipo !== 'L'); return p ? p.k : ''; }
    if (x.photo) return x.photo;
    return '';
  }
  function build() {
    IDX = H.searchIndex().filter((x) => x.g !== 'Datos por verificar').map((x) => {
      const tw = words(x.t), kw = words(x.k);
      const gm = (x.href || '').match(/^#\/guia\/(.+)$/), gd = gm && H.guide(gm[1]);
      return Object.assign({}, x, { tutorial: !!(gd && !gd.oficial), ts: new Set(tw.map(stem)), ks: new Set(kw.map(stem)), foto: fotoDe(x), thumb: '' });
    });
    VOCAB = new Set(); PHON = new Map(); STEMS = new Set();
    const add = (w) => { if (w.length < 3 || /^\d+$/.test(w)) return; VOCAB.add(w); STEMS.add(stem(w)); const p = phon(w); if (!PHON.has(p)) PHON.set(p, w); };
    IDX.forEach((x) => { words(x.t).forEach(add); words(x.k).forEach(add); });
    C.forEach((c) => c.tw.forEach((ws) => ws.forEach(add)));
  }

  /* ---------- Corrección ortográfica ---------- */
  function corregir(tok) {
    if (tok.length < 4 || VOCAB.has(tok) || STOP.has(tok) || /\d/.test(tok) || STEMS.has(stem(tok))) return tok; // forma conocida (plural, verbo conjugado)
    const p = phon(tok); if (PHON.has(p)) return PHON.get(p);
    if (tok.length <= 4) return tok; // palabras cortas: solo coincidencia fonética
    const max = tok.length <= 5 ? 1 : tok.length <= 8 ? 2 : 3;
    let best = tok, bd = max + 1;
    VOCAB.forEach((w) => {
      if (Math.abs(w.length - tok.length) > max || w[0] !== tok[0] && bd <= 1) return;
      let d = dist(tok, w, Math.min(max, bd));
      if (w[0] !== tok[0]) d += 0.5; // preferir la misma inicial
      if (d < bd || (d === bd && w.length === tok.length)) { bd = d; best = w; }
    });
    return bd <= max ? best : tok;
  }

  /* ---------- Motor de respuesta ---------- */
  function analizar(q) {
    if (!IDX) build();
    const raw = words(q), fixed = raw.map(corregir);
    const corr = raw.map((w, i) => (w !== fixed[i] ? [w, fixed[i]] : null)).filter(Boolean);
    const txt = ' ' + fixed.join(' ') + ' ', txtS = ' ' + fixed.map(stem).join(' ') + ' ', stems = new Set(fixed.filter((w) => !STOP.has(w) && w.length > 3).map(stem));
    // conceptos
    const con = [];
    C.forEach((c) => {
      if (c.no.some((w) => txt.indexOf(' ' + w + ' ') >= 0)) return;
      let sc = 0;
      c.tw.forEach((ws) => {
        if (ws.length > 1) { if (txt.indexOf(' ' + ws.join(' ') + ' ') >= 0) sc += 2 + ws.length; else if (txtS.indexOf(' ' + ws.map(stem).join(' ') + ' ') >= 0) sc += 1.5 + ws.length; }
        else if (fixed.indexOf(ws[0]) >= 0) sc += 2;
        else if (ws[0].length >= 5 && stems.has(stem(ws[0]))) sc += 1.5;
      });
      if (sc) con.push({ c, sc: sc + (c.fuerte ? 5 : 0) });
    });
    con.sort((a, b) => b.sc - a.sc);
    const pideVideo = /\b(video|mp4|fuente multimedia|escena|transmitir)\b/.test(txt) && /\b(negr[oa]|no se ve|no aparece|no sale|no carga|sin imagen|no reproduce)\b/.test(txt);
    const esReceptor = /\b(cajilla|cajita|televisor|tele|tv player|hdmi|decodificador)\b/.test(txt) && !/\b(en obs|obs studio)\b/.test(txt);
    if (pideVideo && !esReceptor) con.unshift({ c: C.find((c) => c.id === 'videonegro'), sc: Infinity });
    const top = con.filter((item, i) => con.findIndex((other) => item.c === other.c) === i).slice(0, 3);
    // términos útiles de la consulta (sin palabras vacías)
    const qs = fixed.filter((w) => !STOP.has(w) && w !== 'no' && w.length > 2).map(stem);
    const res = IDX.map((x) => {
      let sc = 0, hits = 0;
      qs.forEach((s) => { if (x.ts.has(s)) { sc += 4; hits++; } else if (x.ks.has(s)) { sc += 1.2; hits++; } });
      if (qs.length > 1 && hits === qs.length) sc += 3;
      top.forEach((t, i) => {
        const w = i === 0 ? 1 : 0.6;
        t.c.q.forEach((term) => { const nt = norm(term); if (x.nt.indexOf(nt) >= 0) sc += 2.5 * w; else if (x.nk.indexOf(nt) >= 0) sc += 0.7 * w; });
        if (x.href && t.c.go.indexOf(x.href) >= 0) sc += (8 - t.c.go.indexOf(x.href)) * w;
        const m = x.href && x.href.match(/^#\/cap\/(\d+)(\/|$)/);
        if (m && t.c.caps.indexOf(+m[1]) >= 0) sc += (m[2] ? 0.6 : 3) * w;
      });
      if (x.tutorial) sc *= 0.8;
      return sc > 0 ? Object.assign({ sc: sc * (PESO[x.g] || 1) }, x) : null;
    }).filter(Boolean).sort((a, b) => b.sc - a.sc);
    // agrupar
    const lim = { 'Guías paso a paso': 4, 'Diagnóstico': 2, 'Fallas': 3, 'Capítulos': 3, 'Secciones': 3, 'Enlaces': 2, 'Canales': 3, 'Controles de la interfaz': 3, 'Operación': 3, 'Tipos de contenido': 3, 'Imágenes': 3 };
    const corte = res.length ? res[0].sc * 0.18 : 0, grupos = {};
    res.forEach((r) => { if (r.sc < corte) return; (grupos[r.g] = grupos[r.g] || []); if (grupos[r.g].length < (lim[r.g] || 3)) grupos[r.g].push(r); });
    const preferido = pideVideo && !esReceptor && res.find((r) => r.href === '#/diagnostico/video-no-aparece');
    return { q, fixed: fixed.join(' '), corr, con: top, res, grupos, mejor: preferido || res.find((r) => r.g !== 'Imágenes' && r.g !== 'Secciones') || res[0] };
  }
  H.asistenteAnalizar = analizar;

  /* ---------- Presentación ---------- */
  const TIPO = { 'Guías paso a paso': 'Guía paso a paso', 'Diagnóstico': 'Diagnóstico guiado', 'Fallas': 'Falla', 'Capítulos': 'Capítulo', 'Secciones': 'Sección', 'Enlaces': 'Enlace oficial', 'Canales': 'Canal o ubicación', 'Controles de la interfaz': 'Control de la interfaz', 'Tipos de contenido': 'Tipo de contenido', 'Operación': 'Rutina de operación', 'Imágenes': 'Imagen' };
  const imgTag = (r) => { const p = r.foto && H.P(r.foto); const src = p ? H.photoSrc(p) : r.thumb; return src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : '<span class="ar-ico">' + ic(r.icon || 'file') + '</span>'; };
  const link = (r) => (r.photo && !r.href ? 'href="#" data-photo-open="' + esc(r.photo) + '"' : 'href="' + esc(r.href) + '"');
  const respuestasPorTema = {
    videonegro: ['En OBS Studio → Escenas, seleccione la escena del video. Con Modo Estudio activo, pulse Transición para verla en Programa. En Manager → Producción, seleccione el canal y pulse Transmitir si la salida está apagada. Pulse Play si la lista está detenida.', 'Si sigue negro en OBS, compruebe la Fuente multimedia: visibilidad, ruta en el equipo emisor y reproducción con un MP4 conocido. Si se ve en OBS pero no en la cajilla, compare la dirección de TV Player con la del canal y pruebe la señal en VLC.', ['#/cap/11/11.7', 'Guía original · Escenas de archivo local'], ['https://obsproject.com/kb/Media-Sources', 'OBS Studio · Fuentes multimedia'], ['https://github.com/ioseluiz/obs_manager/blob/v2.2.3/CHANGELOG.md', 'Manager · Correcciones por versión']],
    websocket: ['Abra OBS Studio → Herramientas → Ajustes del servidor WebSocket. Habilite el servidor y la autenticación. En Manager → Ajustes, coloque el host, puerto y contraseña de ese OBS, y pulse Probar conexión y Guardar y Conectar.', 'Use 127.0.0.1 si ambas aplicaciones están en el mismo equipo. Para un OBS remoto, confirme con Redes la dirección y el acceso al puerto configurado.', ['#/guia/conectar-websocket', 'Guía original · Vincular OBS y Manager'], ['https://obsproject.com/kb/remote-control-guide', 'OBS Studio · WebSocket']],
    cajilla: ['Compruebe que el canal esté transmitiendo en Manager → Producción y confirme si se ve en OBS. En la cajilla, verifique la dirección y el puerto en TV Player, Ethernet y la entrada HDMI del televisor.', 'Si la imagen está en OBS pero no llega a la pantalla, pruebe el canal en VLC desde la red autorizada. El resultado ayuda a identificar si revisar la cajilla o la distribución de la señal.', ['#/guia/cajilla-tvplayer', 'Guía original · TV Player'], ['https://github.com/ioseluiz/obs_manager/blob/v2.2.3/README.md', 'Manager · Reproducir un canal']],
    canal: ['En Producción, cree o seleccione el canal con la dirección y el puerto asignados por Redes, agregue escenas de la Biblioteca y ordénelas. Pulse Transmitir para activar la salida UDP y Play para iniciar la rotación.', '', ['#/guia/playlist-transmitir', 'Guía original · Armar la lista y transmitir'], ['https://github.com/ioseluiz/obs_manager/blob/v2.2.3/README.md', 'Manager · Canales multi-salida']],
    rotacion: ['En Producción, seleccione el canal y revise si está en pausa, detenido o fuera de horario. Use Reanudar o Play según el estado. Si el Manager se cerró, revise si Autopilot v2 ya estaba cargado en el OBS emisor.', '', ['#/diagnostico/rotacion-detenida', 'Diagnóstico de rotación'], ['https://github.com/ioseluiz/obs_manager/blob/v2.2.3/README.md', 'Manager · Autopilot v2']]
  };
  function respuestaDirecta(id) {
    const ficha = respuestasPorTema[id]; if (!ficha) return '';
    const [paso, despues, ...fuentes] = ficha;
    return '<section class="card flat ar-answer"><h3>Qué hacer primero</h3><p>' + esc(paso) + '</p>' +
      (despues ? '<p>' + esc(despues) + '</p>' : '') + '<div class="row small">' + fuentes.map(([url, nombre]) =>
        '<a href="' + esc(url) + '"' + (url.startsWith('https:') ? ' target="_blank" rel="noopener"' : '') + '>' + esc(nombre) + '</a>').join(' · ') + '</div></section>';
  }
  function respuesta(A) {
    if (!A.res.length) {
      return '<p>No encontré nada en el manual para «' + esc(A.q) + '». Pruebe a describir qué ve en el televisor, en Manager o en OBS, por ejemplo: «la cajilla no muestra imagen», «Manager no conecta con OBS» o «cómo creo un canal».</p>' +
        '<div class="row"><a class="btn sm" href="#/diagnostico">' + ic('pulse', 'sm') + 'Diagnóstico por síntomas</a><a class="btn sm" href="#/defectos">' + ic('grid', 'sm') + 'Fallas de imagen y audio</a><a class="btn sm" href="#/indice">' + ic('list', 'sm') + 'Índice</a></div>';
    }
    let h = '';
    if (A.corr.length) h += '<p class="small ar-fix">' + ic('sparkle', 'sm') + ' Entendí: «<b>' + esc(A.fixed) + '</b>» <span class="muted">(corregido: ' + A.corr.map((c) => '<s>' + esc(c[0]) + '</s> → ' + esc(c[1])).join(', ') + ')</span></p>';
    if (A.con.length) h += '<div class="chip-row ar-con"><span class="small muted">Tema:</span>' + A.con.map((t) => '<span class="chip static">' + esc(t.c.n) + '</span>').join('') + '</div>';
    const notas = []; A.con.forEach((t) => { if (t.c.seg) notas.push(['warning', NOTAS.seg]); if (t.c.nota && NOTAS[t.c.nota]) notas.push([t.c.nota === 'electrica' ? 'danger' : t.c.nota === 'clave' ? 'notice' : 'warning', NOTAS[t.c.nota]]); });
    notas.slice(0, 2).forEach((n) => { h += '<div class="callout ' + n[0] + '"><div class="ico">' + ic(n[0] === 'info' ? 'info' : 'alert', 'sm') + '</div><div>' + n[1] + '</div></div>'; });
    const b = A.mejor;
    h += respuestaDirecta(A.con[0]?.c.id);
    h += '<p>Procedimiento recomendado</p>' +
      '<a class="ar-best" ' + link(b) + '><span class="ar-img">' + imgTag(b) + '</span><span class="ar-txt"><span class="eyebrow">' + esc(TIPO[b.g] || b.g) + '</span><b>' + esc(b.t) + '</b><span class="small muted">' + esc(b.s || '') + '</span><span class="btn sm primary">' + ic('arrowR', 'sm') + 'Abrir</span></span></a>';
    const resto = ORDEN.filter((g) => A.grupos[g]).map((g) => { const its = A.grupos[g].filter((r) => r !== b); return its.length ? '<div class="ar-group"><div class="ar-gt">' + esc(g) + '</div><div class="ar-list">' + its.map((r) => '<a class="ar-item" ' + link(r) + '><span class="ar-img">' + imgTag(r) + '</span><span class="ar-txt"><b>' + esc(r.t) + '</b><span class="small muted">' + esc(r.s || '') + '</span></span></a>').join('') + '</div></div>' : ''; }).join('');
    if (resto) h += '<details class="ar-more"' + (A.res.length <= 8 ? ' open' : '') + '><summary>También le puede servir</summary>' + resto + '</details>';
    return h;
  }
  const resumenVoz = (A) => !A.res.length ? 'No encontré resultados. Pruebe a describir el problema con otras palabras.'
    : (A.con[0] && A.con[0].c.nota === 'electrica' ? 'Atención: si hay humo o chispas, no toque el equipo y avise al responsable. ' : '') +
      'Le recomiendo empezar por: ' + A.mejor.t + '. ' + ORDEN.filter((g) => A.grupos[g]).slice(0, 3).map((g) => g + ': ' + A.grupos[g].filter((r) => r !== A.mejor).slice(0, 2).map((r) => r.t).join(', ')).filter((s) => !/: $/.test(s)).join('. ');

  /* ---------- Dictado por voz (opcional) ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let rec = null;
  function avisoVoz(ok) {
    const m = H.modal({ title: 'Dictado por voz', body:
      '<div class="callout warning"><div class="ico">' + ic('alert', 'sm') + '</div><div><b class="sig">IMPORTANTE</b><p>El dictado usa el servicio de reconocimiento de voz del navegador. En Chrome y Edge el audio se envía a servidores externos (Google o Microsoft) para convertirlo en texto, y necesita internet.</p></div></div>' +
      '<ul class="small"><li>Úselo solo si la política de seguridad informática de la ACP lo permite.</li><li>No dicte contraseñas, claves de la cajilla ni datos sensibles.</li><li>El navegador le pedirá permiso para usar el micrófono.</li><li>Si prefiere no usarlo, escriba la consulta: el asistente funciona igual sin internet.</li></ul>' +
      '<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-close>Cancelar</button><button class="btn primary" data-voz-ok>' + ic('mic', 'sm') + 'Entendido, activar dictado</button></div>' });
    H.$('[data-voz-ok]', m.el).addEventListener('click', () => { H.store.set('vozAviso', H.today()); m.close(); ok(); });
  }
  function dictar(input, btn, onFinal) {
    if (rec) { try { rec.stop(); } catch (e) { /* ya detenido */ } return; }
    if (!SR) {
      H.modal({ title: 'Dictado no disponible', body: '<p>Este navegador no permite el dictado por voz. Puede usar Chrome o Edge, o escribir la consulta.</p><p class="small muted">También puede usar el dictado del sistema operativo (en Windows, tecla Windows + H) si la política institucional lo permite.</p>' });
      return;
    }
    if (!H.store.get('vozAviso', '')) { avisoVoz(() => dictar(input, btn, onFinal)); return; }
    let fin = '', lang = 'es-PA';
    const ph = input.placeholder;
    function start() {
      rec = new SR(); rec.lang = lang; rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = false;
      rec.onresult = (e) => { let f = '', t = ''; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) f += e.results[i][0].transcript; else t += e.results[i][0].transcript; } if (f) fin += f; input.value = (fin + ' ' + t).trim(); };
      rec.onerror = (e) => {
        if (e.error === 'language-not-supported' && lang !== 'es-ES') { lang = 'es-ES'; rec = null; start(); return; }
        const M = { 'not-allowed': 'El micrófono está bloqueado. Permita el acceso al micrófono en el navegador o escriba la consulta.', 'service-not-allowed': 'El navegador no permite el servicio de dictado en esta página. Escriba la consulta.', network: 'No hay conexión con el servicio de dictado (necesita internet). Escriba la consulta.', 'no-speech': 'No se escuchó nada. Pulse el micrófono e intente de nuevo.', 'audio-capture': 'No se encontró un micrófono.' };
        if (e.error !== 'aborted') H.toast(M[e.error] || 'No se pudo usar el dictado: ' + e.error);
      };
      rec.onend = () => { if (!rec) return; rec = null; btn.classList.remove('listening'); btn.setAttribute('aria-pressed', 'false'); input.placeholder = ph; if (fin.trim()) onFinal(fin.trim()); };
      try { rec.start(); btn.classList.add('listening'); btn.setAttribute('aria-pressed', 'true'); input.placeholder = 'Escuchando… hable ahora'; }
      catch (er) { rec = null; H.toast('No se pudo iniciar el dictado'); }
    }
    start();
  }

  /* ---------- Widget ---------- */
  const SUG = ['la cajilla no muestra imagen', 'Manager no conecta con OBS', 'cómo publico un aviso', 'crear un canal nuevo', 'el video sale en negro', 'en otro edificio no se ve', 'registrar el canal en TV Player', 'no hay audio', 'cumpleaños del mes', 'instalar la versión nueva'];
  const form = (ph) => '<form class="ask-form" autocomplete="off"><span class="ask-in">' + ic('search', 'sm') + '<input type="search" name="q" placeholder="' + esc(ph) + '" aria-label="Consulta para el asistente" enterkeyhint="search"></span>' +
    '<button type="button" class="icon-btn mic" data-mic aria-pressed="false" title="Dictar por voz (opcional)" aria-label="Dictar por voz">' + ic('mic') + '</button><button type="submit" class="btn primary">' + ic('send', 'sm') + '<span>Buscar</span></button></form>';

  W.asistente = function (el, o) {
    o = o || {};
    if (o.compact) {
      el.innerHTML = form('Ej.: «la cajilla no muestra imagen» o «crear un canal»') +
        '<div class="chip-row ask-sug">' + SUG.slice(0, 5).map((s) => '<button class="chip" data-sug="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>';
      const f = H.$('form', el), inp = H.$('input', el);
      const go = (q) => { if (q.trim()) location.hash = '#/asistente?q=' + encodeURIComponent(q.trim()); };
      f.addEventListener('submit', (e) => { e.preventDefault(); go(inp.value); });
      H.$('[data-mic]', el).addEventListener('click', (e) => dictar(inp, e.currentTarget, go));
      el.addEventListener('click', (e) => { const s = e.target.closest('[data-sug]'); if (s) go(s.dataset.sug); });
      return;
    }
    el.innerHTML = '<div class="chat"><div class="chat-log" aria-live="polite"></div>' + form('Escriba su pregunta o describa el problema…') +
      '<p class="small muted chat-note">' + ic('lock', 'sm') + ' La búsqueda se hace en este equipo, sin internet. El dictado por voz es opcional y usa un servicio externo del navegador.' + (H.canSpeak ? ' «Escuchar» usa las voces instaladas en el equipo.' : '') + '</p></div>';
    const log = H.$('.chat-log', el), f = H.$('form', el), inp = H.$('input', el);
    const bot = (html, voz) => {
      const d = document.createElement('div'); d.className = 'msg bot';
      d.innerHTML = '<span class="av">' + ic('sparkle', 'sm') + '</span><div class="bubble">' + html + (voz && H.canSpeak ? '<div class="msg-tools"><button class="btn sm ghost" data-say>' + ic('speaker', 'sm') + 'Escuchar</button></div>' : '') + '</div>';
      if (voz) d.querySelector('[data-say]') && (d.querySelector('[data-say]').dataset.text = voz);
      log.appendChild(d); return d;
    };
    const user = (t) => { const d = document.createElement('div'); d.className = 'msg user'; d.innerHTML = '<div class="bubble">' + esc(t) + '</div>'; log.appendChild(d); };
    function ask(q) {
      q = String(q || '').trim(); if (!q) return;
      user(q); const A = analizar(q); const d = bot(respuesta(A), resumenVoz(A));
      inp.value = ''; H.setHash('#/asistente?q=' + encodeURIComponent(q));
      setTimeout(() => d.scrollIntoView({ block: 'start', behavior: 'smooth' }), 30);
    }
    bot('<p><b>Hola.</b> Cuénteme qué necesita hacer o qué está fallando en el circuito de televisión. Puede escribir con sus palabras, aunque tenga errores de ortografía.</p><div class="chip-row">' + SUG.map((s) => '<button class="chip" data-sug="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div>');
    f.addEventListener('submit', (e) => { e.preventDefault(); ask(inp.value); });
    H.$('[data-mic]', el).addEventListener('click', (e) => dictar(inp, e.currentTarget, ask));
    el.addEventListener('click', (e) => {
      const s = e.target.closest('[data-sug]'); if (s) { ask(s.dataset.sug); return; }
      const v = e.target.closest('[data-say]'); if (v) { H.speak(v.dataset.text, v); return; }
      const p = e.target.closest('[data-photo-open]'); if (p) { e.preventDefault(); H.photoCard(p.dataset.photoOpen); }
    });
    if (o.q) ask(o.q); else setTimeout(() => inp.focus(), 50);
  };
})();

