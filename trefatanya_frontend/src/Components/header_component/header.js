import { Link } from "react-router-dom";
import "./header.css";

function AppHeader() {
  return (
    <header className="App-header">
      {/* The menu button is removed as there is no sidebar */}
      <img src="/logo.jpg" alt="logo" className="App-logo" />
      <div className="header-auth-section">
        <Link to="/admin" className="admin-header-btn">
          Admin
        </Link>
        <Link to="/login" className="login-btn">
          Bejelentkezés
        </Link>
        {/* TODO: Bejelenkezés-kijelenkezés logika kialakítása */}
        <button className="logout-btn">Kijelentkezés</button>
      </div>
    </header>
  );
}

export default AppHeader;
