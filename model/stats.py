from config.db import obtener_conexion

def check_players():
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    cursor.execute("select * from players")
    players = cursor.fetchall()

    cursor.close()
    connection.close()
    return players

def insert_player(name:str,orbs:int=0,streak:int=0,score:int=0):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    query = "insert into players (name,orbs,streak,score) values(%s,%s,%s,%s)"
    cursor.execute(query,(name,orbs,streak,score))
    connection.commit()
    new_id= cursor.lastrowid
    cursor.close()
    connection.close()
    return new_id

def update_player(player_id:int,orbs:int=0,streak:int=0,score:int=0,):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    query = "update players set orbs=%s,streak=%s,score=%s where id=%s"
    cursor.execute(query,(orbs,streak,score,player_id))
    connection.commit()
    affected_rows = cursor.rowcount
    cursor.close()
    connection.close()
    return affected_rows

def get_player_by_name(name: str):
    connection = get_connection()
    cursor = connection.cursor(dictionary=True)
    query = "SELECT * FROM players WHERE name = %s"
    cursor.execute(query, (name,))
    player = cursor.fetchone()
    cursor.close()
    connection.close()
    return player