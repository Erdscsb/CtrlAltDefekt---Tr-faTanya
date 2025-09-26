import os

class Config:
    # Use absolute path for the SQLite database
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    # Database path
    DATABASE_PATH = os.path.join(os.getcwd(), 'instance', 'vicc_platform.db')
    
    # *** SQLAlchemy Configuration ***
    # The URI tells SQLAlchemy how to connect to the database
    SQLALCHEMY_DATABASE_URI = f'sqlite:///{DATABASE_PATH}'
    SQLALCHEMY_TRACK_MODIFICATIONS = False # Recommended to be False
    
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'a_new_secure_secret_key'