import { useEffect, useState } from "react";
import "./homepage.css"; // <-- külön css import

function HomePage() {
  const [jokes, setJokes] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/jokes")
      .then((res) => res.json())
      .then((data) => setJokes(data))
      .catch((err) => console.error("Hiba a viccek betöltésekor:", err));
  }, []);

  const showMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Viccek</h1>
      <ul className="joke-list">
        {jokes.slice(0, visibleCount).map((joke) => (
          <li key={joke.id} className="joke-card">
            <h2 className="joke-title">{joke.cim}</h2>
            <p className="joke-text">{joke.szoveg}</p>
            <div className="joke-footer">
              <span className="joke-author">👤 {joke.bekuldo_neve}</span>
              <span className="joke-date">📅 {joke.letrehozas_datum}</span>
              <span className="joke-score">⭐ {joke.net_score}</span>
            </div>
          </li>
        ))}
      </ul>

      {visibleCount < jokes.length && (
        <button className="show-more-btn" onClick={showMore}>
          Több mutatása
        </button>
      )}
    </div>
  );
}

export default HomePage;
