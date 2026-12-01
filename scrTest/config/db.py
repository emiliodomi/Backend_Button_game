import mysql.connector

DB_CONFIG = {
    'host': 'localhost',
    'port': 3306,
    'user': 'root',
    'password': '12345',
    'database': 'minijuego_db'
}

def get_connection():
    return mysql.connector.connect(**DB_CONFIG)
