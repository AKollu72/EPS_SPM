import * as React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Menu, MenuItem, Badge, InputBase, useMediaQuery, Box, CircularProgress, Drawer } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AccountCircleOutlined, Close } from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import SearchResults from './SearchResults';
import { debounce } from 'lodash';

function NavigationBar({ cartItemCount }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [searchResults, setSearchResults] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false); //  State for Profile Drawer
  const [userDetails, setUserDetails] = React.useState(null); //  State for User Details
  const [loadingUser, setLoadingUser] = React.useState(false); //  State for Loading User Data
  const searchBarRef = React.useRef(null);
  const searchResultsRef = React.useRef(null);
  const open = Boolean(anchorEl);
  const location = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width:900px)');

  React.useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem('MERNEcommerceToken');
      setIsLoggedIn(!!token);
    };
    checkToken();
    const interval = setInterval(checkToken, 2000);
    return () => clearInterval(interval);
  }, []);

  // Fetch User Profile When Drawer Opens
  const fetchUserProfile = async () => {
    setLoadingUser(true);
    try {
      const response = await axios.get('https://mern-stack-ecommerce-app-h5wb.onrender.com/api/user/profile', {
        headers: { Authorization: `Bearer ${localStorage.getItem('MERNEcommerceToken')}` },
      });
      setUserDetails(response.data);
    } catch (error) {
      console.error('Error fetching user details:', error);
      setUserDetails(null);
    } finally {
      setLoadingUser(false);
    }
  };

  const handleUserIconClick = () => {
    setDrawerOpen(true);
    fetchUserProfile(); // Fetch user details when the drawer opens
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('MERNEcommerceToken');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: '#3f51b5',
        marginBottom: '2rem',
        '& .logo-link': {
          textDecoration: 'none',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '1.5rem',
        },
        '& .search-bar': {
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: '4px',
          padding: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          width: '50%',
          marginLeft: 'auto',
          marginRight: 'auto',
          position: 'relative',
        },
        '& .search-bar input': {
          marginLeft: '0.5rem',
          border: 'none',
          outline: 'none',
          color: 'white',
          backgroundColor: 'transparent',
          width: '100%',
        },
        '& .active': {
          textDecoration: 'underline',
          fontWeight: 'bold',
        },
      }}
    >
      <Toolbar>
        {isMobile ? (
          <>
            <IconButton size="large" edge="start" color="inherit" aria-label="menu" onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MenuIcon />
            </IconButton>
            <Menu id="mobile-menu" anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={() => setAnchorEl(null)} component={Link} to="/">Home</MenuItem>
              <MenuItem onClick={() => setAnchorEl(null)} component={Link} to="/shop">Shop</MenuItem>
              <MenuItem onClick={() => setAnchorEl(null)} component={Link} to="/cart">Cart</MenuItem>
            </Menu>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link to="/" className="logo-link">Electronic Product Store</Link>
            </Typography>
          </>
        ) : (
          <>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link to="/" className="logo-link">Electronic Product Store</Link>
            </Typography>
            <form className="search-bar" ref={searchBarRef} onSubmit={(e) => e.preventDefault()}>
              <SearchIcon sx={{ color: 'white' }} />
              <InputBase placeholder="Search for a product..." inputProps={{ 'aria-label': 'search' }} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: '100%' }} />
              {loading && <CircularProgress size={20} sx={{ color: 'white', marginLeft: '10px' }} />}
            </form>

            <Button color="inherit" component={Link} to="/" sx={{ fontSize: '1rem', marginLeft: '1rem' }}>Home</Button>
            <Button color="inherit" component={Link} to="/shop" sx={{ fontSize: '1rem', marginLeft: '0.5rem' }}>Shop</Button>

            {isLoggedIn ? (
              <Button onClick={handleLogout} sx={{ color: 'red', marginLeft: '0.5rem' }}>Logout</Button>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login" sx={{ fontSize: '1rem', marginLeft: '0.5rem' }}>Login</Button>
                <Button color="inherit" component={Link} to="/register" sx={{ fontSize: '1rem', marginLeft: '0.5rem' }}>Register</Button>
              </>
            )}

            <IconButton color="inherit" component={Link} to="/cart" sx={{ marginLeft: '0.5rem' }}>
              <Badge badgeContent={cartItemCount} color="secondary"><ShoppingCartIcon /></Badge>
            </IconButton>

            {isLoggedIn && (
              <IconButton color="inherit" onClick={handleUserIconClick} sx={{ marginLeft: '0.5rem' }}>
                <Badge color="secondary"><AccountCircleOutlined /></Badge>
              </IconButton>
            )}
          </>
        )}
      </Toolbar>

      {/* Profile Drawer (Opens when clicking user icon) */}
      <Drawer anchor="right" open={drawerOpen} onClose={handleCloseDrawer}>
        <Box sx={{ width: 300, p: 2 }}>
          <IconButton onClick={handleCloseDrawer} sx={{ mb: 2 }}>
            <Close />
          </IconButton>
          {loadingUser ? <CircularProgress /> : userDetails ? (
            <Box>
              <Typography variant="h6">{userDetails.name}</Typography>
              <Typography variant="body1">{userDetails.email}</Typography>
            </Box>
          ) : <Typography color="error">Failed to load user details.</Typography>}
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default NavigationBar;
