from flask import Blueprint, request, jsonify, abort
from app import db
from app.models import Vicc, Felhasznalo

# Create a Blueprint for our API routes
api_bp = Blueprint('api', __name__)

# Endpoint: GET /api/v1/jokes
@api_bp.route('/jokes', methods=['GET'])
def list_jokes():
    """Endpoint to return a list of all jokes."""

    jokes = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve')
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).all()

    jokes_list = [
        {
            'id': j.id,
            'cim': j.cim,
            'szoveg': j.szoveg,
            'statusz': j.statusz,
            'letrehozas_datum': j.letrehozas_datum,
            'bekuldo_neve': j.bekuldo_neve
        } 
        for j in jokes
    ]

    return jsonify(jokes_list)

# Endpoint: POST /api/v1/jokes
@api_bp.route('/jokes', methods=['POST'])
def add_joke():
    """Endpoint to submit a new joke."""
    data = request.get_json()
    if not data or 'cim' not in data or 'szoveg' not in data or 'bekuldo_id' not in data:
        return jsonify({"error": "Missing required fields."}), 400

    cim = data['cim']
    szoveg = data['szoveg']
    bekuldo_id = data['bekuldo_id']
    
    # 1. Create a new ORM object
    new_joke = Vicc(cim=cim, szoveg=szoveg, bekuldo_id=bekuldo_id)

    try:
        # 2. Add to the session and commit (Inserts the data)
        db.session.add(new_joke)
        db.session.commit()
        
        return jsonify({
            "message": "Joke submitted successfully.",
            "id": new_joke.id,
            "status": "pending"
        }), 201
        
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Failed to create joke: {e}"}), 500