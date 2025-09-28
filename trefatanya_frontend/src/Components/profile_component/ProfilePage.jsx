import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from "../../api";
import {
  Container,
  Typography,
  Box,
  Avatar,
  Divider,
  TextField,
  List,
  ListItemText,
  CircularProgress,
  Alert
} from '@mui/material';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { userId } = useParams(); // Az URL-ből kapott paraméter ("me" vagy pl. "123")

  const [user, setUser] = useState(null);
  const [allJokes, setAllJokes] = useState([]);
  const [filteredJokes, setFilteredJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProfileData = useCallback(async () => {
    setLoading(true);
    setError(null);
    let targetId = userId; // Alapértelmezetten az URL-ből jövő ID-t használjuk
    console.log(userId)
    // === A LÉNYEGI VÁLTOZÁS ITT TÖRTÉNIK ===
    // Ha az URL /profile/me, akkor a localStorage-ből próbáljuk kiolvasni az ID-t.
    if (userId === 'me') {
      try {
        const userDataString = localStorage.getItem('user');
        if (!userDataString) {
          throw new Error('Nincs bejelentkezett felhasználó.');
        }
        const userData = JSON.parse(userDataString);
        if (!userData || !userData.id) {
          throw new Error('A felhasználói adatok hiányosak.');
        }
        targetId = userData.id; // Felülírjuk a targetId-t a localStorage-ből származóval
      } catch (err) {
        console.error('Hiba a localStorage feldolgozása során:', err);
        setError(err.message || 'Hiba a felhasználói adatok beolvasásakor.');
        setLoading(false);
        return; // Megszakítjuk a végrehajtást, mert nincs ID, amivel dolgozhatnánk
      }
    }

    if (!targetId) {
      setError('Nincs megadva felhasználói azonosító.');
      setLoading(false);
      return;
    }

    try {
      // Az API hívások már a helyesen meghatározott 'targetId'-t használják
      const userEndpoint = `/profile/${targetId}`;
      const jokesEndpoint = `/profile/${targetId}/jokes`;

      const [userResponse, jokesResponse] = await Promise.all([
        api.get(userEndpoint),
        api.get(jokesEndpoint),
      ]);

      setUser(userResponse.data);
      setAllJokes(jokesResponse.data.jokes || []);
    } catch (err) {
      setError('Hiba történt a profiladatok betöltése közben.');
      console.error('API hiba (GET):', err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

  // A kliens oldali keresési logika változatlan
  useEffect(() => {
    const filtered = allJokes.filter((joke) =>
      joke.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredJokes(filtered);
  }, [allJokes, searchTerm]);

  const handleJokeClick = (jokeId) => {
    navigate(`/jokes/${jokeId}`);
  };

  // A JSX rész teljesen változatlan
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {user && (
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56, mr: 2 }}>
            {user.username ? user.username[0].toUpperCase() : '?'}
          </Avatar>
          <Typography variant="h4" component="h1">
            {user.username}
          </Typography>
        </Box>
      )}
      <Divider sx={{ mb: 3 }} />
      <Typography variant="h5" gutterBottom>
        {`${user?.username || 'Felhasználó'} Viccei`}
      </Typography>
      <TextField
        fullWidth
        label="Keresés a viccek között"
        variant="outlined"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 2 }}
        InputProps={{ /* ... */ }}
      />
      {filteredJokes.length > 0 ? (
        <List>
          {filteredJokes.map((joke) => (
            <ListItemText
            primary={joke.title}
            secondary={
              joke.text && joke.text.length > 100
                ? `${joke.text.substring(0, 100)}...`
                : joke.text
            }
          />
          ))}
        </List>
      ) : (
        <Alert severity="info">{/* ... */}</Alert>
      )}
    </Container>
  );
};

export default ProfilePage;