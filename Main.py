from flask import Flask, send_from_directory, request, jsonify
from model.score import guardar, top10, borrar_todo

app = Flask(__name__)

@app.route('/')
def index():
    return send_from_directory('.', 'minijuego.html')

@app.route('/api/save', methods=['POST'])
def save():
    d = request.get_json()
    guardar(d.get('nombre','ANON'), d.get('puntos',0))
    return jsonify({'ok': True})

@app.route('/api/top10')
def top():
    return jsonify({'top': top10()})

@app.route('/api/borrar', methods=['POST'])
def borrar():
    borrar_todo()
    return jsonify({'ok': True})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
