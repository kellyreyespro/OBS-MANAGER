/* =====================================================================
   Vistas (rutas) del manual. Cada ruta construye su página dentro de
   #main y monta los widgets interactivos definidos en widgets.js.
   ===================================================================== */
(function () {
  'use strict';
  const H = window.OBSM, esc = H.esc, ic = H.icon, W = H.W;

  const page = (inner, wide) => '<div class="page' + (wide ? ' wide' : '') + '">' + inner + '</div>';
  const crumb = (items) => '<nav class="breadcrumb" aria-label="Ruta de navegación"><a href="#/">' + ic('home', 'sm') + ' Inicio</a>' +
    items.map((x) => ic('chevR', 'sm') + (x[1] ? '<a href="' + x[1] + '">' + esc(x[0]) + '</a>' : '<span>' + esc(x[0]) + '</span>')).join('') + '</nav>';
  const head = (eyebrow, title, lead) => '<div class="eyebrow">' + eyebrow + '</div><h1>' + esc(title) + '</h1>' + (lead ? '<p class="lead">' + lead + '</p>' : '');
  const partOf = (n) => (H.parts || []).find((p) => p.caps.indexOf(n) >= 0);
  const mountAll = (root) => H.$$('[data-mod]', root).forEach((el) => mount(el, el.dataset.mod));

  /* ---------- Módulos incrustados en capítulos ---------- */
  const MOD_INFO = {
    senales: ['Palabras de señal de los avisos', 'shield'], 'perfil-senal': ['Perfil de referencia de la salida FFmpeg', 'sliders'],
    'menu-manager': ['Menús de OBS Automation Manager', 'list', '#/menu'], componentes: ['Visor de la interfaz', 'target', '#/componentes'],
    materiales: ['Tipos de contenido', 'layers', '#/materiales'], defectos: ['Fallas de imagen, audio y servicio', 'grid', '#/defectos'],
    generador: ['Generador y validador de direcciones', 'hash', '#/comparador'], diagnostico: ['Asistente de diagnóstico', 'pulse', '#/diagnostico'],
    mantenimiento: ['Operación y registro', 'calendar', '#/mantenimiento'], canales: ['Tabla de direcciones multicast', 'route', '#/canales'],
    ubicaciones: ['Ubicaciones de recepción', 'home', '#/canales'], puertos: ['Puertos, protocolos y parámetros', 'sliders']
  };
  function modTitle(m) {
    if (m.indexOf('checklist:') === 0) return ['Checklist interactiva', 'checkSq'];
    if (m.indexOf('tutorial:') === 0) { const t = H.tutorials[m.slice(9)]; return ['Tutorial: ' + (t ? t.t : ''), 'graduation', '#/guia/' + m.slice(9)]; }
    return MOD_INFO[m] || [m, 'grid'];
  }
  function mount(el, m) {
    if (m.indexOf('checklist:') === 0) return W.checklist(el, m.slice(10));
    if (m.indexOf('tutorial:') === 0) return tutorialCard(el, m.slice(9));
    const map = { senales: W.senales, 'perfil-senal': W.perfilSenal, 'menu-manager': W.menuManager, componentes: W.componentes, materiales: W.materiales, defectos: W.defectos, generador: W.comparador, diagnostico: W.diagnosticoHome, mantenimiento: W.mantenimiento, canales: W.canales, ubicaciones: W.ubicaciones, puertos: W.puertos };
    if (map[m]) map[m](el); else el.innerHTML = '<p class="small muted">Módulo «' + esc(m) + '» no disponible.</p>';
  }
  function tutorialCard(el, id) {
    const T = H.tutorials[id]; if (!T) return;
    const st = H.store.get('tut.' + id, { done: {} }), n = Object.keys(st.done || {}).length;
    el.innerHTML = '<div class="row" style="margin-bottom:10px"><span class="badge blue">' + esc(T.nivel) + '</span><span class="badge">' + ic('clock', 'sm') + esc(T.tiempo) + '</span><span class="badge">' + T.pasos.length + ' pasos</span><span class="small muted">' + n + ' completados</span></div>' +
      '<ol class="small" style="columns:2 260px;margin:0 0 12px">' + T.pasos.map((p) => '<li>' + esc(p.t) + '</li>').join('') + '</ol>' +
      '<a class="btn primary sm" href="#/guia/' + id + '">' + ic('play', 'sm') + (n ? 'Continuar tutorial' : 'Iniciar tutorial') + '</a>';
  }

  /* ======================= TARJETAS CON IMAGEN ======================= */
  const imgOf = (k) => { const p = k && H.P(k); return p && p.word ? '<img src="' + esc(H.photoSrc(p)) + '" alt="" loading="lazy">' : ''; };
  const imgCard = (o) => '<a class="icard" href="' + o.href + '"><span class="icard-img">' + (imgOf(o.foto) || '<span class="icard-ico">' + ic(o.icon || 'book', 'lg') + '</span>') +
    (o.tag ? '<span class="icard-tag' + (o.tagCls ? ' ' + o.tagCls : '') + '">' + esc(o.tag) + '</span>' : '') + '</span><span class="icard-body"><b>' + esc(o.t) + '</b>' + (o.d ? '<span>' + esc(o.d) + '</span>' : '') + '</span></a>';
  const guideCard = (g) => imgCard({ href: '#/guia/' + g.id, foto: H.guideCover(g), t: g.t, d: g.pasos.length + ' pasos' + (g.tiempo && !/No indicado/i.test(g.tiempo) ? ' · ' + g.tiempo : ''), tag: g.oficial ? 'Guía v2.2.3' : 'Tutorial', tagCls: g.oficial ? 'green' : '' });
  H.guideCard = guideCard; H.imgCard = imgCard;
  const linkCard = (v) => '<article class="vcard" id="v-' + esc(v.id) + '"><a class="vthumb link-thumb" href="' + esc(v.url) + '" target="_blank" rel="noopener" aria-label="' + esc((v.tipo === 'Descarga' ? 'Descargar: ' : 'Abrir: ') + v.t) + '">' + (imgOf(v.foto) || '<span class="play">' + ic(v.icon || 'link') + '</span>') + '</a>' +
    '<div class="vc-body"><div class="row"><span class="badge ' + ({ Descarga: 'blue', Mapa: 'green' }[v.tipo] || 'gray') + '">' + esc(v.tipo) + '</span><span class="small muted">' + esc(v.sitio) + '</span></div><h3>' + esc(v.t) + '</h3><p class="small muted">' + esc(v.tema) + '</p>' +
    '<div class="row"><a class="btn sm primary" href="' + esc(v.url) + '" target="_blank" rel="noopener">' + (v.tipo === 'Descarga' ? ic('download', 'sm') + 'Descargar' : ic('link', 'sm') + 'Abrir') + '</a><button class="btn sm" data-qr="' + esc(v.id) + '">' + ic('qr', 'sm') + 'En el teléfono</button><button class="btn sm ghost" data-copy="' + esc(v.url) + '">' + ic('clipboard', 'sm') + 'Copiar enlace</button></div>' +
    '<div class="small muted vc-caps">' + (v.caps || []).map((c) => H.chapterByNum[c] ? '<a href="#/cap/' + c + '">Cap. ' + c + '</a>' : '').join(' · ') + '</div></div></article>';
  H.videoCard = linkCard;

  /* =============================== INICIO =============================== */
  function segmentos() {
    const G = (id, alt) => { const g = H.guide(id); return g ? guideCard(g) : alt ? imgCard(alt) : ''; };
    const L = (o) => imgCard(o);
    const segs = [
      { id: 'servicio', t: 'Poner en servicio', icon: 'download', html: [
        G('solicitud-obs'), G('solicitud-cajilla'), G('instalar-obs'), G('instalar-manager'), G('configurar-salida-obs'), G('conectar-websocket'),
        L({ href: '#/cap/2', foto: 'obs.ws_info', t: 'Seguridad informática', d: 'Contraseñas, instaladores oficiales y datos personales' })] },
      { id: 'operar', t: 'Operar contenido', icon: 'layers', html: [
        G('publicar-aviso'), G('crear-escena-archivo'), G('crear-escena-web'), G('crear-canal'), G('playlist-transmitir'), G('cumpleanos'), G('contador'),
        L({ href: '#/materiales', foto: 'man.editor_web', t: 'Tipos de contenido', d: 'Formatos, duración y precauciones' })] },
      { id: 'recibir', t: 'Recibir en las cajillas', icon: 'monitor', html: [
        G('cajilla-tvplayer'), G('prueba-vlc'),
        L({ href: '#/canales', foto: 'map.corozal', t: 'Canales y ubicaciones', d: H.canales.length + ' direcciones · ' + H.ubicaciones.length + ' edificios' }),
        L({ href: '#/comparador', foto: 'man.canal_destino', t: 'Generador de direcciones', d: 'Manager, TV Player y VLC sin errores' })] },
      { id: 'resolver', t: 'Resolver problemas', icon: 'pulse', html: [
        L({ href: '#/diagnostico', foto: 'caj.tvplayer', t: '¿Qué está fallando?', d: 'Diagnóstico por síntomas y validador de direcciones' }),
        L({ href: '#/diagnostico/manager-no-conecta', foto: 'man.ajustes_ws', t: 'Manager no conecta con OBS', d: 'Diagnóstico guiado' }),
        L({ href: '#/diagnostico/cajilla-sin-imagen', foto: 'caj.config', t: 'La cajilla no muestra imagen', d: 'Diagnóstico guiado' }),
        L({ href: '#/diagnostico/video-no-aparece', foto: 'man.produccion', t: 'El video queda en negro', d: 'Compruebe primero la escena y la salida del canal' }),
        G('diagnostico-canal'), G('calibrar-capacidad'),
        L({ href: '#/defectos', foto: 'man.produccion', t: 'Fallas de imagen y audio', d: H.defects.length + ' fallas con sus causas' })] }
    ];
    segs.forEach((s) => { s.html = s.html.filter(Boolean); });
    return segs;
  }

  H.route(/^\/$/, (main) => {
    const hero = H.photos.find((p) => p.hero) || H.photos[0];
    const c = { green: 0, yellow: 0, red: 0, gray: 0 }; H.maintActivities.forEach((a) => { const s = H.maintStatus(a); if (c[s.cls] != null) c[s.cls]++; });
    const revisadas = H.photos.filter((p) => H.isTaken(p.c)).length, verif = H.verify.filter((v) => (H.store.get('verif', {})[v.id] || {}).ok).length;
    const last = H.store.get('ultimo', null), lastCh = last && H.chapterByNum[last];
    const segs = segmentos(); let segAct = H.store.get('segInicio', 'servicio'); if (!segs.some((s) => s.id === segAct)) segAct = 'servicio';
    const guias = H.allGuides();
    const inst = H.ubicaciones.filter((u) => u.estado === 'verde').length, reg = H.canales.filter((x) => x.estado === 'Registrado').length;
    main.innerHTML = page(
      '<section class="hero"><div class="hero-copy"><div class="inst"><img class="inst-logo-img" src="' + esc(H.logoBlanco || 'assets/img/logo-acp-blanco.png') + '" alt="Canal de Panamá"><div class="inst-txt"><b>División de Ingeniería</b>Manual de uso interno</div></div>' +
      '<div class="eyebrow">Manual interactivo · Televisión digital INI</div><h1>OBS Automation Manager</h1>' +
      '<p>Configuración, operación y continuidad del circuito de televisión digital: OBS Studio, OBS Automation Manager 2.2.3 y cajillas IPTV, con guías paso a paso basadas en la guía institucional.</p>' +
      '<div class="hero-actions"><a class="btn primary lg" href="#/' + (lastCh ? 'cap/' + last : 'guia/publicar-aviso') + '">' + ic('play', 'sm') + (lastCh ? 'Continuar: cap. ' + last : 'Publicar un aviso') + '</a><a class="btn glass lg" href="#/guias">' + ic('graduation', 'sm') + 'Guías paso a paso</a></div></div>' +
      '<div class="hero-media">' + H.photoSlot(hero.c, { noOpen: true }) + '</div></section>' +
      '<section class="card" aria-labelledby="descargas-title" style="margin:24px 0"><h2 id="descargas-title">' + ic('download', 'sm') + ' Lleve el manual con usted</h2><p>Descargue la guía completa en PDF, con un enlace y un código QR al manual HTML, o guarde el paquete con el HTML, sus imágenes, el PDF y el Word.</p><div class="row"><a class="btn primary" href="' + esc(H.GUIA_PDF) + '" download>' + ic('download', 'sm') + 'Descargar PDF</a><a class="btn" href="' + esc(H.PAQUETE_ZIP) + '" download>' + ic('download', 'sm') + 'Descargar todo (ZIP)</a></div><p class="small muted">Para usar el ZIP: extraiga todos los archivos y abra INICIO.html o manual/index.html. Volver a descargar el ZIP y abrir los enlaces externos requiere internet.</p></section>' +
      '<section class="ask-box"><div class="ask-head"><span class="ask-ico">' + ic('sparkle') + '</span><div><b>¿Qué necesita hacer o qué está fallando?</b><span>Escríbalo con sus palabras, aunque tenga errores, o dígalo en voz alta: «la cajilla no muestra imagen», «crear un canal», «poner un video». El asistente busca en todo el manual.</span></div></div><div id="askHome"></div></section>' +
      '<section class="seg-wrap"><div class="segmented" role="tablist" aria-label="Temas">' + segs.map((s) => '<button role="tab" data-seg="' + s.id + '" aria-selected="' + (s.id === segAct) + '">' + ic(s.icon, 'sm') + '<span>' + esc(s.t) + '</span></button>').join('') + '</div>' +
      segs.map((s) => '<div class="seg-panel" data-seg-panel="' + s.id + '"' + (s.id === segAct ? '' : ' hidden') + '>' + (s.note ? '<p class="small seg-note">' + ic('info', 'sm') + esc(s.note) + '</p>' : '') + '<div class="icards">' + s.html.join('') + '</div></div>').join('') + '</section>' +
      '<div class="section-head"><h2>' + ic('graduation') + ' Guías paso a paso</h2><a class="btn sm ghost" href="#/guias">Ver las ' + guias.length + ' guías' + ic('arrowR', 'sm') + '</a></div>' +
      '<div class="hscroll">' + guias.slice(0, 10).map(guideCard).join('') + '</div>' +
      '<div class="grid c3 home-status">' +
      '<a class="card link" href="#/canales"><div class="row" style="justify-content:space-between"><h3 style="margin:0">' + ic('route', 'sm') + ' Canales y ubicaciones</h3>' + ic('chevR', 'sm') + '</div><div class="legend" style="margin-top:12px"><span><span class="status-dot st-green"></span>' + reg + ' canales registrados</span><span><span class="status-dot st-yellow"></span>' + (H.canales.length - reg) + ' sin equipo</span></div><div class="legend" style="margin-top:6px"><span><span class="status-dot st-green"></span>' + inst + ' edificios con cajilla</span><span><span class="status-dot st-red"></span>' + (H.ubicaciones.length - inst) + ' por instalar</span></div></a>' +
      '<a class="card link" href="#/mantenimiento"><div class="row" style="justify-content:space-between"><h3 style="margin:0">' + ic('calendar', 'sm') + ' Operación del servicio</h3>' + ic('chevR', 'sm') + '</div><div class="legend" style="margin-top:12px">' +
      [['green', 'Al día'], ['yellow', 'Próximo'], ['red', 'Vencido'], ['gray', 'Sin registro']].map((x) => '<span><span class="status-dot st-' + x[0] + '"></span>' + c[x[0]] + ' ' + x[1] + '</span>').join('') + '</div></a>' +
      '<a class="card link" href="#/verificar"><div class="row" style="justify-content:space-between"><h3 style="margin:0">' + ic('clipboard', 'sm') + ' Revisión del contenido</h3>' + ic('chevR', 'sm') + '</div>' +
      '<div class="small" style="margin-top:12px">Datos verificados: <b>' + verif + ' / ' + H.verify.length + '</b> · Imágenes revisadas: <b>' + revisadas + ' / ' + H.photos.length + '</b></div><div class="meter" style="margin-top:8px"><i style="width:' + (verif / H.verify.length * 100) + '%"></i></div></a></div>' +
      '<details class="parts-acc"><summary>' + ic('list', 'sm') + 'Contenido completo del manual (' + H.chapters.length + ' capítulos)</summary><div class="parts">' +
      H.parts.map((p) => '<a class="part-row" href="#/cap/' + p.caps[0] + '"><span class="roman">' + p.id + '</span><div><b>' + esc(p.titulo) + '</b><div class="chs">' + p.caps.filter((n) => H.chapterByNum[n]).map((n) => '<span class="badge">' + n + '. ' + esc(H.chapterByNum[n].titulo) + '</span>').join('') + '</div></div>' + ic('chevR') + '</a>').join('') + '</div></details>', true);
    if (W.asistente) W.asistente(H.$('#askHome', main), { compact: true });
    main.addEventListener('click', (e) => {
      const b = e.target.closest('[data-seg]'); if (!b) return;
      H.store.set('segInicio', b.dataset.seg);
      H.$$('[data-seg]', main).forEach((x) => x.setAttribute('aria-selected', x === b));
      H.$$('[data-seg-panel]', main).forEach((p) => { p.hidden = p.dataset.segPanel !== b.dataset.seg; });
    });
  });

  /* ============================== CAPÍTULO ============================== */
  H.route(/^\/cap\/(\d+)(?:\/([\d.]+))?$/, (main, m) => {
    const n = +m[1], c = H.chapterByNum[n];
    if (!c) { main.innerHTML = page('<div class="empty-state">' + ic('help') + '<h2>Capítulo no encontrado</h2><p><a href="#/indice">Ver índice</a></p></div>'); return; }
    H.store.set('ultimo', n);
    const pt = partOf(n) || { id: '', titulo: '', caps: [n] }, prev = H.chapterByNum[n - 1], next = H.chapterByNum[n + 1];
    const fotosCap = H.photos.filter((p) => parseInt(p.sec, 10) === n || (p.usos || []).some((u) => parseInt(u, 10) === n));
    const guias = H.guidesForChapter(n), vids = H.videosForChapter(n);
    const cover = c.portada || (fotosCap.find((p) => parseInt(p.sec, 10) === n && p.tipo !== 'L') || fotosCap[0] || {}).k || 'man.inicio';
    const bm = (id) => '<button class="icon-btn" data-bm="' + id + '" aria-pressed="' + H.isBookmarked(id) + '" aria-label="Marcador" title="Agregar o quitar marcador">' + ic(H.isBookmarked(id) ? 'bookmarkFill' : 'bookmark', 'sm') + '</button>';
    const li = (it) => '<li class="' + (/\[opcional\]/.test(it) ? 'tag-opt' : '') + '">' + ic(/\[verificar/.test(it) ? 'alert' : 'check', 'sm') + '<span>' + H.tagBadges(it) + '</span></li>';
    const mods = c.modulos || [];
    const words = (t) => H.norm(t).split(/[^a-z0-9]+/).filter((w) => w.length > 4);
    const related = (s) => {
      const ws = words(s.t + ' ' + (s.items || []).join(' ')); let best = null, bs = 0;
      fotosCap.forEach((p) => { if (p.tipo === 'L' || !p.word) return; const t = H.norm(p.t + ' ' + p.comp); const sc = ws.filter((w) => t.indexOf(w) >= 0).length; if (sc > bs) { bs = sc; best = p; } });
      return best ? best.k : cover;
    };
    let cur = m[2] && c.secciones.some((s) => s.id === m[2]) ? m[2] : c.secciones[0].id;
    const secGuides = (s) => guias.filter((g) => g.sec === s.id);
    const tabs = [['contenido', 'Contenido', 'book', c.secciones.length], ['guias', 'Guías paso a paso', 'graduation', guias.length], ['videos', 'Enlaces', 'link', vids.length], ['imagenes', 'Imágenes', 'image', fotosCap.length]].filter((t) => t[0] === 'contenido' || t[3]);
    main.innerHTML = page(
      crumb([['Parte ' + pt.id + ' · ' + pt.titulo, '#/cap/' + pt.caps[0]], ['Capítulo ' + n, null]]) +
      '<header class="ch-hero"><div class="ch-hero-txt"><div class="ch-num">' + n + '</div><div><div class="eyebrow">' + ic(c.icon, 'sm') + 'Parte ' + pt.id + ' · ' + esc(pt.titulo) + '</div><h1>' + esc(c.titulo) + '</h1><p class="lead">' + esc(c.resumen) + '</p>' +
      '<div class="ch-meta"><span class="badge blue">Nivel: ' + esc(c.nivel) + '</span><span class="badge">' + c.secciones.length + ' secciones</span></div>' +
      '<div class="ch-actions"><button class="btn sm" data-bm="' + n + '" aria-pressed="' + H.isBookmarked(String(n)) + '">' + ic(H.isBookmarked(String(n)) ? 'bookmarkFill' : 'bookmark', 'sm') + (H.isBookmarked(String(n)) ? 'Quitar marcador' : 'Marcar capítulo') + '</button>' +
      '<button class="btn sm" onclick="window.print()">' + ic('printer', 'sm') + 'Imprimir</button></div></div></div>' +
      '<div class="ch-hero-img" data-gallery>' + H.photoSlot(cover, { noCaption: true, noOpen: true }) + '</div></header>' +
      '<div class="ch-tabs segmented" role="tablist" aria-label="Partes del capítulo">' + tabs.map((t, i) => '<button role="tab" data-tab="' + t[0] + '" aria-selected="' + (i === 0) + '">' + ic(t[2], 'sm') + '<span>' + t[1] + '</span><span class="cnt">' + t[3] + '</span></button>').join('') + '</div>' +
      '<div data-panel="contenido"><div class="ch-body"><nav class="sec-nav" aria-label="Secciones del capítulo"><ol>' +
      c.secciones.map((s) => '<li><button data-sec-go="' + s.id + '" class="' + (s.id === cur ? 'active' : '') + '"><span class="sn">' + s.id + '</span><span class="st">' + esc(s.t) + '</span></button></li>').join('') + '</ol>' +
      '<button class="btn sm ghost" data-all>' + ic('list', 'sm') + 'Ver todas las secciones</button></nav><div class="sec-stage">' +
      c.secciones.map((s) => {
        const ph = H.photosForSection(s.id), md = mods.filter((x) => x.sec === s.id), sg = secGuides(s);
        const imgs = ph.length ? '<div class="photo-grid big" data-gallery>' + ph.map((p) => H.photoSlot(p.c, { compact: true, reuse: p.sec !== s.id })).join('') + '</div>'
          : '<div class="photo-grid big one" data-gallery>' + H.photoSlot(related(s), { compact: true, reuse: true }) + '</div>';
        return '<section class="sec" id="s-' + s.id + '" data-sec="' + s.id + '"' + (s.id === cur ? '' : ' hidden') + '><div class="sec-head"><span class="n">' + s.id + '</span><h2>' + esc(s.t) + '</h2>' + bm(s.id) + '</div>' +
          '<div class="sec-grid"><ul class="plan-list">' + (s.items || []).map(li).join('') + '</ul>' + imgs + '</div>' +
          sg.map((g) => '<div class="sec-guide">' + guideCard(g) + '</div>').join('') +
          md.map((x) => { const t = modTitle(x.m); return '<div class="module-embed"><div class="row" style="justify-content:space-between"><b>' + ic(t[1], 'sm') + ' ' + esc(t[0]) + '</b>' + (t[2] ? '<a class="btn sm ghost" href="' + t[2] + '">Abrir en pantalla completa' + ic('arrowR', 'sm') + '</a>' : '') + '</div><div data-mod="' + esc(x.m) + '"></div></div>'; }).join('') + '</section>';
      }).join('') + '<nav class="sec-pager" aria-label="Secciones"></nav></div></div>' +
      '<details class="phase-mini"><summary>' + ic('info', 'sm') + 'Sobre el contenido de este capítulo</summary><p>Las etiquetas indican el origen de cada dato: [oficial] procede de la guía institucional v2.2.3 o de la documentación oficial de OBS Studio y de Manager; [ACP] es una recomendación institucional; [verificar] debe confirmarse en el sistema real; [opcional] es una función opcional. Las imágenes son las de la guía Word, sin modificaciones.</p></details></div>' +
      (guias.length ? '<div data-panel="guias" hidden><div class="icards">' + guias.map(guideCard).join('') + '</div></div>' : '') +
      (vids.length ? '<div data-panel="videos" hidden><p class="small muted">' + ic('info', 'sm') + ' Los enlaces requieren internet. Si la red no permite abrirlos, use «En el teléfono» y escanee el código QR.</p><div class="vgrid">' + vids.map(linkCard).join('') + '</div></div>' : '') +
      (fotosCap.length ? '<div data-panel="imagenes" hidden><div class="photo-grid big" data-gallery>' + fotosCap.map((p) => H.photoSlot(p.c, { compact: true })).join('') + '</div></div>' : '') +
      '<nav class="pager" aria-label="Capítulos">' + (prev ? '<a href="#/cap/' + prev.n + '"><small>' + ic('chevL', 'sm') + 'Anterior</small><b>' + prev.n + '. ' + esc(prev.titulo) + '</b></a>' : '<span class="empty"></span>') +
      (next ? '<a class="next" href="#/cap/' + next.n + '"><small>Siguiente' + ic('chevR', 'sm') + '</small><b>' + next.n + '. ' + esc(next.titulo) + '</b></a>' : '<span class="empty"></span>') + '</nav>');
    mountAll(main);
    let all = false;
    const ids = c.secciones.map((s) => s.id);
    function showSec(id, scroll) {
      cur = id;
      H.$$('.sec', main).forEach((s) => { s.hidden = !all && s.dataset.sec !== id; });
      H.$$('[data-sec-go]', main).forEach((b) => b.classList.toggle('active', !all && b.dataset.secGo === id));
      const k = ids.indexOf(id), pg = H.$('.sec-pager', main), P = c.secciones[k - 1], N = c.secciones[k + 1];
      pg.innerHTML = all ? '' : (P ? '<button class="btn" data-sec-go="' + P.id + '">' + ic('chevL', 'sm') + P.id + ' ' + esc(P.t) + '</button>' : '<span></span>') + (N ? '<button class="btn primary" data-sec-go="' + N.id + '">' + N.id + ' ' + esc(N.t) + ic('chevR', 'sm') + '</button>' : '<span></span>');
      const b = H.$('[data-all]', main); b.innerHTML = ic('list', 'sm') + (all ? 'Ver una sección a la vez' : 'Ver todas las secciones');
      if (scroll) { const st = H.$('.ch-tabs', main); if (st) st.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    }
    showSec(cur, false);
    main.addEventListener('click', (e) => {
      const g = e.target.closest('[data-sec-go]'); if (g) { all = false; showSec(g.dataset.secGo, true); H.setHash('#/cap/' + n + '/' + g.dataset.secGo); return; }
      if (e.target.closest('[data-all]')) { all = !all; showSec(cur, false); return; }
      const t = e.target.closest('[data-tab]');
      if (t) { H.$$('[data-tab]', main).forEach((x) => x.setAttribute('aria-selected', x === t)); H.$$('[data-panel]', main).forEach((p) => { p.hidden = p.dataset.panel !== t.dataset.tab; }); return; }
      const b = e.target.closest('[data-bm]'); if (!b) return;
      const on = H.toggleBookmark(b.dataset.bm);
      H.$$('[data-bm="' + b.dataset.bm + '"]', main).forEach((x) => {
        x.setAttribute('aria-pressed', on);
        if (x.classList.contains('btn')) x.innerHTML = ic(on ? 'bookmarkFill' : 'bookmark', 'sm') + (on ? 'Quitar marcador' : 'Marcar capítulo');
        else x.innerHTML = ic(on ? 'bookmarkFill' : 'bookmark', 'sm');
      });
    });
    setTimeout(() => { const d = document.documentElement; if (d.scrollHeight <= d.clientHeight + 40) H.markRead(n); }, 300);
  });

  /* =============================== ÍNDICE =============================== */
  H.route(/^\/indice$/, (main) => {
    let tag = '';
    const total = H.chapters.reduce((a, c) => a + c.secciones.length, 0);
    const TAGS = [['', 'Todos'], ['verificar', 'Por verificar'], ['opcional', 'Opcional'], ['oficial', 'Oficial'], ['ACP', 'Sugerencia ACP']];
    main.innerHTML = page(crumb([['Índice completo', null]]) + head(ic('list', 'sm') + 'Estructura', 'Índice completo del manual', H.parts.length + ' partes · ' + H.chapters.length + ' capítulos · ' + total + ' secciones. Las etiquetas muestran el origen de cada contenido.') +
      '<div class="row" style="justify-content:space-between;margin:14px 0"><div class="chip-row" id="tagF">' + TAGS.map((t) => '<button class="chip" data-tag="' + t[0] + '" aria-pressed="' + (t[0] === '') + '">' + t[1] + '</button>').join('') + '</div>' +
      '<div class="row"><button class="btn sm" data-open-all>' + ic('chevD', 'sm') + 'Expandir todo</button>' + H.docLink('01_Indice_Completo_Manual.html', ic('printer', 'sm') + 'Versión imprimible', 'btn sm ghost') + '</div></div><div id="idx"></div>');
    const box = H.$('#idx', main);
    function draw(openAll) {
      box.innerHTML = H.parts.map((p) => '<h2 style="margin-top:28px">Parte ' + p.id + ' · ' + esc(p.titulo) + '</h2>' + p.caps.map((n) => {
        const c = H.chapterByNum[n];
        const secs = c.secciones.map((s) => ({ s, items: (s.items || []).filter((it) => !tag || it.indexOf('[' + tag) >= 0) })).filter((x) => !tag || x.items.length);
        if (tag && !secs.length) return '';
        return '<details class="card flat idx-ch"' + (openAll || tag ? ' open' : '') + '><summary><span class="badge blue">' + n + '</span> <b>' + esc(c.titulo) + '</b> <span class="small muted">· ' + c.secciones.length + ' secciones</span></summary>' +
          '<div style="margin-top:10px">' + secs.map((x) => '<div style="margin:10px 0"><a href="#/cap/' + n + '/' + x.s.id + '"><b>' + x.s.id + ' ' + esc(x.s.t) + '</b></a><ul class="small" style="margin:4px 0 0">' + x.items.map((it) => '<li>' + H.tagBadges(it) + '</li>').join('') + '</ul></div>').join('') +
          '<a class="btn sm" href="#/cap/' + n + '">Abrir capítulo ' + ic('arrowR', 'sm') + '</a></div></details>';
      }).join('')).join('');
    }
    main.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tag]'); if (t) { tag = t.dataset.tag; H.$$('#tagF .chip', main).forEach((c) => c.setAttribute('aria-pressed', c === t)); draw(); return; }
      if (e.target.closest('[data-open-all]')) { const any = H.$$('details', box).some((d) => !d.open); H.$$('details', box).forEach((d) => { d.open = any; }); }
    });
    draw();
  });

  /* ========================= MÓDULOS A PANTALLA ========================= */
  const simple = (re, crumbT, eyebrow, title, lead, fn, wide) => H.route(re, (main, m) => {
    main.innerHTML = page(crumb([[crumbT, null]]) + head(eyebrow, title, lead) + '<div id="mod" style="margin-top:18px"></div>', wide);
    fn(H.$('#mod', main), H.params(), m);
  });
  simple(/^\/componentes$/, 'Visor de la interfaz', ic('target', 'sm') + 'Capítulos 8, 10, 12 y 14', 'Visor de la interfaz', 'Seleccione un punto sobre la captura o un nombre de la lista para ver la función de cada control de Manager, de OBS Studio y de TV Player, dónde está y qué problemas se relacionan con él.', (el, p) => W.componentes(el, p.c), true);
  simple(/^\/materiales$/, 'Tipos de contenido', ic('layers', 'sm') + 'Capítulos 11 y 13', 'Tipos de contenido', 'Formato, duración, ajustes y precauciones de cada tipo de escena: imagen, video, página web, calendario de cumpleaños y contador regresivo.', (el, p) => W.materiales(el, p.m), true);
  simple(/^\/defectos$/, 'Fallas de imagen y audio', ic('grid', 'sm') + 'Capítulo 16', 'Fallas de imagen, audio y servicio', H.defects.length + ' fallas frecuentes con sus causas posibles y su diagnóstico guiado. Filtre por categoría o impacto.', (el, p) => W.defectos(el, p.d), true);
  simple(/^\/comparador$/, 'Generador de direcciones', ic('hash', 'sm') + 'Capítulos 12, 14 y 15', 'Generador y validador de direcciones', 'Escriba sin errores la dirección de un canal para Manager, TV Player y VLC, valide una dirección escrita y estime el ancho de banda.', (el, p) => W.comparador(el, { c: p.c || '' }), true);
  simple(/^\/canales$/, 'Canales y ubicaciones', ic('route', 'sm') + 'Capítulo 15', 'Canales y ubicaciones', 'Direcciones multicast registradas y edificios con recepción, según la guía v2.2.3. Confirme las direcciones vigentes con Redes.', (el) => {
    el.innerHTML = '<div id="cTab"></div><div class="section-head"><h2>' + ic('home') + ' Ubicaciones de recepción</h2></div><div id="cUb"></div>';
    W.canales(H.$('#cTab', el)); W.ubicaciones(H.$('#cUb', el));
  }, true);
  simple(/^\/menu$/, 'Menús de Manager', ic('list', 'sm') + 'Capítulo 10', 'Menús de OBS Automation Manager', 'Qué contiene cada pantalla de la barra lateral de Manager 2.2.3.', (el) => W.menuManager(el), true);
  simple(/^\/diagnostico$/, 'Diagnóstico', ic('pulse', 'sm') + 'Capítulo 16', '¿Qué está fallando?', 'Busque por síntoma, revise la galería de fallas o valide una dirección udp://. Cada caso guía con preguntas de sí/no y termina en una acción, un resultado o el área a la que debe escalar.', (el, p) => W.diagnosticoHome(el, p.q), true);
  simple(/^\/fotos$/, 'Imágenes del manual', ic('camera', 'sm') + 'Fase 1 · Planificación', 'Imágenes del manual', 'Lista maestra de las imágenes que ilustran el manual: las ' + H.photos.filter((p) => p.word).length + ' de la guía Word v2.2.3 y las pendientes. Indica dónde está cada archivo, de qué figura proviene y en qué capítulos se usa. Marque cada una como revisada al aprobarla.', (el, p) => W.fotos(el, { d: p.d || '' }), true);
  simple(/^\/verificar$/, 'Datos por verificar', ic('clipboard', 'sm') + 'Fase 1 · Planificación', 'Datos técnicos por confirmar', 'Datos que deben confirmarse en el sistema real o con el área responsable, incluidas las discrepancias encontradas en la guía Word. Anote el valor observado.', (el) => W.verificar(el), true);

  H.route(/^\/diagnostico\/([\w-]+)$/, (main, m) => {
    const T = H.diagTrees.find((t) => t.id === m[1]);
    main.innerHTML = page(crumb([['Diagnóstico', '#/diagnostico'], [T ? T.titulo : m[1], null]]) + head(ic('pulse', 'sm') + 'Asistente de diagnóstico', T ? T.titulo : 'Caso no encontrado', T ? 'Síntomas: ' + esc(T.sintomas.join(' · ')) : '') +
      (T && T.foto ? '<div class="grid c2" style="margin-top:14px;align-items:start"><div data-gallery>' + H.photoSlot(T.foto, { compact: true }) + '</div><div>' : '<div><div>') +
      '<div class="callout warning"><div class="ico">' + ic('alert', 'sm') + '</div><div><b class="sig">ADVERTENCIA</b><p>No cambie la configuración de red, no desactive el antivirus ni el firewall y no abra tomas eléctricas ni equipos. Si el asistente indica escalar, comuníquese con el área responsable (Redes, Telecomunicaciones o el responsable del sistema).</p></div></div></div></div><div id="mod"></div>');
    W.diagnostico(H.$('#mod', main), m[1]);
  });

  /* ========================= GUÍA PASO A PASO ========================= */
  H.route(/^\/(?:tutorial|guia)\/([\w-]+)$/, (main, m) => {
    const G = H.guide(m[1]), cap = G ? parseInt(G.cap, 10) : 0, ch = H.chapterByNum[cap];
    main.innerHTML = page(crumb([['Guías paso a paso', '#/guias']].concat(ch ? [['Cap. ' + cap + ' · ' + ch.titulo, '#/cap/' + cap]] : []).concat([[G ? G.t : 'Guía', null]])) +
      head(ic('graduation', 'sm') + (G && G.oficial ? 'Procedimiento de la guía institucional' : 'Tutorial del manual'), G ? G.t : 'Guía no encontrada', '') +
      '<div id="mod" style="margin-top:14px"></div>', true);
    if (G) W.tutorial(H.$('#mod', main), m[1]);
    else H.$('#mod', main).innerHTML = '<div class="empty-state">' + ic('help') + '<p>No existe la guía «' + esc(m[1]) + '». <a href="#/guias">Ver todas las guías</a></p></div>';
  });

  /* ============================ TODAS LAS GUÍAS ============================ */
  H.route(/^\/guias$/, (main) => {
    const all = H.allGuides();
    const capsUsed = Array.from(new Set(all.map((g) => parseInt(g.cap, 10)))).filter((n) => H.chapterByNum[n]).sort((a, b) => a - b);
    const GRUPOS = [['', 'Todas'], ['servicio', 'Poner en servicio', [3, 4, 5, 6, 7, 8, 9]], ['operar', 'Operar contenido', [10, 11, 12, 13, 17]], ['recibir', 'Recibir en las cajillas', [14, 15]], ['resolver', 'Resolver problemas', [16]]].filter((g) => !g[2] || all.some((x) => g[2].indexOf(parseInt(x.cap, 10)) >= 0));
    const p = H.params(); let grupo = p.g || '', q = p.q || '', solo = '';
    main.innerHTML = page(crumb([['Guías paso a paso', null]]) + head(ic('graduation', 'sm') + 'Aprender haciendo', 'Guías paso a paso', all.filter((g) => g.oficial).length + ' procedimientos de la guía institucional v2.2.3 y ' + all.filter((g) => !g.oficial).length + ' tutoriales del manual. Cada paso tiene su captura, los avisos que correspondan y se puede seguir en «Modo taller» junto al equipo.') +
      '<div class="filters"><div class="segmented sm" role="tablist">' + GRUPOS.map((g) => '<button role="tab" data-g="' + g[0] + '" aria-selected="' + (g[0] === grupo) + '">' + esc(g[1]) + '</button>').join('') + '</div>' +
      '<div class="row"><label class="field-inline">' + ic('search', 'sm') + '<input type="search" id="gq" placeholder="Filtrar guías…" value="' + esc(q) + '" aria-label="Filtrar guías"></label>' +
      '<select id="gs" aria-label="Origen"><option value="">Guía institucional y tutoriales</option><option value="of">Solo guía institucional</option><option value="tu">Solo tutoriales</option></select></div></div>' +
      '<div id="glist"></div>', true);
    const box = H.$('#glist', main);
    function draw() {
      const nq = H.norm(q.trim()), gr = GRUPOS.find((g) => g[0] === grupo);
      const list = all.filter((g) => (!gr || !gr[2] || gr[2].indexOf(parseInt(g.cap, 10)) >= 0) && (!solo || (solo === 'of') === g.oficial) &&
        (!nq || H.norm(g.t + ' ' + (g.intro || '') + ' ' + g.pasos.map((s) => s.t).join(' ')).indexOf(nq) >= 0));
      if (!list.length) { box.innerHTML = '<div class="empty-state">' + ic('search') + '<p>Ninguna guía coincide. <a href="#/asistente?q=' + encodeURIComponent(q) + '">Preguntar al asistente</a></p></div>'; return; }
      box.innerHTML = capsUsed.map((n) => {
        const gs = list.filter((g) => parseInt(g.cap, 10) === n); if (!gs.length) return '';
        return '<div class="section-head"><h2><span class="badge blue">' + n + '</span> ' + esc(H.chapterByNum[n].titulo) + '</h2></div><div class="icards">' + gs.map(H.guideCard).join('') + '</div>';
      }).join('');
    }
    main.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (!b) return; grupo = b.dataset.g; H.$$('[data-g]', main).forEach((x) => x.setAttribute('aria-selected', x === b)); draw(); });
    H.$('#gq', main).addEventListener('input', (e) => { q = e.target.value; draw(); });
    H.$('#gs', main).addEventListener('change', (e) => { solo = e.target.value; draw(); });
    draw();
  });

  /* ============================ ENLACES OFICIALES ============================ */
  H.route(/^\/(?:videos|enlaces)$/, (main) => {
    const V = H.enlaces || [], p = H.params();
    const grupos = [['Descargas y documentación', (v) => v.tipo === 'Descarga' || v.tipo === 'Documentación', 'download'], ['Repositorio de OBS Automation Manager', (v) => v.tipo === 'Repositorio', 'folder'], ['Mapas de las ubicaciones', (v) => v.tipo === 'Mapa', 'route']];
    main.innerHTML = page(crumb([['Enlaces oficiales', null]]) + head(ic('link', 'sm') + 'Fuentes', 'Enlaces oficiales y mapas', V.length + ' enlaces citados en la guía v2.2.3: descargas oficiales, el repositorio de Manager y los mapas de las ubicaciones de recepción.') +
      '<div class="callout info"><div class="ico">' + ic('info', 'sm') + '</div><div><p><b>Los enlaces necesitan internet.</b> El resto del manual funciona sin conexión. Descargue los instaladores solo desde estos sitios oficiales y en un equipo autorizado; si la red institucional no permite abrir un enlace, pulse «En el teléfono» y escanee el código QR.</p>' +
      (H.DOCS_ROOT ? '<p class="small">' + H.docLink('08_Tarjetas_QR_Enlaces.html', ic('printer', 'sm') + ' Tarjetas QR imprimibles') + '</p>' : '') + '</div></div>' +
      grupos.map((g) => { const l = V.filter(g[1]); return l.length ? '<div class="section-head"><h2>' + ic(g[2]) + ' ' + esc(g[0]) + '</h2></div><div class="vgrid">' + l.map(linkCard).join('') + '</div>' : ''; }).join(''), true);
    if (p.v) { const el = H.$('#v-' + CSS.escape(p.v), main); if (el) { el.classList.add('flash'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 60); } }
  });

  /* =============================== ASISTENTE =============================== */
  H.route(/^\/asistente$/, (main) => {
    main.innerHTML = page(crumb([['Asistente', null]]) + head(ic('sparkle', 'sm') + 'Buscar con sus palabras', 'Asistente del manual', 'Describa lo que necesita o lo que está fallando, aunque lo escriba con errores. El asistente busca en todo el manual y le recomienda guías, capítulos y diagnósticos. Funciona sin internet.') +
      '<div id="chat" style="margin-top:16px"></div>', true);
    W.asistente(H.$('#chat', main), { q: H.params().q || '' });
  });

  H.route(/^\/mantenimiento$/, (main) => {
    main.innerHTML = page(crumb([['Operación y registro', null]]) + head(ic('calendar', 'sm') + 'Capítulo 17', 'Operación del servicio y registro', 'Rutinas diarias, semanales, mensuales y por evento para mantener los canales al aire. Las rutinas de la guía se distinguen de las sugerencias institucionales. El historial se guarda solo en este navegador: exporte respaldos periódicos.') +
      '<div class="legend" style="margin:14px 0"><span><span class="status-dot st-green"></span>Al día</span><span><span class="status-dot st-yellow"></span>Próximo (menos del 15 % del intervalo)</span><span><span class="status-dot st-red"></span>Vencido</span><span><span class="status-dot st-gray"></span>Sin registro inicial o frecuencia por confirmar</span></div>' +
      '<div id="mod"></div><div class="section-head"><h2>Checklists de operación</h2></div><div class="grid c2"><div class="card" id="ck1"></div><div class="card" id="ck2"></div><div class="card" id="ck3"></div><div class="card" id="ck4"></div></div>', true);
    W.mantenimiento(H.$('#mod', main), H.params().a);
    W.checklist(H.$('#ck1', main), 'inicio-jornada'); W.checklist(H.$('#ck2', main), 'antes-publicar'); W.checklist(H.$('#ck3', main), 'nueva-cajilla'); W.checklist(H.$('#ck4', main), 'despues-cambios');
  });

  /* ============================= MARCADORES ============================= */
  H.route(/^\/marcadores$/, (main) => {
    function draw() {
      const b = H.store.get('marcadores', []);
      main.innerHTML = page(crumb([['Marcadores', null]]) + head(ic('bookmark', 'sm') + 'Personal', 'Marcadores', 'Capítulos y secciones guardados en este navegador.') +
        (b.length ? '<div style="display:grid;gap:8px;margin-top:16px">' + b.map((x) => { const n = parseInt(x.id, 10); return '<div class="card flat row" style="justify-content:space-between"><a href="#/cap/' + n + (x.id.indexOf('.') > 0 ? '/' + x.id : '') + '"><b>' + esc(H.sectionTitle(x.id)) + '</b></a><span class="row"><span class="small muted">' + esc(x.fecha) + '</span><button class="icon-btn" data-rm="' + esc(x.id) + '" aria-label="Quitar marcador">' + ic('trash', 'sm') + '</button></span></div>'; }).join('') + '</div>'
          : '<div class="empty-state">' + ic('bookmark') + '<p>Aún no hay marcadores. Use el icono ' + ic('bookmark', 'sm') + ' junto a cada sección.</p></div>'));
    }
    main.addEventListener('click', (e) => { const r = e.target.closest('[data-rm]'); if (r) { H.toggleBookmark(r.dataset.rm); draw(); } });
    draw();
  });

  /* =============================== ACERCA =============================== */
  H.route(/^\/acerca$/, (main) => {
    const docs = [['01_Indice_Completo_Manual.html', 'Índice completo del manual'], ['02_Bocetos_Interfaz.html', 'Bocetos de la interfaz'], ['03_Lista_Maestra_Imagenes.html', 'Lista maestra de imágenes (fichas)'], ['04_Checklist_Imprimible_Imagenes.html', 'Checklist imprimible de imágenes'], ['05_Guia_Imagenes_y_Fuentes.html', 'Guía de imágenes y fuentes'], ['06_Datos_Tecnicos_Por_Verificar.html', 'Datos técnicos por verificar'], ['07_Investigacion_Tecnica_Fuentes.md', 'Investigación técnica y fuentes'], ['08_Tarjetas_QR_Enlaces.html', 'Tarjetas QR de los enlaces oficiales'], ['09_Revision_Guias_Paso_a_Paso.html', 'Revisión de las guías paso a paso'], ['10_Revision_Guia_Word.html', 'Revisión de la guía Word']];
    main.innerHTML = page(crumb([['Acerca del prototipo', null]]) + head(ic('info', 'sm') + 'Fase 1 · v0.2', 'Acerca del prototipo', 'Manual interactivo local: HTML, CSS y JavaScript sin servicios externos obligatorios. Funciona sin conexión abriendo index.html.') +
      '<div class="grid c2" style="margin-top:18px"><div class="card"><h3>' + ic('check', 'sm') + ' Qué funciona en este prototipo</h3><ul class="small"><li>' + H.chapters.length + ' capítulos en ' + H.parts.length + ' partes, con una sección a la vez, pestañas de guías, enlaces e imágenes, y anterior/siguiente.</li><li>' + Object.keys(H.guias || {}).length + ' procedimientos de la guía institucional v2.2.3 y ' + Object.keys(H.tutorials || {}).length + ' tutoriales, con captura en cada paso, avisos, progreso guardado, lectura en voz alta y «Modo taller».</li><li>Asistente que entiende errores de escritura y frases coloquiales; dictado por voz opcional (con aviso previo).</li><li>Visor de la interfaz de Manager, OBS Studio y TV Player con puntos sobre las capturas.</li><li>Generador y validador de direcciones udp:// para Manager, TV Player y VLC, con tabla de canales y ubicaciones.</li><li>Diagnóstico por síntomas (' + H.diagTrees.length + ' casos) y galería de fallas con sus causas.</li><li>Rutinas de operación con estados, checklists y registro exportable en CSV/JSON.</li><li>' + (H.enlaces || []).length + ' enlaces oficiales y mapas con código QR; ' + H.photos.length + ' imágenes en la lista maestra.</li><li>Búsqueda global (Ctrl + K o «/»), marcadores, progreso de lectura y tema claro/oscuro.</li></ul></div>' +
      '<div class="card"><h3>' + ic('lock', 'sm') + ' Privacidad y límites</h3><ul class="small"><li>No se conecta con OBS Studio, con Manager ni con las cajillas, ni envía comandos.</li><li>No incluye la clave de configuración de la cajilla ni otras contraseñas.</li><li>' + (H.PUBLICO ? 'En esta copia publicada se cubrieron los nombres, cuentas, correos y códigos del personal que aparecían en las capturas.' : 'Algunas capturas de la guía muestran nombres o usuarios del personal: difumínelos antes de distribuir el manual fuera de la División.') + '</li><li>No requiere cuentas. Solo los enlaces externos y el dictado por voz opcional usan internet.</li><li>Los datos (historial, marcadores, verificaciones) se guardan solo en este navegador. Si se borran los datos del navegador, se pierden: exporte respaldos.</li></ul>' +
      '<div class="row" style="margin-top:12px"><button class="btn sm" data-exp>' + ic('download', 'sm') + 'Exportar todos los datos locales</button><label class="btn sm">' + ic('upload', 'sm') + 'Importar<input type="file" accept=".json,application/json" data-imp hidden></label><button class="btn sm ghost" data-reset>' + ic('trash', 'sm') + 'Borrar datos locales</button></div></div></div>' +
      '<div class="section-head"><h2>' + (H.DOCS_ROOT ? 'Documentos de la Fase 1' : 'Guía institucional mejorada') + '</h2></div><div class="grid c3">' + (H.DOCS_ROOT ? docs.map((d) => '<a class="card link" href="' + H.DOCS_ROOT + d[0] + '" target="_blank" rel="noopener"><div class="eyebrow">' + ic('file', 'sm') + 'Documento</div><b>' + esc(d[1]) + '</b><p class="small muted mono" style="word-break:break-all">' + d[0] + '</p></a>').join('') : '') +
      [[H.GUIA_PDF, 'PDF', 'Guía mejorada (PDF)'], [H.GUIA_WORD, 'Word', 'Guía mejorada (Word)']].filter((g) => g[0]).map((g) => '<a class="card link" href="' + g[0] + '" target="_blank" rel="noopener"><div class="eyebrow">' + ic('file', 'sm') + g[1] + '</div><b>' + g[2] + '</b><p class="small muted mono" style="word-break:break-all">' + esc(g[0].split('/').pop()) + '</p></a>').join('') + '</div>' +
      (H.PUBLICO ? '' : '<div class="section-head"><h2>Flujo de trabajo de las imágenes</h2></div><ol class="small"><li>Las imágenes de la guía Word están en <span class="mono">OBS_MANUAL/&lt;carpeta&gt;/</span> con su nombre exacto (se extraen con <span class="mono">_herramientas/extraer_imagenes.js</span>).</li><li>Revise las dudas de cada guía en «Revisión de las guías paso a paso» antes de usarla en el equipo.</li><li>Revise cada imagen en «Imágenes del manual» o con la checklist imprimible y márquela como revisada.</li><li>Para sustituir una captura, guárdela con el mismo nombre de archivo (vea la guía de imágenes).</li><li>Complete «Datos por verificar» con los valores observados en el sistema.</li><li>Con la revisión y los datos completos se inicia la Fase 2 (fotografías en sitio y capturas faltantes).</li></ol>'));
    const KEYS = ['mantRegistros', 'marcadores', 'leidos', 'fotosTomadas', 'verif', 'hotspots', 'tema', 'gruposCerrados', 'ultimo'];
    const allKeys = () => { const ks = KEYS.slice(); try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('obsm.') === 0 && ks.indexOf(k.slice(5)) < 0) ks.push(k.slice(5)); } } catch (e) { /* sin acceso */ } return ks; };
    main.addEventListener('click', (e) => {
      if (e.target.closest('[data-exp]')) { const o = {}; allKeys().forEach((k) => { const v = H.store.get(k, undefined); if (v !== undefined) o[k] = v; }); H.download('datos_manual_OBS_' + H.today() + '.json', JSON.stringify({ app: 'manual-obs', tipo: 'completo', exportado: new Date().toISOString(), datos: o }, null, 2), 'application/json'); }
      if (e.target.closest('[data-reset]') && confirm('¿Borrar todos los datos guardados por el manual en este navegador (historial, marcadores, verificaciones, imágenes revisadas)? Exporte antes un respaldo.')) {
        allKeys().forEach((k) => { try { localStorage.removeItem('obsm.' + k); } catch (er) { /* sin acceso */ } });
        H.toast('Datos locales borrados'); setTimeout(() => location.reload(), 600);
      }
    });
    main.addEventListener('change', (e) => {
      if (!e.target.matches('[data-imp]')) return; const f = e.target.files[0]; if (!f) return;
      const rd = new FileReader(); rd.onload = () => {
        try { const d = JSON.parse(rd.result); if (!d || d.app !== 'manual-obs' || !d.datos) throw new Error('No es un respaldo completo del manual (use «Importar JSON» del módulo de operación para respaldos de historial).'); if (!confirm('Esto reemplazará los datos locales actuales por los del archivo. ¿Continuar?')) return; Object.keys(d.datos).forEach((k) => H.store.set(k, d.datos[k])); H.toast('Datos importados'); setTimeout(() => location.reload(), 600); }
        catch (er) { alert('No se pudo importar: ' + er.message); }
      }; rd.readAsText(f);
    });
  });
})();

