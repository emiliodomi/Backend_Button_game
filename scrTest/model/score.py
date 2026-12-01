from config.db import get_connection

def save_player(name, score):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("INSERT INTO scores (nombre, puntos) VALUES (%s,%s)", (name, score))
    conn.commit()
    cur.close()
    conn.close()

def top10():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("SELECT nombre, puntos FROM scores ORDER BY puntos DESC LIMIT 10")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    return [{"name": r[0], "score": r[1]} for r in rows]

def clear_all():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM scores")
    conn.commit()
    cur.close()
    conn.close()
