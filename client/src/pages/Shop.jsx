import * as React from 'react';
import {
  Grid,
  Typography,
  Container,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  CircularProgress,
} from '@mui/material';
import ProductCard from '../components/ProductCard';
import '../App.css';

function Shop({ products, cart = [], addToCart, updateCart, loading, searchTerm }) {
  const [categoryFilter, setCategoryFilter] = React.useState('all');
  const [page, setPage] = React.useState(1);
  const [animatedCards, setAnimatedCards] = React.useState([]);
  const itemsPerPage = 6;

  // ✅ Match values exactly with your seeded product categories
  const categoryList = [
    { label: "All Categories", value: "all" },
    { label: "Laptops/Computers", value: "laptops/computers" },
    { label: "Mobile", value: "mobile" },
    { label: "Headphones", value: "headphones" },
    { label: "Watches", value: "watches" },
    { label: "Cameras", value: "cameras" },
  ];

  // 🐛 Debugging logs — remove after fixing
  console.log("Products from API:", products);
  console.log("Current selected category:", categoryFilter);
  products.forEach((p) => console.log(`${p.name} → ${p.category}`));

  // ✅ Filtering logic (search + category)
  const filteredProducts = products.filter((product) => {
    const cat = product.category?.toLowerCase();
    const search = product.name?.toLowerCase();

    return (
      (categoryFilter === 'all' || cat === categoryFilter.toLowerCase()) &&
      search.includes(searchTerm.toLowerCase())
    );
  });

  const pageCount = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  const handlePageChange = (event, value) => {
    setPage(value);
    setAnimatedCards([]);
  };

  const handleCategoryChange = (event) => {
    setCategoryFilter(event.target.value);
    setPage(1);
    setAnimatedCards([]);
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedCards(productsToShow.map((_, index) => index));
    }, 100);
    return () => clearTimeout(timer);
  }, [productsToShow]);

  if (loading) {
    return (
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(255, 255, 255, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ my: 2, fontWeight: 700 }}>
        Shop
      </Typography>

      {/* Category Dropdown */}
      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel id="category-filter-label">Filter by Category</InputLabel>
        <Select
          labelId="category-filter-label"
          id="category-filter"
          value={categoryFilter}
          label="Filter by Category"
          onChange={handleCategoryChange}
        >
          {categoryList.map((category) => (
            <MenuItem key={category.value} value={category.value}>
              {category.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Product Grid */}
      <Grid container spacing={3}>
        {productsToShow.length > 0 ? (
          productsToShow.map((product, index) => (
            <Grid
              item
              key={product._id}
              xs={12}
              sm={6}
              md={4}
              className={animatedCards.includes(index) ? 'product-card-animated' : ''}
            >
              <ProductCard
                product={product}
                cart={cart}
                addToCart={addToCart}
                updateCart={updateCart}
              />
            </Grid>
          ))
        ) : (
          <Typography
            variant="h6"
            sx={{ width: '100%', textAlign: 'center', mt: 3 }}
          >
            No products match your filters.
          </Typography>
        )}
      </Grid>

      {/* Pagination */}
      {filteredProducts.length > itemsPerPage && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3, mb: 3 }}>
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Container>
  );
}

export default Shop;
