import { EventEmitter } from 'events';
import { EVENTOS } from '../config/constants.js';

class AppEventEmitter extends EventEmitter {
  constructor() {
    super();
    this._instancia = this; // Singleton internal
  }

  // Método estático para acceder a la instancia única
  static get instance() {
    if (!AppEventEmitter._instancia) {
      AppEventEmitter._instancia = new AppEventEmitter();
    }
    return AppEventEmitter._instancia;
  }

  // Publicador: emitir evento con datos
  publicar(tipo, datos) {
    this.emit(tipo, datos);
  }

  // Suscriptor: escuchar evento (devuelve función desuscripción)
  suscribir(tipo, callback) {
    this.on(tipo, callback);
    return () => this.off(tipo, callback);
  }
}

export const emitter = AppEventEmitter.instance;

// Registrar tipos de evento personalizados (opcional en Node.js, pero buena práctica)
['SERVER_READY', 'SCORE_CREATED', 'SCORE_UPDATED', 'SCORE_DELETED', 'THRESHOLD_ALERT', 'EXCEPTION_HANDLED', 'WORKER_MESSAGE', 'TIMER_MINUTO'].forEach(tipo => {
  emitter.on(tipo, () => {});
});