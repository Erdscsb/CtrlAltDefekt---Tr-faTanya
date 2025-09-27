import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Pagination,
  Box,
  CircularProgress,
  Alert,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

//Konstansok
const API_BASE_URL = 'http://localhost:3000/v1';
const JOKES_PER_PAGE = 12; // Pl. 4 oszlop * 3 sor, vagy 3 oszlop * 4 sor

const AdminAllJokesOverview = () => {
    const [jokes, setJokes] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);

    // Debouncing a kereséshez, hogy ne terheljük feleslegesen az API-t
    useEffect(() => {
        const timerId = setTimeout(() => {
        setDebouncedSearchTerm(searchTerm);
        }, 500); // 500ms várakozás gépelés után

        return () => {
        clearTimeout(timerId);
        };
    }, [searchTerm]);

    const fetchJokes = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
        const response = await axios.get(`${API_BASE_URL}/alljokes`, {
            params: {
            page: page,
            limit: JOKES_PER_PAGE,
            search: debouncedSearchTerm,
            },
        });
        setJokes(response.data.jokes || []);
        setTotalPages(response.data.totalPages || 0);
        } catch (err) {
        setError('Hiba történt a viccek betöltése közben.');
        console.error('API hiba (GET):', err);
        } finally {
        setLoading(false);
        }
    }, [page, debouncedSearchTerm]);

    useEffect(() => {
        fetchJokes();
    }, [fetchJokes]);

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
        setPage(1); // Kereséskor mindig az első oldalról indulunk
    };

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleStatusChange = async (jokeId, newStatus) => {
        setJokes((prevJokes) =>
        prevJokes.map((joke) =>
            joke.id === jokeId ? { ...joke, status: newStatus } : joke
        )
        );

        try {
        // API hívás a státusz frissítésére. PUT vagy PATCH metódus javasolt.
        await axios.patch(`${API_BASE_URL}/jokes/${jokeId}/status`, {
            status: newStatus,
        });
        } catch (err) {
        setError(`Státusz módosítása sikertelen (ID: ${jokeId}).`);
        console.error('API hiba (PATCH):', err);
        }
    };
  return (
     <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <Typography variant="h4" component="h1">
          Összes Vicc Kezelése
        </Typography>
        <TextField
          label="Keresés a viccek címében"
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
          sx={{ minWidth: '300px' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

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
        <Alert severity="info">
          {debouncedSearchTerm
            ? 'Nincs a keresésnek megfelelő találat.'
            : 'Nincsenek megjeleníthető viccek.'}
        </Alert>
      )}

      {!loading && jokes.length > 0 && (
        <Grid container spacing={3}>
          {jokes.map((joke) => (
            <Grid item key={joke.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                variant="outlined"
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="div" gutterBottom>
                    {joke.title}
                  </Typography>
                  <Typography sx={{ mb: 1.5 }} color="text.secondary">
                    {joke.user}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {joke.text && joke.text.length > 150
                      ? `${joke.text.substring(0, 150)}...`
                      : joke.text}
                  </Typography>
                </CardContent>
                <CardActions>
                  <FormControl fullWidth size="small">
                    <InputLabel id={`status-select-label-${joke.id}`}>
                      Státusz
                    </InputLabel>
                    <Select
                      labelId={`status-select-label-${joke.id}`}
                      value={joke.status || 'PENDING'}
                      label="Státusz"
                      onChange={(e) =>
                        handleStatusChange(joke.id, e.target.value)
                      }
                    >
                      <MenuItem value={'ACTIVE'}>Aktív</MenuItem>
                      <MenuItem value={'INACTIVE'}>Inaktív</MenuItem>
                      <MenuItem value={'PENDING'}>Elfogadásra vár</MenuItem>
                    </Select>
                  </FormControl>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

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
    </Container>
  );
};

export default AdminAllJokesOverview