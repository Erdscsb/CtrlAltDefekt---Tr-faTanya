import { useState } from "react";
import { Link } from "react-router-dom";
import "./header.css";
import Sidebar from "../sidebar_component/sidebar";

function AppHeader() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleOpenSidebar = () => {
    setIsSidebarOpen(true);
    console.log("Sidebar nyitva: " + true);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
    console.log("Sidebar zárva: " + false);
  };

  return (
    <>
      <header className="App-header">
        <button className="menu-btn" onClick={handleOpenSidebar}>
          ☰
        </button>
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

      <Sidebar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />
      {isSidebarOpen && (
        <div className="overlay" onClick={handleCloseSidebar}></div>
      )}
    </>
  );
}

export default AppHeader;
