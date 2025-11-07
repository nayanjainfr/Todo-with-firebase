import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { auth } from "../config";
import { onAuthStateChanged } from "firebase/auth";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        navigate("/signin");
      }
    });
    return unsubscribe;
  }, [navigate]);

  return (
    <Box minHeight="90vh" bgcolor="#f5f6fa" px={2} py={4}>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        minHeight="80vh"
      >
        <Paper elevation={3} sx={{ p: 4, borderRadius: 4, mb: 4, width: 400, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Welcome{user?.displayName ? `, ${user.displayName}` : ""}!
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            You are logged in.
          </Typography>
        </Paper>
        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 3,
            width: 320,
            textAlign: "center",
            background: "#6c5ce7",
            color: "#fff",
            cursor: "pointer",
            fontWeight: 600,
            fontSize: "1.2rem",
            "&:hover": { background: "#5a4bd3" },
          }}
          onClick={() => navigate("/todos")}
        >
          See Your Tasks
        </Paper>
      </Box>
    </Box>
  );
};

export default Dashboard;
