import React, { useState, useEffect } from "react";
import { Drawer, IconButton, Typography, Box, Avatar, CircularProgress } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { jwtDecode } from "jwt-decode"; // Correct import for jwt-decode

const ProfileDrawer = ({ open, onClose }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return; // Fetch only when drawer opens

    const fetchProfileFromToken = () => {
      try {
        const token = localStorage.getItem("MERNEcommerceToken");

        if (!token) {
          throw new Error("User is not logged in");
        }

        const decoded = jwtDecode(token); // Decode the token to get user details
        setProfile(decoded.user); // Set the profile data from the token
      } catch (err) {
        setError(err.message); // Handle errors, like if no token is available or invalid
      } finally {
        setLoading(false); // Stop loading after token processing
      }
    };

    fetchProfileFromToken(); // Call the function to fetch user details
  }, [open]); // Re-run when the drawer opens or closes

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 300, p: 3, textAlign: "center", position: "relative" }}>
        {/* Close Button */}
        <IconButton onClick={onClose} sx={{ position: "absolute", top: 8, left: 8 }}>
          <CloseIcon />
        </IconButton>

        {/* Loading State */}
        {loading && <CircularProgress sx={{ mt: 5 }} />}

        {/* Error State */}
        {error && <Typography color="error">{error}</Typography>}

        {/* Profile Content */}
        {profile && (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 5 }}>
            {/* Profile Picture (Fallback to Avatar if no image) */}
            <Avatar
              src={profile.image || ""}
              sx={{ width: 100, height: 100, mb: 2, bgcolor: "gray" }}
            />

            {/* User Name */}
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {profile.name || "No Name"} {/* Display name from token or fallback */}
            </Typography>

            {/* User Email */}
            <Typography variant="body1" sx={{ color: "gray" }}>
              {profile.email || "No Email"} {/* Display email from token or fallback */}
            </Typography>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default ProfileDrawer;
