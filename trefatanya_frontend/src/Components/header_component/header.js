import { Link } from "react-router-dom";
import { useState, useEffect, Fragment } from "react";
import "./header.css";

function AppHeader() {
  const [user, setUser] = useState(null);

  // Betöltéskor lekérjük a user adatokat a LocalStorage-ból
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    setUser(savedUser);
  }, []);

  const handleLogout = () => {
    // LocalStorage ürítése
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);

    // Frissítés (opcionális)
    window.location.reload();
  };

  return (
    <header className="App-header">
      <div className="header-left-section">
        <Link to="/" className="home-btn">
          Kezdőlap
        </Link>
        <Link to="/">
          <img src="/logo.jpg" alt="logo" className="App-logo" />
        </Link>
      </div>


      <div className="header-auth-section">
        {/* Admin gomb csak admin usernek */}
        {user && user.szerepkor === "admin" && (
          <Link to="/admin" className="admin-header-btn">
            Admin
          </Link>
        )}

        {/* Bejelentkezés gomb csak akkor, ha nincs user */}
        {!user && (
          <Link to="/login" className="login-btn">
            Bejelentkezés
          </Link>
        )}
        {user && (
          <Link to="/profile" className="login-btn">
            Profil
          </Link>
        )}
        {user && (
          <Link to="/addjoke" className="login-btn">
            Vicc beküldése
          </Link>
        )}
        {/* Kijelentkezés gomb csak akkor, ha user van */}
        {user && (
          <button className="logout-btn" onClick={handleLogout}>
            Kijelentkezés
          </button>
        )}
      </div>
    </header>
  );
}

export default AppHeader;
