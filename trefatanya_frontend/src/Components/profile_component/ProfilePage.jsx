import React,{ useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom'; // useParams importálása
import axios from 'axios';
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

const API_BASE_URL = 'http://localhost:3000/v1';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { userId } = useParams(); // URL paraméter kiolvasása: /profile/:userId

  const [user, setUser] = useState(null);
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

  const isMyProfile = !userId; // Ha nincs userId az URL-ben, akkor a saját profilunk.

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedSearchTerm(searchTerm), 500);
    return () => clearTimeout(timerId);
  }, [searchTerm]);

  const fetchProfileData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // API végpontok dinamikus kiválasztása attól függően, kinek a profilját nézzük
      const userEndpoint = isMyProfile
        ? `${API_BASE_URL}/profile/me`
        : `${API_BASE_URL}/profile/${userId}`;
      const jokesEndpoint = isMyProfile
        ? `${API_BASE_URL}/profile/my-jokes`
        : `${API_BASE_URL}/profile/${userId}/jokes`;

      const [userResponse, jokesResponse] = await Promise.all([
        axios.get(userEndpoint),
        axios.get(jokesEndpoint, { params: { search: debouncedSearchTerm } }),
      ]);

      setUser(userResponse.data);
      setJokes(jokesResponse.data.jokes || []);
    } catch (err) {
      setError('Hiba történt a profiladatok betöltése közben.');
      console.error('API hiba (GET):', err);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearchTerm, userId, isMyProfile]);

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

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
        {isMyProfile ? 'Saját Vicceim' : `${user?.username || 'Felhasználó'} Viccei`}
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

      {jokes.length > 0 ? (
        <List>
          {jokes.map((joke) => (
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
          {debouncedSearchTerm
            ? 'Nincs a keresésnek megfelelő vicced.'
            : 'Még nem küldtél be viccet.'}
        </Alert>
      )}
    </Container>
  );
};

export default ProfilePage;