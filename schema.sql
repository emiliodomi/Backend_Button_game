-- Schema para tabla scores (usado en npm run db:setup)
DROP TABLE IF EXISTS scores;
CREATE TABLE scores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(4) NOT NULL,
  puntos INT NOT NULL DEFAULT 0,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);