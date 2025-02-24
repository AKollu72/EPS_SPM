// src/components/ProfileDrawer.jsx
import React, { useState, useEffect } from "react";
import { Drawer, IconButton, Typography, CircularProgress, Box } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const ProfileDrawer = ({ open, onClose }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (open) {
      setLoading(true);
      fetch("https://mern-stack-ecommerce-app-h5wb.onrender.com/api/user/profile", {
        headers: {
          Authorization: "Bearer " + localStorage.getItem("MERNEcommerceToken"),
        },
      })
        .then((response) => {
          if (!response.ok) throw new Error("Failed to fetch user details");
          return response.json();
        })
        .then((data) => {
          setProfile(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setError(err.message);
          setLoading(false);
        });
    }
  }, [open]);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 300, p: 2 }}>
        <IconButton onClick={onClose} sx={{ mb: 2 }}>
          <CloseIcon />
        </IconButton>
        {loading && <CircularProgress />}
        {error && <Typography color="error">{error}</Typography>}
        {profile && (
          <Box>
            <Typography variant="h6">{profile.name}</Typography>
            <Typography variant="body1">{profile.email}</Typography>
            {/* Add more fields if needed */}
          </Box>
        )}
      </Box>
    </Drawer>
  );
};

export default ProfileDrawer;