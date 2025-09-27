import { Link } from 'react-router-dom';
import './sidebar.css';

function Sidebar({ isOpen, onClose }) {

  const handleLinkClick = () => {
    onClose(); 
  };

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <button className="close-btn" onClick={onClose}>
        &times;
      </button>

      <nav className="sidebar-nav">
        <ul>
          <li><Link to="/" onClick={handleLinkClick} className="sidebar-link">Kezdőlap</Link></li>
          <li><Link to="/login" onClick={handleLinkClick} className="sidebar-link">Bejelenkezés</Link></li>
          <li><Link to="/register" onClick={handleLinkClick} className="sidebar-link">Regisztráció</Link></li>
          <li><Link to="/admin" onClick={handleLinkClick} className="sidebar-link">Admin</Link></li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
