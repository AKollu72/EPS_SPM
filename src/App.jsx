import * as React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Container, CssBaseline } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

import NavigationBar from './components/NavigationBar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderSuccess from './pages/OrderSuccess';
import ProductDetails from './pages/ProductDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import NotFoundPage from './pages/NotFoundPage';
import Footer from './components/Footer';

const theme = createTheme({
  palette: {
    primary: {
      main: '#2874f0',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
});

function App() {
  const [products, setProducts] = React.useState([]);
  const [cart, setCart] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [searchTerm, setSearchTerm] = React.useState(""); // ✅ Global search term

  React.useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://mern-stack-ecommerce-app-h5wb.onrender.com/api/products');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item._id === product._id);
      if (existingItem) {
        return prevCart.map((item) =>
          item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const updateCart = (productId, newQuantity) => {
    setCart((prevCart) =>
      newQuantity > 0
        ? prevCart.map((item) =>
            item._id === productId ? { ...item, quantity: newQuantity } : item
          )
        : prevCart.filter((item) => item._id !== productId)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        {/* ✅ Pass searchTerm to NavBar */}
        <NavigationBar
          cartItemCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <Container>
          <Routes>
            {/* ✅ Pass searchTerm to Home */}
            <Route
              path="/"
              element={
                <Home
                  products={products}
                  searchTerm={searchTerm}
                  cart={cart}
                  addToCart={addToCart}
                  updateCart={updateCart}
                  error={error}
                  loading={loading}
                />
              }
            />

            {/* ✅ Pass searchTerm to Shop */}
            <Route
              path="/shop"
              element={
                <Shop
                  products={products}
                  searchTerm={searchTerm}
                  cart={cart}
                  addToCart={addToCart}
                  updateCart={updateCart}
                  loading={loading}
                />
              }
            />

            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  setCart={setCart}
                  updateCart={updateCart}
                />
              }
            />

            <Route path="/checkout" element={<Checkout />} />

            <Route
              path="/order-success"
              element={<OrderSuccess clearCart={clearCart} />}
            />

            <Route
              path="/product/:id"
              element={
                <ProductDetails
                  addToCart={addToCart}
                  updateCart={updateCart}
                  cart={cart}
                />
              }
            />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Container>

        <Footer />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
