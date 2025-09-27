import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Sidebar from './Components/sidebar_component/sidebar';
import './App.css';
import AdminPanel from './Components/admin_component/AdminDashBoard';
import AdminJokesManagement from './Components/admin_component/AdminJokeManagement';
import AdminJokesOverview from './Components/admin_component/AdminAllJokesOverview';
function HomePage() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main content of the home page.</p>
    </div>
  );
}

function AppHeader({ handleOpenSidebar }) {
  /*const { isAuth, user, logout } = useAuth();*/

  return (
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
        {/*TODO: Bejelenkezés-kijelenkezés logika kialakítása*/}
        <button className="logout-btn">
          Kijelentkezés
        </button>
      </div>
    </header>
  );
}

function Placeholder({ page }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-gray-600">
      <h1 className="text-2xl font-bold">{page} Page</h1>
      <p className="text-sm">Ez az oldal még fejlesztés alatt van 🚧</p>
    </div>
  );
}

function App() {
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
    <Router>
        <div className="App">
          <Sidebar isOpen={isSidebarOpen} onClose={handleCloseSidebar} />

          {isSidebarOpen && <div className="overlay" onClick={handleCloseSidebar}></div>}

          <AppHeader handleOpenSidebar={handleOpenSidebar} /> 
          
          <main className="App-main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<Placeholder page="login"/>} />
              <Route path="/register" element={<Placeholder page="register"/>} />
              <Route path="/admin" element={<AdminPanel page="admin"/>} />
              <Route path="/admin/adminjokesmanagement" element={<AdminJokesManagement page="AdminJokesManagement"/>} />
               {/* KÉSŐBBRE, HA MÁR MEGVAN AZ API HÍVÁS <Route path="/admin/adminjokesmanagement/:ids" element={<AdminJokesManagement page="AdminJokesManagement"/>} /> */} 
              <Route path="/admin/adminjokesoverview" element={<AdminJokesOverview page="AdminJokesOverview"/>} />
               {/* KÉSŐBBRE, HA MÁR MEGVAN AZ API HÍVÁS <Route path="/admin/adminjokesoverview/:ids" element={<AdminJokesOverview page="AdminJokesOverview"/>} /> /> */} 
              <Route path="/profile" element={<Placeholder page="profile"/>} />
              <Route path="/add-joke" element={<Placeholder page="addjoke"/>} />
            </Routes>
          </main>
        </div>
    </Router>
  );
}

//TODO: Főoldal elkészítése, menü, regisztráció, bejelentkezés, stb.

export default App
