/* =====================================================================
   Widgets interactivos del manual. Cada widget recibe un contenedor
   (elemento DOM) y lo llena y enlaza. Persistencia solo en el navegador.
   ===================================================================== */
(function () {
  'use strict';
  const H = window.OBSM, esc = H.esc, ic = H.icon;
  const W = H.W = {};
  const tagBadges = (s) => esc(s)
    .replace(/\[verificar ([^\]]+)\]/g, '<span class="badge amber">Por verificar: $1</span>')
    .replace(/\[(oficial|verificar|opcional|ACP)\]/g, (m, t) => ({ oficial: '<span class="badge green">Oficial</span>', verificar: '<span class="badge amber">Por verificar</span>', opcional: '<span class="badge outline">Opcional</span>', ACP: '<span class="badge blue">Sugerencia ACP</span>' }[t]));
  H.tagBadges = tagBadges;
  const phaseNote = (txt) => '<div class="callout phase"><div class="ico">' + ic('info', 'sm') + '</div><div><b class="sig" style="background:var(--surface-3);color:var(--text-2)">FASE 2</b><p>' + txt + '</p></div></div>';
  H.phaseNote = phaseNote;
  const secLink = (s) => '#/cap/' + parseInt(s, 10) + '/' + s;

  /* ---------- Copiar al portapapeles (con alternativa sin permisos) ---------- */
  H.copy = function (txt) {
    const ok = () => H.toast('Copiado: ' + txt);
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(txt).then(ok, () => fallback()); } else fallback();
    function fallback() { const t = document.createElement('textarea'); t.value = txt; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { H.toast('No se pudo copiar; selecciónelo a mano'); } t.remove(); }
  };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-copy]'); if (b) { e.preventDefault(); H.copy(b.dataset.copy); } });

  /* ---------- Validación de direcciones udp:// ---------- */
  H.validarURI = function (raw) {
    const s = String(raw || '').trim();
    const r = { ok: false, msgs: [], canal: null };
    if (!s) { r.msgs.push(['amber', 'Escriba una dirección, por ejemplo udp://230.2.1.36:8000']); return r; }
    if (/\s/.test(s)) r.msgs.push(['red', 'Contiene espacios: la cajilla no la aceptará.']);
    const m = s.replace(/\s/g, '').match(/^(udp):\/\/(@?)((\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3}))?:(\d{1,5})(\?.*)?$/i);
    if (!m) { r.msgs.push(['red', 'Formato no reconocido. Use udp://IP:PUERTO (cajilla y Manager) o udp://@IP:PUERTO (VLC).']); return r; }
    if (m[1] !== 'udp') r.msgs.push(['amber', 'Escriba «udp» en minúsculas.']);
    const ip = m[3], oct = ip ? [m[4], m[5], m[6], m[7]].map(Number) : null, port = +m[8];
    if (oct && oct.some((o) => o > 255)) r.msgs.push(['red', 'La IP tiene un número mayor que 255.']);
    if (!port || port > 65535) r.msgs.push(['red', 'El puerto debe estar entre 1 y 65535.']);
    if (!ip && !m[2]) r.msgs.push(['red', 'Falta la IP.']);
    if (m[2]) r.msgs.push(['blue', 'Formato de VLC (con @). En TV Player y en Manager se escribe sin @.']);
    if (oct && !(oct[0] >= 224 && oct[0] <= 239)) r.msgs.push(['amber', 'No es una dirección multicast (224.0.0.0 a 239.255.255.255): solo sirve para una salida unicast hacia un receptor.']);
    if (m[9]) r.msgs.push(['blue', 'Incluye parámetros (' + m[9] + '): úselos en la URL de salida de OBS o Manager, no en la URI de la cajilla.']);
    if (ip) { r.canal = (H.canales || []).find((c) => c.dir === ip + ':' + port) || null; r.ip = ip; r.port = port; }
    if (r.canal) r.msgs.push(['green', 'Coincide con el canal ' + r.canal.canal + (r.canal.nota ? ' (' + r.canal.nota + ')' : '') + ' de la tabla oficial.' + (r.canal.estado !== 'Registrado' ? ' Estado: ' + r.canal.estado + '.' : '')]);
    else if (ip) r.msgs.push(['amber', 'No coincide con ninguna dirección de la tabla del capítulo 15. Confírmela con Redes.']);
    r.ok = !r.msgs.some((x) => x[0] === 'red');
    return r;
  };
  const validacionHTML = (r) => r.msgs.map((x) => '<div class="row" style="gap:6px;margin:4px 0;align-items:flex-start"><span class="badge ' + x[0] + '">' + ({ red: 'Error', amber: 'Revisar', green: 'Correcto', blue: 'Nota' }[x[0]]) + '</span><span class="small">' + esc(x[1]) + '</span></div>').join('');

  /* ================= Visor de la interfaz ================= */
  W.componentes = function (el, sel) {
    const saved = () => H.store.get('hotspots', {});
    let view = H.componentViews[0].id, comp = null, editing = false;
    if (sel) { const c = H.components.find((x) => x.id === sel); if (c) { view = c.vista; comp = c.id; } }
    function pos(c) { const s = saved()[c.id]; return s ? s : { x: c.x, y: c.y }; }
    function draw() {
      const v = H.componentViews.find((x) => x.id === view);
      const list = H.components.filter((c) => c.vista === view);
      if (!comp || !list.some((c) => c.id === comp)) comp = list[0] && list[0].id;
      const c = H.components.find((x) => x.id === comp);
      el.innerHTML =
        '<div class="row" style="justify-content:space-between;margin-bottom:12px"><div class="view-tabs" role="tablist">' +
        H.componentViews.map((x) => '<button class="chip" role="tab" data-view="' + x.id + '" aria-pressed="' + (x.id === view) + '">' + esc(x.t) + '</button>').join('') +
        '</div><div class="row"><button class="btn sm ' + (editing ? 'primary' : '') + '" data-edit>' + ic('edit', 'sm') + (editing ? 'Terminar edición' : 'Editar puntos') + '</button>' +
        (editing ? '<button class="btn sm" data-export>' + ic('download', 'sm') + 'Exportar coordenadas</button><button class="btn sm ghost" data-reset>Restablecer</button>' : '') + '</div></div>' +
        (editing ? '<div class="callout caution"><div class="ico">' + ic('target', 'sm') + '</div><div><b class="sig">MODO EDICIÓN</b><p>Seleccione un control de la lista y haga clic sobre la imagen para ubicar su punto. Las coordenadas se guardan en este navegador y pueden exportarse.</p></div></div>' : '') +
        '<div class="viewer"><div><div class="viewer-stage fit' + (editing ? ' editing' : '') + '" style="--ar:' + esc(v.ar || '4 / 3') + '">' + H.photoSlot(v.foto, { noCaption: true, noOpen: true }) +
        list.map((x, i) => { const p = pos(x); return '<button class="hotspot' + (x.id === comp ? ' active' : '') + '" style="left:' + p.x + '%;top:' + p.y + '%" data-comp="' + x.id + '" aria-label="' + esc(x.nombre) + '" title="' + esc(x.nombre) + '">' + (i + 1) + '</button>'; }).join('') +
        '</div><p class="small muted" style="margin-top:8px">' + ic('info', 'sm') + ' Puntos ubicados sobre las capturas de la guía v2.2.3. Si la interfaz cambia, ajústelos con «Editar puntos».</p>' +
        '<ul class="comp-list">' + list.map((x, i) => '<li><button data-comp="' + x.id + '" class="' + (x.id === comp ? 'active' : '') + '"><span class="n">' + (i + 1) + '</span>' + esc(x.nombre) + '</button></li>').join('') + '</ul></div>' +
        '<div class="card comp-panel" aria-live="polite">' + (c ? panel(c) : '') + '</div></div>';
    }
    function panel(c) {
      return '<div class="eyebrow">' + ic('target', 'sm') + 'Control</div><h3>' + esc(c.nombre) + '</h3><p class="small muted" style="margin-top:-4px">' + esc(c.en) + '</p>' +
        (c.foto !== H.componentViews.find((x) => x.id === c.vista).foto ? H.photoSlot(c.foto, { compact: true }) : '') +
        '<dl><dt>Función</dt><dd>' + esc(c.funcion) + '</dd><dt>Ubicación</dt><dd>' + tagBadges(c.ubicacion) + '</dd><dt>Revisión</dt><dd>' + tagBadges(c.mantenimiento) + '</dd>' +
        (c.problemas.length ? '<dt>Problemas relacionados</dt><dd>' + c.problemas.map((p) => '<a href="#/diagnostico?q=' + encodeURIComponent(p) + '" class="badge" style="margin:0 4px 4px 0">' + esc(p) + '</a>').join('') + '</dd>' : '') + '</dl>' +
        '<a class="btn sm" href="' + secLink(c.cap) + '">' + ic('book', 'sm') + 'Ver sección ' + c.cap + '</a>';
    }
    el.addEventListener('click', (e) => {
      const t = e.target;
      const vb = t.closest('[data-view]'); if (vb) { view = vb.dataset.view; comp = null; draw(); return; }
      const cb = t.closest('[data-comp]'); if (cb) { comp = cb.dataset.comp; draw(); return; }
      if (t.closest('[data-edit]')) { editing = !editing; draw(); return; }
      if (t.closest('[data-export]')) { H.download('coordenadas_interfaz_OBS.json', JSON.stringify(saved(), null, 2), 'application/json'); return; }
      if (t.closest('[data-reset]')) { if (confirm('¿Restablecer todas las coordenadas a los valores originales?')) { H.store.set('hotspots', {}); draw(); } return; }
      const stage = t.closest('.viewer-stage');
      if (stage && editing && comp) {
        const r = stage.getBoundingClientRect();
        const x = Math.round(((e.clientX - r.left) / r.width) * 1000) / 10, y = Math.round(((e.clientY - r.top) / r.height) * 1000) / 10;
        const s = saved(); s[comp] = { x, y }; H.store.set('hotspots', s); draw();
      }
    });
    draw();
  };

  /* ================= Tipos de contenido ================= */
  W.materiales = function (el, sel) {
    let cur = sel || H.materials[0].id;
    const dif = (n) => '<span class="sev s' + n + '"><i></i><i></i><i></i></span> ' + ['', 'Baja', 'Media', 'Alta'][n];
    function draw() {
      const m = H.materials.find((x) => x.id === cur) || H.materials[0];
      const guias = H.allGuides().filter((g) => g.sec === m.cap || (g.pasos || []).some((p) => p.foto === m.foto)).slice(0, 3);
      el.innerHTML = '<div class="mat-layout"><div class="mat-list" role="listbox" aria-label="Tipos de contenido">' +
        H.materials.map((x) => '<button role="option" aria-selected="' + (x.id === cur) + '" class="' + (x.id === cur ? 'active' : '') + '" data-mat="' + x.id + '"><span class="mat-swatch" style="background:' + x.color + '"></span>' + esc(x.nombre) + '</button>').join('') +
        '</div><div class="card"><div class="row" style="justify-content:space-between"><div><div class="eyebrow">' + ic(m.icon || 'layers', 'sm') + esc(m.familia) + '</div><h2 style="margin:0">' + esc(m.nombre) + '</h2></div><div class="small">Dificultad: ' + dif(m.dificultad) + '</div></div>' +
        '<div class="grid c2" style="margin-top:14px;align-items:start"><dl class="kv">' +
        [['Tipo de escena', esc(m.tipo)], ['Formato', tagBadges(m.formato)], ['Duración', tagBadges(m.duracion)], ['Ajustes', tagBadges(m.ajustes)], ['Origen del contenido', tagBadges(m.ruta)], ['Usos', esc(m.usos)], ['Precauciones', tagBadges(m.precauciones)]]
          .map((kv) => '<div><dt>' + kv[0] + '</dt><dd>' + kv[1] + '</dd></div>').join('') + '</dl><div data-gallery>' + H.photoSlot(m.foto, { compact: true }) + '</div></div>' +
        '<div class="row" style="margin-top:14px"><a class="btn sm" href="' + secLink(m.cap) + '">' + ic('book', 'sm') + 'Sección ' + m.cap + '</a>' + guias.map((g) => '<a class="btn sm primary" href="#/guia/' + g.id + '">' + ic('graduation', 'sm') + esc(g.t) + '</a>').join('') + '</div></div></div>';
    }
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-mat]'); if (b) { cur = b.dataset.mat; draw(); } });
    draw();
  };

  /* ================= Galería de fallas de imagen, audio y servicio ================= */
  W.defectos = function (el, sel) {
    let cat = '', sev = 0;
    function draw() {
      const list = H.defects.filter((d) => (!cat || d.cat === cat) && (!sev || d.sev === sev));
      el.innerHTML = '<div class="row" style="margin-bottom:10px"><div class="chip-row"><button class="chip" data-cat="" aria-pressed="' + !cat + '">Todas</button>' +
        H.defectCats.map((c) => '<button class="chip" data-cat="' + esc(c) + '" aria-pressed="' + (cat === c) + '">' + esc(c) + '</button>').join('') + '</div></div>' +
        '<div class="chip-row" style="margin-bottom:16px"><span class="small muted" style="align-self:center">Impacto:</span>' + [0, 1, 2, 3].map((s) => '<button class="chip" data-sev="' + s + '" aria-pressed="' + (sev === s) + '">' + (s ? '<span class="sev s' + s + '"><i></i><i></i><i></i></span> ' + ['', 'Bajo', 'Medio', 'Alto'][s] : 'Todos') + '</button>').join('') + '</div>' +
        '<div class="grid c3">' + list.map((d) => '<button class="card link defect-card" data-def="' + d.id + '">' + H.photoSlot(d.foto, { noCaption: true, compact: true, noOpen: true }) +
          '<div class="body"><div class="row" style="justify-content:space-between"><b>' + esc(d.t) + '</b><span class="sev s' + d.sev + '" title="Impacto"><i></i><i></i><i></i></span></div><p>' + esc(d.desc) + '</p><span class="badge" style="align-self:flex-start">' + esc(d.cat) + '</span></div></button>').join('') + '</div>' +
        (list.length ? '' : '<div class="empty-state">' + ic('filter') + '<p>No hay fallas con estos filtros.</p></div>') +
        '<p class="small muted" style="margin-top:12px">' + ic('info', 'sm') + ' Las imágenes son capturas relacionadas de la guía v2.2.3. Las referencias visuales de cada falla (pantalla negra, pixelado…) se agregarán cuando ocurran en la operación normal; no se provocan fallas para fotografiarlas.</p>';
    }
    function open(id) {
      const d = H.defects.find((x) => x.id === id); if (!d) return;
      const T = d.diag && H.diagTrees.find((t) => t.id === d.diag);
      H.modal({
        title: d.t, size: 'lg',
        body: '<div class="grid c2" style="align-items:start">' + H.photoSlot(d.foto) + '<div><div class="row" style="margin-bottom:10px"><span class="badge">' + esc(d.cat) + '</span><span class="badge ' + ['', 'green', 'amber', 'red'][d.sev] + '">Impacto ' + ['', 'bajo', 'medio', 'alto'][d.sev] + '</span><span class="badge outline">Borrador</span></div>' +
          '<p>' + esc(d.desc) + '</p><h4>Causas posibles</h4><ul class="small">' + d.causas.map((c) => '<li>' + esc(c) + '</li>').join('') + '</ul>' +
          (T ? '<a class="btn primary" href="#/diagnostico/' + T.id + '" data-close>' + ic('pulse', 'sm') + 'Diagnóstico guiado: ' + esc(T.titulo) + '</a>' : '<p class="small muted">El diagnóstico guiado de esta falla se desarrollará en la Fase 2.</p>') + '</div></div>'
      });
    }
    el.addEventListener('click', (e) => {
      const c = e.target.closest('[data-cat]'); if (c) { cat = c.dataset.cat; draw(); return; }
      const s = e.target.closest('[data-sev]'); if (s) { sev = +s.dataset.sev; draw(); return; }
      const d = e.target.closest('[data-def]'); if (d) open(d.dataset.def);
    });
    draw(); if (sel) open(sel);
  };

  /* ================= Generador y validador de direcciones ================= */
  W.comparador = function (el, init) {
    const st = Object.assign({ canal: (H.canales[0] || {}).dir || '', ip: '', port: '8000', modo: 'multicast', pkt: false, val: '', vb: 2500, ab: 192, n: 1 }, init || {});
    if (init && init.c) st.canal = init.c;
    function cur() {
      if (st.canal) { const [ip, port] = st.canal.split(':'); return { ip, port }; }
      return { ip: st.ip.trim(), port: String(st.port).trim() };
    }
    const box = (t, v, nota) => '<div class="card flat" style="padding:12px 14px"><div class="small muted">' + t + '</div><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:nowrap"><code class="mono" style="font-size:1rem;word-break:break-all">' + esc(v) + '</code><button class="btn sm" data-copy="' + esc(v) + '" title="Copiar">' + ic('clipboard', 'sm') + 'Copiar</button></div>' + (nota ? '<div class="small muted" style="margin-top:4px">' + nota + '</div>' : '') + '</div>';
    function draw() {
      const c = cur(), base = 'udp://' + c.ip + ':' + c.port, valido = H.validarURI(base);
      const vlc = st.modo === 'multicast' ? 'udp://@' + c.ip + ':' + c.port : 'udp://@:' + c.port;
      const mbps = ((+st.vb || 0) + (+st.ab || 0)) * 1.05 / 1000, total = mbps * (+st.n || 1);
      el.innerHTML = '<div class="grid c2" style="align-items:start">' +
        '<div class="card"><h3 style="margin-top:0">' + ic('hash', 'sm') + ' Generar las direcciones de un canal</h3><div class="form-grid">' +
        '<label class="field" style="grid-column:1/-1">Canal de la tabla oficial<select class="input" data-f="canal"><option value="">Otra dirección (escribir)</option>' + H.canales.map((x) => '<option value="' + x.dir + '"' + (st.canal === x.dir ? ' selected' : '') + '>' + esc(x.canal) + ' · ' + x.dir + (x.estado !== 'Registrado' ? ' (' + esc(x.estado) + ')' : '') + '</option>').join('') + '</select></label>' +
        (st.canal ? '' : '<label class="field">IP<input class="input mono" data-f="ip" value="' + esc(st.ip) + '" placeholder="230.2.1.36"></label><label class="field">Puerto<input class="input mono" data-f="port" value="' + esc(st.port) + '" placeholder="8000"></label>') +
        '<div class="field" style="grid-column:1/-1">Tipo de salida<div class="chip-row"><button class="chip" data-modo="multicast" aria-pressed="' + (st.modo === 'multicast') + '">Multicast (cajillas)</button><button class="chip" data-modo="unicast" aria-pressed="' + (st.modo === 'unicast') + '">Unicast (un receptor)</button></div></div>' +
        '<label class="check small" style="grid-column:1/-1"><input type="checkbox" data-f="pkt"' + (st.pkt ? ' checked' : '') + '> Agregar ?pkt_size=1316 (salida manual FFmpeg de OBS)</label></div>' +
        (c.ip ? '' : '<p class="small muted">Escriba la IP y el puerto.</p>') + '</div>' +
        '<div style="display:grid;gap:10px">' + (c.ip ? box('Manager → Producción → URL de destino', base + (st.pkt ? '?pkt_size=1316' : ''), 'TTL y pkt_size según Redes (sección 12.3).') + box('Cajilla → TV Player → URI', base, 'Sin @ ni parámetros (sección 14.4).') + box('VLC → Abrir ubicación de red', vlc, st.modo === 'multicast' ? 'Multicast: con la IP del grupo.' : 'Unicast: solo el puerto, en el equipo receptor.') : '') +
        (c.ip ? '<div>' + validacionHTML(valido) + '</div>' : '') + '</div></div>' +
        '<div class="grid c2" style="margin-top:16px;align-items:start"><div class="card"><h3 style="margin-top:0">' + ic('check', 'sm') + ' Validar una dirección escrita</h3><p class="small muted">Pegue la dirección que ve en la cajilla, en Manager o en un correo.</p><input class="input mono" data-f="val" value="' + esc(st.val) + '" placeholder="udp://230.2.1.36:8000"><div style="margin-top:8px" data-valout>' + (st.val ? validacionHTML(H.validarURI(st.val)) : '') + '</div></div>' +
        '<div class="card"><h3 style="margin-top:0">' + ic('pulse', 'sm') + ' Ancho de banda aproximado</h3><div class="form-grid"><label class="field">Video (kbps)<input class="input" type="number" min="0" data-f="vb" value="' + esc(st.vb) + '"></label><label class="field">Audio (kbps)<input class="input" type="number" min="0" data-f="ab" value="' + esc(st.ab) + '"></label><label class="field">Canales<input class="input" type="number" min="1" max="20" data-f="n" value="' + esc(st.n) + '"></label></div>' +
        '<div class="stat" style="margin-top:10px"><b>' + total.toFixed(1) + ' Mbps</b><span>' + mbps.toFixed(2) + ' Mbps por canal, con ~5 % de encabezados MPEG-TS/UDP</span></div><p class="small muted">Ejemplos de la guía: canal x264 2500 kbps + audio; salida manual MPEG-2 10000 kbps + MP2 192 kbps. Es una estimación: confirme la capacidad de la red con Redes.</p></div></div>';
    }
    el.addEventListener('change', (e) => {
      const k = e.target.dataset.f; if (!k || k === 'val') return;
      st[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; draw();
    });
    el.addEventListener('input', (e) => {
      const k = e.target.dataset.f;
      if (k === 'val') { st.val = e.target.value; el.querySelector('[data-valout]').innerHTML = st.val ? validacionHTML(H.validarURI(st.val)) : ''; }
      else if (k === 'ip' || k === 'port' || k === 'vb' || k === 'ab' || k === 'n') { st[k] = e.target.value; const pos = e.target.selectionStart; draw(); const n = el.querySelector('[data-f="' + k + '"]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) { /* number */ } } }
    });
    el.addEventListener('click', (e) => { const b = e.target.closest('[data-modo]'); if (b) { st.modo = b.dataset.modo; draw(); } });
    draw();
  };

  /* ================= Tabla de canales y ubicaciones ================= */
  W.canales = function (el) {
    el.innerHTML = '<div class="table-wrap"><table class="t"><thead><tr><th>Dirección</th><th>Canal</th><th>Estado</th><th>URI para TV Player</th><th class="no-print"></th></tr></thead><tbody>' +
      H.canales.map((c) => '<tr><td class="mono">' + esc(c.dir) + '</td><td><b>' + esc(c.canal) + '</b>' + (c.nota ? ' <span class="small muted">(' + esc(c.nota) + ')</span>' : '') + '</td><td>' + (c.estado === 'Registrado' ? '<span class="badge green">Registrado</span>' : '<span class="badge amber">' + esc(c.estado) + '</span>') + '</td><td class="mono">udp://' + esc(c.dir) + '</td>' +
        '<td class="no-print"><button class="btn sm" data-copy="udp://' + esc(c.dir) + '">' + ic('clipboard', 'sm') + 'Copiar</button> <a class="btn sm ghost" href="#/comparador?c=' + encodeURIComponent(c.dir) + '">Generar</a></td></tr>').join('') + '</tbody></table></div>' +
      '<p class="small muted" style="margin-top:8px">Tabla de la guía v2.2.3. Para TV Player se antepone udp:// a la dirección. Confirme las direcciones vigentes con Redes (dato V11).</p>';
  };
  W.ubicaciones = function (el) {
    const E = H.estadosUbicacion;
    const sectores = Array.from(new Set(H.ubicaciones.map((u) => u.sector)));
    el.innerHTML = '<div class="legend" style="margin-bottom:12px">' + Object.keys(E).map((k) => '<span><span class="status-dot st-' + ({ green: 'green', red: 'red', amber: 'yellow' }[E[k][0]]) + '"></span>' + esc(E[k][1]) + '</span>').join('') + '</div>' +
      '<div class="grid c2" style="align-items:start">' + sectores.map((s) => { const us = H.ubicaciones.filter((u) => u.sector === s); return '<div class="card"><h3 style="margin-top:0">' + ic('home', 'sm') + ' ' + esc(s) + '</h3><ul class="small" style="list-style:none;padding:0;margin:0 0 10px">' +
        us.map((u) => '<li style="display:flex;gap:8px;align-items:center;margin:6px 0"><span class="status-dot st-' + ({ green: 'green', red: 'red', amber: 'yellow' }[E[u.estado][0]]) + '"></span><b>Edificio ' + esc(u.edif) + '</b>' + (u.desc ? ' · ' + esc(u.desc) : '') + '<span class="badge" style="margin-left:auto">' + esc(u.cajillas) + '</span></li>').join('') + '</ul><div data-gallery>' + H.photoSlot(us[0].mapa, { compact: true }) + '</div></div>'; }).join('') + '</div>';
  };

  /* ================= Puertos y parámetros ================= */
  W.puertos = function (el) {
    el.innerHTML = '<div class="table-wrap"><table class="t"><thead><tr><th>Servicio o parámetro</th><th>Valor</th><th>Dónde se usa</th><th>Nota</th><th>Fuente</th></tr></thead><tbody>' +
      H.puertos.map((p) => '<tr><td><b>' + esc(p.s) + '</b></td><td class="mono">' + esc(p.p) + '</td><td>' + esc(p.d) + '</td><td class="small">' + esc(p.v) + '</td><td>' + (p.f === 'oficial' ? '<span class="badge green">Oficial</span>' : '<span class="badge amber">Por verificar</span>') + '</td></tr>').join('') + '</tbody></table></div>' +
      '<div class="callout notice" style="margin-top:12px"><div class="ico">' + ic('info', 'sm') + '</div><div><b class="sig">AVISO</b><p>No abra puertos ni cambie la configuración de red por su cuenta: coordine cualquier cambio con Redes.</p></div></div>';
  };

  /* ================= Perfil de la señal (salida FFmpeg) ================= */
  W.perfilSenal = function (el) {
    const rows = [['Modo de salida', 'Avanzado'], ['Pestaña', 'Grabación (Recording)'], ['Tipo', 'Salida personalizada (FFmpeg)'], ['Tipo de salida de FFmpeg', 'Salida a URL'], ['Destino', 'udp://IP:PUERTO?pkt_size=1316'], ['Contenedor', 'mpegts'], ['Bitrate de video', '10000 Kbps'], ['Intervalo de fotogramas clave', '120'], ['Codificador de video', 'mpeg2video'], ['Bitrate de audio', '192 Kbps'], ['Pista de audio', '1'], ['Codificador de audio', 'mp2']];
    el.innerHTML = '<div class="grid c2" style="align-items:start"><div class="table-wrap"><table class="t"><thead><tr><th>Ajuste</th><th>Valor de la guía</th></tr></thead><tbody>' + rows.map((r) => '<tr><td>' + esc(r[0]) + '</td><td class="mono">' + esc(r[1]) + '</td></tr>').join('') + '</tbody></table></div><div data-gallery>' + H.photoSlot('obs.ffmpeg', { compact: true }) + '</div></div>' +
      '<div class="callout notice" style="margin-top:12px"><div class="ico">' + ic('info', 'sm') + '</div><div><b class="sig">AVISO</b><p>Valores leídos en la Imagen #8 de la guía (no figuran en su texto). El canal de ejemplo de Manager usa x264 a 2500 kbps: confirme el perfil vigente (datos V18 a V22).</p></div></div>';
  };

  /* ================= Enlaces oficiales ================= */
  W.videoMini = function (v) {
    const photo = v.foto && H.P(v.foto);
    return '<div class="vid-mini"><a class="vthumb link-thumb" href="' + esc(v.url) + '" target="_blank" rel="noopener" aria-label="' + esc(v.t) + '">' + (photo ? '<img src="' + esc(H.photoSrc(photo)) + '" alt="" loading="lazy">' : '<span class="play">' + ic(v.icon || 'link') + '</span>') + '</a>' +
      '<div class="vm-txt"><b>' + esc(v.t) + '</b><span class="small muted">' + esc(v.tipo) + ' · ' + esc(v.sitio) + '</span><button class="btn sm" data-qr="' + esc(v.id) + '">' + ic('qr', 'sm') + 'Abrir en el teléfono (QR)</button></div></div>';
  };
  let keyHandler = null;
  document.addEventListener('keydown', (e) => { if (keyHandler) keyHandler(e); });
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qr]'); if (!q) return;
    const v = (H.enlaces || []).find((x) => x.id === q.dataset.qr); if (v) { e.preventDefault(); H.qrModal(v.url, v.t, 'Abre el enlace oficial en el teléfono. Requiere internet en el teléfono.'); }
  });

  /* ================= Guía paso a paso ================= */
  const SIG = { 'PELIGRO': 'danger', 'ADVERTENCIA': 'warning', 'PRECAUCIÓN': 'caution', 'NOTA': 'notice' };
  const avNorm = (a) => (typeof a === 'string' ? { nivel: 'NOTA', txt: a } : a);
  W.callout = function (a) {
    a = avNorm(a); const c = SIG[a.nivel] || 'notice';
    return '<div class="callout ' + c + '"><div class="ico">' + ic(a.nivel === 'NOTA' ? 'info' : 'alert', 'sm') + '</div><div><b class="sig">' + esc(a.nivel) + '</b><p>' + esc(a.txt) + '</p></div></div>';
  };

  W.tutorial = function (el, id) {
    const G = H.guide(id); if (!G) { el.innerHTML = '<p>Guía no encontrada.</p>'; return; }
    const N = G.pasos.length, key = 'tut.' + id;
    let st = H.store.get(key, { i: -1, done: {} }); st.done = st.done || {};
    let i = Math.max(-1, Math.min(st.i == null ? -1 : st.i, N));
    const herr = G.herr && G.herr.length ? G.herr : Array.from(new Set([].concat.apply([], G.pasos.map((p) => p.herr || []))));
    const avs = (G.av || []).map(avNorm);
    const links = (H.enlaces || []).filter((v) => (v.caps || []).indexOf(+G.cap) >= 0).slice(0, 2);
    const cover = H.guideCover(G);
    const fuente = G.oficial
      ? '<span class="badge green">' + ic('check', 'sm') + 'Procedimiento de la guía institucional v2.2.3</span>'
      : '<span class="badge outline">Tutorial del manual · por validar</span>';
    function save() { st.i = i; H.store.set(key, st); }
    function dots() {
      const doneN = Object.keys(st.done).length;
      return '<div class="gp-progress"><div class="gp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-valuenow="' + doneN + '" aria-label="Pasos completados"><i style="width:' + (doneN / N * 100) + '%"></i></div>' +
        '<ol class="gp-dots">' + G.pasos.map((p, j) => '<li><button data-step="' + j + '" class="' + (j === i ? 'active ' : '') + (st.done[j] ? 'done' : '') + '" title="' + esc((j + 1) + '. ' + p.t) + '" aria-label="Paso ' + (j + 1) + ': ' + esc(p.t) + '">' + (st.done[j] ? ic('check', 'sm') : j + 1) + '</button></li>').join('') + '</ol>' +
        '<span class="small muted gp-count">' + doneN + ' de ' + N + ' completados</span></div>';
    }
    function head() {
      return '<div class="gp-head"><div class="row">' + '<span class="badge blue">' + esc(G.nivel || 'Básico') + '</span><span class="badge">' + ic('clock', 'sm') + esc(G.tiempo || 'No indicado') + '</span><span class="badge">' + N + ' pasos</span>' + fuente + '</div>' +
        '<div class="row"><button class="btn sm ghost" data-taller title="Pantalla completa con letra grande, para usar junto al equipo">' + ic('expand', 'sm') + 'Modo taller</button></div></div>';
    }
    function intro() {
      return '<div class="gp-intro"><div class="gp-intro-media" data-gallery>' + H.photoSlot(cover, { noCaption: true }) + '</div><div class="gp-intro-txt">' +
        '<div class="eyebrow">' + ic('info', 'sm') + 'Antes de empezar</div>' + (G.intro ? '<p class="lead">' + esc(G.intro) + '</p>' : '') +
        (G.cuando ? '<p><b>Cuándo hacerlo:</b> ' + esc(G.cuando) + '</p>' : '') +
        (herr.length ? '<div class="gp-tools"><b>Necesitará</b><div class="chip-row">' + herr.map((h) => '<span class="chip static">' + ic('check', 'sm') + esc(h) + '</span>').join('') + '</div></div>' : '') +
        avs.map(W.callout).join('') +
        '<details class="gp-steplist"><summary>Ver los ' + N + ' pasos</summary><ol>' + G.pasos.map((p, j) => '<li><button data-step="' + j + '">' + esc(p.t) + '</button></li>').join('') + '</ol></details>' +
        '<div class="gp-actions"><button class="btn primary lg" data-start>' + ic('play', 'sm') + (Object.keys(st.done).length ? 'Continuar' : 'Comenzar') + '</button></div>' +
        (links.length ? '<div class="gp-vids"><b class="small">Enlace oficial relacionado</b>' + links.map(W.videoMini).join('') + '</div>' : '') +
        (G.oficial ? '<p class="small muted gp-src">Fuente: guía institucional «Manual de configuración y operación para la transmisión de televisión digital INI» v2.2.3, sección «' + esc(G.fuenteTitulo || '') + '». Reorganizada en pasos para el manual interactivo.</p>' : '<p class="small muted gp-src">Tutorial elaborado para el manual a partir de la guía v2.2.3; no es un procedimiento de la guía original.</p>') +
        '</div></div>';
    }
    function step() {
      const s = G.pasos[i];
      return '<div class="gp-step"><div class="gp-media" data-gallery>' + H.photoSlot(s.foto, { noCaption: true }) +
        (s.desc ? '<p class="gp-desc">' + ic('image', 'sm') + '<span><b>En la imagen:</b> ' + esc(s.desc) + '</span></p>' : '') + '</div>' +
        '<div class="gp-text step-body"><div class="big-n">Paso ' + (i + 1) + ' de ' + N + '</div><h2>' + esc(s.t) + '</h2>' +
        '<p class="gp-txt">' + esc(s.txt) + '</p>' +
        (s.puntos && s.puntos.length ? '<ul class="gp-points">' + s.puntos.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
        (s.av || []).map(W.callout).join('') +
        '<div class="gp-actions"><button class="btn" data-prev>' + ic('chevL', 'sm') + 'Anterior</button>' +
        (H.canSpeak ? '<button class="btn ghost" data-speak title="Leer este paso en voz alta">' + ic('speaker', 'sm') + 'Escuchar</button>' : '') +
        '<button class="btn primary lg" data-next>' + ic('check', 'sm') + (i === N - 1 ? 'Listo, terminar' : 'Listo, siguiente') + '</button></div>' +
        '<label class="check small"><input type="checkbox" data-done ' + (st.done[i] ? 'checked' : '') + '> Marcar este paso como completado</label>' +
        '<p class="small muted gp-help">' + ic('help', 'sm') + '¿Algo no sale como se describe? <a href="#/asistente?q=' + encodeURIComponent(s.t) + '">Pregunte al asistente</a> o abra el <a href="#/diagnostico">diagnóstico</a>.</p></div></div>';
    }
    function final() {
      const act = (H.maintActivities || []).find((a) => a.guia === id);
      return '<div class="gp-final"><div class="gp-ok">' + ic('check', 'xl') + '</div><h2>¡Guía completada!</h2><p>Completó ' + Object.keys(st.done).length + ' de ' + N + ' pasos de «' + esc(G.t) + '».</p>' +
        (G.verificacion ? W.callout({ nivel: 'NOTA', txt: 'Verificación: ' + G.verificacion }) : '') +
        '<div class="gp-actions center"><a class="btn primary" href="#/cap/' + G.cap + '">' + ic('book', 'sm') + 'Volver al capítulo ' + G.cap + '</a>' +
        (act ? '<a class="btn" href="#/mantenimiento?a=' + act.id + '">' + ic('calendar', 'sm') + 'Registrar en el historial</a>' : '') +
        '<button class="btn ghost" data-restart>' + ic('refresh', 'sm') + 'Repetir desde el inicio</button></div></div>';
    }
    function draw() {
      el.innerHTML = '<div class="gp' + (el.classList.contains('taller') ? ' taller' : '') + '">' + head() + dots() + '<div class="gp-body">' + (i < 0 ? intro() : i >= N ? final() : step()) + '</div></div>';
    }
    function go(n) { i = Math.max(-1, Math.min(n, N)); save(); draw(); const t = el.querySelector('.gp-body'); if (t && t.getBoundingClientRect().top < 0) el.scrollIntoView({ block: 'start' }); }
    function next() { if (i >= 0 && i < N) st.done[i] = true; if (i === N - 1) H.toast('Guía completada'); go(i + 1); }
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-step]'); if (b) { go(+b.dataset.step); return; }
      if (e.target.closest('[data-start]')) { go(Object.keys(st.done).length && Object.keys(st.done).length < N ? Math.min(N - 1, Object.keys(st.done).length) : 0); return; }
      if (e.target.closest('[data-prev]')) { go(i - 1); return; }
      if (e.target.closest('[data-next]')) { next(); return; }
      if (e.target.closest('[data-restart]')) { st = { i: 0, done: {} }; go(0); return; }
      const sp = e.target.closest('[data-speak]'); if (sp) { const s = G.pasos[i]; H.speak('Paso ' + (i + 1) + '. ' + s.t + '. ' + s.txt + ' ' + (s.puntos || []).join('. ') + ' ' + (s.av || []).map((a) => avNorm(a).nivel + ': ' + avNorm(a).txt).join('. '), sp); return; }
      if (e.target.closest('[data-taller]')) {
        const on = !el.classList.contains('taller'); el.classList.toggle('taller', on);
        try { if (on && el.requestFullscreen) el.requestFullscreen(); else if (!on && document.fullscreenElement) document.exitFullscreen(); } catch (err) { /* sin pantalla completa */ }
        draw();
      }
    });
    el.addEventListener('change', (e) => { if (e.target.matches('[data-done]')) { if (e.target.checked) st.done[i] = true; else delete st.done[i]; save(); draw(); } });
    document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && el.classList.contains('taller')) { el.classList.remove('taller'); draw(); } });
    let x0 = null;
    el.addEventListener('touchstart', (e) => { if (e.target.closest('.gp-media')) x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) { if (dx < 0) next(); else go(i - 1); } });
    keyHandler = (e) => {
      if (!document.body.contains(el)) { keyHandler = null; return; }
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName || '') || document.querySelector('.modal-backdrop, .lightbox')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); if (i < 0) go(0); else next(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    };
    draw();
  };

  /* ================= Asistente de diagnóstico ================= */
  W.diagnosticoHome = function (el, q) {
    function results(qs) {
      const n = H.norm(qs);
      const trees = H.diagTrees.filter((t) => !n || H.norm(t.titulo + ' ' + t.sintomas.join(' ')).indexOf(n) >= 0);
      const pend = H.diagPending.filter((p) => !n || H.norm(p[0]).indexOf(n) >= 0);
      return { trees, pend };
    }
    function draw(qs) {
      const r = results(qs || '');
      el.innerHTML =
        '<div class="grid c3" style="margin-bottom:22px">' +
        '<div class="card"><h3>' + ic('search', 'sm') + ' Por síntoma</h3><input class="input" id="dq" type="search" placeholder="Ej.: sin imagen, no conecta, video negro…" value="' + esc(qs || '') + '" aria-label="Buscar por síntoma"><p class="small muted" style="margin-top:8px">Filtra los casos de abajo.</p></div>' +
        '<div class="card"><h3>' + ic('grid', 'sm') + ' Por falla</h3><p class="small">Fallas de imagen, audio, conexión y rotación con sus causas.</p><a class="btn sm" href="#/defectos">' + ic('grid', 'sm') + 'Abrir galería</a></div>' +
        '<div class="card"><h3>' + ic('hash', 'sm') + ' Validar una dirección</h3><div class="hms-box"><input class="input mono" id="uriIn" placeholder="udp://230.2.1.36:8000" aria-label="Dirección udp"><button class="btn sm primary" data-uri>Validar</button></div><div id="uriOut" class="small" style="margin-top:8px"></div></div></div>' +
        '<div class="diag-cats">' + H.diagCats.map((c) => {
          const ts = r.trees.filter((t) => t.categoria === c.id), ps = r.pend.filter((p) => p[1] === c.id);
          if (!ts.length && !ps.length) return '';
          return '<div class="card diag-cat"><h3>' + ic(c.icon) + esc(c.t) + '</h3><ul>' +
            ts.map((t) => '<li><button data-tree="' + t.id + '">' + ic('chevR', 'sm') + esc(t.titulo) + '<span class="badge green">Disponible</span></button></li>').join('') +
            ps.map((p) => '<li><span class="small muted" style="display:flex;gap:8px;padding:7px 8px">' + ic('clock', 'sm') + esc(p[0]) + '<span class="badge outline" style="margin-left:auto">Fase 2</span></span></li>').join('') + '</ul></div>';
        }).join('') + '</div>';
      const inp = el.querySelector('#dq'); inp.addEventListener('input', () => { const v = inp.value; draw(v); const n2 = el.querySelector('#dq'); n2.focus(); n2.setSelectionRange(v.length, v.length); });
      el.querySelector('#uriIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') el.querySelector('[data-uri]').click(); });
    }
    el.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tree]'); if (t) { location.hash = '#/diagnostico/' + t.dataset.tree; return; }
      if (e.target.closest('[data-uri]')) { el.querySelector('#uriOut').innerHTML = validacionHTML(H.validarURI(el.querySelector('#uriIn').value)) + '<a class="btn sm ghost" href="#/comparador" style="margin-top:6px">Generar las direcciones de un canal</a>'; }
    });
    draw(q);
  };
  W.diagnostico = function (el, id) {
    const T = H.diagTrees.find((t) => t.id === id); if (!T) { el.innerHTML = '<p>Caso no encontrado. <a href="#/diagnostico">Volver</a></p>'; return; }
    let hist = [{ n: 'inicio', a: null }];
    function draw() {
      const cur = hist[hist.length - 1], node = T.nodos[cur.n];
      const trail = hist.filter((h) => h.a).map((h) => '<span>' + esc(h.a) + '</span>').join('');
      let body;
      if (node.q) {
        body = '<p class="wiz-q">' + esc(node.q) + '</p><div class="wiz-opts">' + node.op.map((o, j) => '<button class="wiz-opt" data-op="' + j + '">' + esc(o.t) + ic('chevR', 'sm') + '</button>').join('') + '</div>';
      } else {
        const map = { stop: ['stop', 'danger', 'DETÉNGASE', 'alert', 'No continúe'], escalar: ['escalate', 'warning', 'ESCALAR', 'user', 'Requiere apoyo de otra área'], ok: ['ok', 'tip', 'RESUELTO', 'check', 'Resultado'], accion: ['', 'notice', 'ACCIÓN', 'wrench', 'Acción recomendada'] }[node.tipo];
        body = '<div class="wiz-result ' + map[0] + '"><div class="callout ' + map[1] + '" style="background:transparent;border:0;padding:0;margin:0"><div class="ico">' + ic(map[3], 'sm') + '</div><div><b class="sig">' + map[2] + '</b><h3 style="margin:4px 0">' + map[4] + '</h3><p>' + esc(node.txt) + '</p></div></div></div>' +
          (node.go ? '<div class="wiz-opts"><button class="wiz-opt" data-go="' + node.go + '">Hecho, continuar' + ic('chevR', 'sm') + '</button></div>' : '');
      }
      el.innerHTML = '<div class="wizard"><div class="row" style="justify-content:space-between;margin-bottom:10px"><span class="badge outline">Borrador · se validará en la Fase 2</span><span class="small muted">Paso ' + hist.length + '</span></div>' +
        (trail ? '<div class="wiz-trail" aria-label="Respuestas anteriores">' + trail + '</div>' : '') + body +
        '<div class="row" style="margin-top:22px"><button class="btn sm" data-back ' + (hist.length < 2 ? 'disabled' : '') + '>' + ic('arrowL', 'sm') + 'Paso anterior</button><button class="btn sm ghost" data-restart>' + ic('refresh', 'sm') + 'Reiniciar</button><a class="btn sm ghost" href="#/diagnostico">Otros problemas</a></div></div>';
    }
    el.addEventListener('click', (e) => {
      const cur = hist[hist.length - 1], node = T.nodos[cur.n];
      const o = e.target.closest('[data-op]'); if (o) { const op = node.op[+o.dataset.op]; hist.push({ n: op.go, a: op.t }); draw(); return; }
      const g = e.target.closest('[data-go]'); if (g) { hist.push({ n: g.dataset.go, a: 'Acción realizada' }); draw(); return; }
      if (e.target.closest('[data-back]') && hist.length > 1) { hist.pop(); draw(); return; }
      if (e.target.closest('[data-restart]')) { hist = [{ n: 'inicio', a: null }]; draw(); }
    });
    draw();
  };

  /* ================= Operación y registro ================= */
  const DAY = 86400000;
  H.maintStatus = function (a) {
    const regs = H.store.get('mantRegistros', []).filter((r) => r.actividad === a.id).sort((x, y) => (y.fecha > x.fecha ? 1 : -1));
    const last = regs[0];
    if (a.tipo === 'evento') return { cls: 'ev', t: 'Por evento', last };
    if (!a.verificado || !a.dias) return { cls: 'gray', t: 'Frecuencia por confirmar', last };
    if (!last) return { cls: 'gray', t: 'Sin registro inicial', last };
    const due = new Date(last.fecha).getTime() + a.dias * DAY, left = (due - Date.now()) / DAY;
    const next = new Date(due).toISOString().slice(0, 10);
    if (left < 0) return { cls: 'red', t: 'Vencido', last, next };
    if (left / a.dias < 0.15 || left < 1) return { cls: 'yellow', t: 'Próximo', last, next };
    return { cls: 'green', t: 'Al día', last, next };
  };
  W.mantenimiento = function (el, focus) {
    let tab = H.maintGroups[0].id;
    if (focus) { const a = H.maintActivities.find((x) => x.id === focus); if (a) tab = a.g; }
    function counts() { const c = { green: 0, yellow: 0, red: 0, gray: 0 }; H.maintActivities.forEach((a) => { const s = H.maintStatus(a); if (c[s.cls] != null) c[s.cls]++; }); return c; }
    function row(a) {
      const s = H.maintStatus(a), gg = a.guia && H.guide(a.guia);
      return '<div class="act-row" id="act-' + a.id + '"' + (focus === a.id ? ' style="border-color:var(--blue);box-shadow:0 0 0 3px var(--blue-soft)"' : '') + '>' +
        (s.cls === 'ev' ? '<span title="Por evento">' + ic('checkSq', 'sm') + '</span>' : '<span class="status-dot st-' + s.cls + '" title="' + s.t + '"></span>') +
        '<div class="info"><b>' + esc(a.nombre) + '</b><small>' + (a.fuente === 'oficial' ? '<span class="badge green">Oficial</span> ' : '<span class="badge blue">Sugerencia ACP</span> ') + (a.verificado ? '' : '<span class="badge gray">Frecuencia por confirmar</span> ') + esc(a.frecuencia) + ' · ' + esc(a.componente) + ' · <a href="' + secLink(a.cap) + '">Sección ' + a.cap + '</a></small></div>' +
        '<div class="when"><div><b>' + esc(s.t) + '</b></div>' + (s.last ? 'Último: ' + s.last.fecha + (s.last.responsable ? ' · ' + esc(s.last.responsable) : '') + '<br>' : '') + (s.next ? 'Próximo: ' + esc(s.next) + '<br>' : '') +
        (gg ? '<a class="btn sm ghost" href="#/guia/' + a.guia + '" style="margin-top:6px" title="' + esc(gg.t) + '">' + ic('graduation', 'sm') + 'Ver guía</a> ' : '') +
        (a.chk && H.checklists[a.chk] ? '<button class="btn sm ghost" data-chk="' + a.chk + '" style="margin-top:6px">' + ic('checkSq', 'sm') + 'Checklist</button> ' : '') +
        '<button class="btn sm" data-reg="' + a.id + '" style="margin-top:6px">' + ic('plus', 'sm') + 'Registrar</button></div></div>';
    }
    function draw() {
      const c = counts(), regs = H.store.get('mantRegistros', []);
      el.innerHTML =
        '<div class="grid c4" style="margin-bottom:16px">' +
        [['green', 'Al día'], ['yellow', 'Próximo'], ['red', 'Vencido'], ['gray', 'Sin registro o por confirmar']].map((x) => '<div class="card flat"><div class="row"><span class="status-dot st-' + x[0] + '"></span><span class="small muted">' + x[1] + '</span></div><div class="stat"><b>' + c[x[0]] + '</b></div></div>').join('') + '</div>' +
        '<div class="card flat" style="margin-bottom:14px"><div class="row"><button class="btn primary" data-reg="">' + ic('plus', 'sm') + 'Registrar actividad o incidente</button><button class="btn" data-exp-csv>' + ic('download', 'sm') + 'Historial CSV</button><button class="btn" data-exp-list>' + ic('download', 'sm') + 'Lista de rutinas CSV</button><button class="btn" data-exp-json>' + ic('download', 'sm') + 'Respaldo JSON</button><label class="btn">' + ic('upload', 'sm') + 'Importar JSON<input type="file" accept="application/json,.json" data-imp hidden></label><button class="btn ghost" onclick="window.print()">' + ic('printer', 'sm') + 'Imprimir</button></div></div>' +
        '<div class="mt-tabs" role="tablist">' + H.maintGroups.map((g) => '<button class="chip" role="tab" data-tab="' + g.id + '" aria-pressed="' + (tab === g.id) + '">' + esc(g.t) + '</button>').join('') + '<button class="chip" data-tab="hist" aria-pressed="' + (tab === 'hist') + '">' + ic('clock', 'sm') + 'Historial (' + regs.length + ')</button></div>' +
        (tab === 'hist' ? hist(regs) : H.maintActivities.filter((a) => a.g === tab).map(row).join('') || '<div class="empty-state">Sin actividades.</div>');
      if (focus) { const f = el.querySelector('#act-' + focus); if (f) setTimeout(() => f.scrollIntoView({ block: 'center', behavior: 'smooth' }), 80); focus = null; }
    }
    const name = (id) => (H.maintActivities.find((a) => a.id === id) || {}).nombre || id;
    function hist(regs) {
      if (!regs.length) return '<div class="empty-state">' + ic('calendar') + '<p>Aún no hay registros. Use «Registrar actividad o incidente».</p></div>';
      return '<div class="table-wrap"><table class="t"><thead><tr><th>Fecha</th><th>Actividad</th><th>Responsable</th><th>Resultado</th><th>Canales o ubicaciones</th><th>Observaciones</th><th></th></tr></thead><tbody>' +
        regs.slice().sort((a, b) => (b.fecha > a.fecha ? 1 : -1)).map((r) => '<tr><td class="mono">' + esc(r.fecha) + '</td><td>' + esc(name(r.actividad)) + '</td><td>' + esc(r.responsable) + '</td><td>' + esc(r.estado) + '</td><td>' + esc(r.afectados) + '</td><td>' + esc(r.obs) + '</td><td><button class="icon-btn" data-del="' + r.id + '" aria-label="Eliminar registro">' + ic('trash', 'sm') + '</button></td></tr>').join('') + '</tbody></table></div>';
    }
    function form(actId) {
      const m = H.modal({
        title: 'Registrar actividad o incidente',
        body: '<form id="fReg" class="form-grid"><label class="field" style="grid-column:1/-1">Actividad<select class="input" name="actividad" required>' + H.maintGroups.map((g) => '<optgroup label="' + esc(g.t) + '">' + H.maintActivities.filter((a) => a.g === g.id).map((a) => '<option value="' + a.id + '"' + (a.id === actId ? ' selected' : '') + '>' + esc(a.nombre) + '</option>').join('') + '</optgroup>').join('') + '</select></label>' +
          '<label class="field">Fecha<input class="input" type="date" name="fecha" required value="' + H.today() + '"></label><label class="field">Responsable<input class="input" name="responsable" required placeholder="Nombre de quien la realizó"></label>' +
          '<label class="field">Resultado<select class="input" name="estado"><option>Sin novedad</option><option>Con observaciones</option><option>Servicio afectado</option><option>Escalado a otra área</option></select></label><label class="field">Canales o ubicaciones<input class="input" name="afectados" placeholder="Ej.: INI 721, edificio 550"></label>' +
          '<label class="field" style="grid-column:1/-1">Observaciones<textarea class="input" name="obs" placeholder="Qué se hizo, causa y solución (no escriba contraseñas)"></textarea></label>' +
          '<div class="row" style="grid-column:1/-1;justify-content:flex-end"><button type="button" class="btn ghost" data-close>Cancelar</button><button class="btn primary" type="submit">' + ic('check', 'sm') + 'Guardar registro</button></div></form>'
      });
      m.el.querySelector('#fReg').addEventListener('submit', (e) => {
        e.preventDefault(); const f = new FormData(e.target); const r = { id: 'r' + Date.now().toString(36) };
        f.forEach((v, k) => { r[k] = String(v).trim(); });
        const regs = H.store.get('mantRegistros', []); regs.push(r); H.store.set('mantRegistros', regs);
        m.close(); H.toast('Registro guardado'); draw();
      });
    }
    el.addEventListener('click', (e) => {
      const t = e.target;
      const tb = t.closest('[data-tab]'); if (tb) { tab = tb.dataset.tab; draw(); return; }
      const rg = t.closest('[data-reg]'); if (rg) { form(rg.dataset.reg); return; }
      const ck = t.closest('[data-chk]'); if (ck) { const m = H.modal({ title: H.checklists[ck.dataset.chk].t, body: '<div></div>' }); W.checklist(m.el.querySelector('.modal-body > div'), ck.dataset.chk); return; }
      const dl = t.closest('[data-del]'); if (dl) { if (confirm('¿Eliminar este registro del historial?')) { H.store.set('mantRegistros', H.store.get('mantRegistros', []).filter((r) => r.id !== dl.dataset.del)); draw(); } return; }
      if (t.closest('[data-exp-csv]')) {
        H.download('historial_operacion_OBS_' + H.today() + '.csv', H.toCSV([['Fecha', 'Actividad', 'Responsable', 'Resultado', 'Canales o ubicaciones', 'Observaciones']].concat(H.store.get('mantRegistros', []).map((r) => [r.fecha, name(r.actividad), r.responsable, r.estado, r.afectados, r.obs]))), 'text/csv'); return;
      }
      if (t.closest('[data-exp-list]')) {
        H.download('rutinas_operacion_OBS_' + H.today() + '.csv', H.toCSV([['Grupo', 'Actividad', 'Componente', 'Fuente', 'Frecuencia', 'Estado', 'Último', 'Próximo', 'Sección']].concat(H.maintActivities.map((a) => { const s = H.maintStatus(a); return [(H.maintGroups.find((g) => g.id === a.g) || {}).t, a.nombre, a.componente, a.fuente === 'oficial' ? 'Oficial' : 'Sugerencia ACP', a.frecuencia, s.t, s.last ? s.last.fecha : '', s.next || '', a.cap]; }))), 'text/csv'); return;
      }
      if (t.closest('[data-exp-json]')) { H.download('respaldo_operacion_OBS_' + H.today() + '.json', JSON.stringify({ app: 'manual-obs', version: 1, exportado: new Date().toISOString(), registros: H.store.get('mantRegistros', []) }, null, 2), 'application/json'); }
    });
    el.addEventListener('change', (e) => {
      if (!e.target.matches('[data-imp]')) return;
      const file = e.target.files[0]; if (!file) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const d = JSON.parse(rd.result); if (!d || !Array.isArray(d.registros)) throw new Error('El archivo no contiene un arreglo «registros».');
          const cur = H.store.get('mantRegistros', []), ids = new Set(cur.map((r) => r.id)); let n = 0;
          d.registros.forEach((r) => { if (r && r.id && r.actividad && r.fecha && !ids.has(r.id)) { cur.push(r); n++; } });
          H.store.set('mantRegistros', cur); H.toast(n + ' registros importados'); draw();
        } catch (err) { alert('No se pudo importar: ' + err.message); }
      };
      rd.readAsText(file);
    });
    draw();
  };

  /* ================= Checklist interactiva ================= */
  W.checklist = function (el, id) {
    const C = H.checklists[id]; if (!C) return;
    const key = 'chk.' + id;
    const act = (H.maintActivities || []).find((a) => a.chk === id);
    function draw() {
      const st = H.store.get(key, {}); const n = C.items.filter((x, i) => st[i]).length;
      el.innerHTML = '<div class="row" style="justify-content:space-between;margin-bottom:8px"><b>' + esc(C.t) + '</b><span class="small muted">' + n + ' / ' + C.items.length + '</span></div><div class="meter" style="margin-bottom:12px"><i style="width:' + (n / C.items.length * 100) + '%"></i></div>' +
        '<div style="display:grid;gap:6px">' + C.items.map((it, i) => '<label class="check" style="padding:8px 10px;border:1px solid var(--border);border-radius:10px;background:var(--surface)"><input type="checkbox" data-i="' + i + '" ' + (st[i] ? 'checked' : '') + '> ' + esc(it) + '</label>').join('') + '</div>' +
        '<div class="row" style="margin-top:12px"><button class="btn sm" data-clear>' + ic('refresh', 'sm') + 'Reiniciar</button>' + (n === C.items.length && act ? '<button class="btn sm green" data-log>' + ic('check', 'sm') + 'Registrar en el historial</button>' : '') + '</div>';
    }
    el.addEventListener('change', (e) => { const i = e.target.dataset.i; if (i == null) return; const st = H.store.get(key, {}); if (e.target.checked) st[i] = 1; else delete st[i]; H.store.set(key, st); draw(); });
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-clear]')) { H.store.set(key, {}); draw(); }
      if (e.target.closest('[data-log]') && act) { const regs = H.store.get('mantRegistros', []); regs.push({ id: 'r' + Date.now().toString(36), actividad: act.id, fecha: H.today(), responsable: '', estado: 'Sin novedad', afectados: '', obs: 'Checklist «' + C.t + '» completada' }); H.store.set('mantRegistros', regs); H.store.set(key, {}); H.toast('Checklist registrada'); draw(); }
    });
    draw();
  };

  /* ================= Menús de Manager y simbología ================= */
  W.menuManager = function (el) {
    el.innerHTML = '<div class="grid c2">' + H.menuTree.map((m) => '<div class="card"><h3>' + ic('monitor', 'sm') + ' ' + esc(m.t) + '</h3><div data-gallery>' + H.photoSlot(m.foto, { compact: true }) + '</div><ul class="small" style="margin-top:10px">' + m.hijos.map((h) => '<li style="font-size:.85rem">' + esc(h) + '</li>').join('') + '</ul></div>').join('') + '</div>';
  };
  W.senales = function (el) {
    el.innerHTML = [['danger', 'PELIGRO', 'flame', 'Situación que, si no se evita, causará lesiones graves (por ejemplo, manipular tomas eléctricas o equipos energizados).'], ['warning', 'ADVERTENCIA', 'alert', 'Práctica que puede comprometer la seguridad informática o interrumpir el servicio (contraseñas, puertos, instaladores no oficiales).'], ['caution', 'PRECAUCIÓN', 'alert', 'Situación que podría causar lesiones leves o daños menores al equipo.'], ['notice', 'AVISO', 'info', 'Información que puede afectar el servicio o los datos, sin riesgo de lesiones.'], ['tip', 'CONSEJO', 'star', 'Buenas prácticas que mejoran el resultado.']]
      .map((s) => '<div class="callout ' + s[0] + '"><div class="ico">' + ic(s[2], 'sm') + '</div><div><b class="sig">' + s[1] + '</b><p>' + s[3] + '</p></div></div>').join('');
  };

  /* ================= Imágenes del manual (Fase 1) ================= */
  W.fotos = function (el, init) {
    const f = Object.assign({ d: '', p: '', tipo: '', st: '', q: '' }, init || {});
    let probed = false;
    function probeAll(done) {
      let pend = H.photos.length;
      H.photos.forEach((p) => { const im = new Image(); im.onload = () => { H.detected[p.c] = true; if (--pend === 0) done(); }; im.onerror = () => { if (--pend === 0) done(); }; im.src = H.photoSrc(p); });
    }
    function draw() {
      const rev = H.store.get('fotosTomadas', {});
      const det = (p) => !!H.detected[p.c];
      const total = H.photos.length, nDet = H.photos.filter(det).length, nRev = H.photos.filter((p) => rev[p.c]).length, nW = H.photos.filter((p) => p.word).length;
      const list = H.photos.filter((p) => (!f.d || p.d === f.d) && (!f.p || p.p === f.p) && (!f.tipo || p.tipo === f.tipo) &&
        (!f.st || (f.st === 'falta' ? probed && !det(p) : f.st === 'rev' ? !!rev[p.c] : f.st === 'norev' ? !rev[p.c] : f.st === 'pers' ? /personal|usuario/.test(p.nota || '') : true)) &&
        (!f.q || H.norm(p.c + ' ' + p.t + ' ' + p.f + ' ' + p.comp + ' ' + p.fig).indexOf(H.norm(f.q)) >= 0));
      el.innerHTML =
        '<div class="grid c4" style="margin-bottom:14px">' +
        '<div class="card flat"><div class="stat"><b>' + total + '</b><span>imágenes en la lista</span></div></div>' +
        '<div class="card flat"><div class="stat"><b>' + nW + '</b><span>de la guía Word v2.2.3</span></div></div>' +
        '<div class="card flat"><div class="stat"><b>' + (probed ? nDet + ' / ' + total : '…') + '</b><span>encontradas en las carpetas</span></div><div class="meter" style="margin-top:8px"><i style="width:' + (nDet / total * 100) + '%"></i></div></div>' +
        '<div class="card flat"><div class="stat"><b>' + nRev + ' / ' + total + '</b><span>revisadas</span></div><div class="meter" style="margin-top:8px"><i style="width:' + (nRev / total * 100) + '%"></i></div></div></div>' +
        '<div class="card flat no-print" style="margin-bottom:12px"><div class="form-grid">' +
        '<label class="field">Buscar<input class="input" data-f="q" type="search" value="' + esc(f.q) + '" placeholder="Código, nombre, figura o contenido"></label>' +
        '<label class="field">Carpeta<select class="input" data-f="d"><option value="">Todas</option>' + H.photoFolders.map((c) => '<option value="' + c.d + '"' + (f.d === c.d ? ' selected' : '') + '>' + c.d + '</option>').join('') + '</select></label>' +
        '<label class="field">Prioridad<select class="input" data-f="p"><option value="">Todas</option>' + ['A', 'M', 'B'].map((k) => '<option value="' + k + '"' + (f.p === k ? ' selected' : '') + '>' + H.PRIORIDADES[k].t + '</option>').join('') + '</select></label>' +
        '<label class="field">Tipo<select class="input" data-f="tipo"><option value="">Todos</option>' + Object.keys(H.TIPOS).filter((k) => H.photos.some((p) => p.tipo === k)).map((k) => '<option value="' + k + '"' + (f.tipo === k ? ' selected' : '') + '>' + H.TIPOS[k] + '</option>').join('') + '</select></label>' +
        '<label class="field">Estado<select class="input" data-f="st"><option value="">Todas</option><option value="norev"' + (f.st === 'norev' ? ' selected' : '') + '>Sin revisar</option><option value="rev"' + (f.st === 'rev' ? ' selected' : '') + '>Revisadas</option><option value="falta"' + (f.st === 'falta' ? ' selected' : '') + '>Faltan en la carpeta</option><option value="pers"' + (f.st === 'pers' ? ' selected' : '') + '>Con datos personales</option></select></label></div>' +
        '<div class="row" style="margin-top:12px"><button class="btn sm primary" data-probe>' + ic('refresh', 'sm') + 'Comprobar las carpetas</button><button class="btn sm" data-csv>' + ic('download', 'sm') + 'Exportar revisión CSV</button><button class="btn sm" onclick="window.print()">' + ic('printer', 'sm') + 'Imprimir vista</button>' + H.docLink('04_Checklist_Imprimible_Imagenes.html', 'Checklist imprimible', 'btn sm ghost') + '<span class="small muted">Mostrando ' + list.length + '</span></div></div>' +
        '<div class="table-wrap"><table class="t"><thead><tr><th>Revisada</th><th>Imagen</th><th>Código y archivo</th><th>Contenido</th><th>Origen</th><th>Estado</th><th class="no-print"></th></tr></thead><tbody>' +
        list.map((p) => '<tr class="' + (rev[p.c] ? 'is-done' : '') + '"><td><input type="checkbox" data-take="' + p.c + '" ' + (rev[p.c] ? 'checked' : '') + ' aria-label="Marcar ' + p.c + ' como revisada"></td>' +
          '<td>' + (det(p) ? '<img class="thumb" src="' + esc(H.photoSrc(p)) + '" alt="" loading="lazy" data-photo="' + p.c + '">' : '<span class="small muted">—</span>') + '</td>' +
          '<td><span class="mono">' + p.c + '</span><br><span class="mono fname small">' + esc(p.d) + '/' + esc(p.f) + '</span></td><td>' + esc(p.t) + (p.cond ? '<br><span class="small muted">' + esc(p.cond) + '</span>' : '') + (p.nota && /personal|usuario/.test(p.nota) ? '<br><span class="badge red">Datos personales</span>' : '') + '</td>' +
          '<td class="small">' + esc(p.origen) + '</td>' +
          '<td>' + (det(p) ? '<span class="badge green">En la carpeta</span>' : probed ? '<span class="badge red">Falta</span>' : '<span class="badge gray">…</span>') + (rev[p.c] ? ' <span class="badge blue">Revisada ' + rev[p.c] + '</span>' : '') + '</td>' +
          '<td class="no-print"><button class="icon-btn" data-photo="' + p.c + '" aria-label="Ficha de ' + p.c + '">' + ic('info', 'sm') + '</button></td></tr>').join('') + '</tbody></table></div>';
    }
    el.addEventListener('input', (e) => { const k = e.target.dataset.f; if (k === 'q') { f.q = e.target.value; draw(); const i = el.querySelector('[data-f=q]'); i.focus(); i.setSelectionRange(f.q.length, f.q.length); } });
    el.addEventListener('change', (e) => { const k = e.target.dataset.f; if (k && k !== 'q') { f[k] = e.target.value; draw(); } if (e.target.dataset.take) { H.setTaken(e.target.dataset.take, e.target.checked); draw(); } });
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-probe]')) { H.toast('Comprobando las carpetas…'); probeAll(() => { probed = true; draw(); H.toast(H.photos.filter((p) => H.detected[p.c]).length + ' imágenes encontradas'); }); }
      if (e.target.closest('[data-csv]')) { const t = H.store.get('fotosTomadas', {}); H.download('revision_imagenes_OBS_' + H.today() + '.csv', H.toCSV([['Código', 'Archivo', 'Carpeta', 'Título', 'Origen', 'Figura en la guía', 'En la carpeta', 'Revisada', 'Fecha de revisión']].concat(H.photos.map((p) => [p.c, p.f, p.d, p.t, p.origen, p.fig, H.detected[p.c] ? 'Sí' : 'No', t[p.c] ? 'Sí' : 'No', t[p.c] || '']))), 'text/csv'); }
    });
    draw();
    probeAll(() => { probed = true; draw(); });
  };

  /* ================= Datos por verificar ================= */
  W.verificar = function (el) {
    function draw() {
      const st = H.store.get('verif', {}); const n = H.verify.filter((v) => st[v.id] && st[v.id].ok).length;
      const cats = [...new Set(H.verify.map((v) => v.cat))];
      el.innerHTML = '<div class="card flat" style="margin-bottom:14px"><div class="row" style="justify-content:space-between"><div class="stat"><b>' + n + ' / ' + H.verify.length + '</b><span>datos verificados</span></div><div class="row"><button class="btn sm" data-csv>' + ic('download', 'sm') + 'Exportar CSV</button>' + H.docLink('06_Datos_Tecnicos_Por_Verificar.html', 'Versión imprimible', 'btn sm ghost') + '</div></div><div class="meter" style="margin-top:10px"><i style="width:' + (n / H.verify.length * 100) + '%"></i></div></div>' +
        '<div class="callout notice"><div class="ico">' + ic('lock', 'sm') + '</div><div><b class="sig">AVISO</b><p>No anote contraseñas ni claves en esta lista: se guarda en el navegador y se exporta en texto plano.</p></div></div>' +
        cats.map((c) => '<h2 style="margin-top:24px">' + esc(c) + '</h2><div class="table-wrap"><table class="t"><thead><tr><th>✓</th><th>ID</th><th>Dato</th><th>Referencia</th><th>Cómo verificar</th><th style="min-width:200px">Valor observado</th></tr></thead><tbody>' +
          H.verify.filter((v) => v.cat === c).map((v) => { const s = st[v.id] || {}; return '<tr class="' + (s.ok ? 'is-done' : '') + '"><td><input type="checkbox" data-ok="' + v.id + '" ' + (s.ok ? 'checked' : '') + ' aria-label="Verificado ' + v.id + '"></td><td class="mono">' + v.id + '</td><td><b>' + esc(v.dato) + '</b><br><span class="small muted">Cap. ' + esc(v.caps) + '</span></td><td class="small">' + esc(v.ref) + '</td><td class="small">' + esc(v.como) + '</td><td><input class="input" data-val="' + v.id + '" value="' + esc(s.v || '') + '" placeholder="Anotar valor"></td></tr>'; }).join('') + '</tbody></table></div>').join('');
    }
    el.addEventListener('change', (e) => {
      const st = H.store.get('verif', {});
      const id = e.target.dataset.ok || e.target.dataset.val; if (!id) return;
      st[id] = st[id] || {};
      if (e.target.dataset.ok) { st[id].ok = e.target.checked; st[id].fecha = H.today(); } else st[id].v = e.target.value;
      H.store.set('verif', st); if (e.target.dataset.ok) draw();
    });
    el.addEventListener('click', (e) => {
      if (e.target.closest('[data-csv]')) { const st = H.store.get('verif', {}); H.download('datos_verificados_OBS_' + H.today() + '.csv', H.toCSV([['ID', 'Categoría', 'Dato', 'Referencia', 'Valor observado', 'Verificado', 'Fecha']].concat(H.verify.map((v) => { const s = st[v.id] || {}; return [v.id, v.cat, v.dato, v.ref, s.v || '', s.ok ? 'Sí' : 'No', s.fecha || '']; }))), 'text/csv'); }
    });
    draw();
  };
})();

