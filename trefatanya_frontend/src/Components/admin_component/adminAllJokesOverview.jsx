import React, { useState, useEffect } from 'react';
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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Stack, // Grid helyett Stack-et használunk
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import api from '../../api';

const JOKES_PER_PAGE = 10; // Mivel listanézet van, lehet több is egy oldalon

const AdminAllJokesOverview = () => {
  const [allJokes, setAllJokes] = useState([]);
  const [displayedJokes, setDisplayedJokes] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Szűrési állapotok
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // <-- ÚJ ÁLLAPOT A SZŰRŐHÖZ

  useEffect(() => {
    const fetchAllJokes = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get('/jokes/all');
        setAllJokes(response.data || []);
      } catch (err) {
        setError('Hiba történt a viccek betöltése közben.');
        console.error('API hiba (GET):', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllJokes();
  }, []);

  // Kliens oldali szűrés és lapozás (KOMBINÁLT LOGIKÁVAL)
  useEffect(() => {
    let processedJokes = [...allJokes];

    // 1. Szűrés állapot szerint (ha nem az 'all' van kiválasztva)
    if (statusFilter !== 'all') {
      processedJokes = processedJokes.filter(joke => joke.statusz === statusFilter);
    }

    // 2. Szűrés keresőmező alapján
    if (searchTerm) {
      processedJokes = processedJokes.filter((joke) =>
        joke.cim.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setTotalPages(Math.ceil(processedJokes.length / JOKES_PER_PAGE));

    const paginated = processedJokes.slice(
      (page - 1) * JOKES_PER_PAGE,
      page * JOKES_PER_PAGE
    );
    setDisplayedJokes(paginated);

  }, [allJokes, searchTerm, page, statusFilter]); // <-- ÚJ FÜGGŐSÉG: statusFilter

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
    setPage(1);
  };

  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value);
    setPage(1); // Szűréskor mindig az első oldalra ugrunk
  };

  const handlePageChange = (event, value) => {
    setPage(value);
  };

  const handleStatusChange = async (jokeId, newStatus) => {
    // Optimista frissítés a törléshez
    if (newStatus === 'deleted') {
      setAllJokes((prevJokes) => prevJokes.filter((j) => j.id !== jokeId));
    } else {
      setAllJokes((prevJokes) =>
        prevJokes.map((joke) =>
          joke.id === jokeId ? { ...joke, statusz: newStatus } : joke
        )
      );
    }
    
    try {
      if (newStatus === 'deleted') {
        await api.delete(`/jokes/${jokeId}`);
      } else {
        await api.post(`/jokes/${jokeId}/${newStatus}`);
      }
    } catch (err) {
      setError(`Státusz módosítása sikertelen (ID: ${jokeId}). Kérjük frissítsen.`);
      console.error('API hiba:', err);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>
        Összes Vicc Kezelése
      </Typography>

      {/* Szűrők egy közös dobozban */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          mb: 4,
          flexWrap: 'wrap',
          gap: 2,
        }}
      >
        <TextField
          label="Keresés a viccek címében"
          variant="outlined"
          value={searchTerm}
          onChange={handleSearchChange}
          sx={{ flexGrow: 1, minWidth: '250px' }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        {/* ÚJ STÁTUSZ SZŰRŐ */}
        <FormControl sx={{ minWidth: '200px' }}>
          <InputLabel id="status-filter-label">Szűrés állapotra</InputLabel>
          <Select
            labelId="status-filter-label"
            value={statusFilter}
            label="Szűrés állapotra"
            onChange={handleStatusFilterChange}
          >
            <MenuItem value={'all'}>Minden állapot</MenuItem>
            <MenuItem value={'pending'}>Ellenőrzésre vár</MenuItem>
            <MenuItem value={'accepted'}>Elfogadott</MenuItem>
            <MenuItem value={'rejected'}>Elutasított</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 5 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {!loading && displayedJokes.length === 0 && (
        <Alert severity="info">
          Nincs a szűrési feltételeknek megfelelő találat.
        </Alert>
      )}

      {!loading && displayedJokes.length > 0 && (
        // A GRID-ET LECSERÉLTÜK STACK-RE
        <Stack spacing={3}>
          {displayedJokes.map((joke) => (
            <Card key={joke.id} variant="outlined">
              <CardContent>
                <Typography variant="h6" component="div" gutterBottom>
                  {joke.cim}
                </Typography>
                <Typography sx={{ mb: 1.5 }} color="text.secondary">
                  Beküldő: {joke.bekuldo_neve}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {joke.szoveg}
                </Typography>
              </CardContent>
              <CardActions>
                <FormControl fullWidth size="small" sx={{ maxWidth: '250px', ml: 'auto' }}>
                  <InputLabel id={`status-select-label-${joke.id}`}>
                    Státusz
                  </InputLabel>
                  <Select
                    labelId={`status-select-label-${joke.id}`}
                    value={joke.statusz || 'pending'}
                    label="Státusz"
                    onChange={(e) => handleStatusChange(joke.id, e.target.value)}
                  >
                    <MenuItem value={'accepted'}>Elfogadott</MenuItem>
                    <MenuItem value={'rejected'}>Elutasított</MenuItem>
                    {/* A "pending" opció csak akkor látszik, de nem választható */}
                    <MenuItem value={'pending'} disabled>Ellenőrzésre vár</MenuItem>
                    <MenuItem value={'deleted'}>Törlés</MenuItem>
                  </Select>
                </FormControl>
              </CardActions>
            </Card>
          ))}
        </Stack>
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