import React,{ useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api'; // A központi axios példányt használjuk
import {
  Container,
  Typography,
  Box,
  Avatar,
  Divider,
  TextField,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  CircularProgress,
  Alert,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const ProfilePage = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [allJokes, setAllJokes] = useState([]);
  const [filteredJokes, setFilteredJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Adatok betöltése: 1. ID a localStorage-ből, 2. Viccek az API-ról
  const fetchProfileData = useCallback(async () => {
    setLoading(true);
    setError(null);
    let userId = null;

    try {
      // 1. LÉPÉS: Felhasználói adatok (és az ID) kiolvasása a localStorage-ből
      const userDataString = localStorage.getItem('user');
      if (!userDataString) {
        throw new Error('A felhasználói adatok nem találhatóak. Kérjük, jelentkezzen be újra.');
      }
      const userData = JSON.parse(userDataString);
      if (!userData || !userData.id || !userData.felhasznalonev) {
        throw new Error('A felhasználói adatok hiányosak.');
      }
      
      setUser(userData); // Elmentjük a usert a név és avatar megjelenítéséhez
      userId = userData.id; // Kinyerjük az ID-t a további híváshoz

    } catch (err) {
      console.error('Hiba a localStorage feldolgozása során:', err);
      setError(err.message || 'Hiba történt az adatok beolvasásakor.');
      setLoading(false);
      return; // Megszakítjuk a futást, ha már itt hiba van
    }

    try {
      // 2. LÉPÉS: API hívás a kinyert ID-val a viccek lekéréséhez
      const response = await api.get(`/users/${userId}/jokes`);
      setAllJokes(response.data.jokes || []);

    } catch (err) {
      console.error('Hiba a viccek lekérése közben:', err);
      setError('Nem sikerült betölteni a vicceket. Próbálja meg később.');
    } finally {
      setLoading(false);
    }
  }, []); // A useCallback függőségi listája üres, mert nem függ külső változóktól

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

  // Kliens oldali keresési logika (változatlan)
  useEffect(() => {
    const filtered = allJokes.filter((joke) =>
      joke.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredJokes(filtered);
  }, [allJokes, searchTerm]);

  const handleJokeClick = (jokeId) => {
    navigate(`/jokes/${jokeId}`);
  };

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
        <Box 
          sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            mb: 3 
          }}
        >
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56, mb: 1 }}>
            {user.felhasznalonev ? user.felhasznalonev[0].toUpperCase() : '?'}
          </Avatar>
          <Typography variant="h4" component="h1">
            {user.felhasznalonev}
          </Typography>
        </Box>
      )}
      <Divider sx={{ mb: 3 }} />

      <Typography variant="h5" gutterBottom>
        Saját Vicceim
      </Typography>
      <TextField
        fullWidth
        label="Keresés a vicceim között"
        variant="outlined"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      {filteredJokes.length > 0 ? (
        <List>
          {filteredJokes.map((joke) => (
            <ListItem key={joke.id} disablePadding>
              <ListItemButton onClick={() => handleJokeClick(joke.id)}>
                <ListItemText
                  primary={joke.title}
                  secondary={
                    joke.text && joke.text.length > 100
                      ? `${joke.text.substring(0, 100)}...`
                      : joke.text
                  }
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      ) : (
        <Alert severity="info">
          {searchTerm
            ? 'Nincs a keresésnek megfelelő vicced.'
            : 'Még nem küldtél be viccet.'}
        </Alert>
      )}
    </Container>
  );
};

export default ProfilePage;