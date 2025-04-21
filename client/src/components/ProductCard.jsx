import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import { Box, IconButton } from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

export default function ProductCard({ product, cart = [], addToCart, updateCart }) {
  const navigate = useNavigate();

  // Ensure cart is always an array to prevent "undefined" errors
  const cartItem = cart.find(item => item._id === product._id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleViewDetails = () => {
    navigate(`/product/${product._id}`);
  };

  const handleCardClick = event => {
    if (event.target.tagName !== 'BUTTON') {
      handleViewDetails();
    }
  };

  const handleAddToCart = event => {
    event.stopPropagation();
    addToCart(product);
  };

  const handleIncrease = event => {
    event.stopPropagation();
    updateCart(product._id, quantity + 1);
  };

  const handleDecrease = event => {
    event.stopPropagation();
    if (quantity > 1) {
      updateCart(product._id, quantity - 1);
    } else {
      updateCart(product._id, 0); // Remove item if quantity reaches 0
    }
  };

  return (
    <Card sx={{ maxWidth: 345, height: '100%', cursor: 'pointer' }} onClick={handleCardClick}>
      <div style={{ position: 'relative', paddingBottom: '100%' }}>
        <CardMedia
          component="img"
          alt={product.name}
          src={product.image}
          loading="eager"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </div>

      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {product.description}
        </Typography>
        <Typography variant="h6" color="text.primary" sx={{ mt: 1 }}>
          ${product.price.toFixed(2)}
        </Typography>
      </CardContent>

      <CardActions disableSpacing sx={{ justifyContent: 'space-between' }}>
        {quantity > 0 ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton onClick={handleDecrease} color="primary">
              <RemoveIcon />
            </IconButton>
            <Typography>{quantity}</Typography>
            <IconButton onClick={handleIncrease} color="primary">
              <AddIcon />
            </IconButton>
          </Box>
        ) : (
          <Button size="small" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        )}
        <Button size="small" onClick={event => {
          event.stopPropagation();
          handleViewDetails();
        }}>
          View Details
        </Button>
      </CardActions>
    </Card>
  );
}
