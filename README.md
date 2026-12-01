# Button Game - Proyecto Integrador

Sistema orientado a eventos en Node.js con arquitectura por capas Model-Service-Event-View.

## Arquitectura del Sistema

```
src/
│   config/      → Variables de entorno y configuración DB
│   models/      → Entidades POO con #privados, herencia, polimorfismo
│   collections/ → Estructuras de datos: Map, Set, Stack, Queue
│   events/      → EventEmitter centralizado + listeners desacoplados
│   services/    → Lógica de negocio CRUD y procesamiento
│   workers/     → Hilos secundarios con worker_threads
│   utils/       → Serialización y manejo de I/O
│   server.js    → Entry point: Express, API REST, excepciones
└── public/      → Interfaz gráfica: HTML, CSS, eventos DOM
```

## Eventos del Catálogo

| N° | Evento | Archivo Responsable |
|----|--------|---------------------|
| 01 | Timer / Polling | `src/services/GameService.js` |
| 02 | Carga / Initialization | `src/server.js` (al iniciar) |
| 03 | Teclado / Hotkeys | `public/js/app.js` |
| 04 | Mouse / Cursor | `public/js/app.js` + canvas |
| 05 | Foco / Blur | `public/js/app.js` |
| 06 | Destrucción / Cleanup | `src/server.js` (SIGINT) |
| 07 | Archivos / File Watcher | `src/utils/FileManager.js` |
| 08 | Umbral / Alert | `src/events/listeners/alertListener.js` |
| 09 | Excepción | `src/server.js` (uncaughtException) |
| 10 | CDC / Data Change | `src/services/ScoreService.js` |
| 11 | GUI State / Render | `src/events/listeners/uiListener.js` |
| 12 | Worker Thread | `src/workers/HeavyWorker.js` |

## Guía de Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar entorno
cp .env.example .env
# Editar .env con tus credenciales de MySQL

# 3. Crear la base de datos y tabla
mysql -u root -proot < schema.sql

# 4. Iniciar el servidor
npm run dev

# 5. Abrir en navegador: http://localhost:3000
```

## Desarrolladores

- Evento 03 Teclado + 04 Mouse: `public/js/app.js`
- Evento 10 CDC + 12 Worker: `src/services/ScoreService.js`, `src/workers/HeavyWorker.js`
- Evento 09 Excepción + 01 Timer: `src/server.js`, `src/services/GameService.js`
