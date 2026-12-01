# Catch Coins & Avoid Arrows (Button_game)

Event-driven web minigame with a Client-Server architecture, real-time HTML5 Canvas rendering, and relational database persistence (MySQL).

## Team Members
* Emilio Dominguez Gonzalez
* Juan Pablo Salcedo Macias
* Alberto Isacc Rocha Soberanis

## System Architecture
The project follows a layered architecture separating presentation, routing, business logic, and database configuration:

```text
Button_game/
├── Main.py             # Server & REST API endpoints (Flask)
├── minijuego.html      # Frontend GUI, Canvas Engine & DOM Events
├── config/
│   └── db.py           # MySQL database connection pool/config
├── model/
│   └── score.py        # Data Access Layer (CRUD SQL queries)
├── .gitignore
└── README.md