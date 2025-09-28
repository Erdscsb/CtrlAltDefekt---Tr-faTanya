import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {
  const navigate = useNavigate();
  // Egy állapot, ami megmondja, hogy az ellenőrzés befejeződött-e és a user admin-e.
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    try {
      const userDataString = localStorage.getItem('user');
      
      if (!userDataString) {
        // Ha nincs 'user' adat, nincs bejelentkezve, vagy hiba van.
        console.error("Admin ellenőrzés: meghiusult.");
        navigate('/');
        return;
      }

      const userData = JSON.parse(userDataString);

      if (userData && userData.szerepkor === 'admin') {
        // Ha a szerepkör 'admin', akkor mindent rendben találtunk.
        setIsVerified(true);
      } else {
        // Ha a szerepkör nem 'admin', vagy hiányzik, visszairányítunk.
        console.warn("Admin ellenőrzés: A felhasználó nem admin. Visszairányítás...");
        navigate('/');
      }
    } catch (error) {
      // Bármilyen hiba (pl. hibás JSON) esetén a biztonság kedvéért visszairányítunk.
      console.error("Admin ellenőrzés: Hiba a felhasználói adatok feldolgozása közben.", error);
      navigate('/');
    }
  }, [navigate]); // A navigate-től függ, hogy stabil legyen

  // Csak akkor jelenítjük meg a védett tartalmat (a children-t),
  // ha az ellenőrzés sikeresen lefutott és a felhasználó admin.
  // Addig null-t (semmit) vagy egy töltésjelzőt jelenítünk meg.
  return isVerified ? children : null;
};

export default AdminRoute;