import React from 'react'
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

// Ideális esetben a navigációt a React Router (vagy más router) kezelné.
// Itt most csak szimuláljuk a kattintást egy console.log-gal.
const handleApproveClick = () => {
  console.log('Navigálás a Viccek Elfogadása oldalra...');
  // Pl.: navigate('/admin/approve-jokes');
};

const handleManageClick = () => {
  console.log('Navigálás a Viccek Kezelése oldalra...');
  // Pl.: navigate('/admin/manage-jokes');
};

const AdminDashBoard = () => {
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
            onClick={handleApproveClick}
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
            onClick={handleManageClick}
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