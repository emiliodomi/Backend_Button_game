export class Entity {
  // Campos privados nativos con #
  #id = null;
  #nombre = '';
  #puntos = 0;
  #activo = true;

  constructor(datos = {}) {
    if (new.target === Entity) {
      throw new Error('Entity es una clase abstracta. Úsala como base con extends.');
    }
    this.#id = datos.id || null;
    this.#nombre = datos.nombre || '';
    this.#puntos = datos.puntos || 0;
    this.#activo = datos.activo !== undefined ? datos.activo : true;
  }

  // Getter para id
  get id() { return this.#id; }

  // Getter para nombre
  get nombre() { return this.#nombre; }

  // Setter para nombre con validación
  set nombre(val) {
    if (typeof val !== 'string') throw new Error('nombre debe ser string');
    if (val.length < 1 || val.length > 4) throw new Error('nombre debe tener entre 1 y 4 caracteres');
    this.#nombre = val.toUpperCase();
  }

  // Getter para puntos
  get puntos() { return this.#puntos; }

  // Setter para puntos
  set puntos(val) {
    if (typeof val !== 'number') throw new Error('puntos debe ser number');
    this.#puntos = val;
  }

  // Getter para activo
  get activo() { return this.#activo; }

  // Convertir a objeto plano (para serialización JSON)
  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      puntos: this.#puntos,
      activo: this.#activo,
    };
  }

  // Validación básica
  esValido() {
    return this.#nombre.length >= 1 && this.#nombre.length <= 4 && this.#puntos >= 0;
  }
}