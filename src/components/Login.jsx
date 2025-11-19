import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Alert,
  Paper
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Both fields are required.');
      return;
    }
    // TODO: Connect backend here
    navigate('/');
  };

  return (
    <Box sx={{ backgroundColor: '#f0f2f5', minHeight: '100vh', py: 10 }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4 }}>
          <Box textAlign="center" mb={3}>
            <LockOutlinedIcon
              sx={{
                fontSize: 48,
                color: '#FF9900',
                mb: 1
              }}
            />
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Welcome Back!
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Login to your seller dashboard
            </Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              label="Email"
              fullWidth
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                mt: 3,
                py: 1.5,
                backgroundColor: '#FF9900',
                fontWeight: 'bold',
                letterSpacing: '0.5px',
                '&:hover': {
                  backgroundColor: '#cc7a00',
                  boxShadow: '0px 8px 20px rgba(0,0,0,0.1)'
                },
              }}
            >
              Login
            </Button>
          </Box>

          <Typography variant="body2" color="text.secondary" mt={3} textAlign="center">
            Don't have an account? <span style={{ color: '#FF9900', cursor: 'pointer' }}>Sign up</span>
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;