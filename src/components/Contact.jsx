import React from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  InputAdornment,
  MenuItem,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PersonIcon from '@mui/icons-material/Person';
import MessageIcon from '@mui/icons-material/Message';
import SendIcon from '@mui/icons-material/Send';
import PhoneIcon from '@mui/icons-material/Phone';
import AssignmentIcon from '@mui/icons-material/Assignment';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const reasons = [
  { value: 'support', label: 'Support' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'business', label: 'Business Inquiry' },
  { value: 'other', label: 'Other' },
];

const Contact = () => {
  return (
    <Box sx={{ backgroundColor: '#f4f6f8', py: 8, minHeight: '100vh' }}>
      <Container maxWidth="md">
        
        {/* 📬 Contact Form */}
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4, mb: 6 }}>
          <Typography variant="h4" align="center" fontWeight="bold" gutterBottom>
            📬 Get in Touch
          </Typography>
          <Typography variant="subtitle1" align="center" color="text.secondary" mb={4}>
            We'd love to hear from you! Please fill out the form below.
          </Typography>

          <Grid container spacing={3}>
            {/* Full Name */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                variant="outlined"
                fullWidth
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Email Address */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email Address"
                fullWidth
                type="email"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Mobile Number */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone Number"
                placeholder="+91 9876543210"
                fullWidth
                type="tel"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Reason for Contact */}
            <Grid item xs={12} sm={6}>
              <TextField
                select
                label="Reason for Contact"
                defaultValue=""
                fullWidth
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AssignmentIcon />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="" disabled>
                  Select reason
                </MenuItem>
                {reasons.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* Message Textarea */}
            <Grid item xs={12}>
              <TextField
                label="Your Message"
                variant="outlined"
                fullWidth
                multiline
                rows={5}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <MessageIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>

            {/* Submit Button */}
            <Grid item xs={12} textAlign="center">
              <Button
                variant="contained"
                color="primary"
                size="large"
                endIcon={<SendIcon />}
                sx={{
                  backgroundColor: '#63b1d8ff',
                  paddingX: 4,
                  paddingY: 1.5,
                  fontWeight: 'bold',
                  letterSpacing: '0.5px',
                  boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                  '&:hover': {
                    backgroundColor: '#2f61c6ff',
                  },
                }}
              >
                Send Message
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* 📌 Contact Information Panel */}
        <Paper elevation={4} sx={{ p: 5, borderRadius: 4 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom align="center">
            📞 Contact Information
          </Typography>
          <Typography
            variant="subtitle1"
            align="center"
            color="text.secondary"
            mb={4}
          >
            You can also reach out to us directly:
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Box display="flex" alignItems="center">
                <PhoneIcon sx={{ mr: 2, color: '#2f61c6ff' }} />
                <Typography variant="body1" fontWeight="500">
                  +91 98765 43210
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box display="flex" alignItems="center">
                <EmailIcon sx={{ mr: 2, color: '#2f61c6ff' }} />
                <Typography variant="body1" fontWeight="500">
                  support@sellercalculator.in
                </Typography>
              </Box>
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" alignItems="flex-start">
                <LocationOnIcon sx={{ mr: 2, mt: 0.5, color: '#2f61c6ff' }} />
                <Typography variant="body1" fontWeight="500">
                  Seller Tools Pvt. Ltd., 2nd Floor, Plot No. 45, Hitech City, Hyderabad, India – 500081
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
};

export default Contact;