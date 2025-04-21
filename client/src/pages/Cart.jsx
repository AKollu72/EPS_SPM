import React, { useEffect } from 'react';
import {
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Button,
  Typography,
  Divider,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate, useLocation } from 'react-router-dom';

function Cart({ cart, setCart }) {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔄 Clear cart if redirected back from Checkout
  useEffect(() => {
    if (location.state?.clearCart) {
      setCart([]);
    }
  }, [location.state, setCart]);

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const price = typeof item.price === 'number' ? item.price : 0;
      return total + price;
    }, 0);
  };

  const handleCheckout = () => {
    // ✅ Only passing cart — NO functions
    navigate('/checkout', { state: { cart } });
  };

  return (
    <div>
      <Typography variant="h4" sx={{ my: 2 }}>
        Shopping Cart
      </Typography>

      {cart.length === 0 ? (
        <Typography variant="body1">Your cart is empty.</Typography>
      ) : (
        <>
          <List>
            {cart.map((item) => (
              <React.Fragment key={item.id}>
                <ListItem
                  secondaryAction={
                    <Button
                      onClick={() => removeFromCart(item.id)}
                      startIcon={<DeleteIcon />}
                      color="error"
                    >
                      Remove
                    </Button>
                  }
                >
                  <ListItemAvatar>
                    <Avatar src={item.image} alt={item.name} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={item.name}
                    secondary={`$${typeof item.price === 'number'
                      ? item.price.toFixed(2)
                      : 'Price not available'}`}
                  />
                </ListItem>
                <Divider variant="inset" component="li" />
              </React.Fragment>
            ))}
          </List>

          <Typography variant="h6" sx={{ mt: 2 }}>
            Total: ${calculateTotal().toFixed(2)}
          </Typography>

          <Button variant="contained" onClick={handleCheckout} sx={{ mt: 2 }}>
            Proceed to Checkout
          </Button>
        </>
      )}
    </div>
  );
}

export default Cart;
