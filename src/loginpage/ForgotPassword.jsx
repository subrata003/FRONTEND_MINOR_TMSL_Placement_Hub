import React, { useEffect, useRef, useState } from "react";


import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  IconButton,
  Stepper,
  Step,
  StepLabel,
} from "@mui/material";

import {
  Email,
  Lock,
  Layers,
  ArrowBack,
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import {
  forgotPassword,
  resetPassword,
} from "../api/api";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(0);

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const redirectTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#F8FAFC",
      borderRadius: "10px",
      color: "#0F172A",
      height: 48,
      "& fieldset": {
        borderColor: "#CBD5E1",
      },
      "&:hover fieldset": {
        borderColor: "#94A3B8",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#1E40AF",
      },
    },
    "& .MuiInputBase-input": {
      color: "#0F172A",
    },
    "& .MuiInputAdornment-root": {
      color: "#64748B",
    },
  };

  // STEP 1: SEND OTP
  const handleSendOtp = async () => {
    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Please enter your registered email.");
      return;
    }

    try {
      setLoading(true);

      const response = await forgotPassword(normalizedEmail);

      setStep(1);

      const message =
        response.message || "If your account exists, an OTP will be sent.";

      setSuccess(message);
      toast.success("OTP request submitted successfully.");
    } catch (err) {
      const message =
        err.response?.data?.message || "Unable to send OTP.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: CHECK OTP FORMAT ONLY
  // Actual OTP validation happens inside backend /reset-password
  const handleVerifyOtp = () => {
    setError("");
    setSuccess("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setStep(2);
    setSuccess("OTP entered. Now create your new password.");
  };

  // STEP 3: RESET PASSWORD
  // Backend internally validates OTP, expiry and attempts
  const handleResetPassword = async () => {
    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter a valid 6-digit OTP.");
      setStep(1);
      return;
    }

    if (!newPassword || !confirmPassword) {
      setError("Please enter both password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await resetPassword(
        normalizedEmail,
        otp,
        newPassword,
        confirmPassword
      );

      setSuccess(response.message || "Password reset successfully!");

      toast.success(response.message || "Password reset successfully!");

      redirectTimerRef.current = setTimeout(() => {
        navigate("/", {
          replace: true,
          state: { email: normalizedEmail },
        });
      }, 1500);

    } catch (err) {
      const message =
        err.response?.data?.message || "Password reset failed.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  // FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    if (loading) return;

    if (step === 0) {
      handleSendOtp();
    } else if (step === 1) {
      handleVerifyOtp();
    } else {
      handleResetPassword();
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 2,
        py: 4,
        backgroundColor: "#F8FAFC",
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 460,
          borderRadius: 3,
          background: "#FFFFFF",
          border: "1px solid #E2E8F0",
          boxShadow: "0 4px 20px rgba(15, 23, 42, 0.05)",
          color: "#0F172A",
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {/* HEADER */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                mx: "auto",
                mb: 1.5,
                borderRadius: 2.5,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#1E40AF",
                color: "#FFFFFF",
              }}
            >
              <Layers sx={{ fontSize: 26 }} />
            </Box>

            <Typography fontSize={24} fontWeight={700} color="#0F172A">
              Reset Password
            </Typography>

            <Typography fontSize={14} sx={{ color: "#64748B", mt: 0.5 }}>
              Recover your Placement Hub account
            </Typography>
          </Box>

          {/* STEPPER */}
          <Stepper
            activeStep={step}
            alternativeLabel
            sx={{
              mb: 3.5,
              "& .MuiStepLabel-label": {
                color: "#64748B !important",
                fontSize: 12,
                fontWeight: 500,
              },
              "& .MuiStepIcon-root.Mui-active": {
                color: "#1E40AF",
              },
              "& .MuiStepIcon-root.Mui-completed": {
                color: "#16A34A",
              },
            }}
          >
            {["Email", "Verify OTP", "New Password"].map((item) => (
              <Step key={item}>
                <StepLabel>{item}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* ALERTS */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            {/* STEP 1: EMAIL */}
            {step === 0 && (
              <>
                <Typography fontSize={13.5} fontWeight={600} sx={{ color: "#334155", mb: 1 }}>
                  Registered Email Address
                </Typography>

                <TextField
                  fullWidth
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  sx={inputStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email />
                      </InputAdornment>
                    ),
                  }}
                />

                <Typography
                  sx={{ color: "#64748B", fontSize: 12, mt: 1.5 }}
                >
                  We will send a 6-digit OTP to your registered email.
                </Typography>
              </>
            )}

            {/* STEP 2: OTP */}
            {step === 1 && (
              <>
                <Typography fontSize={13.5} sx={{ color: "#64748B", mb: 0.5 }}>
                  Enter the OTP sent to
                </Typography>

                <Typography fontSize={14} fontWeight={600} sx={{ color: "#1E40AF", mb: 2.5 }}>
                  {email}
                </Typography>

                <TextField
                  fullWidth
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(
                      e.target.value.replace(/\D/g, "").slice(0, 6)
                    )
                  }
                  required
                  inputProps={{
                    maxLength: 6,
                    inputMode: "numeric",
                  }}
                  sx={inputStyle}
                />

                <Button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={loading}
                  sx={{
                    color: "#1E40AF",
                    mt: 1.5,
                    textTransform: "none",
                    fontWeight: 600,
                  }}
                >
                  Resend OTP
                </Button>
              </>
            )}

            {/* STEP 3: NEW PASSWORD */}
            {step === 2 && (
              <>
                <Typography fontSize={13.5} sx={{ color: "#64748B", mb: 2 }}>
                  Create your new password
                </Typography>

                <TextField
                  fullWidth
                  placeholder="New Password"
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  sx={{ ...inputStyle, mb: 3 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          type="button"
                          onClick={() =>
                            setShowPassword(!showPassword)
                          }
                          sx={{ color: "#64748B" }}
                        >
                          {showPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  fullWidth
                  placeholder="Confirm New Password"
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  required
                  sx={inputStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Lock />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          type="button"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                          sx={{ color: "#64748B" }}
                        >
                          {showConfirmPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </>
            )}

            {/* SUBMIT BUTTON */}
            <Button
              fullWidth
              type="submit"
              disabled={loading}
              sx={{
                mt: 3,
                py: 1.35,
                borderRadius: 2,
                color: "#fff",
                fontSize: 14.5,
                fontWeight: 600,
                textTransform: "none",
                bgcolor: "#1E40AF",
                boxShadow: "none",
                "&:hover": {
                  bgcolor: "#1D4ED8",
                  boxShadow: "none",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={23} color="inherit" />
              ) : step === 0 ? (
                "Send OTP"
              ) : step === 1 ? (
                "Continue"
              ) : (
                "Reset Password"
              )}
            </Button>
          </Box>

          {/* BACK BUTTON */}
          <Button
            fullWidth
            startIcon={<ArrowBack />}
            disabled={loading}
            onClick={() => {
              if (step > 0) {
                setStep(step - 1);
                setError("");
                setSuccess("");
              } else {
                navigate("/");
              }
            }}
            sx={{
              mt: 1.5,
              color: "#64748B",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            {step === 0 ? "Back to Login" : "Previous Step"}
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ForgotPassword;
