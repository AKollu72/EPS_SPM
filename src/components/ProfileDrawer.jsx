import React, { useState, useEffect } from "react";
import { Drawer, IconButton, Typography, Box, Avatar, CircularProgress } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ProfileDrawer = ({ open, onClose }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!open) return; // Fetch only when drawer opens
  
    const fetchProfile = async () => {
      try {
        const response = await fetch("https://mern-stack-ecommerce-app-h5wb.onrender.com/api/user/profile", {
          method: "GET",
          headers: {
            Authorization: "Bearer " + localStorage.getItem("MERNEcommerceToken"),
            "Content-Type": "application/json",
          },
        });
  
        const text = await response.text(); // Read raw response
  
        if (!response.ok) {
          throw new Error(`Failed to fetch user details: ${text}`);
        }
  
        const data = JSON.parse(text); // Parse manually
        setProfile(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
  
    fetchProfile();
  }, [open]);  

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
              {profile.name || "No Name"}
            </Typography>

            {/* User Email */}
            <Typography variant="body1" sx={{ color: "gray" }}>
              {profile.email || "No Email"}
            </Typography>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default ProfileDrawer;