/* =====================================================================
   ENLACES OFICIALES Y MAPAS citados en la guía Word v2.2.3
   (sustituyen a los «videos oficiales» del manual de referencia).
   Requieren internet; el resto del manual funciona sin conexión.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.enlaces = [
  { id: 'obs-descarga', tipo: 'Descarga', icon: 'download', sitio: 'obsproject.com', url: 'https://cdn-fastly.obsproject.com/downloads/OBS-Studio-33.0.3-Windows-x64-Installer.exe', t: 'Instalador de OBS Studio para Windows', tema: 'Descarga directa desde OBS Project para Windows 10 y 11 (64 bits). Use la versión autorizada por soporte.', caps: [5] },
  { id: 'obs-ws-guia', tipo: 'Documentación', icon: 'book', sitio: 'obsproject.com', url: 'https://obsproject.com/kb/remote-control-guide', t: 'Guía de control remoto (WebSocket) de OBS Studio', tema: 'Documentación oficial del servidor WebSocket incluido en OBS 28 o posterior.', caps: [8] },
  { id: 'gh-repo', tipo: 'Repositorio', icon: 'folder', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager', t: 'Repositorio de OBS Automation Manager', tema: 'Código, documentación (README) y requisitos de Manager.', caps: [6, 18] },
  { id: 'gh-releases', tipo: 'Documentación', icon: 'tag', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/releases/tag/v2.2.3', t: 'Notas de OBS Automation Manager 2.2.3', tema: 'Cambios de la versión, incluidos Autopilot y la selección de escenas para la lista del canal.', caps: [6, 17] },
  { id: 'gh-setup', tipo: 'Descarga', icon: 'download', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/releases/download/v2.2.3/OBS_Automation_Manager_Setup_v2.2.3.exe', t: 'Instalador OBS_Automation_Manager_Setup_v2.2.3.exe', tema: 'Descarga directa del instalador de la versión 2.2.3 (40 MB).', caps: [6] },
  { id: 'gh-tree', tipo: 'Documentación', icon: 'folder', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/blob/v2.2.3/README.md', t: 'Documentación de Manager 2.2.3', tema: 'Instrucciones del desarrollador para canales, reproducción y Autopilot.', caps: [9, 18] },
  { id: 'gh-actions', tipo: 'Repositorio', icon: 'refresh', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/actions', t: 'Compilaciones del proyecto (GitHub Actions)', tema: 'Registro de las compilaciones automáticas que generan el instalador.', caps: [9] },
  { id: 'mapa-corozal', tipo: 'Mapa', icon: 'route', sitio: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Autoridad+del+Canal+de+Panam%C3%A1+Corozal+Oeste', t: 'Corozal Oeste en Google Maps', tema: 'Edificios 721, 550 y 676-B.', caps: [15] },
  { id: 'mapa-pm', tipo: 'Mapa', icon: 'route', sitio: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Pedro+Miguel+Panam%C3%A1', t: 'Pedro Miguel en Google Maps', tema: 'Edificios 9212 (Cartografía) y 79 (Geodesia).', caps: [15] },
  { id: 'mapa-gamboa', tipo: 'Mapa', icon: 'route', sitio: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Gamboa+Panam%C3%A1', t: 'Gamboa en Google Maps', tema: 'Edificio 89.', caps: [15] },
  { id: 'obs-versiones', tipo: 'Documentación', icon: 'tag', sitio: 'obsproject.com', url: 'https://obsproject.com/download', t: 'Página oficial de descargas de OBS Studio', tema: 'Consulte la versión actual, otros sistemas y versiones anteriores.', caps: [5] },
  { id: 'obs-media', tipo: 'Documentación', icon: 'book', sitio: 'obsproject.com', url: 'https://obsproject.com/kb/Media-Sources', t: 'Fuentes multimedia de OBS Studio', tema: 'Archivo local, reproducción, bucle y decodificación.', caps: [11] },
  { id: 'obs-studio-mode', tipo: 'Documentación', icon: 'book', sitio: 'obsproject.com', url: 'https://obsproject.com/kb/OBS-Studio-Overview#studio-mode', t: 'Vista previa, Programa y Modo Estudio', tema: 'Cuándo usar Transición para que la escena seleccionada aparezca en Programa.', caps: [5, 11] }
];

const portadasEnlaces = {
  'obs-descarga': 'obs.menu_file', 'obs-versiones': 'obs.menu_file', 'obs-ws-guia': 'obs.ws_ajustes',
  'obs-media': 'man.editor_video', 'obs-studio-mode': 'obs.video',
  'gh-repo': 'man.inicio', 'gh-releases': 'gh.release', 'gh-setup': 'gh.assets',
  'gh-tree': 'man.produccion', 'gh-actions': 'gh.release',
  'mapa-corozal': 'map.corozal', 'mapa-pm': 'map.pm_gamboa', 'mapa-gamboa': 'map.pm_gamboa'
};
OBSM.enlaces.forEach((link) => { link.foto = portadasEnlaces[link.id]; });

