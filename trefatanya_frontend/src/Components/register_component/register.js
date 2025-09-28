import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // useNavigate a sikeres regisztráció utáni átirányításhoz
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
    const [error, setError] = useState(''); // Hibaüzeneteknek
    const navigate = useNavigate(); // Hook az átirányításhoz

    // Eseménykezelő, ami frissíti a state-et gépelés közben
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Eseménykezelő a form elküldéséhez
    const handleSubmit = async (e) => { // Aszinkron függvény az API híváshoz
        e.preventDefault();

        // Egyszerű validáció
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            setError('Minden mező kitöltése kötelező!');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setError('Kérjük, adjon meg egy érvényes e-mail címet!');
            return;
        }
        if (formData.password.length < 8) {
            setError('A jelszónak legalább 8 karakter hosszúnak kell lennie!');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('A két jelszó nem egyezik!');
            return;
        }

        setError('');

        try {
            // Adatok előkészítése a backend számára a megfelelő kulcsokkal
            const payload = {
                felhasznalonev: formData.username,
                email: formData.email,
                jelszo: formData.password
            };

            const response = await fetch('http://localhost:5000/api/v1/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            const responseData = await response.json();

            if (!response.ok) {
                // Ha a szerver hibát küld (pl. már létező felhasználónév), azt jelenítjük meg
                throw new Error(responseData.message || 'A regisztráció sikertelen!');
            }

            // Sikeres regisztráció esetén átirányítás a login oldalra
            navigate('/login');

        } catch (err) {
            setError(err.message);
        }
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
