import 'dotenv/config';
import express from 'express';
import { query } from './config/database.js';
import { ScoreService } from './services/ScoreService.js';
import { GameService } from './services/GameService.js';
import { initAuditListener } from './events/listeners/auditListener.js';
import { initAlertListener } from './events/listeners/alertListener.js';
import { initUIListener } from './events/listeners/uiListener.js';
import { FileManager } from './utils/FileManager.js';
import { emitter } from './events/AppEventEmitter.js';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Servir archivos estáticos de la GUI
app.use(express.static('public'));

// Instanciación de servicios
const scoreService = new ScoreService();
const gameService = new GameService();

// Inicializar listeners de eventos
initAuditListener();
initAlertListener();
initUIListener();

// ----------------- RUTAS API -----------------

// GET /api/top10 - Obtener tabla de puntuaciones principales
app.get('/api/top10', async (req, res) => {
  try {
    const top = await scoreService.top10();
    res.json({ top });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/save - Guardar nuevo puntaje
app.post('/api/save', async (req, res) => {
  try {
    const { nombre, score } = req.body;
    if (!nombre || score === undefined) {
      return res.status(400).json({ error: 'Faltan nombre o score' });
    }
    const resultado = await scoreService.crear(nombre, score);
    res.json({ ok: true, score: resultado });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/clear - Limpiar todas las puntuaciones
app.post('/api/clear', async (req, res) => {
  try {
    await scoreService.eliminarTodos();
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/health - Verificación de salud del servidor
app.get('/api/health', async (req, res) => {
  try {
    await query('SELECT 1');
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ----------------- Eventos del Servidor -----------------

// Cuando el servidor arranca, emitir evento
app.listen(port, async () => {
  console.log(`🚀 Servidor Express escuchando en http://localhost:${port}`);
  await GameService.alIniciar();

  // Conectar a BD y verificar
  try {
    await query('SELECT 1');
    console.log('✅ Base de datos conectada');
    emitter.publicar('servidor:listo', {
      url: `http://localhost:${port}`,
      bd: 'conectada',
    });
  } catch (err) {
    console.error('❌ Error de conexión a BD:', err.message);
  }
});

// ----------------- Manejo Global de Excepciones -----------------

// Capturar excepciones no controladas
process.on('uncaughtException', (err) => {
  console.error('💥 Excepción no controlada:', err.message, err.stack);
  emitter.publicar('excepcion:no-controlada', {
    mensaje: err.message,
    stack: err.stack,
    hora: new Date().toISOString(),
  });
  // No salir del proceso para evitar caída del servidor
});

// Capturar promesas no manejadas
process.on('unhandledRejection', (reason) => {
  console.error('💥 Promesa no manejada:', reason);
  emitter.publicar('excepcion:no-controlada', {
    mensaje: String(reason),
    hora: new Date().toISOString(),
  });
});

// Graceful shutdown en SIGINT (evento 06: Destrucción)
process.on('SIGINT', async () => {
  console.log('🛑 Recibido SIGINT - Cerrando aplicación gracefully...');
  try {
    await gameService.detenerTimer();
    emitter.publicar('object:destroy', {
      mensaje: 'Aplicación cerrada correctamente',
      hora: new Date().toISOString(),
    });
  } catch (e) {
    console.error('Error durante cleanup:', e);
  } finally {
    process.exit(0);
  }
});