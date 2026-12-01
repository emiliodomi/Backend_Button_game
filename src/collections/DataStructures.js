export class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(elemento) {
    this.items.push(elemento);
  }

  dequeue() {
    return this.items.shift();
  }

  get size() {
    return this.items.length;
  }

  get isEmpty() {
    return this.items.length === 0;
  }

  peek() {
    return this.items[0];
  }
}

export class Stack {
  constructor() {
    this.items = [];
  }

  push(elemento) {
    this.items.push(elemento);
  }

  pop() {
    return this.items.pop();
  }

  get size() {
    return this.items.length;
  }

  get isEmpty() {
    return this.items.length === 0;
  }

  peek() {
    return this.items[this.items.length - 1];
  }
}

export class UniqueSet extends Set {
  agregarUnico(elemento) {
    // Si el elemento ya existe, actualízalo; sino, agrégalo
    if (this.has(elemento)) {
      this.delete(elemento);
    }
    this.add(elemento);
    return this;
  }
}