import { emitter } from '../AppEventEmitter.js';

const UMbralPuntos = 100; // Umbral configurable: cuando el puntaje supera este valor

export function initAlertListener() {
  // Escuchar cada actualización de score y verificar umbral
  emitter.suscribir('score:actualizado', (datos) => {
    if (datos.puntos >= UMbralPuntos) {
      const mensaje = `🚨 ALERTA CRÍTICA: Puntaje alcanzó ${datos.puntos} (umbral: ${UMbralPuntos})`;
      emitter.publicar(EVENTOS.THRESHOLD_ALERT, {
        mensaje,
        puntaje: datos.puntos,
        nombre: datos.nombre,
        hora: new Date().toISOString(),
      });
    }
  });
}