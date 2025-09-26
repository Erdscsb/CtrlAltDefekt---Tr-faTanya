from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from .config import Config

# Initialize SQLAlchemy outside of the function so it can be imported by models.py
db = SQLAlchemy()

def create_app(config_class=Config):
    app = Flask(__name__, instance_relative_config=True)
    app.config.from_object(config_class)

    # 1. Initialize Extensions
    db.init_app(app) # Attach the db object to the app

    # 2. Register Blueprints (Controllers)
    from app.controllers.api import api_bp
    app.register_blueprint(api_bp, url_prefix='/api/v1')

    # 3. Create the instance folder if it doesn't exist
    try:
        import os
        os.makedirs(app.instance_path)
    except OSError:
        pass

    # *** Database Creation Logic ***
    # This context is needed to run database commands
    with app.app_context():
        from . import models
        
        db.create_all() 
        
    return app