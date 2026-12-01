import { Score } from '../models/Score.js';
import { emitter } from '../events/AppEventEmitter.js';
import { EVENTOS } from '../config/constants.js';
import { query } from '../config/database.js';

export class ScoreService {
  constructor() {
    // Registrar el emitter en la clase Score para que emita eventos
    Score.setEmitter(emitter);
  }

  // CREATE
  async crear(nombre, puntos = 0) {
    // Validación: nombre debe tener 1-4 caracteres y ser string
    if (typeof nombre !== 'string' || nombre.length < 1 || nombre.length > 4) {
      throw new Error('Nombre inválido: debe tener entre 1 y 4 caracteres');
    }
    const score = await Score.crear(nombre, puntos);
    return score;
  }

  // READ - Obtener todos los scores ordenados
  async leerTodos() {
    const [rows] = await query('SELECT * FROM scores ORDER BY puntos DESC');
    return rows.map(r => new Score({ id: r.id, nombre: r.nombre, puntos: r.puntos }));
  }

  // READ - Obtener top 10
  async top10() {
    const scores = await this.leerTodos();
    return scores.slice(0, 10).map(s => ({ nombre: s.nombre, score: s.puntos }));
  }

  // UPDATE
  async actualizar(id, datos) {
    const { nombre, puntos } = datos;
    if (nombre && (nombre.length < 1 || nombre.length > 4)) {
      throw new Error('Nombre inválido');
    }
    const score = await Score.actualizar(id, { nombre, puntos });
    return score;
  }

  // DELETE (único)
  async eliminar(id) {
    await Score.eliminar(id);
  }

  // DELETE Todos
  async eliminarTodos() {
    await query('DELETE FROM scores');
    // Emisión de evento masivo
    emitter.publicar(EVENTOS.SCORE_ELIMINADO, 'todos');
  }
}