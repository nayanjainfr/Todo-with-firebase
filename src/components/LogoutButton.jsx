// components/LogoutButton.jsx
import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../config";

const LogoutButton = ({ buttonStyles = {} }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogoutConfirm = async () => {
    await signOut(auth);
    setOpen(false);
    navigate("/signin");
  };

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        style={{
          background: "#ff4d4f",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          padding: "0.4rem 0.8rem",
          fontWeight: 600,
          fontFamily: '"Plus Jakarta Sans", sans-serif',
          cursor: "pointer",
          transition: "background 0.3s ease",
          ...buttonStyles,
        }}
        onMouseOver={(e) => (e.target.style.background = "#e33e3f")}
        onMouseOut={(e) => (e.target.style.background = "#ff4d4f")}
      >
        Sign Out
      </Button>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Logout</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to logout?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)} color="primary">
            Cancel
          </Button>
          <Button
            onClick={handleLogoutConfirm}
            color="error"
            variant="contained"
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default LogoutButton;
