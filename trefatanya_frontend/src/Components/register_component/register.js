import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Fontos: Linkeket React Routerrel kezelünk
import './login.css'; // A feladat szerint a login.css-t használjuk, de jobb lenne egy register.css

// Komponens definíciója
function RegisterComponent() {
    // State hook-ok az űrlap adatainak és hibáinak tárolására
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [gdprChecked, setGdprChecked] = useState(false);
    const [error, setError] = useState(''); // Hibaüzeneteknek

    // Eseménykezelő, ami frissíti a state-et gépelés közben
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Eseménykezelő a form elküldéséhez
    const handleSubmit = (e) => {
        e.preventDefault(); // Megakadályozza az oldal újratöltődését

        // Egyszerű validáció
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Minden mező kitöltése kötelező!');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('A két jelszó nem egyezik!');
            return;
        }
        if (!gdprChecked) {
            setError('Az adatkezelési tájékoztató elfogadása kötelező!');
            return;
        }

        // Ha minden rendben van, töröljük a hibaüzenetet és elküldjük az adatokat
        setError('');
        console.log('Regisztrációs adatok:', formData);

        // TODO: Ide jön a backend API hívás a regisztrációs adatok elküldéséhez
        // pl. fetch('/api/register', { method: 'POST', body: JSON.stringify(formData) ... })
    };

    return (
        <div className="register-container">
            <div className="register-form-card">
                <h2>Regisztráció</h2>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                        <label htmlFor="username">Felhasználónév</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Pl. ViccMester99"
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">E-mail cím</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="valaki@pelda.hu"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">Jelszó</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Minimum 8 karakter"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="confirmPassword">Jelszó megerősítése</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Ismételje meg a jelszót"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="gdpr-checkbox-group">
                        <input
                            type="checkbox"
                            id="gdpr-agree"
                            name="gdpr-agree"
                            checked={gdprChecked}
                            onChange={() => setGdprChecked(!gdprChecked)}
                        />
                        <label htmlFor="gdpr-agree">Elfogadom az adatkezelési tájékoztatót</label>
                    </div>

                    {/* Hibaüzenet megjelenítése, ha van */}
                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="register-button">Regisztrálok</button>
                </form>
                <p className="login-link">
                    Már van fiókod? <Link to="/login">Jelentkezz be!</Link>
                </p>
            </div>
        </div>
    );
}

export default RegisterComponent;
