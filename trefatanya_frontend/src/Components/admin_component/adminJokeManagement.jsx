import React, { useState, useEffect, useCallback } from 'react';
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
import axios from 'axios';

// Konstansok
const API_BASE_URL = 'http://localhost:3000/v1';
const JOKES_PER_PAGE = 5;

const AdminJokeManagement = () => {
     const [jokes, setJokes] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchJokes = useCallback(async (currentPage) => {
        setLoading(true);
        setError(null);
        try {
        const response = await axios.get(`${API_BASE_URL}/aproveneededjokes`, {
            params: {
            page: currentPage,
            limit: JOKES_PER_PAGE,
            },
        });
        // Délután átnevezni az adatbázisnak megfelelően
        setJokes(response.data.jokes || []);
        setTotalPages(response.data.totalPages || 0);
        } catch (err) {
        setError('Hiba történt a viccek betöltése közben. Próbáld újra később.');
        console.error('API hiba (GET):', err);
        } finally {
        setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchJokes(page);
    }, [page, fetchJokes]);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleAction = async (jokeId, action) => {
        setJokes((prevJokes) => prevJokes.filter((joke) => joke.id !== jokeId));

        try {
        // FRISSÍTSD DÉLUTÁN A SAJÁT APIRA!!!!! 
        await axios.post(`${API_BASE_URL}/jokeaction`, {
            id: jokeId,
            status: action, // szám vagy string, nem emlékszek, délután fixálás
        });
        } catch (err) {
        setError(
            `A művelet sikertelen volt (ID: ${jokeId}). A lista frissítése szükséges.`
        );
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

        {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
            {error}
            </Alert>
        )}

        {!loading && !error && jokes.length === 0 && (
            <Alert severity="info">Nincsenek elfogadásra váró viccek.</Alert>
        )}

        {!loading && jokes.length > 0 && (
            <>
            <Stack spacing={3}>
                {jokes.map((joke) => (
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
                        onClick={() => handleAction(joke.id, 'APPROVED')}
                    >
                        <CheckIcon />
                    </IconButton>
                    <IconButton
                        color="error"
                        aria-label="elutasítás"
                        onClick={() => handleAction(joke.id, 'REJECTED')}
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
}

export default AdminJokeManagement