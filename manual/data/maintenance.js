/* =====================================================================
   OPERACIÓN Y MANTENIMIENTO DEL SERVICIO — actividades y frecuencias
   fuente: 'oficial' (guía v2.2.3 o documentación de Manager) o 'ACP'
   (sugerencia institucional). verificado:false → «Pendiente de verificación».
   tipo: 'periodica' (días) o 'evento'.
   ===================================================================== */
var OBSM = window.OBSM = window.OBSM || {};

OBSM.maintGroups = [
  { id: 'diaria', t: 'Diaria' },
  { id: 'semanal', t: 'Semanal' },
  { id: 'mensual', t: 'Mensual' },
  { id: 'evento', t: 'Por evento' }
];

OBSM.maintActivities = [
  { id: 'inicio-jornada', g: 'diaria', tipo: 'periodica', dias: 1, nombre: 'Comprobación de inicio de jornada', componente: 'OBS, Manager y canales', fuente: 'ACP', frecuencia: 'Cada día hábil', verificado: true, cap: '17.1', chk: 'inicio-jornada' },
  { id: 'pantallas', g: 'diaria', tipo: 'periodica', dias: 1, nombre: 'Revisión visual de una pantalla por ubicación', componente: 'Cajillas y televisores', fuente: 'ACP', frecuencia: 'Cada día hábil', verificado: true, cap: '17.1' },
  { id: 'logs', g: 'semanal', tipo: 'periodica', dias: 7, nombre: 'Revisión de Logs (cortes y reconexiones)', componente: 'Manager', fuente: 'ACP', frecuencia: 'Semanal', verificado: true, cap: '16.2' },
  { id: 'contenido-vencido', g: 'semanal', tipo: 'periodica', dias: 7, nombre: 'Retirar contenido vencido de las listas', componente: 'Biblioteca y Producción', fuente: 'ACP', frecuencia: 'Semanal', verificado: true, cap: '17.2' },
  { id: 'respaldo', g: 'mensual', tipo: 'periodica', dias: 30, nombre: 'Exportar la configuración de Manager', componente: 'Manager', fuente: 'ACP', frecuencia: 'Mensual y antes de cada actualización', verificado: true, cap: '17.5', guia: 'respaldo-configuracion' },
  { id: 'fondo-cumple', g: 'mensual', tipo: 'periodica', dias: 30, nombre: 'Cambiar el fondo del calendario de cumpleaños', componente: 'Calendario de Cumpleaños', fuente: 'ACP', frecuencia: 'Al inicio de cada mes', verificado: true, cap: '13.5', guia: 'cumpleanos' },
  { id: 'versiones', g: 'mensual', tipo: 'periodica', dias: 30, nombre: 'Revisar si hay nuevas versiones de Manager y OBS', componente: 'GitHub Releases y Canal Desk', fuente: 'ACP', frecuencia: 'Mensual', verificado: true, cap: '17.4' },
  { id: 'capacidad', g: 'mensual', tipo: 'periodica', dias: 90, nombre: 'Re-calibrar la capacidad del equipo', componente: 'Equipo emisor', fuente: 'ACP', frecuencia: 'Trimestral y después de cambiar hardware o drivers', verificado: false, cap: '9.1', guia: 'calibrar-capacidad' },
  { id: 'actualizacion', g: 'evento', tipo: 'evento', nombre: 'Después de actualizar Manager u OBS', componente: 'Sistema completo', fuente: 'oficial', frecuencia: 'Por evento', verificado: true, cap: '17.4', chk: 'despues-cambios' },
  { id: 'nueva-cajilla', g: 'evento', tipo: 'evento', nombre: 'Puesta en servicio de una cajilla', componente: 'Cajilla IPTV', fuente: 'oficial', frecuencia: 'Por evento', verificado: true, cap: '14.1', chk: 'nueva-cajilla', guia: 'cajilla-tvplayer' },
  { id: 'cambio-direccion', g: 'evento', tipo: 'evento', nombre: 'Cambio de dirección multicast de un canal', componente: 'Producción y cajillas', fuente: 'oficial', frecuencia: 'Por evento (coordinado con Redes)', verificado: true, cap: '12.3' },
  { id: 'cambio-contrasena', g: 'evento', tipo: 'evento', nombre: 'Cambio de la contraseña de WebSocket', componente: 'OBS y Manager', fuente: 'ACP', frecuencia: 'Al cambiar el personal responsable', verificado: true, cap: '2.3' },
  { id: 'incidente', g: 'evento', tipo: 'evento', nombre: 'Registro de un incidente o corte', componente: 'Servicio', fuente: 'ACP', frecuencia: 'Por evento', verificado: true, cap: '17.6' }
];
