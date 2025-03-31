import * as React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Menu, MenuItem, Badge, InputBase, useMediaQuery, CircularProgress, Drawer } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AccountCircleOutlined } from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProfileDrawer from '../components/ProfileDrawer';

function NavigationBar({ cartItemCount }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [searchQuery, setSearchQuery] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const navigate = useNavigate();
  const isMobile = useMediaQuery('(max-width:900px)');

  React.useEffect(() => {
    const token = localStorage.getItem('MERNEcommerceToken');
    setIsLoggedIn(!!token);
  }, []);

  const handleUserIconClick = () => {
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('MERNEcommerceToken');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: '#3f51b5', marginBottom: '2rem' }}>
      <Toolbar>
        {isMobile ? (
          <>
            <IconButton size="large" edge="start" color="inherit" aria-label="menu" onClick={(e) => setAnchorEl(e.currentTarget)}>
              <MenuIcon />
            </IconButton>
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
              <MenuItem onClick={() => setAnchorEl(null)} component={Link} to="/">Home</MenuItem>
              <MenuItem onClick={() => setAnchorEl(null)} component={Link} to="/shop">Shop</MenuItem>
              <MenuItem onClick={() => setAnchorEl(null)} component={Link} to="/cart">Cart</MenuItem>
            </Menu>
          </>
        ) : (
          <>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <Link to="/" style={{ textDecoration: 'none', color: 'white', fontWeight: 'bold' }}>Electronic Product Store</Link>
            </Typography>
            <form style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: '4px', padding: '0.5rem', width: '50%', margin: '0 auto' }}>
              <SearchIcon sx={{ color: 'white' }} />
              <InputBase placeholder="Search for a product..." inputProps={{ 'aria-label': 'search' }} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ width: '100%', marginLeft: '0.5rem', color: 'white' }} />
              {loading && <CircularProgress size={20} sx={{ color: 'white', marginLeft: '10px' }} />}
            </form>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/shop">Shop</Button>
            {isLoggedIn ? (
              <Button onClick={handleLogout} sx={{ color: 'red', marginLeft: '0.5rem' }}>Logout</Button>
            ) : (
              <>
                <Button color="inherit" component={Link} to="/login">Login</Button>
                <Button color="inherit" component={Link} to="/register">Register</Button>
              </>
            )}
            <IconButton color="inherit" component={Link} to="/cart">
              <Badge badgeContent={cartItemCount} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
            {isLoggedIn && (
              <IconButton color="inherit" onClick={handleUserIconClick} data-testid="profile-icon">
                <AccountCircleOutlined />
              </IconButton>
            )}
          </>
        )}
      </Toolbar>
      <ProfileDrawer open={drawerOpen} onClose={handleCloseDrawer} data-testid="profile-drawer" />
    </AppBar>
  );
}

export default NavigationBar;
