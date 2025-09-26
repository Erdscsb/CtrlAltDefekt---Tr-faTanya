from flask import Blueprint, request, jsonify, abort
from sqlalchemy import func, case
from app import db
from app.models import Vicc, Felhasznalo, Ertekeles
from datetime import datetime

# Create a Blueprint for our API routes
api_bp = Blueprint('api', __name__)

# Endpoint: GET /api/v1/jokes/<joke_id>
@api_bp.route('/jokes/<int:joke_id>', methods=['GET'])
def get_single_joke(joke_id):
    """Endpoint to return a single joke by its ID, with submitter details and net score."""
    
    # 1. Define the Net Score calculation
    net_score = func.sum(
        case(
            (Ertekeles.tipus == 'upvote', 1),
            (Ertekeles.tipus == 'downvote', -1),
            else_=0
        )
    ).label('net_score')

    # 2. Build the query
    joke = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve'),
        net_score # <-- Include the calculated score
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).outerjoin( # <-- New join to the Ertekeles table
        Ertekeles, 
        Vicc.id == Ertekeles.ertekelo_vicc_id
    ).filter(
        Vicc.id == joke_id # Filter for the specific joke ID
    ).group_by( # Group by the Joke ID and all other selected columns
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev
    ).first() # Get the single result

    if not joke:
        # Return 404 Not Found if the ID doesn't exist
        return jsonify({"error": f"Joke with ID {joke_id} not found."}), 404

    # 3. Serialization
    joke_data = {
        'id': joke.id,
        'cim': joke.cim,
        'szoveg': joke.szoveg,
        'statusz': joke.statusz,
        'letrehozas_datum': joke.letrehozas_datum,
        'bekuldo_neve': joke.bekuldo_neve,
        # Convert the score to an integer, defaulting to 0 if it's None (no votes)
        'net_score': int(joke.net_score) if joke.net_score is not None else 0 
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
    """Endpoint to return a list of all jokes with submitter and net score."""

    # 1. Define the Net Score calculation
    net_score = func.sum(
        case(
            # If the rating is 'upvote', count it as +1
            (Ertekeles.tipus == 'upvote', 1),
            # If the rating is 'downvote', count it as -1
            (Ertekeles.tipus == 'downvote', -1),
            # Otherwise (e.g., if there's no rating), count as 0
            else_=0
        )
    ).label('net_score')

    # 2. Build the main query
    jokes = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve'),
        net_score # <-- Include the calculated score
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).outerjoin( # <-- New join to the Ertekeles table
        Ertekeles, 
        Vicc.id == Ertekeles.ertekelo_vicc_id
    ).filter(
        Vicc.statusz != 'deleted' # Exclude soft-deleted jokes
    ).group_by( # <-- CRITICAL: Must group by all non-aggregated columns
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev
    ).order_by(
        Vicc.letrehozas_datum.desc() # Optional: order by newest first
    ).all()

    # 3. Serialize the results
    jokes_list = [
        {
            'id': j.id,
            'cim': j.cim,
            'szoveg': j.szoveg,
            'statusz': j.statusz,
            'letrehozas_datum': j.letrehozas_datum,
            'bekuldo_neve': j.bekuldo_neve,
            'net_score': int(j.net_score) if j.net_score is not None else 0 # <-- Include the score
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
    

# Endpoint: POST /api/v1/jokes/<joke_id>/vote
@api_bp.route('/jokes/<int:joke_id>/vote', methods=['POST'])
def handle_joke_vote(joke_id):
    """
    Handles upvoting, downvoting, or changing a vote.
    Expected JSON: {"user_id": 1, "vote_type": "upvote" | "downvote" | "clear"}
    """
    data = request.get_json()
    
    # 1. Validation and Setup
    if not data or 'user_id' not in data or 'vote_type' not in data:
        return jsonify({"error": "Missing required fields (user_id, vote_type)."}), 400
    
    user_id = data['user_id']
    vote_type = data['vote_type'].lower()

    # Check if the joke and user exist (Essential for integrity)
    if not Vicc.query.get(joke_id) or not Felhasznalo.query.get(user_id):
        return jsonify({"error": "Joke or User not found."}), 404
    
    # Check if a vote already exists from this user on this joke
    existing_vote = Ertekeles.query.filter_by(
        ertekeles_felhasznalo_id=user_id,
        ertekelo_vicc_id=joke_id
    ).first()

    try:
        if vote_type == 'clear':
            # ACTION: DELETE (User removed their vote)
            if existing_vote:
                db.session.delete(existing_vote)
                db.session.commit()
                return jsonify({"message": "Vote successfully cleared."}), 200
            else:
                return jsonify({"message": "No existing vote to clear."}), 200
                
        elif vote_type in ['upvote', 'downvote']:
            
            if existing_vote:
                # ACTION: UPDATE (User changed from upvote to downvote, or vice-versa)
                if existing_vote.tipus == vote_type:
                    # User clicked the same button twice: Treat as a CLEAR (toggle off)
                    db.session.delete(existing_vote)
                    db.session.commit()
                    return jsonify({"message": f"Existing {vote_type} removed (vote toggled off)."}), 200
                else:
                    # Update to the new vote type
                    existing_vote.tipus = vote_type
                    existing_vote.datum = datetime.now().isoformat(' ', 'seconds')
                    db.session.commit()
                    return jsonify({"message": f"Vote successfully changed to {vote_type}."}), 200
            else:
                # ACTION: CREATE (First-time vote)
                new_vote = Ertekeles(
                    ertekeles_felhasznalo_id=user_id,
                    ertekelo_vicc_id=joke_id,
                    tipus=vote_type,
                    datum=datetime.now().isoformat(' ', 'seconds')
                )
                db.session.add(new_vote)
                db.session.commit()
                return jsonify({"message": f"New {vote_type} successfully recorded."}), 201
        
        else:
            return jsonify({"error": "Invalid vote_type. Must be 'upvote', 'downvote', or 'clear'."}), 400

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"An unexpected error occurred during voting: {str(e)}"}), 500