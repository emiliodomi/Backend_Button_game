import { Entity } from './Entity.js';
import { EVENTOS } from '../config/constants.js';
import { query } from '../config/database.js';

export class Score extends Entity {
  // Campo privado adicional
  #tabla = 'scores';

  constructor(datos = {}) {
    super(datos);
  }

  static async crear(nombre, puntos) {
    const [result] = await query(
      'INSERT INTO scores (nombre, puntos) VALUES (?, ?)',
      [nombre, puntos]
    );
    const score = new Score({
      id: result.insertId,
      nombre,
      puntos,
    });
    // Emisión de evento: score creado
    const emitter = Score._emitter;
    if (emitter) {
      emitter.emit(EVENTOS.SCORE_CREADO, score.toJSON());
    }
    return score;
  }

  static async leer(id) {
    const [rows] = await query('SELECT * FROM scores WHERE id = ?', [id]);
    if (rows.length === 0) return null;
    return new Score({
      id: rows[0].id,
      nombre: rows[0].nombre,
      puntos: rows[0].puntos,
    });
  }

  static async actualizar(id, datos) {
    const { nombre, puntos } = datos;
    await query(
      'UPDATE scores SET nombre = ?, puntos = ? WHERE id = ?',
      [nombre, puntos, id]
    );
    const score = await Score.leer(id);
    // Emisión de evento: score actualizado
    const emitter = Score._emitter;
    if (emitter) {
      emitter.emit(EVENTOS.SCORE_ACTUALIZADO, score.toJSON());
    }
    return score;
  }

  static async eliminar(id) {
    await query('DELETE FROM scores WHERE id = ?', [id]);
    // Emisión de evento: score eliminado
    const emitter = Score._emitter;
    if (emitter) {
      emitter.emit(EVENTOS.SCORE_ELIMINADO, id);
    }
  }

  static setEmitter(emitter) {
    Score._emitter = emitter;
  }
}