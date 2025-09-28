import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import AdminPanel from './Components/admin_component/AdminDashBoard';
import AdminJokesManagement from './Components/admin_component/adminJokeManagement';
import AdminJokesOverview from './Components/admin_component/adminAllJokesOverview';
import AppHeader from './Components/header_component/header';
import HomePage from './Components/homepage_component/homepage';
import RegisterPage from './Components/register_component/register';
import LoginPage from './Components/login_component/login';
import ProfilePage from './Components/profile_component/ProfilePage';
import JokeView from './Components/jokeview_component/JokeView';
import AddJoke from './Components/addjoke_component/addjoke';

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
          <Route path="/login" element={<LoginPage/>} />
          <Route path="/register" element={<RegisterPage/>} />
          <Route path="/admin" element={<AdminPanel page="admin"/>} />
          <Route path="/admin/adminjokesmanagement" element={<AdminJokesManagement page="AdminJokesManagement"/>} />
          <Route path="/admin/adminjokesmanagement/:ids" element={<JokeView page="AdminJokesManagement"/>} />
          <Route path="/admin/adminjokesoverview" element={<AdminJokesOverview page="AdminJokesOverview"/>} />
          <Route path="/admin/adminjokesoverview/:ids" element={<JokeView page="AdminJokesOverview"/>} />
          <Route path="/profile/:ids" element={<ProfilePage page="profile"/>} />
          <Route path="/add-joke" element={<AddJoke page="addjoke"/>} />
        </Routes>
    </Router>
  );
}

//TODO: Főoldal elkészítése, menü, regisztráció, bejelentkezés, stb.

export default App
