from flask import Flask
from flask_sqlalchemy import SQLAlchemy
# --- ÚJ IMPORT ---
from flask_bcrypt import Bcrypt
from .config import Config

db = SQLAlchemy()
# --- ÚJ PÉLDÁNY ---
bcrypt = Bcrypt()

def create_app(config_class=Config):
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_object(config_class)

    # 1. KITERJESZTÉSEK INICIALIZÁLÁSA
    db.init_app(app)
    # --- BCRYPT INICIALIZÁLÁSA ---
    bcrypt.init_app(app)

    # 2. Register Blueprints (Crucial: api.py must not rely on db.init_app to run)
    from app.controllers.api import api_bp
    app.register_blueprint(api_bp, url_prefix='/api/v1')

    # 3. Create instance folder
    try:
        import os
        os.makedirs(app.instance_path)
    except OSError:
        pass

    # 4. Create Tables within the application context
    with app.app_context():
        # *** Import models here, AFTER db.init_app() has run. ***
        from . import models
        db.create_all()

    return app