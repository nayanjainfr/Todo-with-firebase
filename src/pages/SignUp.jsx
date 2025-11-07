import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  LinearProgress,
  Paper,
  TextField,
  Typography,
  Link as MuiLink,
} from "@mui/material";
import React, { useState } from "react";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../config";
import { Link } from "react-router-dom";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LoginIcon from "@mui/icons-material/Login";
import { buttonStyles, inputAndButtonStyles } from "../styles/muiStyles";
import { useNavigate } from "react-router-dom";
import useToast from "../ utils/useToast";

const getPasswordStrength = (password) => {
  if (password.length > 10)
    return { label: "Strong", value: 100, color: "success" };
  if (password.length > 6)
    return { label: "Medium", value: 60, color: "warning" };
  return { label: "Weak", value: 30, color: "error" };
};

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const handleSignUp = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters long";
    }

    if (!email.includes("@")) {
      newErrors.email = "Enter a valid email address";
    }

    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters long";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      await updateProfile(userCredential.user, { displayName: username });
      navigate("/dashboard");
      showSuccess("Account created successfully!");
    } catch (err) {
      showError(err.message);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const strength = getPasswordStrength(password);

  const labelStyle = {
    fontWeight: 700,
    fontSize: "14px",
    color: "#1E293B",
    marginBottom: "8px",
    
  };

  const handleGoogleSignUp = async () => {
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
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="90vh"
      bgcolor="#f5f6fa"
      px={2}
      sx={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <Paper
        elevation={3}
        sx={{ padding:"16px", width: 480, borderRadius: 4, backgroundColor: "#F8FAFC" }}
      >
        <Typography
          fontSize="36px"
          fontWeight="800"
          textAlign="center"
          letterSpacing="-0.504px"
          mb={4} 
          gutterBottom
          fontFamily={'"Plus Jakarta Sans", sans-serif'}
            
        >
          Sign Up For Free.
        </Typography>
        <form onSubmit={handleSignUp} autoComplete="off">
          <Box display="flex" flexDirection="column" gap={2}>
            <Box>
              <Typography sx={labelStyle}>Username</Typography>
              <TextField
                variant="outlined"
                placeholder="Enter your username"
                fullWidth
                type="text"
                value={username}
                error={!!errors.username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setErrors((prev) => ({ ...prev, username: "" }));
                }}
                required
            
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M18.311 16.4063C17.2399 14.5264 15.5673 13.0616 13.5626 12.2477C14.5595 11.5 15.2959 10.4575 15.6675 9.26805C16.0391 8.07856 16.0269 6.80231 15.6329 5.62008C15.2388 4.43785 14.4827 3.40958 13.4718 2.68093C12.4608 1.95228 11.2462 1.56018 10.0001 1.56018C8.75389 1.56018 7.5393 1.95228 6.52835 2.68093C5.5174 3.40958 4.76133 4.43785 4.36726 5.62008C3.97318 6.80231 3.96107 8.07856 4.33264 9.26805C4.70421 10.4575 5.44062 11.5 6.43757 12.2477C4.43282 13.0616 2.76026 14.5264 1.68913 16.4063C1.62276 16.513 1.57852 16.632 1.55905 16.7561C1.53958 16.8803 1.54527 17.0071 1.57578 17.129C1.6063 17.2509 1.66102 17.3655 1.73668 17.4658C1.81234 17.5662 1.90741 17.6503 2.01623 17.7131C2.12505 17.776 2.2454 17.8164 2.37013 17.8318C2.49485 17.8472 2.62141 17.8374 2.74227 17.803C2.86313 17.7685 2.97583 17.7101 3.07366 17.6312C3.1715 17.5523 3.25248 17.4546 3.31178 17.3438C4.72741 14.8969 7.22741 13.4375 10.0001 13.4375C12.7727 13.4375 15.2727 14.8977 16.6883 17.3438C16.8169 17.5504 17.0207 17.699 17.2568 17.7581C17.4929 17.8172 17.7427 17.7822 17.9534 17.6604C18.1642 17.5387 18.3193 17.3398 18.386 17.1057C18.4528 16.8717 18.4258 16.6208 18.311 16.4063ZM5.93757 7.50002C5.93757 6.69654 6.17583 5.9111 6.62222 5.24302C7.06861 4.57495 7.70309 4.05424 8.44541 3.74676C9.18774 3.43928 10.0046 3.35883 10.7926 3.51558C11.5807 3.67234 12.3045 4.05925 12.8727 4.6274C13.4408 5.19555 13.8278 5.91942 13.9845 6.70747C14.1413 7.49552 14.0608 8.31235 13.7533 9.05468C13.4458 9.797 12.9251 10.4315 12.2571 10.8779C11.589 11.3243 10.8036 11.5625 10.0001 11.5625C8.923 11.5613 7.89041 11.1329 7.12881 10.3713C6.36722 9.60968 5.93881 8.57709 5.93757 7.50002Z"
                          fill="#475569"
                        />
                      </svg>
                    </InputAdornment>
                  ),
                }}
                sx={inputAndButtonStyles}
              />
              {errors.username && (
                <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                  {errors.username}
                </Typography>
              )}
            </Box>
            <Box>
              <Typography sx={labelStyle}>Email Address</Typography>

              <TextField
                type="email"
                variant="outlined"
                placeholder="Enter your email"
                fullWidth
                required
                value={email}
                error={!!errors.email}
                onChange={(e) =>{ 
                  setEmail(e.target.value)
                  setErrors(prev => ({...prev, email : ""}))
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon />
                    </InputAdornment>
                  ),
                }}
                sx={inputAndButtonStyles}
              />
              {errors.email && (
                <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                  {errors.email}
                </Typography>
              )}
            </Box>
            <Box>
              <Typography sx={labelStyle}>Password</Typography>

              <TextField
                type={showPassword ? "text" : "password"}
                placeholder="Create Password"
                variant="outlined"
                fullWidth
                value={password}
                error={!!errors.password}
                onChange={(e) =>{ 
                  setPassword(e.target.value);
                  setErrors( prev =>({...prev, password: ""}))
                }}
                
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
              {errors.password && (
                <Typography color="error" variant="caption" sx={{ ml: 1 }}>
                  {errors.password}
                </Typography>
              )}
            </Box>
            {password && (
              <>
                <LinearProgress
                  variant="determinate"
                  value={strength.value}
                  color={strength.color}
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" color="text.secondary">
                  Password strength: {strength.label}
                </Typography>
              </>
            )}
            <Button
              type="submit"
              endIcon={<LoginIcon />}
              variant="contained"
              fullWidth
            
              sx={{...buttonStyles, 
                  marginTop: "24px",
              }}
            >
              Sign Up
            </Button>

            {/* google signup button */}
            <Button
              variant="outlined"
              fullWidth
              sx={{
                ...buttonStyles,
                backgroundColor: "white",
                "&:hover": {
                  backgroundColor: "whitesmoke",
                },
                mt: 2,
                textTransform: "none",
                borderColor: "#4285F4",
                color: "#4285F4",
              }}
              endIcon={
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Logo_2013_Google.png"
                  alt="Google"
                  style={{ width: 55, height: 20 }}
                />
              }
              onClick={handleGoogleSignUp}
            >
              Sign up with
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
          Already have an account?{" "}
          <MuiLink
            component={Link}
            to="/signin"
            underline="hover"
            fontWeight="500"
          >
            Sign In.
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default SignUp;

//use toast only in api errors in form errors show erros below inputfield done
//correct ui for sign up and sign in  
// correct file type for non html n js file done
//
