import { useEffect, useState } from "react";
import "./homepage.css";

function HomePage() {
  const [jokes, setJokes] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  const [votes, setVotes] = useState(() => {
    const saved = localStorage.getItem("votes");
    return saved ? JSON.parse(saved) : {};
  });
  const [sortOrder, setSortOrder] = useState("newest"); // alapértelmezett

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/jokes")
      .then((res) => res.json())
      .then((data) => setJokes(data))
      .catch((err) => console.error("Hiba a viccek betöltésekor:", err));
  }, []);

  const showMore = () => {
    setVisibleCount((prev) => prev + 5);
  };

  const handleVote = async (id, type) => {
    const currentVote = votes[id];
    let newType = type;

    if (currentVote === type) {
      newType = "clear";
    }

    try {
      const res = await fetch(`http://localhost:5000/api/v1/jokes/${id}/vote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ vote_type: newType }),
      });

      if (res.ok) {
        setJokes((prev) =>
          prev.map((joke) => {
            if (joke.id !== id) return joke;

            let newScore = joke.net_score;

            if (newType === "upvote") {
              if (currentVote === "downvote") newScore += 2;
              else newScore += 1;
            } else if (newType === "downvote") {
              if (currentVote === "upvote") newScore -= 2;
              else newScore -= 1;
            } else if (newType === "clear") {
              if (currentVote === "upvote") newScore -= 1;
              if (currentVote === "downvote") newScore += 1;
            }

            return { ...joke, net_score: newScore };
          })
        );

        const updatedVotes = { ...votes };
        if (newType === "clear") {
          delete updatedVotes[id];
        } else {
          updatedVotes[id] = newType;
        }

        setVotes(updatedVotes);
        localStorage.setItem("votes", JSON.stringify(updatedVotes));
      }
    } catch (err) {
      console.error("Hiba szavazás közben:", err);
    }
  };

  // rendezés logika
  const sortedJokes = [...jokes].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.letrehozas_datum) - new Date(a.letrehozas_datum);
    } else if (sortOrder === "oldest") {
      return new Date(a.letrehozas_datum) - new Date(b.letrehozas_datum);
    } else if (sortOrder === "mostVotes") {
      return b.net_score - a.net_score;
    }
    return 0;
  });

  return (
    <div className="homepage-container">
      <h1 className="homepage-title">Viccek</h1>

      {/* Rendezés választó */}
      <div className="sort-container">
        <label htmlFor="sort">Rendezés:</label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="newest">🆕 Legújabb</option>
          <option value="oldest">📅 Legrégebbi</option>
          <option value="mostVotes">⭐ Legtöbb szavazat</option>
        </select>
      </div>

      <ul className="joke-list">
        {sortedJokes.slice(0, visibleCount).map((joke) => {
          const userVote = votes[joke.id];

          return (
            <li key={joke.id} className="joke-card">
              <h2 className="joke-title">{joke.cim}</h2>
              <p className="joke-text">{joke.szoveg}</p>
              <div className="joke-footer">
                <span className="joke-author">👤 {joke.bekuldo_neve}</span>
                <span className="joke-date">📅 {joke.letrehozas_datum}</span>
                <span className="joke-score">⭐ {joke.net_score}</span>

                <div className="vote-buttons">
                  <button
                    className={`vote-btn up ${userVote === "upvote" ? "active" : ""}`}
                    onClick={() => handleVote(joke.id, "upvote")}
                  >
                    👍
                  </button>
                  <button
                    className={`vote-btn down ${userVote === "downvote" ? "active" : ""}`}
                    onClick={() => handleVote(joke.id, "downvote")}
                  >
                    👎
                  </button>
                </div>
              </div>
            </li>
          );
        })}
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
