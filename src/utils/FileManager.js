import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import { emitter } from '../events/AppEventEmitter.js';
import { EVENTOS } from '../config/constants.js';

const LOG_DIR = path.join(process.cwd(), 'logs');

export class FileManager {
  constructor() {
    this.ensureLogDir();
  }

  ensureLogDir() {
    if (!fs.existsSync(LOG_DIR)) {
      fs.mkdirSync(LOG_DIR, { recursive: true });
    }
  }

  // Escribir archivo de forma asíncrona
  async escribir(ruta, contenido) {
    const rutaAbsoluta = path.isAbsolute(ruta) ? ruta : path.join(process.cwd(), ruta);
    await fs.writeFile(rutaAbsoluta, contenido, 'utf-8');
    return rutaAbsoluta;
  }

  // Leer archivo de forma asíncrona
  async leer(ruta) {
    const rutaAbsoluta = path.isAbsolute(ruta) ? ruta : path.join(process.cwd(), ruta);
    const contenido = await fs.readFile(rutaAbsoluta, 'utf-8');
    return contenido;
  }

  // Verificar si archivo existe
  async existe(ruta) {
    const rutaAbsoluta = path.isAbsolute(ruta) ? ruta : path.join(process.cwd(), ruta);
    try {
      await fs.access(rutaAbsoluta);
      return true;
    } catch {
      return false;
    }
  }

  // Verificar cambios en el sistema de archivos (fs.watch)
  iniciarWatcher(ruta, callback) {
    const rutaAbsoluta = path.isAbsolute(ruta) ? ruta : path.join(process.cwd(), ruta);
    fs.watch(rutaAbsoluta, (evento, nombre) => {
      callback({ evento, nombre });
    });
    return this;
  }

  // Registrar evento de cambio de archivo en auditoría
  registrarCambio(ruta) {
    const logPath = path.join(LOG_DIR, 'file-changes.log');
    const mensaje = `[${new Date().toISOString()}] Cambio en ${ruta}\n`;
    fs.appendFile(logPath, mensaje).catch(() => {});
  }
}