from config.db import get_connection

def guardar(nombre, puntos):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("INSERT INTO scores (nombre, puntos) VALUES (%s,%s)", (nombre, puntos))
    conn.commit()
    cur.close()
    conn.close()

def top10():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT nombre, puntos FROM scores ORDER BY puntos DESC LIMIT 10")
    filas = cur.fetchall()
    cur.close()
    conn.close()
    return [{"nombre": r[0], "puntos": r[1]} for r in filas]

def borrar_todo():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM scores")
    conn.commit()
    cur.close()
    conn.close()
