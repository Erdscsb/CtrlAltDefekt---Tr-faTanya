import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Stack,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import SettingsIcon from '@mui/icons-material/Settings';

const AdminDashBoard = () => {
  let navigate = useNavigate();


  return (
     <Container maxWidth="md">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Adminisztrációs Felület
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Válassz a lehetőségek közül a folytatáshoz.
        </Typography>
      </Box>

      <Stack
        direction={{ xs: 'column', sm: 'row' }} // Mobilon egymás alatt, nagyobb képernyőn egymás mellett
        spacing={4}
        justifyContent="center"
        alignItems="center"
        sx={{ mt: 5 }}
      >
        {/* Viccek Elfogadása Gomb */}
        <Card
          sx={{
            width: 300,
            height: 300,
            display: 'flex',
            boxShadow: 3,
            '&:hover': {
              boxShadow: 6,
            },
          }}
        >
          <CardActionArea
            onClick={() => navigate("/admin/adminjokesmanagement")}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CardContent>
              <CheckCircleOutlineIcon sx={{ fontSize: 80 }} color="success" />
              <Typography variant="h5" component="div" sx={{ mt: 2 }}>
                Viccek Elfogadása
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>

        {/* Viccek Kezelése Gomb */}
        <Card
          sx={{
            width: 300,
            height: 300,
            display: 'flex',
            boxShadow: 3,
            '&:hover': {
              boxShadow: 6,
            },
          }}
        >
          <CardActionArea
            onClick={() => navigate('/admin/adminjokesoverview')}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CardContent>
              <SettingsIcon sx={{ fontSize: 80 }} color="primary" />
              <Typography variant="h5" component="div" sx={{ mt: 2 }}>
                Viccek Kezelése
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      </Stack>
    </Container>
  );
}

export default AdminDashBoard