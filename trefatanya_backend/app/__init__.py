from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from .config import Config
import os
import sys
from datetime import datetime, timedelta

db = SQLAlchemy()
bcrypt = Bcrypt()

# ====================================================================
#   Új funkció az Admin felhasználó létrehozására
# ====================================================================

def create_admin_user(app):
    """Létrehozza az alapértelmezett 'admin' felhasználót, ha még nem létezik."""
    # Importálás az app_context-on belül, hogy elkerüljük a körkörös függőséget
    from .models import Felhasznalo
    
    # Környezeti változókból vagy alapértelmezett értékekből vesszük a hitelesítő adatokat
    ADMIN_USERNAME = os.environ.get('ADMIN_USERNAME', 'admin')
    ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', 'admin@trefatanya.hu')
    # Erős jelszó alapértelmezettként: CSAK FEJLESZTÉSI CÉLRA!
    ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'admin')
    
    # Ellenőrzés, hogy az admin létezik-e már
    if Felhasznalo.query.filter_by(email=ADMIN_EMAIL).first():
        print(f"INFO: Admin felhasználó ('{ADMIN_EMAIL}') már létezik. Kihagyva a létrehozást.")
        return

    print(f"INFO: Alapértelmezett Admin felhasználó létrehozása: '{ADMIN_USERNAME}'")
    
    try:
        # Jelszó hashelése
        password_hash = bcrypt.generate_password_hash(ADMIN_PASSWORD).decode('utf-8')
        
        # Admin felhasználó létrehozása 'admin' szerepkörrel
        admin_user = Felhasznalo(
            felhasznalonev=ADMIN_USERNAME,
            email=ADMIN_EMAIL,
            jelszo_hash=password_hash,
            szerepkor='admin' 
        )
        
        db.session.add(admin_user)
        db.session.commit()
        print("INFO: Admin felhasználó sikeresen létrehozva.")
    
    except Exception as e:
        db.session.rollback()
        print(f"HIBA: Nem sikerült létrehozni az Admin felhasználót: {e}", file=sys.stderr)


# ====================================================================
#   create_app funkció
# ====================================================================

def create_app(config_class=Config):
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_object(config_class)

    # 1. KITERJESZTÉSEK INICIALIZÁLÁSA
    db.init_app(app)
    bcrypt.init_app(app)

    # 2. Register Blueprints
    from app.controllers.api import api_bp
    app.register_blueprint(api_bp, url_prefix='/api/v1')

    # 3. Create instance folder
    try:
        os.makedirs(app.instance_path)
    except OSError:
        pass

    # 4. Create Tables and Admin User within the application context
    with app.app_context():
        # Import models
        from . import models
        
        # Létrehozzuk a táblákat
        db.create_all()
        
        # Létrehozzuk az admin felhasználót (csak ha még nem létezik)
        create_admin_user(app) 

    return app