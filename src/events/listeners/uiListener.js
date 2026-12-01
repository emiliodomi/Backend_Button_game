import { emitter } from '../AppEventEmitter.js';

export function initUIListener() {
  // Escuchar eventos de score y notificar a la interfaz
  emitter.suscribir('score:creado', (datos) => {
    emitter.publicar('gui:score:update', {
      tipo: 'creado',
      nombre: datos.nombre,
      puntos: datos.puntos,
      hora: new Date().toISOString(),
    });
  });

  emitter.suscribir('score:actualizado', (datos) => {
    emitter.publicar('gui:score:update', {
      tipo: 'actualizado',
      nombre: datos.nombre,
      puntos: datos.puntos,
      hora: new Date().toISOString(),
    });
  });

  emitter.suscribir('score:eliminado', () => {
    emitter.publicar('gui:score:update', {
      tipo: 'eliminado',
      mensaje: 'Tabla de puntuaciones limpiada',
      hora: new Date().toISOString(),
    });
  });
}