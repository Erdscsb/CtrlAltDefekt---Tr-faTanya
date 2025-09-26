from datetime import datetime
from .__init__ import db

# Helper function to get the current time in the required format
def current_time_iso():
    return datetime.now().isoformat(' ', 'seconds')

# --- 1. Felhasznalo (User) Model ---
class Felhasznalo(db.Model):
    __tablename__ = 'Felhasznalo'
    
    id = db.Column(db.Integer, primary_key=True)
    felhasznalonev = db.Column(db.String(255), unique=True, nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False)
    jelszo_hash = db.Column(db.String(255), nullable=False)
    szerepkor = db.Column(db.String(50), nullable=False, default='user')
    regisztracio_datum = db.Column(db.String(50), nullable=False, default=current_time_iso)
    
    viccek = db.relationship('Vicc', backref='bekuldo', lazy=True)
    ertekelesek = db.relationship('Ertekeles', backref='ertekeles_felhasznalo', lazy=True)

# --- 2. Vicc (Joke) Model ---
class Vicc(db.Model):
    __tablename__ = 'Vicc'
    
    id = db.Column(db.Integer, primary_key=True)
    cim = db.Column(db.String(255), nullable=False)
    szoveg = db.Column(db.Text, nullable=False)
    statusz = db.Column(db.String(50), nullable=False, default='pending')
    letrehozas_datum = db.Column(db.String(50), nullable=False, default=current_time_iso)
    
    bekuldo_id = db.Column(db.Integer, db.ForeignKey('Felhasznalo.id', ondelete='CASCADE'), nullable=False)
    ertekelesek = db.relationship('Ertekeles', backref='ertekelo_vicc', lazy=True)
    
# --- 3. Ertekeles (Rating) Model ---
class Ertekeles(db.Model):
    __tablename__ = 'Ertekeles'
    
    id = db.Column(db.Integer, primary_key=True)
    tipus = db.Column(db.String(50), nullable=False) # e.g., 'upvote', 'downvote'
    datum = db.Column(db.String(50), nullable=False, default=current_time_iso)
    
    # Foreign Keys
    ertekeles_felhasznalo_id = db.Column(
        db.Integer, db.ForeignKey('Felhasznalo.id', ondelete='CASCADE'), nullable=False)
    ertekelo_vicc_id = db.Column(
        db.Integer, db.ForeignKey('Vicc.id', ondelete='CASCADE'), nullable=False)
        
    # Composite Unique Constraint (User can only rate a joke once)
    __table_args__ = (
        db.UniqueConstraint('ertekeles_felhasznalo_id', 'ertekelo_vicc_id'),
    )