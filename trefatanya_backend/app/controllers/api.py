from flask import Blueprint, request, jsonify, g
from flask_cors import CORS
from sqlalchemy import func, case
from app import db, bcrypt
from app.models import Vicc, Felhasznalo, Ertekeles, SessionToken
from datetime import datetime, timedelta
import secrets 
from functools import wraps

# Create a Blueprint for our API routes
api_bp = Blueprint('api', __name__)
CORS(api_bp, origins="http://localhost:3001")

#====================================================================
#   Hitelesítést Kezelő Dekorátorok
#====================================================================
def token_required(f):
    """
    Dekorátor, ami ellenőrzi a session tokent a request header-ben.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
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
        
        g.current_user = session.user
        
        return f(*args, **kwargs)

    return decorated

def admin_required(f):
    """
    Dekorátor, ami ellenőrzi, hogy a bejelentkezett felhasználó 'admin' szerepkörrel rendelkezik-e.
    """
    @wraps(f)
    def decorated(*args, **kwargs):
        if g.current_user.szerepkor != 'admin':
            return jsonify({"error": "Hozzáférés megtagadva. Adminisztrátori jogosultság szükséges."}), 403
        return f(*args, **kwargs)

    return decorated

#====================================================================
#   Felhasználói Fiókok Kezelése (Authentication)
#====================================================================

@api_bp.route('/auth/register', methods=['POST'])
def register_user():
    data = request.get_json()
    if not data or not all(key in data for key in ['felhasznalonev', 'email', 'jelszo']):
        return jsonify({"error": "Hiányzó mezők: 'felhasznalonev', 'email', 'jelszo' szükséges."}), 400

    if Felhasznalo.query.filter_by(felhasznalonev=data['felhasznalonev']).first() or \
       Felhasznalo.query.filter_by(email=data['email']).first():
        return jsonify({"error": "A felhasználónév vagy e-mail cím már foglalt."}), 409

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

    if not user or not bcrypt.check_password_hash(user.jelszo_hash, data['jelszo']):
        return jsonify({"error": "Hibás e-mail cím vagy jelszó."}), 401

    token = secrets.token_hex(32)
    expires_at = datetime.now() + timedelta(hours=24) 
    
    new_session = SessionToken(token=token, expires_at=expires_at, user_id=user.id)
    db.session.add(new_session)
    db.session.commit()

    return jsonify({
        "message": "Sikeres bejelentkezés.",
        "token": token,
        "expires_at": expires_at.isoformat(),
        # Feltételezzük, hogy a Felhasznalo modell tartalmazza a szerepkört
        "user": {"id": user.id, "felhasznalonev": user.felhasznalonev, "szerepkor": user.szerepkor} 
    }), 200

@api_bp.route('/auth/logout', methods=['POST'])
@token_required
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
#   Felhasználói Profil (ÚJ Végpont)
#====================================================================

@api_bp.route('/profile', methods=['GET'])
@token_required
def get_user_profile():
    """Végpont a bejelentkezett felhasználó profiladatainak lekérésére."""
    user = g.current_user
    
    return jsonify({
        "id": user.id,
        "felhasznalonev": user.felhasznalonev,
        "email": user.email,
        "szerepkor": user.szerepkor,
        "regisztracio_datum": user.regisztracio_datum
    }), 200

#====================================================================
#   Viccek Kezelése
#====================================================================

@api_bp.route('/jokes', methods=['POST'])
@token_required 
def add_joke():
    """Végpont új vicc beküldésére. A beküldő a hitelesített felhasználó."""
    data = request.get_json()
    if not data or 'cim' not in data or 'szoveg' not in data:
        return jsonify({"error": "Hiányzó mezők: 'cim' és 'szoveg' szükséges."}), 400

    bekuldo_id = g.current_user.id
    new_joke = Vicc(cim=data['cim'], szoveg=data['szoveg'], bekuldo_id=bekuldo_id)

    db.session.add(new_joke)
    db.session.commit()
    
    return jsonify({
        "message": "Vicc sikeresen beküldve.",
        "id": new_joke.id,
        "status": "pending"
    }), 201
        
@api_bp.route('/jokes/<int:joke_id>/vote', methods=['POST'])
@token_required
def handle_joke_vote(joke_id):
    """Kezeli a szavazást. A szavazó a hitelesített felhasználó."""
    data = request.get_json()
    if not data or 'vote_type' not in data:
        return jsonify({"error": "Hiányzó mező: 'vote_type'."}), 400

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
    
@api_bp.route('/jokes/<int:joke_id>', methods=['GET'])
def get_single_joke(joke_id):
    """Endpoint to return a single joke by its ID, with submitter details and net score."""
    
    net_score = func.sum(
        case(
            (Ertekeles.tipus == 'upvote', 1),
            (Ertekeles.tipus == 'downvote', -1),
            else_=0
        )
    ).label('net_score')

    joke = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve'),
        net_score
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).outerjoin(
        Ertekeles, 
        Vicc.id == Ertekeles.ertekelo_vicc_id
    ).filter(
        Vicc.id == joke_id
    ).group_by(
        Vicc.id, Vicc.cim, Vicc.szoveg, Vicc.statusz, Vicc.letrehozas_datum, Felhasznalo.felhasznalonev
    ).first()

    if not joke:
        return jsonify({"error": f"Joke with ID {joke_id} not found."}), 404

    joke_data = {
        'id': joke.id,
        'cim': joke.cim,
        'szoveg': joke.szoveg,
        'statusz': joke.statusz,
        'letrehozas_datum': joke.letrehozas_datum,
        'bekuldo_neve': joke.bekuldo_neve,
        'net_score': int(joke.net_score) if joke.net_score is not None else 0 
    }

    return jsonify(joke_data)

@api_bp.route('/jokes/<int:joke_id>', methods=['DELETE'])
@token_required # Védelem hozzáadva: csak bejelentkezett felhasználó törölhet
def soft_delete_joke(joke_id):
    """Endpoint to soft delete a joke by setting its status to 'deleted'."""
    
    joke = Vicc.query.get(joke_id)

    if not joke:
        return jsonify({"error": f"Joke with ID {joke_id} not found."}), 404

    # (OPCIONÁLIS) Itt lehetne ellenőrizni, hogy a felhasználó admin, VAGY a vicc beküldője
    if g.current_user.id != joke.bekuldo_id and g.current_user.szerepkor != 'admin':
        return jsonify({"error": "Nincs jogosultsága a vicc törléséhez."}), 403


    if joke.statusz == 'deleted':
        return jsonify({"message": f"Joke ID {joke_id} is already marked as deleted."}), 200

    try:
        joke.statusz = 'deleted'
        db.session.commit()
        
        return jsonify({
            "message": f"Joke ID {joke_id} has been successfully soft-deleted.",
            "new_status": joke.statusz
        }), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Failed to update joke status."}), 500

#====================================================================
#   Jóváhagyás/Elutasítás (Admin Végpontok)
#====================================================================

@api_bp.route('/jokes/<int:joke_id>/accepted', methods=['POST'])
@token_required
@admin_required
def accept_joke(joke_id):
    """Jóváhagyja (elfogadja) a viccet ('pending' -> 'accepted')."""
    return _update_joke_status(joke_id, 'accepted', 'Jóváhagyva')

@api_bp.route('/jokes/<int:joke_id>/rejected', methods=['POST'])
@token_required
@admin_required
def reject_joke(joke_id):
    """Elutasítja a viccet ('pending' -> 'rejected')."""
    return _update_joke_status(joke_id, 'rejected', 'Elutasítva')

def _update_joke_status(joke_id, new_status, action_hu):
    """Segédfüggvény a státusz frissítéséhez."""
    joke = Vicc.query.get(joke_id)

    if not joke:
        return jsonify({"error": f"Vicc ID {joke_id} nem található."}), 404
    
    if joke.statusz == new_status:
        return jsonify({"message": f"A vicc már {action_hu.lower()} állapotban van."}), 200

    try:
        joke.statusz = new_status
        db.session.commit()
        
        return jsonify({
            "message": f"Vicc ID {joke_id} státusza sikeresen módosítva: {action_hu}.",
            "new_status": new_status
        }), 200

    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Sikertelen státusz frissítés."}), 500


#====================================================================
#   Listázás Végpontok (Fixált nevekkel és szűréssel)
#====================================================================

# 1. CSAK ELFOGADOTT VICCEK LISTÁJA (Nyilvános /jokes)
@api_bp.route('/jokes', methods=['GET'])
def list_accepted_jokes(): 
    """Végpont, amely CSAK az 'accepted' státuszú vicceket listázza (nyilvános)."""
    return _list_jokes_by_status('accepted')

# 2. ÖSSZES VICC LISTÁJA (Admin/Moderátor használatra - /jokes/all)
@api_bp.route('/jokes/all', methods=['GET'])
@token_required
@admin_required
def list_all_jokes(): 
    """Végpont, amely az ÖSSZES (accepted, pending, rejected) viccet listázza."""
    # A status_filter=None jelzi a segédfüggvénynek, hogy minden aktív vicc kell.
    return _list_jokes_by_status(status_filter=None) 

# 3. Függőben lévő viccek listája (Admin/Moderátor használatra - /jokes/pending)
@api_bp.route('/jokes/pending', methods=['GET'])
@token_required
@admin_required
def list_pending_jokes(): 
    """Végpont, amely CSAK a 'pending' státuszú vicceket listázza."""
    return _list_jokes_by_status('pending')

# --- MÓDOSÍTOTT VÉGPONT: EGY FELHASZNÁLÓ VICCEI ---
@api_bp.route('/users/<int:user_id>/jokes', methods=['GET'])
@token_required # Hitelesítés szükséges a jogosultság ellenőrzéséhez
def list_user_jokes(user_id):
    """
    Végpont, amely egy adott felhasználó (user_id) vicceit listázza.
    Ha a felhasználó a saját vicceit kéri le (vagy admin), látja a pending/rejected vicceket is.
    """
    user_exists = Felhasznalo.query.get(user_id)
    if not user_exists:
        return jsonify({"error": f"Felhasználó ID {user_id} nem található."}), 404
        
    # Jogosultság ellenőrzése
    is_owner_or_admin = (g.current_user.id == user_id) or (g.current_user.szerepkor == 'admin')
    
    if is_owner_or_admin:
        # A tulajdonos vagy admin látja az összes viccet (pending, rejected, accepted)
        status_filter = None 
    else:
        # Mindenki más csak az elfogadott vicceket látja
        status_filter = 'accepted'
    
    jokes_list = _list_user_jokes_query(user_id=user_id, status_filter=status_filter)
    return jsonify(jokes_list)

# --- SEGÉDFÜGGVÉNY: FELHASZNÁLÓ VICCEINEK LEKÉRDEZÉSE ---
def _list_user_jokes_query(user_id, status_filter):
    """
    Segédfüggvény egy adott felhasználó vicceinek lekérdezésére státuszszűrővel.
    """
    net_score = func.sum(
        case(
            (Ertekeles.tipus == 'upvote', 1),
            (Ertekeles.tipus == 'downvote', -1),
            else_=0
        )
    ).label('net_score')

    query = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve'),
        net_score
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).outerjoin(
        Ertekeles, 
        Vicc.id == Ertekeles.ertekelo_vicc_id
    ).filter(
        Vicc.bekuldo_id == user_id # Szűrés a felhasználó ID-ra
    )
    
    # Státusz szűrés (ha status_filter=None, akkor nem szűrünk, de a deleted-et kizárjuk alább)
    if status_filter:
        query = query.filter(Vicc.statusz == status_filter)
    
    # Mindig kizárjuk a 'deleted' vicceket
    query = query.filter(Vicc.statusz != 'deleted')

    jokes = query.group_by(
        Vicc.id, Vicc.cim, Vicc.szoveg, Vicc.statusz, Vicc.letrehozas_datum, Felhasznalo.felhasznalonev
    ).order_by(
        Vicc.letrehozas_datum.desc()
    ).all()

    jokes_list = [
        {
            'id': j.id,
            'cim': j.cim,
            'szoveg': j.szoveg,
            'statusz': j.statusz,
            'letrehozas_datum': j.letrehozas_datum,
            'bekuldo_neve': j.bekuldo_neve,
            'net_score': int(j.net_score) if j.net_score is not None else 0
        } 
        for j in jokes
    ]

    return jokes_list

# --- EREDETI SEGÉDFÜGGVÉNY A GLOBÁLIS LISTÁKHOZ ---
def _list_jokes_by_status(status_filter):
    """Segédfüggvény a vicc listák generálásához státusz alapján."""
    
    net_score = func.sum(
        case(
            (Ertekeles.tipus == 'upvote', 1),
            (Ertekeles.tipus == 'downvote', -1),
            else_=0
        )
    ).label('net_score')

    query = db.session.query(
        Vicc.id, 
        Vicc.cim, 
        Vicc.szoveg, 
        Vicc.statusz, 
        Vicc.letrehozas_datum,
        Felhasznalo.felhasznalonev.label('bekuldo_neve'),
        net_score
    ).outerjoin(
        Felhasznalo, 
        Vicc.bekuldo_id == Felhasznalo.id
    ).outerjoin(
        Ertekeles, 
        Vicc.id == Ertekeles.ertekelo_vicc_id
    )

    if status_filter:
        # Szűrés a megadott státuszra (pl. 'accepted' vagy 'pending')
        query = query.filter(Vicc.statusz == status_filter)
    
    # Minden listázásnál kizárjuk a 'deleted' állapotú vicceket (soft delete)
    if status_filter != 'deleted':
        query = query.filter(Vicc.statusz != 'deleted')

    jokes = query.group_by(
        Vicc.id, Vicc.cim, Vicc.szoveg, Vicc.statusz, Vicc.letrehozas_datum, Felhasznalo.felhasznalonev
    ).order_by(
        Vicc.letrehozas_datum.desc()
    ).all()

    jokes_list = [
        {
            'id': j.id,
            'cim': j.cim,
            'szoveg': j.szoveg,
            'statusz': j.statusz,
            'letrehozas_datum': j.letrehozas_datum,
            'bekuldo_neve': j.bekuldo_neve,
            'net_score': int(j.net_score) if j.net_score is not None else 0
        } 
        for j in jokes
    ]

    return jsonify(jokes_list)
