/* =====================================================================
   ENLACES OFICIALES Y MAPAS citados en la guía Word v2.2.3
   (sustituyen a los «videos oficiales» del manual de referencia).
   Requieren internet; el resto del manual funciona sin conexión.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.enlaces = [
  { id: 'obs-descarga', tipo: 'Descarga', icon: 'download', sitio: 'obsproject.com', url: 'https://obsproject.com/download', t: 'Descarga oficial de OBS Studio', tema: 'Instalador oficial para Windows 10 y 11. Úselo solo si soporte autoriza la instalación directa.', caps: [5] },
  { id: 'obs-ws-guia', tipo: 'Documentación', icon: 'book', sitio: 'obsproject.com', url: 'https://obsproject.com/kb/remote-control-guide', t: 'Guía de control remoto (WebSocket) de OBS Studio', tema: 'Documentación oficial del servidor WebSocket incluido en OBS 28 o posterior.', caps: [8] },
  { id: 'gh-repo', tipo: 'Repositorio', icon: 'folder', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager', t: 'Repositorio de OBS Automation Manager', tema: 'Código, documentación (README) y requisitos de Manager.', caps: [6, 18] },
  { id: 'gh-releases', tipo: 'Descarga', icon: 'tag', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/releases', t: 'Versiones publicadas (Releases)', tema: 'Lista de versiones con sus notas. La 2.2.3 está marcada «Latest».', caps: [6, 17] },
  { id: 'gh-setup', tipo: 'Descarga', icon: 'download', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/releases/download/v2.2.3/OBS_Automation_Manager_Setup_v2.2.3.exe', t: 'Instalador OBS_Automation_Manager_Setup_v2.2.3.exe', tema: 'Descarga directa del instalador de la versión 2.2.3 (40 MB).', caps: [6] },
  { id: 'gh-tree', tipo: 'Repositorio', icon: 'folder', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/tree/v2.2.3', t: 'Documentación de Manager 2.2.3', tema: 'Código y documentación exactamente en la etiqueta v2.2.3.', caps: [9, 18] },
  { id: 'gh-actions', tipo: 'Repositorio', icon: 'refresh', sitio: 'github.com', url: 'https://github.com/ioseluiz/obs_manager/actions', t: 'Compilaciones del proyecto (GitHub Actions)', tema: 'Registro de las compilaciones automáticas que generan el instalador.', caps: [9] },
  { id: 'mapa-corozal', tipo: 'Mapa', icon: 'route', sitio: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Autoridad+del+Canal+de+Panam%C3%A1+Corozal+Oeste', t: 'Corozal Oeste en Google Maps', tema: 'Edificios 721, 550 y 676-B.', caps: [15] },
  { id: 'mapa-pm', tipo: 'Mapa', icon: 'route', sitio: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Pedro+Miguel+Panam%C3%A1', t: 'Pedro Miguel en Google Maps', tema: 'Edificios 9212 (Cartografía) y 79 (Geodesia).', caps: [15] },
  { id: 'mapa-gamboa', tipo: 'Mapa', icon: 'route', sitio: 'Google Maps', url: 'https://www.google.com/maps/search/?api=1&query=Gamboa+Panam%C3%A1', t: 'Gamboa en Google Maps', tema: 'Edificio 89.', caps: [15] }
];
