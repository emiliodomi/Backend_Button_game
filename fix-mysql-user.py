import mysql.connector

# Try connecting as root without password to set up auth
try:
    config = {
        'host': 'localhost',
        'port': 3306,
        'user': 'root'
    }
    conn = mysql.connector.connect(**config)
    print('Conexión como root sin password: OK')
    
    cursor = conn.cursor()
    
    # Create a new user for the application
    cursor.execute('CREATE USER IF NOT EXISTS \"button_user\"@\"localhost\" IDENTIFIED BY \"12345\";')
    cursor.execute('GRANT ALL PRIVILEGES ON minijuego_db.* TO \"button_user\"@\"localhost\";')
    cursor.execute('FLUSH PRIVILEGES;')
    
    cursor.close()
    conn.close()
    print('Usuario button_user creado y configurado')
    
except Exception as e:
    print(f'Error: {e}')
    # Try alternative: alter user
    try:
        config = {
            'host': 'localhost',
            'port': 3306,
            'user': 'root',
            'password': '12345'
        }
        conn = mysql.connector.connect(**config)
        print('Conexión con password: OK')
        cursor = conn.cursor()
        cursor.execute('FLUSH PRIVILEGES;')
        cursor.close()
        conn.close()
    except Exception as e2:
        print(f'Error alternativo: {e2}')