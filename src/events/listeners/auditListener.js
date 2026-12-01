import { emitter } from '../AppEventEmitter.js';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';

const LOG_DIR = path.join(process.cwd(), 'logs');

export async function initAuditListener() {
  // Asegurar que la carpeta logs exista (no lanza error si ya existe)
  await fs.mkdir(LOG_DIR, { recursive: true });

  // Escuchar evento score:creado y registrar en archivo
  emitter.suscribir('score:creado', async (datos) => {
    const logPath = path.join(LOG_DIR, 'audit.log');
    const registro = `[${new Date().toISOString()}] SCORE CREADO - ${datos.nombre}: ${datos.puntos}\n`;
    await fs.appendFile(logPath, registro);
  });

  // Escuchar evento score:actualizado y registrar
  emitter.suscribir('score:actualizado', async (datos) => {
    const logPath = path.join(LOG_DIR, 'audit.log');
    const registro = `[${new Date().toISOString()}] SCORE ACTUALIZADO - ${datos.nombre}: ${datos.puntos}\n`;
    await fs.appendFile(logPath, registro);
  });

  // Escuchar evento score:eliminado y registrar
  emitter.suscribir('score:eliminado', async (id) => {
    const logPath = path.join(LOG_DIR, 'audit.log');
    const registro = `[${new Date().toISOString()}] SCORE ELIMINADO - ID: ${id}\n`;
    await fs.appendFile(logPath, registro);
  });
}