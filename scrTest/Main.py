from flask import Flask, send_from_directory, request, jsonify
from model.score import save_player, top10, clear_all

app = Flask(__name__)

@app.route('/')
def index():
    return send_from_directory('.', 'minijuego.html')

@app.route('/api/save', methods=['POST'])
def save():
    data = request.get_json()
    save_player(data.get('name', 'ANON'), data.get('score', 0))
    return jsonify({'ok': True})

@app.route('/api/top10')
def top():
    return jsonify({'top': top10()})

@app.route('/api/clear', methods=['POST'])
def clear():
    clear_all()
    return jsonify({'ok': True})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
