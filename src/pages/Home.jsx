// Home.jsx
import * as React from 'react';
import {
  Typography, Grid, Box, Container, Button, CircularProgress, Alert, Paper, styled
} from '@mui/material';
import Carousel from 'react-material-ui-carousel';
import ProductCard from '../components/ProductCard';
import summerSaleImage from '../assets/images/summer-sale.jpg';
import techGadgetsImage from '../assets/images/tech-gadgets.jpg';
import trendingFashionImage from '../assets/images/trending-fashion.jpg';
import '../App.css';

const StyledCarousel = styled(Carousel)({
  '& .Carousel-indicators-container': {
    bottom: '20px',
    '& button': {
      backgroundColor: 'white',
      opacity: 0.6,
      '&:hover': {
        opacity: 1,
      },
      '&.selected': {
        opacity: 1,
      },
    },
  },
});

function Home({ products, searchTerm, cart = [], addToCart, updateCart, error, loading }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box sx={{ my: 4 }}>
      <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden', marginBottom: '2rem' }}>
        <StyledCarousel animation="slide" autoPlay interval={2500} navButtonsAlwaysVisible>
          {[summerSaleImage, techGadgetsImage, trendingFashionImage].map((img, i) => (
            <Box key={i}>
              <img src={img} alt={`banner-${i}`} style={{ width: '100%', height: '400px', objectFit: 'cover' }} />
            </Box>
          ))}
        </StyledCarousel>
      </Paper>

      <Container maxWidth="lg">
        <Typography variant="h4" align="center" sx={{ my: 4, fontWeight: 700 }}>
          {searchTerm ? `Results for "${searchTerm}"` : 'Featured Products'}
        </Typography>

        {error ? (
          <Alert severity="error">{error.message}</Alert>
        ) : loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : filteredProducts.length === 0 ? (
          <Typography variant="h6" align="center" sx={{ mt: 4 }}>
            No products found.
          </Typography>
        ) : (
          <Grid container spacing={4}>
            {filteredProducts.map((product) => (
              <Grid item key={product._id} xs={12} sm={6} md={4}>
                <ProductCard product={product} cart={cart} addToCart={addToCart} updateCart={updateCart} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <Box sx={{ textAlign: 'center', mt: 5 }}>
        <Button variant="contained" size="large" href="/shop">
          Shop Now
        </Button>
      </Box>
    </Box>
  );
}

export default Home;
