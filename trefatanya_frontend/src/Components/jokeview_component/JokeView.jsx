import React,{ useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Paper,
  Divider,
  IconButton,
  Badge,
} from '@mui/material';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';

const API_BASE_URL = 'http://localhost:3000/v1';

const JokeView = () => {
  const { jokeId } = useParams(); // URL paraméter kiolvasása: /jokes/:jokeId
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchJoke = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${API_BASE_URL}/jokes/${jokeId}`);
      setJoke(response.data);
    } catch (err) {
      setError('A vicc nem található vagy hiba történt a betöltése során.');
      console.error('API hiba (GET):', err);
    } finally {
      setLoading(false);
    }
  }, [jokeId]);

  useEffect(() => {
    fetchJoke();
  }, [fetchJoke]);

  const handleVote = async (voteType) => {
    setActionLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/jokes/${jokeId}/vote`, {
        vote: voteType, // 'like' vagy 'dislike'
      });
      // Frissítjük a viccet a servertől kapott új adatokkal (like/dislike szám)
      setJoke(response.data);
    } catch (err) {
      // Itt kezelhetnénk specifikusabban a hibát, pl. egy snackbar üzenettel
      console.error('Vote API hiba (POST):', err);
    } finally {
      setActionLoading(false);
    }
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
      {joke && (
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h3" component="h1" align="center" gutterBottom>
            {joke.title}
          </Typography>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            align="center"
            sx={{ mb: 2 }}
          >
            Beküldte: {joke.user}
          </Typography>
          <Divider sx={{ mb: 3 }} />
          <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
            {joke.text}
          </Typography>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              mt: 4,
              gap: 2,
            }}
          >
            <IconButton
              color="primary"
              disabled={actionLoading}
              onClick={() => handleVote('like')}
            >
              <Badge badgeContent={joke.likes} color="primary">
                <ThumbUpIcon />
              </Badge>
            </IconButton>
            <IconButton
              color="error"
              disabled={actionLoading}
              onClick={() => handleVote('dislike')}
            >
              <Badge badgeContent={joke.dislikes} color="error">
                <ThumbDownIcon />
              </Badge>
            </IconButton>
          </Box>
        </Paper>
      )}
    </Container>
  );
};

export default JokeView;