import React from 'react';
import { Typography, Container } from '@mui/material';
import Calculator from './Calculator';

const Home = () => {
  return (
    <Container maxWidth="false">
      <Typography variant="h3" gutterBottom sx={{ textAlign: 'center', my: 4, fontWeight: 'bold' }}>
        Amazon & Flipkart Seller Price Calculator
      </Typography>

      <Typography variant="body1" paragraph sx={{ textAlign: 'center', maxWidth: '800px', mx: 'auto', mb: 4 }}>
        Calculate the best selling price across multiple platforms (Amazon, Flipkart, Meesho, Ajio) to ensure you get your desired profit after all fees.
      </Typography>

      <Calculator />
    </Container>
  );
};

export default Home;