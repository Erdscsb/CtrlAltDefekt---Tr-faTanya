import React, { useState, useEffect } from 'react';
//import axios from 'axios';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Pagination,
  Box,
  CircularProgress,
  Alert,
  Stack,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import api from '../../api';

const JOKES_PER_PAGE = 5;

const AdminJokeManagement = () => {
  const [allJokes, setAllJokes] = useState([]);
  const [displayedJokes, setDisplayedJokes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllJokes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/jokes/pending');
        setAllJokes(response.data.jokes || []);
      } catch (err) {
        setError('Hiba történt a viccek betöltése közben.');
        console.error('API hiba (GET):', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllJokes();
  }, []);

  useEffect(() => {
    setTotalPages(Math.ceil(allJokes.length / JOKES_PER_PAGE));
    const paginated = allJokes.slice(
      (page - 1) * JOKES_PER_PAGE,
      page * JOKES_PER_PAGE
    );
    setDisplayedJokes(paginated);
  }, [allJokes, page]);

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleAction = async (jokeId, action) => {
    setAllJokes((prevJokes) => prevJokes.filter((joke) => joke.id !== jokeId));
    try {
      await api.put(`/jokes/${jokeId}/${action}`);
    } catch (err) {
      setError(`A művelet sikertelen volt (ID: ${jokeId}).`);
      console.error('API hiba (POST):', err);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Elfogadásra Váró Viccek
      </Typography>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error">{error}</Alert>}

      {!loading && !error && displayedJokes.length === 0 && (
         <Alert severity="info">Nincsenek elfogadásra váró viccek.</Alert>
      )}

      {!loading && displayedJokes.length > 0 && (
        <>
          <Stack spacing={3}>
            {displayedJokes.map((joke) => (
              <Card key={joke.id} variant="outlined">
                <CardContent>
                  <Typography variant="h5" component="div">
                    {joke.title}
                  </Typography>
                  <Typography sx={{ mb: 1.5 }} color="text.secondary">
                    Beküldte: {joke.user}
                  </Typography>
                  <Typography variant="body2">
                    {joke.text && joke.text.length > 500
                      ? `${joke.text.substring(0, 500)}...`
                      : joke.text}
                  </Typography>
                </CardContent>
                <CardActions disableSpacing>
                  <IconButton
                    color="success"
                    aria-label="elfogadás"
                    onClick={() => handleAction(joke.id, 'accepted')}
                  >
                    <CheckIcon />
                  </IconButton>
                  <IconButton
                    color="error"
                    aria-label="elutasítás"
                    onClick={() => handleAction(joke.id, 'rejected')}
                  >
                    <CloseIcon />
                  </IconButton>
                </CardActions>
              </Card>
            ))}
          </Stack>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Container>
  );
};

export default AdminJokeManagement;