import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './login.css';

function LoginComponent() {
    const [formData, setFormData] = useState({
        email: '',
        jelszo: '' // Changed from password to match backend
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email || !formData.jelszo) {
            setError('Minden mező kitöltése kötelező!');
            return;
        }

        setError('');
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/v1/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    jelszo: formData.jelszo
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || `HTTP error! status: ${response.status}`);
            }

            // Store token and user data upon successful login
            // For simplicity, we use localStorage. In a real app, consider more secure options.
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));

            console.log('Sikeres bejelentkezés:', data);
            // TODO: Update global state (e.g., with Context or Redux) to reflect logged-in status
            
            navigate('/'); // Redirect to homepage
            window.location.reload();

        } catch (err) {
            setError(err.message || 'Hiba történt a bejelentkezés során.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-form-card">
                <h2>Bejelentkezés</h2>
                <form onSubmit={handleSubmit} noValidate>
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
                        <label htmlFor="jelszo">Jelszó</label>
                        <input
                            type="password"
                            id="jelszo"
                            name="jelszo"
                            placeholder="Jelszó"
                            value={formData.jelszo}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {error && <p className="error-message">{error}</p>}

                    <button type="submit" className="login-button" disabled={loading}>
                        {loading ? 'Bejelentkezés...' : 'Bejelentkezés'}
                    </button>
                </form>
                <p className="register-link">
                    Nincs még fiókod? <Link to="/register">Regisztrálj!</Link>
                </p>
            </div>
        </div>
    );
}

export default LoginComponent;
