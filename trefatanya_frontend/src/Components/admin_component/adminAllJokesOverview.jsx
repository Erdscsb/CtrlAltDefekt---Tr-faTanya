import React, { useState, useEffect } from 'react';
//import axios from 'axios';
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
import api from '../../api';

const JOKES_PER_PAGE = 12; // Pl. 4 oszlop * 3 sor, vagy 3 oszlop * 4 sor

const AdminAllJokesOverview = () => {
  const [allJokes, setAllJokes] = useState([]); // Ebben tároljuk az ÖSSZES viccet
  const [displayedJokes, setDisplayedJokes] = useState([]); // Ebben csak a megjelenítendő viccek vannak
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // 1. Adatok lekérése EGYSZER, a komponens betöltődésekor
  useEffect(() => {
    const fetchAllJokes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/jokes/all');
        setAllJokes(response.data.jokes || []);
      } catch (err) {
        setError('Hiba történt a viccek betöltése közben.');
        console.error('API hiba (GET):', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllJokes();
  }, []); // Üres függőségi tömb = csak egyszer fut le

  // 2. Kliens oldali szűrés és lapozás
  useEffect(() => {
    const filtered = allJokes.filter((joke) =>
      joke.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setTotalPages(Math.ceil(filtered.length / JOKES_PER_PAGE));

    const paginated = filtered.slice(
      (page - 1) * JOKES_PER_PAGE,
      page * JOKES_PER_PAGE
    );
    setDisplayedJokes(paginated);
  }, [allJokes, searchTerm, page]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(1); // Kereséskor mindig visszaugrunk az első oldalra
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleStatusChange = async (jokeId, newStatus) => {
    setAllJokes((prevJokes) =>
      prevJokes.map((joke) =>
        joke.id === jokeId ? { ...joke, status: newStatus } : joke
      )
    );
    try {
      if (newStatus==='deleted') {
        await api.delete(`/jokes/${jokeId}`);
      }else
        await api.get(`/jokes/${jokeId}/status/${newStatus}`);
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

      {!loading && displayedJokes.length === 0 && (
        <Alert severity="info">
          {searchTerm
            ? 'Nincs a keresésnek megfelelő találat.'
            : 'Nincsenek megjeleníthető viccek.'}
        </Alert>
      )}

      {!loading && displayedJokes.length > 0 && (
        <Grid container spacing={3}>
          {displayedJokes.map((joke) => (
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
                      <MenuItem value={'accepted'}>Elfogadott</MenuItem>
                      <MenuItem value={'rejected'}>Elutasított</MenuItem>
                      <MenuItem value={'deleted'}>Törlés</MenuItem>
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

export default AdminAllJokesOverview;