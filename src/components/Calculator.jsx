import React, { useState } from 'react';
import {
  Typography,
  Container,
  TextField,
  MenuItem,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
  //Paper,
  Divider,
  InputAdornment,
  Chip
} from '@mui/material';
//import { Calculate, ShoppingCart, CurrencyRupee, Percent } from '@mui/icons-material';
import { Calculate, CurrencyRupee } from '@mui/icons-material';
const Calculator = () => {
  // Platforms data
  const platforms = [
    { id: 'amazon', name: 'Amazon', color: '#FF9900', fees: { referral: 0.15, closing: 20, shipping: 40 } },
    { id: 'flipkart', name: 'Flipkart', color: '#2874f0', fees: { referral: 0.12, closing: 15, shipping: 35 } },
    { id: 'meesho', name: 'Meesho', color: '#FF69B4', fees: { referral: 0.10, closing: 10, shipping: 30 } },
    { id: 'ajio', name: 'Ajio', color: '#FF6347', fees: { referral: 0.18, closing: 25, shipping: 45 } },
  ];

  // Form state
  const [formData, setFormData] = useState({
    productCost: '',
    desiredProfit: '',
    weight: '',
    fulfillment: 'self',
    fbaFees: '',
    category: '',
  });

 
  // Results state
  const [results, setResults] = useState(null);

  const categoryInfo = {
  electronics: { referral: 0.06, gst: 18 },
  clothing: { referral: 0.12, gst: 5 },
  beauty: { referral: 0.15, gst: 18 },
  books: { referral: 0.045, gst: 5 },
  grocery: { referral: 0.06, gst: 0 },
  jewelry: { referral: 0.20, gst: 3 },
};

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Calculate selling price for all platforms

  const calculate = () => {
  const { productCost, desiredProfit, fulfillment, fbaFees, category } = formData;

  const productCostNum = parseFloat(productCost);
  const desiredProfitNum = parseFloat(desiredProfit);

  if (!productCostNum || !desiredProfitNum || !category) {
    alert("Please fill all required fields, including category.");
    return;
  }

  // ✅ 🔥 Get GST and Referral based on selected Category
  const selectedCategory = categoryInfo[category];
  const referralRate = selectedCategory?.referral || 0.12;  // default 12%
  const gstRate = selectedCategory?.gst || 18;              // default 18%

  // 🌟 Loop through platforms (Amazon, Flipkart, etc.)
  const platformResults = platforms.map(platform => {
    const fbaFee = fulfillment === 'fba' ? parseFloat(fbaFees || 0) : 0;

    let sellingPrice = productCostNum + desiredProfitNum;

    for (let i = 0; i < 10; i++) {
      const referralFee = sellingPrice * referralRate;

      const closingFee = sellingPrice <= 500 ? 20 : (sellingPrice <= 1000 ? 30 : 50);
      const shippingFee = platform.fees.shipping;

      const gstAmount = ((referralFee + closingFee + shippingFee + fbaFee) * gstRate) / 100;

      const totalFees = referralFee + closingFee + shippingFee + fbaFee + gstAmount;
      sellingPrice = productCostNum + totalFees + desiredProfitNum;
    }

    // Final detailed calculation
    const finalReferral = sellingPrice * referralRate;
    const finalClosing = sellingPrice <= 500 ? 20 : (sellingPrice <= 1000 ? 30 : 50);
    const finalShipping = platform.fees.shipping;
    const gstAmount = ((finalReferral + finalClosing + finalShipping + fbaFee) * gstRate) / 100;

    const totalFees = finalReferral + finalClosing + finalShipping + fbaFee + gstAmount;

    return {
      ...platform,
      sellingPrice: sellingPrice.toFixed(2),
      referralFee: finalReferral.toFixed(2),
      closingFee: finalClosing.toFixed(2),
      shippingFee: finalShipping.toFixed(2),
      gstAmount: gstAmount.toFixed(2),
      fbaFee: fbaFee.toFixed(2),
      totalFees: totalFees.toFixed(2),
      profit: desiredProfitNum.toFixed(2),
      profitMargin: ((desiredProfitNum / sellingPrice) * 100).toFixed(2)
    };
  });

  setResults(platformResults);
};

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Calculator Form Card */}
      <Card sx={{ p: 3, mb: 4, boxShadow: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Calculate color="primary" /> Seller Price Calculator
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Grid container spacing={3}>
            {/* Product Cost */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Product Cost (Rs)"
                name="productCost"
                type="number"
                value={formData.productCost}
                onChange={handleChange}
                fullWidth
                required
                InputProps={{
                  startAdornment: <InputAdornment position="start"><CurrencyRupee /></InputAdornment>,
                }}
              />
            </Grid>

            {/* Desired Profit */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Desired Profit (Rs)"
                name="desiredProfit"
                type="number"
                value={formData.desiredProfit}
                onChange={handleChange}
                fullWidth
                required
                InputProps={{
                  startAdornment: <InputAdornment position="start"><CurrencyRupee /></InputAdornment>,
                }}
                helperText="Profit you want after all fees"
              />
            </Grid>

            {/* Product Weight */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Product Weight (grams)"
                name="weight"
                type="number"
                value={formData.weight}
                onChange={handleChange}
                fullWidth
              />
            </Grid>

            {/* Fulfillment Method */}
            <Grid item xs={12} md={6}>
              <TextField
                select
                label="Fulfillment Method"
                name="fulfillment"
                value={formData.fulfillment}
                onChange={handleChange}
                fullWidth
              >
                <MenuItem value="self">Self-Shipped</MenuItem>
                <MenuItem value="fba">FBA (Fulfilled by Amazon)</MenuItem>
              </TextField>
            </Grid>

            {/* FBA Fees (if applicable) */}
            {formData.fulfillment === 'fba' && (
              <Grid item xs={12} md={6}>
                <TextField
                  label="FBA Fees (Rs)"
                  name="fbaFees"
                  type="number"
                  value={formData.fbaFees}
                  onChange={handleChange}
                  fullWidth
                  InputProps={{
                    startAdornment: <InputAdornment position="start"><CurrencyRupee /></InputAdornment>,
                  }}
                />
              </Grid>
            )}

             {/* Category Dropdown */}
            <Grid item xs={12} md={6}>
              <TextField
                select
                label="Product Category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                fullWidth
                required
              >
                <MenuItem value="electronics">Electronics (18% GST)</MenuItem>
                <MenuItem value="clothing">Clothing (5% GST)</MenuItem>
                <MenuItem value="beauty">Beauty (18% GST)</MenuItem>
                <MenuItem value="books">Books (5% GST)</MenuItem>
                <MenuItem value="grocery">Grocery (0% GST)</MenuItem>
                <MenuItem value="jewelry">Jewelry (3% GST)</MenuItem>
              </TextField>
            </Grid>

            {/* Calculate Button */}
            <Grid item xs={12}>
              <Button
                variant="contained"
                onClick={calculate}
                fullWidth
                sx={{
                  backgroundColor: '#FF9900',
                  '&:hover': { backgroundColor: '#e68a00' },
                  py: 1.5,
                  fontSize: '1.1rem'
                }}
                startIcon={<Calculate />}
              >
                Calculate Best Selling Price
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Results Section (Grid of Platforms) */}
      {results && (
        <>
          <Typography variant="h5" gutterBottom sx={{ mt: 2, mb: 3 }}>
            Comparison Across Platforms
          </Typography>

          <Grid container spacing={3}>
            {results.map((platform) => (
              <Grid item xs={12} md={6} lg={3} key={platform.id}>
                <Card sx={{
                  backgroundColor: `${platform.color}10`,
                  borderTop: `4px solid ${platform.color}`,
                  height: '100%'
                }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" fontWeight="bold">
                        {platform.name}
                      </Typography>
                      <Chip
                        label={`Profit: ₹${platform.profit}`}
                        color="success"
                        size="small"
                        sx={{ fontWeight: 'bold' }}
                      />
                    </Box>

                    <Divider sx={{ my: 1 }} />

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Selling Price:</strong> ₹{platform.sellingPrice}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Referral Fee ({platform.fees.referral * 100}%):</strong> ₹{platform.referralFee}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Closing Fee:</strong> ₹{platform.closingFee}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>Shipping Fee:</strong> ₹{platform.shippingFee}
                      </Typography>
                    </Box>

                    <Box sx={{ mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        <strong>GST Fees:</strong> ₹{platform.gstAmount}
                      </Typography>
                    </Box>

                    {formData.fulfillment === 'fba' && (
                      <Box sx={{ mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          <strong>FBA Fee:</strong> ₹{platform.fbaFee}
                        </Typography>
                      </Box>
                    )}

                    <Divider sx={{ my: 1 }} />

                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body1" fontWeight="bold">
                        Total Fees:
                      </Typography>
                      <Typography variant="body1" fontWeight="bold" color="error">
                        ₹{platform.totalFees}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                      <Typography variant="body1" fontWeight="bold">
                        Profit Margin:
                      </Typography>
                      <Typography variant="body1" fontWeight="bold" color="success.main">
                        {platform.profitMargin}%
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Container>
  );
};

export default Calculator;