import { workerData, parentPort } from 'worker_threads';
import { EventEmitter } from 'events';

// Recibir mensaje del hilo padre
if (workerData) {
  const { tarea, valor } = workerData;
  const emitter = new EventEmitter();

  // Simular cálculo pesado
  let resultado = 0;
  for (let i = 0; i < (valor || 1000000); i++) {
    resultado += i;
  }

  // Emitir resultado de vuelta al padre
  emitter.postMessage({
    tarea,
    resultado,
    valor,
    hora: new Date().toISOString(),
  });
}

// Exportar para que el padre pueda requerir este módulo
export default emitter;