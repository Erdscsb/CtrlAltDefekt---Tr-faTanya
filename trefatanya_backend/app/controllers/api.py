from flask import Blueprint, request, jsonify, g
from sqlalchemy import func, case
# --- FRISSÍTETT IMPORT ---
from app import db, bcrypt
# --- FRISSÍTETT IMPORT ---
from app.models import Vicc, Felhasznalo, Ertekeles, SessionToken
# --- ÚJ IMPORT ---
from datetime import datetime, timedelta
import secrets # Biztonságos token generáláshoz
from functools import wraps # Dekorátor készítéséhez


# Create a Blueprint for our API routes
api_bp = Blueprint('api', __name__)

#====================================================================
#   Hitelesítést Kezelő Dekorátor
#====================================================================
def token_required(f):
    """
    Dekorátor, ami ellenőrzi a session tokent a request header-ben.
    Ha a token érvényes, a felhasználót elérhetővé teszi a 'g.current_user'-en keresztül.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        # A tokent az 'Authorization: Bearer <token>' headerből olvassuk ki
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            try:
                token = auth_header.split(" ")[1]
            except IndexError:
                return jsonify({"error": "Hibás token formátum. 'Bearer <token>' szükséges."}), 401

        if not token:
            return jsonify({"error": "Hiányzó hitelesítési token."}), 401

        session = SessionToken.query.filter_by(token=token).first()

        if not session or session.is_expired():
            return jsonify({"error": "Érvénytelen vagy lejárt token."}), 401
        
        # A bejelentkezett felhasználó adatait a 'g' globális objektumhoz csatoljuk
        g.current_user = session.user
        
        return f(*args, **kwargs)

    return decorated


#====================================================================
#   Felhasználói Fiókok Kezelése (bcrypt és Tokenek)
#====================================================================

@api_bp.route('/auth/register', methods=['POST'])
def register_user():
    data = request.get_json()
    if not data or not all(key in data for key in ['felhasznalonev', 'email', 'jelszo']):
        return jsonify({"error": "Hiányzó mezők: 'felhasznalonev', 'email', 'jelszo' szükséges."}), 400

    if Felhasznalo.query.filter_by(felhasznalonev=data['felhasznalonev']).first() or \
       Felhasznalo.query.filter_by(email=data['email']).first():
        return jsonify({"error": "A felhasználónév vagy e-mail cím már foglalt."}), 409

    # Jelszó hashelése bcrypt-tel
    password_hash = bcrypt.generate_password_hash(data['jelszo']).decode('utf-8')

    new_user = Felhasznalo(
        felhasznalonev=data['felhasznalonev'],
        email=data['email'],
        jelszo_hash=password_hash
    )
    db.session.add(new_user)
    db.session.commit()
    return jsonify({"message": "Sikeres regisztráció."}), 201

@api_bp.route('/auth/login', methods=['POST'])
def login_user():
    data = request.get_json()
    if not data or not all(key in data for key in ['email', 'jelszo']):
        return jsonify({"error": "Hiányzó mezők: 'email' és 'jelszo' szükséges."}), 400

    user = Felhasznalo.query.filter_by(email=data['email']).first()

    # Jelszó ellenőrzése bcrypt-tel
    if not user or not bcrypt.check_password_hash(user.jelszo_hash, data['jelszo']):
        return jsonify({"error": "Hibás e-mail cím vagy jelszó."}), 401

    # Session token generálása és mentése
    token = secrets.token_hex(32)
    expires_at = datetime.now() + timedelta(hours=24) # A token 24 óráig érvényes
    
    new_session = SessionToken(token=token, expires_at=expires_at, user_id=user.id)
    db.session.add(new_session)
    db.session.commit()

    return jsonify({
        "message": "Sikeres bejelentkezés.",
        "token": token,
        "expires_at": expires_at.isoformat(),
        "user": {"id": user.id, "felhasznalonev": user.felhasznalonev}
    }), 200

@api_bp.route('/auth/logout', methods=['POST'])
@token_required # Csak bejelentkezett felhasználó tud kijelentkezni
def logout_user():
    """Kijelentkezés a token törlésével."""
    auth_header = request.headers['Authorization']
    token = auth_header.split(" ")[1]
    
    session_to_delete = SessionToken.query.filter_by(token=token).first()
    if session_to_delete:
        db.session.delete(session_to_delete)
        db.session.commit()
    
    return jsonify({"message": "Sikeres kijelentkezés."}), 200


#====================================================================
#   Viccek Kezelése (Védett Végpontokkal)
#====================================================================

# --- VICC BEKÜLDÉSE (MÁR VÉDETT) ---
@api_bp.route('/jokes', methods=['POST'])
@token_required # Védett végpont, csak bejelentkezett felhasználó érheti el
def add_joke():
    """Végpont új vicc beküldésére. A beküldő a hitelesített felhasználó."""
    data = request.get_json()
    if not data or 'cim' not in data or 'szoveg' not in data:
        return jsonify({"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."}), 400

    # A beküldő ID-ját a tokenből nyerjük ki, nem a request body-ból!
    bekuldo_id = g.current_user.id

    new_joke = Vicc(cim=data['cim'], szoveg=data['szoveg'], bekuldo_id=bekuldo_id)

    db.session.add(new_joke)
    db.session.commit()
    
    return jsonify({
        "message": "Vicc sikeresen beküldve.",
        "id": new_joke.id,
        "status": "pending"
    }), 201
        

# --- SZAVAZÁS (MÁR VÉDETT) ---
@api_bp.route('/jokes/<int:joke_id>/vote', methods=['POST'])
@token_required # Védett végpont
def handle_joke_vote(joke_id):
    """
    Kezeli a szavazást. A szavazó a hitelesített felhasználó.
    Várt JSON: {"vote_type": "upvote" | "downvote" | "clear"}
    """
    data = request.get_json()
    if not data or 'vote_type' not in data:
        return jsonify({"error": "Hiányzó mező: 'vote_type'."}), 400

    # A felhasználó ID-t a tokenből vesszük, nem a request body-ból!
    user_id = g.current_user.id
    vote_type = data['vote_type'].lower()

    if not Vicc.query.get(joke_id):
        return jsonify({"error": "A vicc nem található."}), 404
    
    existing_vote = Ertekeles.query.filter_by(
        ertekeles_felhasznalo_id=user_id,
        ertekelo_vicc_id=joke_id
    ).first()

    try:
        if vote_type == 'clear':
            if existing_vote:
                db.session.delete(existing_vote)
                db.session.commit()
                return jsonify({"message": "Szavazat törölve."}), 200
            else:
                return jsonify({"message": "Nincs mit törölni."}), 200
                
        elif vote_type in ['upvote', 'downvote']:
            if existing_vote:
                if existing_vote.tipus == vote_type:
                    db.session.delete(existing_vote)
                    db.session.commit()
                    return jsonify({"message": "Szavazat visszavonva."}), 200
                else:
                    existing_vote.tipus = vote_type
                    existing_vote.datum = datetime.now().isoformat(' ', 'seconds')
                    db.session.commit()
                    return jsonify({"message": f"Szavazat módosítva: {vote_type}."}), 200
            else:
                new_vote = Ertekeles(
                    ertekeles_felhasznalo_id=user_id,
                    ertekelo_vicc_id=joke_id,
                    tipus=vote_type
                )
                db.session.add(new_vote)
                db.session.commit()
                return jsonify({"message": f"Új szavazat rögzítve: {vote_type}."}), 201
        
        else:
            return jsonify({"error": "Érvénytelen vote_type. Lehetőségek: 'upvote', 'downvote', 'clear'."}), 400

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Váratlan hiba történt: {str(e)}"}), 500
    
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

# Endpoint: GET /api/v1/pendingJokes
# Get Pending Jokes
@api_bp.route('/pendingjokes', methods=['GET'])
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
        Vicc.statusz == 'pending' # Exclude soft-deleted jokes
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