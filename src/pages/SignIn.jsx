import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  Link as MuiLink,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import React, { useState } from "react";
import { CheckRounded, Visibility, VisibilityOff } from "@mui/icons-material";
import { Link } from "react-router-dom";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
// import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import LoginIcon from "@mui/icons-material/Login";
import { useNavigate } from "react-router-dom";
import useToast from "../ utils/useToast";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

import {
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider } from "../config";
import { buttonStyles, inputAndButtonStyles } from "../styles/muiStyles";
import DialogComponent from "../components/DialogComponent";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const navigate = useNavigate();

  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const { showSuccess, showError } = useToast();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  async function handleSignin(e) {
    e.preventDefault();
    try {
      await setPersistence(
        auth,
        rememberMe ? browserLocalPersistence : browserSessionPersistence
      );

      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
      showSuccess("Logged in Sucessfully");
    } catch (err) {
      console.log("err", err);
      let msg = "user not found.";
      if (err.code === "auth/network-request-failed") {
        msg = "incorrect username or password.";
      }
      showError(msg);
    }
  }

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
      showSuccess("Signed in with Google!");
    } catch {
      showError("Google sign-in failed.");
    }
  };

  return (
    <Box
      fontFamily={"Plus Jakarta Sans"}
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="90vh"
      bgcolor="#f5f6fa"
    >
      <Paper
        elevation={3}
        sx={{
          padding: "16px",
          width: 480,
          borderRadius: 6,
          backgroundColor: "#F8FAFC",
        }}
      >
        <Box>
          <Typography
            fontSize="36px"
            fontWeight="800"
            textAlign="center"
            fontFamily={'"Plus Jakarta Sans", sans-serif'}
            marginBottom="8px"
            gutterBottom
          >
            Sign In To Your Account.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              fontSize: "18px",
              fontWeight: 400,
              lineHeight: "160%",
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              color: "#475569",
              marginBottom: "32px",
            }}
          >
            Welcome to User Management
          </Typography>
        </Box>
        <form autoComplete="off">
          <Box display="flex" flexDirection="column" gap={1}>
            <Box sx={{ marginBottom: "8px" }}>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "#1E293B",
                  marginBottom: "8px",
                }}
              >
                Email Address
              </Typography>
              <TextField
                type="email"
                variant="outlined"
                placeholder="Enter your email"
                fullWidth
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon />
                    </InputAdornment>
                  ),
                }}
                sx={inputAndButtonStyles}
              />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: "14px",
                  color: "#1E293B",
                  marginBottom: "8px",
                }}
              >
                Password
              </Typography>

              <TextField
                type={showPassword ? "text" : "password"}
                variant="outlined"
                placeholder="password"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="21"
                        viewBox="0 0 20 21"
                        fill="none"
                      >
                        <path
                          d="M16.25 6.4375H14.0625V4.875C14.0625 3.79756 13.6345 2.76425 12.8726 2.00238C12.1108 1.24051 11.0774 0.8125 10 0.8125C8.92256 0.8125 7.88925 1.24051 7.12738 2.00238C6.36551 2.76425 5.9375 3.79756 5.9375 4.875V6.4375H3.75C3.3356 6.4375 2.93817 6.60212 2.64515 6.89515C2.35212 7.18817 2.1875 7.5856 2.1875 8V16.75C2.1875 17.1644 2.35212 17.5618 2.64515 17.8549C2.93817 18.1479 3.3356 18.3125 3.75 18.3125H16.25C16.6644 18.3125 17.0618 18.1479 17.3549 17.8549C17.6479 17.5618 17.8125 17.1644 17.8125 16.75V8C17.8125 7.5856 17.6479 7.18817 17.3549 6.89515C17.0618 6.60212 16.6644 6.4375 16.25 6.4375ZM7.8125 4.875C7.8125 4.29484 8.04297 3.73844 8.4532 3.3282C8.86344 2.91797 9.41984 2.6875 10 2.6875C10.5802 2.6875 11.1366 2.91797 11.5468 3.3282C11.957 3.73844 12.1875 4.29484 12.1875 4.875V6.4375H7.8125V4.875ZM15.9375 16.4375H4.0625V8.3125H15.9375V16.4375Z"
                          fill="#475569"
                        />
                      </svg>
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <Visibility /> : <VisibilityOff />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={inputAndButtonStyles}
              />
            </Box>
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              sx={{ marginTop: "12px" }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    color="primary"
                    sx={{ borderRadius: "8px" }}
                    checkedIcon={<CheckCircleIcon />}
                    icon={<RadioButtonUncheckedIcon />}
                  />
                }
                label="Remember For 30 Days"
                sx={{
                  "& .MuiFormControlLabel-label": {
                    fontFamily: '"Plus Jakarta Sans", sans-serif',
                    fontWeight: 600,
                    fontSize: "14px",
                    color: "#1E293B",
                    lineHeight: "20px",
                    letterSpacing: "-0.084px"
                  },
                }}
              />
              <MuiLink
                component="button"
                variant="body2"
                onClick={() => setForgotOpen(true)}
                sx={{
                  fontFamily: "Plus Jakarta Sans",
                  fontSize: "14px",
                  fontStyle: "normal",
                  fontWeight: 700,
                  lineHeight: "20px",
                  letterSpacing: "-0.084px",
                }}
              >
                Forgot Password
              </MuiLink>
              <DialogComponent
                open={forgotOpen}
                title="Reset Password"
                value={forgotEmail}
                placeholder="Enter email to change password..."
                onChange={(e) => {
                  setForgotEmail(e.target.value);
                }}
                onClose={() => {
                  setForgotOpen(false);
                  setForgotEmail("");
                }}
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!forgotEmail) {
                    showError("Please enter your email address.");
                    return;
                  }
                  try {
                    await sendPasswordResetEmail(auth, forgotEmail);
                    showSuccess("Password reset email sent! Check your inbox.");
                    setForgotOpen(false);
                    setForgotEmail("");
                  } catch (err) {
                    let msg = "Failed to send password reset email.";
                    if (err.code === "auth/invalid-email") {
                      msg = "Please enter a valid email address.";
                    }
                    showError(msg);
                  }
                }}
                cancelText="Cancel"
                submitText="Change Password"
              />
            </Box>
            <Button
              type="submit"
              endIcon={<LoginIcon />}
              variant="contained"
              fullWidth
              sx={{
                ...buttonStyles,
                backgroundColor: "#5950F3",
                marginTop: "24px",
                marginBottom: "24px",
              }}
              onClick={handleSignin}
            >
              Sign In
            </Button>

            {/* google signin button */}
            <Button
              variant="outlined"
              fullWidth
              sx={{
                ...buttonStyles,
                backgroundColor: "white",
                "&:hover": {
                  backgroundColor: "whitesmoke",
                },
                textTransform: "none",
                color: "#4285F4",
              }}
              endIcon={
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                  alt="Google"
                  style={{ width: 55, height: 20 }}
                />
              }
              onClick={handleGoogleSignIn}
            >
              Sign in with
            </Button>
          </Box>
        </form>
        <Typography
          variant="body2"
          textAlign="center"
          mt={2}
          sx={{
            fontFamily: "Plus Jakarta Sans",
            fontSize: "14px",
            fontStyle: "normal",
            fontWeight: 700,
            lineHeight: "20px",
            letterSpacing: "-0.084px",
          }}
        >
          Don&apos;t have an account?{" "}
          <MuiLink
            component={Link}
            to="/signup"
            underline="hover"
            fontWeight="500"
          >
            Sign Up.
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default SignIn;
