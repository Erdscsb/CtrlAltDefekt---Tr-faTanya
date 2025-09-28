import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import AdminPanel from './Components/admin_component/AdminDashBoard';
import AdminJokesManagement from './Components/admin_component/AdminJokeManagement';
import AdminJokesOverview from './Components/admin_component/AdminAllJokesOverview';
import AppHeader from './Components/header_component/header';
import HomePage from './Components/homepage_component/homepage';
import RegisterPage from './Components/register_component/register';
import LoginPage from './Components/login_component/login';
import ProfilePage from './Components/profile_component/ProfilePage';
import JokeView from './Components/jokeview_component/JokeView';
import AddJoke from './Components/addjoke_component/addjoke';
import AdminRoute from './Components/admin_component/AdminRoute';

/*
function Placeholder({ page }) {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-gray-600">
      <h1 className="text-2xl font-bold">{page} Page</h1>
      <p className="text-sm">Ez az oldal még fejlesztés alatt van 🚧</p>
    </div>
  );
}
*/

function App() {

  return (
    <Router>
      <AppHeader />
        <Routes>
          <Route path="*" element={<HomePage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage/>} />
          <Route path="/register" element={<RegisterPage/>} />
          <Route path="/admin" element={<><AdminRoute/><AdminPanel page="admin"/></>} />
          <Route path="/admin/adminjokesmanagement" element={<><AdminRoute/><AdminJokesManagement page="AdminJokesManagement"/></>} />
          <Route path="/admin/adminjokesmanagement/:ids" element={<><AdminRoute/><JokeView page="AdminJokesManagement"/></>} />
          <Route path="/admin/adminjokesoverview" element={<><AdminRoute/><AdminJokesOverview page="AdminJokesOverview"/></>} />
          <Route path="/admin/adminjokesoverview/:ids" element={<><AdminRoute/><JokeView page="AdminJokesOverview"/></>} />
          <Route path="/profile/" element={<ProfilePage page="profile"/>} />
          <Route path="/addjoke" element={<AddJoke page="addjoke"/>} />
        </Routes>
    </Router>
  );
}

//TODO: Főoldal elkészítése, menü, regisztráció, bejelentkezés, stb.

export default App
