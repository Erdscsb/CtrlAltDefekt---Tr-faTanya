import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import AdminPanel from './Components/admin_component/AdminDashBoard';
import AdminJokesManagement from './Components/admin_component/adminJokeManagement';
import AdminJokesOverview from './Components/admin_component/adminAllJokesOverview';
import AppHeader from './Components/header_component/header';
function HomePage() {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main content of the home page.</p>
    </div>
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

  return (
    <Router>
      <AppHeader />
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
    </Router>
  );
}

//TODO: Főoldal elkészítése, menü, regisztráció, bejelentkezés, stb.

export default App
