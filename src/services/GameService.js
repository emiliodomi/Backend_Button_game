import { emitter } from '../events/AppEventEmitter.js';
import { EVENTOS } from '../config/constants.js';

export class GameService {
  constructor() {
    this.tiempoTranscurrido = 0;
    this.intervalId = null;
  }

  // Evento timer/minuto: polling/heartbeat cada N segundos
  iniciarTimer(minutos = 1) {
    const milisegundos = minutos * 60 * 1000;
    this.intervalId = setInterval(() => {
      this.tiempoTranscurrido += minutos;
      emitter.publicar(EVENTOS.TIMER_MINUTO, {
        minutosTranscurridos: this.tiempoTranscurrido,
        hora: new Date().toISOString(),
      });
    }, milisegundos);
    return this.intervalId;
  }

  // Detener timer
  detenerTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  // Evento de carga del sistema al iniciar
  static async alIniciar() {
    emitter.publicar(EVENTOS.SERVIDOR_LISTO, {
      mensaje: 'Servidor Node.js listo y conectado a Base de Datos',
      hora: new Date().toISOString(),
    });
  }

  // Reiniciar juego (cleanup)
  reiniciar() {
    this.detenerTimer();
    emitter.publicar('juego:reiniciado', {
      hora: new Date().toISOString(),
    });
  }
}