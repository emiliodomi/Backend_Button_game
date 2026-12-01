import { Entity } from './Entity.js';

export class Player extends Entity {
  // Campos privados adicionales
  #simbolo = '#';
  #posicion = { x: 0, y: 0 };

  constructor(datos = {}) {
    super(datos);
    this.#posicion = { x: datos.x || 0, y: datos.y || 0 };
  }

  get simbolo() { return this.#simbolo; }

  set simbolo(val) { this.#simbolo = val; }

  get posicion() { return { ...this.#posicion }; }

  set posicion({ x, y }) {
    this.#posicion = { x: Number(x), y: Number(y) };
  }

  mover(dx, dy) {
    this.#posicion = {
      x: this.#posicion.x + dx,
      y: this.#posicion.y + dy,
    };
  }

  toJSON() {
    return {
      ...super.toJSON(),
      simbolo: this.#simbolo,
      posX: this.#posicion.x,
      posY: this.#posicion.y,
    };
  }
}