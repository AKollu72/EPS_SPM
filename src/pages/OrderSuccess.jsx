import * as React from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function OrderSuccess({ clearCart }) {
  const navigate = useNavigate();

  // ✅ Clear the cart when the order is completed
  React.useEffect(() => {
    clearCart(); // Clears the cart when this page loads
  }, [clearCart]);

  return (
    <Container maxWidth="sm" sx={{ textAlign: 'center', mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        🎉 Order Placed Successfully!
      </Typography>
      <Typography variant="body1" color="textSecondary">
        Thank you for shopping with us. Your order has been placed successfully.
      </Typography>
      
      <Box sx={{ mt: 4 }}>
        <Button variant="contained" color="primary" onClick={() => navigate('/shop')}>
          Continue Shopping
        </Button>
      </Box>
    </Container>
  );
}

export default OrderSuccess;
