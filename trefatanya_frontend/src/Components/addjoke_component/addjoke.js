import React, { useState } from 'react';
import { Container, Typography, TextField, Button, Box, Alert, CircularProgress, Select, MenuItem, InputLabel, FormControl } from '@mui/material';
import './addjoke.css'; // Import the new CSS file
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/v1'; // Adjust if your API is elsewhere

// Example categories. You might want to fetch these from your backend in the future.
const categories = [
    'Állatos',
    'Autós',
    'Közlekedés',
    'Móricka',
];

function AddJoke() {
    const [formData, setFormData] = useState({
        title: '',
        text: '',
        category: '',
    });
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccessMessage('');
        setErrorMessage('');

        // Basic validation
        if (!formData.title || !formData.text || !formData.category) {
            setErrorMessage('Kérjük, tölts ki minden kötelező mezőt!');
            setLoading(false);
            return;
        }

        try {
            // Assuming your backend expects 'title', 'text', 'category'
            // And that the user ID is handled by the backend from the token, or passed explicitly if needed.
            const token = localStorage.getItem('token'); // Get token from localStorage

            const response = await axios.post(`${API_BASE_URL}/jokes`, formData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` // Include the token in the header
                }
            });

            if (response.status === 201) { // Assuming 201 Created for successful submission
                setSuccessMessage('A vicc sikeresen beküldve! Elfogadásra vár.');
                setFormData({ title: '', text: '', category: '' }); // Clear form
            } else {
                setErrorMessage(response.data.message || 'Hiba történt a vicc beküldése során.');
            }
        } catch (error) {
            console.error('Error submitting joke:', error);
            if (error.response) {
                setErrorMessage(error.response.data.message || 'Hiba történt a szerver oldalon.');
            } else if (error.request) {
                setErrorMessage('Nincs válasz a szervertől. Kérjük, ellenőrizze az internetkapcsolatát.');
            } else {
                setErrorMessage('Ismeretlen hiba történt.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }} className="add-joke-container">
            <Typography variant="h4" component="h1" align="center" className="add-joke-title">
                Viccbeküldés
            </Typography>
            <Box component="form" onSubmit={handleSubmit} noValidate className="add-joke-form">
                <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="title"
                    label="Vicc címe"
                    name="title"
                    autoComplete="title"
                    autoFocus
                    value={formData.title}
                    onChange={handleChange}
                />
                <TextField
                    margin="normal"
                    required
                    fullWidth
                    id="text"
                    label="Vicc szövege"
                    name="text"
                    multiline
                    rows={6}
                    value={formData.text}
                    onChange={handleChange}
                />
                <FormControl fullWidth margin="normal" required>
                    <InputLabel id="category-label">Kategória</InputLabel>
                    <Select
                        labelId="category-label"
                        id="category"
                        name="category"
                        value={formData.category}
                        label="Kategória"
                        onChange={handleChange}
                    >
                        <MenuItem value="" disabled>
                            <em>Válassz kategóriát</em>
                        </MenuItem>
                        {categories.map((category) => (
                            <MenuItem key={category} value={category}>{category}</MenuItem>
                        ))}
                    </Select>
                </FormControl>
                {errorMessage && <Alert severity="error" sx={{ mt: 2 }}>{errorMessage}</Alert>}
                {successMessage && <Alert severity="success" sx={{ mt: 2 }}>{successMessage}</Alert>}
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={loading}
                    className="add-joke-submit-btn"
                >
                    {loading ? <CircularProgress size={24} color="inherit" /> : 'Vicc beküldése'}
                </Button>
            </Box>
        </Container>
    );
}

export default AddJoke;
