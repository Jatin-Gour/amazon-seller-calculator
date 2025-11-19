import React from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoIcon from '@mui/icons-material/Info';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CalculateIcon from '@mui/icons-material/Calculate';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';

const About = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      {/* Hero Section */}
      <Box textAlign="center" mb={5}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          📘 About This Project
        </Typography>
        <Typography variant="h6" maxWidth="800px" mx="auto" color="textSecondary">
          Welcome to India’s all-in-one marketplace pricing calculator designed
          for sellers on Amazon, Flipkart, Meesho, and Ajio! Learn how our tool
          helps increase your profits by breaking down every fee involved.
        </Typography>
      </Box>

      {/* Grid Features */}
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <CalculateIcon fontSize="large" color="primary" />
                <Typography variant="h6">Intelligent Profit Calculator</Typography>
              </Box>
              <Typography variant="body1" color="textSecondary">
                Enter your product cost and desired profit — and let the calculator
                work backward to suggest a selling price after all platform fees
                are handled.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <LocalShippingIcon fontSize="large" color="success" />
                <Typography variant="h6">Supports Major Platforms</Typography>
              </Box>
              <Typography variant="body1" color="textSecondary">
                Calculate cross-platform pricing easily — Amazon, Flipkart, Meesho and Ajio — to analyze where you earn the best profit.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <MonetizationOnIcon fontSize="large" color="warning" />
                <Typography variant="h6">GST & Fee Breakdown</Typography>
              </Box>
              <Typography variant="body1" color="textSecondary">
                Automatically calculates GST based on category, along with referral, shipping, closing, and FBA fees. 100% transparent.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <InfoIcon fontSize="large" color="error" />
                <Typography variant="h6">For All Seller Levels</Typography>
              </Box>
              <Typography variant="body1" color="textSecondary">
                Beginner? Advanced wholeseller? This tool is designed to be simple,
                smart, and scalable — with detailed results and analysis.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Divider sx={{ my: 6 }} />

      {/* Accordion Knowledge Sections */}
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        🔍 In-Depth Knowledge Base
      </Typography>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">How Referral Fees Are Calculated</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Referral fees in marketplaces are calculated as % of your listed selling price.
            The range varies with product category:
            <ul style={{ marginLeft: '1rem' }}>
              <li>Books – 4.5%</li>
              <li>Electronics – 6%</li>
              <li>Clothing – 12%</li>
              <li>Furniture – 15%</li>
              <li>Jewelry – 20%</li>
            </ul>
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Closing Fees by Price Tier</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            A fixed charge based on price slab:
            <ul style={{ marginLeft: '1rem' }}>
              <li>₹0–250 → ₹10</li>
              <li>₹251–500 → ₹20</li>
              <li>₹501–1000 → ₹30</li>
              <li>₹1001–2500 → ₹40</li>
              <li>₹2501+ → ₹50</li>
            </ul>
            Closing fees typically apply per item sold.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Shipping Fee Insights</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Shipping varies based on product's weight and delivery zone:
            <ul style={{ marginLeft: '1rem' }}>
              <li>Local (up to 500g): ₹35</li>
              <li>Regional (up to 1kg): ₹45</li>
              <li>National (up to 1kg): ₹60</li>
            </ul>
            Higher weight slabs attract larger fees.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">FBA Fee Explanation</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            FBA (Fulfilled by Amazon) includes additional services like handling,
            packaging, warehousing etc. It adds storage/storage + return charges
            depending on time of year and volume.
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Real Example Calculation</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Suppose you're selling a T-shirt that costs you ₹200 and you want ₹100 profit.
            The platform (e.g., Amazon) may apply:
            <ul style={{ marginLeft: '1rem' }}>
              <li>Referral: ₹45 (15%)</li>
              <li>Closing: ₹30</li>
              <li>Shipping: ₹40</li>
              <li>GST on fees: ₹17</li>
            </ul>
            Total fees = ₹132. So your minimum listing price should be ₹432 (₹200 + ₹132 + ₹100)
          </Typography>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="h6">Best Practices for Sellers</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            <ul style={{ marginLeft: '1rem' }}>
              <li>Always track per-unit profitability</li>
              <li>Factor in return rate + ad spends</li>
              <li>Use lighter packaging materials to reduce shipping</li>
              <li>Compare fees across platforms before launching new products</li>
              <li>Set dynamic prices for festive sales</li>
              <li>Register your brand to reduce fake returns</li>
            </ul>
          </Typography>
        </AccordionDetails>
      </Accordion>
    </Container>
  );
};

export default About;