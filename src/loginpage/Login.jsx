// import { useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Typography,
//   InputAdornment,
//   IconButton,
//   Alert,
//   Divider,
//   CircularProgress,
//   Checkbox,
//   FormControlLabel,
// } from "@mui/material";

// import {
//   Email,
//   Lock,
//   Visibility,
//   VisibilityOff,
//   Layers,
 
// } from "@mui/icons-material";
// import { useNavigate, useLocation } from "react-router-dom";

// // import { useNavigate } from "react-router-dom";
// import { loginUser } from "../api/api";

// const Login = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

 
//   const [password, setPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [rememberMe, setRememberMe] = useState(false);

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [email, setEmail] = useState(
//   location.state?.email || ""
// );

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!email.trim() || !password) {
//       setError("Please enter email and password.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const data = await loginUser({
//         email: email.trim().toLowerCase(),
//         password,
//       });

//       const user = data.user || data.data?.user || data.data;

//       if (!user) {
//         throw new Error("User details not received from server.");
//       }

//       const role = String(user.role || "").toLowerCase();

//       if (role !== "admin" && role !== "student") {
//         throw new Error("Invalid user role.");
//       }

//       // Save logged-in user
//       localStorage.setItem("loggedUser", JSON.stringify(user));

//       // Save authentication token
//       const token =
//         data.token ||
//         data.accessToken ||
//         data.data?.token;

//       if (token) {
//         localStorage.setItem("token", token);
//       }

//       // Role-based navigation
//       if (role === "admin") {
//         navigate("/admin/dashboard", { replace: true });
//       } else {
//         navigate("/student/dashboard", { replace: true });
//       }

//     } catch (err) {
//       console.error("Login Error:", err);

//       setError(
//         err.message === "Failed to fetch"
//           ? "Cannot connect to backend. Please start your server."
//           : err.message
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const inputStyle = {
//     "& .MuiOutlinedInput-root": {
//       backgroundColor: "rgba(255,255,255,0.09)",
//       borderRadius: "13px",
//       color: "#fff",
//       height: 54,
//       "& fieldset": {
//         borderColor: "rgba(255,255,255,0.08)",
//       },
//       "&:hover fieldset": {
//         borderColor: "#8050ed",
//       },
//       "&.Mui-focused fieldset": {
//         borderColor: "#8b5cf6",
//       },
//     },
//     "& .MuiInputLabel-root": {
//       color: "#aaa8c3",
//     },
//     "& .MuiInputLabel-root.Mui-focused": {
//       color: "#a78bfa",
//     },
//     "& .MuiInputBase-input": {
//       color: "#fff",
//     },
//     "& .MuiInputAdornment-root": {
//       color: "#aaa8c3",
//     },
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
//           " #ffffff ",
//       }}
//     >
//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 460,
//           borderRadius: "24px",
//           background: "rgba(236, 236, 244, 0.88)",
//           border: "1px solid rgba(139,92,246,0.22)",
//           boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
//           color: "#130202",
//         }}
//       >
//         <CardContent
//           sx={{
//             p: { xs: 3, sm: 5 },
//             "&:last-child": { pb: 5 },
//           }}
//         >
//           {/* Logo */}
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "center",
//               mb: 3,
//             }}
//           >
//             <Box
//               sx={{
//                 width: 54,
//                 height: 54,
//                 borderRadius: "17px",
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 background: "linear-gradient(135deg,#8738f4,#5739e8)",
//                 boxShadow: "0 0 30px rgba(124,58,237,0.55)",
//               }}
//             >
//               <Layers sx={{ fontSize: 30, color: "#fff" }} />
//             </Box>
//           </Box>

//           {/* Heading */}
//           <Typography
//             variant="h4"
//             fontWeight={800}
//             textAlign="center"
//             sx={{ color: "#fff", fontSize: 29 }}
//           >
//             Welcome back
//           </Typography>

//           <Typography
//             textAlign="center"
//             sx={{ color: "#aaa8c3", mt: 1, mb: 3 }}
//           >
//             Sign in to continue to your account
//           </Typography>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

          

//           {/* Divider */}
//           <Divider
//             sx={{
//               color: "#aaa8c3",
//               mb: 3,
//               "&::before, &::after": {
//                 borderColor: "rgba(255,255,255,0.12)",
//               },
//             }}
//           >
//             <Typography sx={{ color: "#aaa8c3", fontSize: 12 }}>
//               or continue with email
//             </Typography>
//           </Divider>

//           {/* Login Form */}
//           <Box component="form" onSubmit={handleLogin}>
//             <Typography
//               sx={{
//                 color: "#aaa8c3",
//                 fontSize: 12,
//                 fontWeight: 700,
//                 mb: 1,
//               }}
//             >
//               EMAIL ADDRESS
//             </Typography>

//             <TextField
//               fullWidth
//               placeholder="you@example.com"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               autoComplete="email"
//               sx={inputStyle}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Email />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             <Typography
//               sx={{
//                 color: "#aaa8c3",
//                 fontSize: 12,
//                 fontWeight: 700,
//                 mt: 2.5,
//                 mb: 1,
//               }}
//             >
//               PASSWORD
//             </Typography>

//             <TextField
//               fullWidth
//               placeholder="Enter your password"
//               type={showPassword ? "text" : "password"}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               autoComplete="current-password"
//               sx={inputStyle}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Lock />
//                   </InputAdornment>
//                 ),
//                 endAdornment: (
//                   <InputAdornment position="end">
//                     <IconButton
//                       type="button"
//                       onClick={() => setShowPassword((prev) => !prev)}
//                       sx={{ color: "#aaa8c3" }}
//                     >
//                       {showPassword ? <VisibilityOff /> : <Visibility />}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Remember and Forgot Password */}
//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 mt: 1,
//                 mb: 2.5,
//               }}
//             >
//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     size="small"
//                     checked={rememberMe}
//                     onChange={(e) => setRememberMe(e.target.checked)}
//                     sx={{
//                       color: "#625d83",
//                       "&.Mui-checked": { color: "#8b5cf6" },
//                     }}
//                   />
//                 }
//                 label={
//                   <Typography sx={{ fontSize: 12, color: "#aaa8c3" }}>
//                     Remember me
//                   </Typography>
//                 }
//               />

//               {/* <Typography
//                 sx={{
//                   color: "#a78bfa",
//                   fontSize: 12,
//                   fontWeight: 600,
//                   cursor: "pointer",
//                 }}
//               >
//                 Forgot password?
//               </Typography> */}
//               <Typography
//   onClick={() => navigate("/forgot-password")}
//   sx={{
//     color: "#a78bfa",
//     fontSize: 12,
//     fontWeight: 600,
//     cursor: "pointer",
//     "&:hover": {
//       textDecoration: "underline",
//     },
//   }}
// >
//   Forgot password?
// </Typography>
//             </Box>

//             {/* Login Button */}
//             <Button
//               type="submit"
//               fullWidth
//               disabled={loading}
//               sx={{
//                 py: 1.6,
//                 borderRadius: "13px",
//                 color: "#fff",
//                 fontSize: 16,
//                 fontWeight: 700,
//                 textTransform: "none",
//                 background: "linear-gradient(100deg,#8738f4,#5140e9)",
//                 boxShadow: "0 7px 25px rgba(124,58,237,0.35)",
//                 "&:hover": {
//                   background: "linear-gradient(100deg,#7026df,#4030d9)",
//                 },
//               }}
//             >
//               {loading ? (
//                 <CircularProgress size={24} color="inherit" />
//               ) : (
//                 "Sign in"
//               )}
//             </Button>
//           </Box>

//           {/* Register Navigation */}
//           <Typography
//             textAlign="center"
//             sx={{ color: "#aaa8c3", mt: 3, fontSize: 13 }}
//           >
//             Don't have an account?{" "}
//             <Box
//               component="span"
//               onClick={() => navigate("/register")}
//               sx={{
//                 color: "#a78bfa",
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 "&:hover": { color: "#c4b5fd" },
//               }}
//             >
//               Create one free
//             </Box>
//           </Typography>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default Login;


import { useState } from "react";

import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
  Divider,
  CircularProgress,
  Checkbox,
  FormControlLabel,
} from "@mui/material";

import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Layers,
} from "@mui/icons-material";

import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../api/api";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState(location.state?.email || "");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Login Function
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      });

      const user = data.user || data.data?.user || data.data;

      if (!user) {
        throw new Error("User details not received from server.");
      }

      const role = String(user.role || "").toLowerCase();

      if (role !== "admin" && role !== "student") {
        throw new Error("Invalid user role.");
      }

      // Save logged-in user
      localStorage.setItem("loggedUser", JSON.stringify(user));

      // Save authentication token
      const token =
        data.token ||
        data.accessToken ||
        data.data?.token;

      if (token) {
        localStorage.setItem("token", token);
      }

      // Remember email if selected
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email.trim());
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      // Role-based navigation
      if (role === "admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/student/dashboard", { replace: true });
      }

    } catch (err) {
      console.error("Login Error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to backend. Please start your server."
          : err.message || "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Input Styling
  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#f8fafc",
      borderRadius: "13px",
      color: "#1e293b",
      height: 54,

      "& fieldset": {
        borderColor: "#cbd5e1",
      },

      "&:hover fieldset": {
        borderColor: "#60a5fa",
      },

      "&.Mui-focused fieldset": {
        borderColor: "#2563eb",
      },
    },

    "& .MuiInputLabel-root": {
      color: "#64748b",
    },

    "& .MuiInputLabel-root.Mui-focused": {
      color: "#2563eb",
    },

    "& .MuiInputBase-input": {
      color: "#1e293b",
    },

    "& .MuiInputAdornment-root": {
      color: "#64748b",
    },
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
          "linear-gradient(135deg, #eff6ff 0%, #ffffff 55%, #dbeafe 100%)",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 460,
          borderRadius: "24px",
          background: "#ffffff",
          border: "1px solid #dbeafe",
          boxShadow: "0 20px 60px rgba(37, 99, 235, 0.12)",
          color: "#1e293b",
        }}
      >
        <CardContent
          sx={{
            p: { xs: 3, sm: 5 },
            "&:last-child": { pb: 5 },
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mb: 3,
            }}
          >
            <Box
              sx={{
                width: 58,
                height: 58,
                borderRadius: "17px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background:
                  "linear-gradient(135deg, #2563eb, #1d4ed8)",
                boxShadow: "0 8px 25px rgba(37, 99, 235, 0.25)",
              }}
            >
              <Layers sx={{ fontSize: 32, color: "#ffffff" }} />
            </Box>
          </Box>

          {/* Heading */}
          <Typography
            variant="h4"
            fontWeight={800}
            textAlign="center"
            sx={{
              color: "#1e3a8a",
              fontSize: 29,
            }}
          >
            Welcome back
          </Typography>

          <Typography
            textAlign="center"
            sx={{
              color: "#64748b",
              mt: 1,
              mb: 3,
              fontSize: 14,
            }}
          >
            Sign in to continue to your account
          </Typography>

          {/* Error Message */}
          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          {/* Divider */}
          <Divider
            sx={{
              color: "#64748b",
              mb: 3,
              "&::before, &::after": {
                borderColor: "#dbeafe",
              },
            }}
          >
            <Typography
              sx={{
                color: "#64748b",
                fontSize: 12,
              }}
            >
              or continue with email
            </Typography>
          </Divider>

          {/* Login Form */}
          <Box component="form" onSubmit={handleLogin}>
            {/* Email */}
            <Typography
              sx={{
                color: "#475569",
                fontSize: 12,
                fontWeight: 700,
                mb: 1,
              }}
            >
              EMAIL ADDRESS
            </Typography>

            <TextField
              fullWidth
              placeholder="you@example.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              sx={inputStyle}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email />
                  </InputAdornment>
                ),
              }}
            />

            {/* Password */}
            <Typography
              sx={{
                color: "#475569",
                fontSize: 12,
                fontWeight: 700,
                mt: 2.5,
                mb: 1,
              }}
            >
              PASSWORD
            </Typography>

            <TextField
              fullWidth
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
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
                        setShowPassword((prev) => !prev)
                      }
                      sx={{ color: "#64748b" }}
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

            {/* Remember Me and Forgot Password */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 1,
                mb: 2.5,
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                    sx={{
                      color: "#94a3b8",
                      "&.Mui-checked": {
                        color: "#2563eb",
                      },
                    }}
                  />
                }
                label={
                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#64748b",
                    }}
                  >
                    Remember me
                  </Typography>
                }
              />

              <Typography
                onClick={() => navigate("/forgot-password")}
                sx={{
                  color: "#2563eb",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                  "&:hover": {
                    textDecoration: "underline",
                  },
                }}
              >
                Forgot password?
              </Typography>
            </Box>

            {/* Login Button */}
            <Button
              type="submit"
              fullWidth
              disabled={loading}
              sx={{
                py: 1.6,
                borderRadius: "13px",
                color: "#ffffff",
                fontSize: 16,
                fontWeight: 700,
                textTransform: "none",
                background:
                  "linear-gradient(100deg, #2563eb, #1d4ed8)",
                boxShadow:
                  "0 7px 25px rgba(37, 99, 235, 0.25)",

                "&:hover": {
                  background:
                    "linear-gradient(100deg, #1d4ed8, #1e40af)",
                },

                "&:disabled": {
                  background: "#93c5fd",
                  color: "#ffffff",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Sign in"
              )}
            </Button>
          </Box>

          {/* Register Navigation */}
          <Typography
            textAlign="center"
            sx={{
              color: "#64748b",
              mt: 3,
              fontSize: 13,
            }}
          >
            Don't have an account?{" "}

            <Box
              component="span"
              onClick={() => navigate("/register")}
              sx={{
                color: "#2563eb",
                fontWeight: 700,
                cursor: "pointer",
                "&:hover": {
                  color: "#1d4ed8",
                  textDecoration: "underline",
                },
              }}
            >
              Create one free
            </Box>
          </Typography>

        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
