from flask import Blueprint, request, jsonify, abort
from app import db
from app.models import Vicc, Felhasznalo

# Create a Blueprint for our API routes
api_bp = Blueprint('api', __name__)

# Endpoint: GET /api/v1/jokes/<joke_id>
@api_bp.route('/jokes/<int:joke_id>', methods=['GET'])
def get_single_joke(joke_id):
    """Endpoint to return a single joke by its ID, with submitter details."""
    
    # Use the ORM query to fetch the specific joke and join the user info
    joke = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve')
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).filter(Vicc.id == joke_id).first()

    if not joke:
        return jsonify({"error": f"Joke with ID {joke_id} not found."}), 404

    joke_data = {
        'id': joke.id,
        'cim': joke.cim,
        'szoveg': joke.szoveg,
        'statusz': joke.statusz,
        'letrehozas_datum': joke.letrehozas_datum,
        'bekuldo_neve': joke.bekuldo_neve
    }

    return jsonify(joke_data)

# Endpoint: DELETE /api/v1/jokes/<joke_id>
@api_bp.route('/jokes/<int:joke_id>', methods=['DELETE'])
def soft_delete_joke(joke_id):
    """Endpoint to soft delete a joke by setting its status to 'deleted'."""
    
    # 1. Find the joke by ID
    joke = Vicc.query.get(joke_id)

    if not joke:
        return jsonify({"error": f"Joke with ID {joke_id} not found."}), 404

    # 2. Check current status (Optional: Prevent deleting already deleted items)
    if joke.statusz == 'deleted':
        return jsonify({"message": f"Joke ID {joke_id} is already marked as deleted."}), 200

    try:
        # 3. Update the status
        joke.statusz = 'deleted'
        
        # 4. Commit the change to the database
        db.session.commit()
        
        return jsonify({
            "message": f"Joke ID {joke_id} has been successfully soft-deleted.",
            "new_status": joke.statusz
        }), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Failed to update joke status."}), 500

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
    ).filter(Vicc.statusz != 'deleted').all()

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