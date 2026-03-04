from flask import Flask, jsonify, request
from flask_cors import CORS
from models import db, Service, Category
import requests
import json
import os

app = Flask(__name__)
CORS(app)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///nexus.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

OLLAMA_URL = os.getenv('OLLAMA_URL', 'http://localhost:11434')
OLLAMA_MODEL = os.getenv('OLLAMA_MODEL', 'llama3.2')

@app.route('/api/categories', methods=['GET'])
def get_categories():
    cats = Category.query.order_by(Category.order).all()
    return jsonify([c.to_dict() for c in cats])

@app.route('/api/services', methods=['GET'])
def get_services():
    cat_id = request.args.get('category')
    search = request.args.get('search', '')
    q = Service.query.filter_by(active=True)
    if cat_id:
        q = q.filter_by(category_id=int(cat_id))
    if search:
        q = q.filter(Service.name.ilike(f'%{search}%') | Service.description.ilike(f'%{search}%'))
    services = q.order_by(Service.name).all()
    return jsonify([s.to_dict() for s in services])

@app.route('/api/services/<int:sid>', methods=['GET'])
def get_service(sid):
    s = Service.query.get_or_404(sid)
    return jsonify(s.to_dict())

@app.route('/api/services/featured', methods=['GET'])
def get_featured():
    services = Service.query.filter_by(featured=True, active=True).limit(6).all()
    return jsonify([s.to_dict() for s in services])

@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json
    message = data.get('message', '')
    history = data.get('history', [])

    # Build context from services
    services = Service.query.filter_by(active=True).all()
    categories = Category.query.all()
    context = f"You are NexusAI, the intelligent assistant for NexusHub - a company platform with {len(services)} services across {len(categories)} categories: {', '.join([c.name for c in categories])}. Help users find services and answer questions concisely."

    messages = [{"role": "system", "content": context}] + history + [{"role": "user", "content": message}]

    try:
        resp = requests.post(f'{OLLAMA_URL}/api/chat', json={
            "model": OLLAMA_MODEL,
            "messages": messages,
            "stream": False
        }, timeout=30)
        result = resp.json()
        reply = result.get('message', {}).get('content', 'Service temporarily unavailable.')
        return jsonify({"reply": reply})
    except Exception as e:
        return jsonify({"reply": f"AI assistant offline. Please check Ollama is running. Error: {str(e)}"}), 200

@app.route('/api/stats', methods=['GET'])
def stats():
    return jsonify({
        "total_services": Service.query.filter_by(active=True).count(),
        "total_categories": Category.query.count(),
        "featured": Service.query.filter_by(featured=True, active=True).count()
    })

@app.route('/api/seed', methods=['POST'])
def seed():
    from seed_data import seed_database
    seed_database(db)
    return jsonify({"message": "Database seeded successfully"})

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
        from seed_data import seed_database
        if Category.query.count() == 0:
            seed_database(db)
    app.run(debug=True, port=5000)
