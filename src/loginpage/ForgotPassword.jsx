
// import React, { useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   TextField,
//   Button,
//   Alert,
//   CircularProgress,
//   InputAdornment,
//   IconButton,
//   Stepper,
//   Step,
//   StepLabel,
// } from "@mui/material";

// import {
//   Email,
//   Lock,
//   Layers,
//   ArrowBack,
//   Visibility,
//   VisibilityOff,
// } from "@mui/icons-material";

// import { useNavigate } from "react-router-dom";

// import {
//   forgotPassword,
//   verifyResetOtp,
//   resetPassword,
// } from "../api/api";


// const ForgotPassword = () => {
//   const navigate = useNavigate();
  

//   const [step, setStep] = useState(0);

//   const [email, setEmail] = useState("");
//   const [otp, setOtp] = useState("");
//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const inputStyle = {
//     "& .MuiOutlinedInput-root": {
//       backgroundColor: "rgba(255,255,255,0.08)",
//       borderRadius: "13px",
//       color: "#fff",
//       height: 54,
//       "& fieldset": {
//         borderColor: "rgba(255,255,255,0.15)",
//       },
//       "&:hover fieldset": {
//         borderColor: "#8050ed",
//       },
//       "&.Mui-focused fieldset": {
//         borderColor: "#8b5cf6",
//       },
//     },
//     "& .MuiInputBase-input": {
//       color: "#fff",
//     },
//     "& .MuiInputAdornment-root": {
//       color: "#aaa8c3",
//     },
//   };

//   const handleSendOtp = async () => {
//     setError("");
//     setSuccess("");

//     if (!email.trim()) {
//       setError("Please enter your registered email.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await forgotPassword(email.trim().toLowerCase());

//       setStep(1);
//       setSuccess("OTP sent to your email address.");
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Unable to send OTP."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOtp = async () => {
//     setError("");
//     setSuccess("");

//     if (!/^\d{6}$/.test(otp)) {
//       setError("Please enter a valid 6-digit OTP.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await verifyResetOtp(
//         email.trim().toLowerCase(),
//         otp
//       );

//       setStep(2);
//       setSuccess("OTP verified successfully.");
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Invalid OTP."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResetPassword = async () => {
//     setError("");
//     setSuccess("");

//     if (!newPassword || !confirmPassword) {
//       setError("Please enter both password fields.");
//       return;
//     }

//     if (newPassword.length < 8) {
//       setError("Password must contain at least 8 characters.");
//       return;
//     }

//     if (newPassword !== confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     try {
//       setLoading(true);

//       await resetPassword(
//         email.trim().toLowerCase(),
//         otp,
//         newPassword,
//         confirmPassword
//       );

//       setSuccess("Password reset successfully!");

//       setTimeout(() => {
//         navigate("/login", {
//           replace: true,
//           state: { email: email.trim().toLowerCase() },
//         });
//       }, 1500);
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Password reset failed."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (step === 0) handleSendOtp();
//     else if (step === 1) handleVerifyOtp();
//     else handleResetPassword();
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         px: 2,
//         py: 4,
//         background:
//           "radial-gradient(circle at 20% 20%, #21143f 0%, transparent 40%), linear-gradient(135deg,#0c0b1b,#080b19 70%,#10142a)",
//       }}
//     >
//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 470,
//           borderRadius: "24px",
//           background: "rgba(26,25,49,0.95)",
//           border: "1px solid rgba(139,92,246,0.25)",
//           boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
//           color: "#fff",
//         }}
//       >
//         <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
//           <Box sx={{ textAlign: "center", mb: 3 }}>
//             <Box
//               sx={{
//                 width: 55,
//                 height: 55,
//                 mx: "auto",
//                 mb: 2,
//                 borderRadius: "17px",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 background: "linear-gradient(135deg,#8738f4,#5739e8)",
//               }}
//             >
//               <Layers sx={{ fontSize: 30 }} />
//             </Box>

//             <Typography variant="h4" fontWeight={800}>
//               Reset Password
//             </Typography>

//             <Typography sx={{ color: "#aaa8c3", mt: 1 }}>
//               Recover your Placement Hub account
//             </Typography>
//           </Box>

//           <Stepper
//             activeStep={step}
//             alternativeLabel
//             sx={{
//               mb: 4,
//               "& .MuiStepLabel-label": {
//                 color: "#aaa8c3 !important",
//                 fontSize: 11,
//               },
//               "& .MuiStepIcon-root.Mui-active": {
//                 color: "#8b5cf6",
//               },
//               "& .MuiStepIcon-root.Mui-completed": {
//                 color: "#22c55e",
//               },
//             }}
//           >
//             {["Email", "Verify OTP", "New Password"].map((item) => (
//               <Step key={item}>
//                 <StepLabel>{item}</StepLabel>
//               </Step>
//             ))}
//           </Stepper>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           {success && (
//             <Alert severity="success" sx={{ mb: 2 }}>
//               {success}
//             </Alert>
//           )}

//           <Box component="form" onSubmit={handleSubmit}>
//             {step === 0 && (
//               <>
//                 <Typography sx={{ color: "#aaa8c3", mb: 1 }}>
//                   Registered Email Address
//                 </Typography>

//                 <TextField
//                   fullWidth
//                   type="email"
//                   placeholder="you@example.com"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   required
//                   sx={inputStyle}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Email />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />

//                 <Typography
//                   sx={{ color: "#aaa8c3", fontSize: 12, mt: 2 }}
//                 >
//                   We will send a 6-digit OTP to your registered email.
//                 </Typography>
//               </>
//             )}

//             {step === 1 && (
//               <>
//                 <Typography sx={{ color: "#aaa8c3", mb: 1 }}>
//                   Enter the OTP sent to
//                 </Typography>

//                 <Typography sx={{ color: "#a78bfa", mb: 3 }}>
//                   {email}
//                 </Typography>

//                 <TextField
//                   fullWidth
//                   placeholder="Enter 6-digit OTP"
//                   value={otp}
//                   onChange={(e) =>
//                     setOtp(
//                       e.target.value.replace(/\D/g, "").slice(0, 6)
//                     )
//                   }
//                   required
//                   inputProps={{
//                     maxLength: 6,
//                     inputMode: "numeric",
//                   }}
//                   sx={inputStyle}
//                 />

//                 <Button
//                   onClick={handleSendOtp}
//                   disabled={loading}
//                   sx={{
//                     color: "#a78bfa",
//                     mt: 2,
//                     textTransform: "none",
//                   }}
//                 >
//                   Resend OTP
//                 </Button>
//               </>
//             )}

//             {step === 2 && (
//               <>
//                 <Typography sx={{ color: "#aaa8c3", mb: 2 }}>
//                   Create your new password
//                 </Typography>

//                 <TextField
//                   fullWidth
//                   placeholder="New Password"
//                   type={showPassword ? "text" : "password"}
//                   value={newPassword}
//                   onChange={(e) => setNewPassword(e.target.value)}
//                   required
//                   sx={{ ...inputStyle, mb: 3 }}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Lock />
//                       </InputAdornment>
//                     ),
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton
//                           onClick={() =>
//                             setShowPassword(!showPassword)
//                           }
//                           sx={{ color: "#aaa8c3" }}
//                         >
//                           {showPassword ? <VisibilityOff /> : <Visibility />}
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   }}
//                 />

//                 <TextField
//                   fullWidth
//                   placeholder="Confirm New Password"
//                   type={showConfirmPassword ? "text" : "password"}
//                   value={confirmPassword}
//                   onChange={(e) =>
//                     setConfirmPassword(e.target.value)
//                   }
//                   required
//                   sx={inputStyle}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Lock />
//                       </InputAdornment>
//                     ),
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton
//                           onClick={() =>
//                             setShowConfirmPassword(!showConfirmPassword)
//                           }
//                           sx={{ color: "#aaa8c3" }}
//                         >
//                           {showConfirmPassword ? (
//                             <VisibilityOff />
//                           ) : (
//                             <Visibility />
//                           )}
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </>
//             )}

//             <Button
//               fullWidth
//               type="submit"
//               disabled={loading}
//               sx={{
//                 mt: 3,
//                 py: 1.6,
//                 borderRadius: "13px",
//                 color: "#fff",
//                 fontSize: 15,
//                 fontWeight: 700,
//                 textTransform: "none",
//                 background: "linear-gradient(100deg,#8738f4,#5140e9)",
//                 "&:hover": {
//                   background: "linear-gradient(100deg,#7026df,#4030d9)",
//                 },
//               }}
//             >
//               {loading ? (
//                 <CircularProgress size={23} color="inherit" />
//               ) : step === 0 ? (
//                 "Send OTP"
//               ) : step === 1 ? (
//                 "Verify OTP"
//               ) : (
//                 "Reset Password"
//               )}
//             </Button>
//           </Box>

//           <Button
//             fullWidth
//             startIcon={<ArrowBack />}
//             onClick={() => {
//               if (step > 0) {
//                 setStep(step - 1);
//                 setError("");
//                 setSuccess("");
//               } else {
//                 navigate("/login");
//               }
//             }}
//             sx={{
//               mt: 2,
//               color: "#aaa8c3",
//               textTransform: "none",
//             }}
//           >
//             {step === 0 ? "Back to Login" : "Previous Step"}
//           </Button>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default ForgotPassword;

import React, { useState } from "react";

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

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "rgba(255,255,255,0.08)",
      borderRadius: "13px",
      color: "#fff",
      height: 54,
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.15)",
      },
      "&:hover fieldset": {
        borderColor: "#8050ed",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#8b5cf6",
      },
    },
    "& .MuiInputBase-input": {
      color: "#fff",
    },
    "& .MuiInputAdornment-root": {
      color: "#aaa8c3",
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

      setTimeout(() => {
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
        background:
          "radial-gradient(circle at 20% 20%, #21143f 0%, transparent 40%), linear-gradient(135deg,#0c0b1b,#080b19 70%,#10142a)",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 470,
          borderRadius: "24px",
          background: "rgba(26,25,49,0.95)",
          border: "1px solid rgba(139,92,246,0.25)",
          boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
          color: "#fff",
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
          {/* HEADER */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Box
              sx={{
                width: 55,
                height: 55,
                mx: "auto",
                mb: 2,
                borderRadius: "17px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg,#8738f4,#5739e8)",
              }}
            >
              <Layers sx={{ fontSize: 30 }} />
            </Box>

            <Typography variant="h4" fontWeight={800}>
              Reset Password
            </Typography>

            <Typography sx={{ color: "#aaa8c3", mt: 1 }}>
              Recover your Placement Hub account
            </Typography>
          </Box>

          {/* STEPPER */}
          <Stepper
            activeStep={step}
            alternativeLabel
            sx={{
              mb: 4,
              "& .MuiStepLabel-label": {
                color: "#aaa8c3 !important",
                fontSize: 11,
              },
              "& .MuiStepIcon-root.Mui-active": {
                color: "#8b5cf6",
              },
              "& .MuiStepIcon-root.Mui-completed": {
                color: "#22c55e",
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
                <Typography sx={{ color: "#aaa8c3", mb: 1 }}>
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
                  sx={{ color: "#aaa8c3", fontSize: 12, mt: 2 }}
                >
                  We will send a 6-digit OTP to your registered email.
                </Typography>
              </>
            )}

            {/* STEP 2: OTP */}
            {step === 1 && (
              <>
                <Typography sx={{ color: "#aaa8c3", mb: 1 }}>
                  Enter the OTP sent to
                </Typography>

                <Typography sx={{ color: "#a78bfa", mb: 3 }}>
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
                    color: "#a78bfa",
                    mt: 2,
                    textTransform: "none",
                  }}
                >
                  Resend OTP
                </Button>
              </>
            )}

            {/* STEP 3: NEW PASSWORD */}
            {step === 2 && (
              <>
                <Typography sx={{ color: "#aaa8c3", mb: 2 }}>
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
                          sx={{ color: "#aaa8c3" }}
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
                          sx={{ color: "#aaa8c3" }}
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
                py: 1.6,
                borderRadius: "13px",
                color: "#fff",
                fontSize: 15,
                fontWeight: 700,
                textTransform: "none",
                background: "linear-gradient(100deg,#8738f4,#5140e9)",
                "&:hover": {
                  background: "linear-gradient(100deg,#7026df,#4030d9)",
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
              mt: 2,
              color: "#aaa8c3",
              textTransform: "none",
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
