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
// } from "@mui/material";

// import {
//   Email,
//   Lock,
//   Visibility,
//   VisibilityOff,
//   School,
// } from "@mui/icons-material";

// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleLogin = async (e) => {
//     e.preventDefault();

//     setError("");

//     if (!email.trim() || !password) {
//       setError("Please enter email and password");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(
//         "http://localhost:8080/api/auth/login",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             email: email.trim().toLowerCase(),
//             password: password,
//           }),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || data.error || "Invalid email or password"
//         );
//       }

//       // Get logged-in user from backend response
//       const user = data.user || data.data?.user || data.data;

//       if (!user) {
//         throw new Error("User details not received from server");
//       }

//       // Determine role
//       const role = String(user.role || "").toLowerCase();

//       if (role !== "admin" && role !== "student") {
//         throw new Error("Invalid user role");
//       }

//       // Save user information
//       localStorage.setItem("loggedUser", JSON.stringify(user));

//       // Save authentication token if backend provides it
//       const token =
//         data.token ||
//         data.accessToken ||
//         data.data?.token;

//       if (token) {
//         localStorage.setItem("token", token);
//       }

//       // Navigate according to role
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

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background:
//           "linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)",
//         px: 2,
//       }}
//     >
//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 430,
//           borderRadius: 4,
//           boxShadow: "0 15px 40px rgba(0,0,0,0.10)",
//         }}
//       >
//         <CardContent sx={{ p: 4 }}>

//           {/* Logo */}
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "center",
//               mb: 2,
//             }}
//           >
//             <Box
//               sx={{
//                 width: 65,
//                 height: 65,
//                 borderRadius: 3,
//                 display: "flex",
//                 alignItems: "center",
//                 justifyContent: "center",
//                 background: "#2563eb",
//                 color: "white",
//               }}
//             >
//               <School sx={{ fontSize: 38 }} />
//             </Box>
//           </Box>

//           <Typography
//             variant="h4"
//             fontWeight="700"
//             textAlign="center"
//           >
//             Placement Hub
//           </Typography>

//           <Typography
//             color="text.secondary"
//             textAlign="center"
//             sx={{ mt: 1, mb: 3 }}
//           >
//             Login to your account
//           </Typography>

//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           <Box component="form" onSubmit={handleLogin}>

//             {/* Email */}
//             <TextField
//               fullWidth
//               label="Email Address"
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               margin="normal"
//               required
//               autoComplete="email"
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Email />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Password */}
//             <TextField
//               fullWidth
//               label="Password"
//               type={showPassword ? "text" : "password"}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               margin="normal"
//               required
//               autoComplete="current-password"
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
//                       onClick={() =>
//                         setShowPassword(!showPassword)
//                       }
//                       edge="end"
//                     >
//                       {showPassword ? (
//                         <VisibilityOff />
//                       ) : (
//                         <Visibility />
//                       )}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Login Button */}
//             <Button
//               type="submit"
//               fullWidth
//               variant="contained"
//               size="large"
//               disabled={loading}
//               sx={{
//                 mt: 3,
//                 py: 1.4,
//                 borderRadius: 2,
//                 textTransform: "none",
//                 fontSize: 16,
//                 fontWeight: 600,
//               }}
//             >
//               {loading ? (
//                 <CircularProgress size={25} color="inherit" />
//               ) : (
//                 "Login"
//               )}
//             </Button>

//           </Box>

//           <Divider sx={{ my: 3 }} />

//           <Typography
//             textAlign="center"
//             color="text.secondary"
//           >
//             Don't have an account?
//           </Typography>

//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={() => navigate("/register")}
//             sx={{
//               mt: 1,
//               textTransform: "none",
//               borderRadius: 2,
//             }}
//           >
//             Create Student Account
//           </Button>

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
  GitHub,
  Google,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "rgba(255,255,255,0.09)",
      borderRadius: "13px",
      color: "#fff",
      height: 54,
      "& fieldset": {
        borderColor: "rgba(255,255,255,0.08)",
      },
      "&:hover fieldset": {
        borderColor: "#8050ed",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#8b5cf6",
      },
    },
    "& .MuiInputLabel-root": {
      color: "#aaa8c3",
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#a78bfa",
    },
    "& .MuiInputBase-input": {
      color: "#fff",
    },
    "& .MuiInputAdornment-root": {
      color: "#aaa8c3",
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
          "radial-gradient(circle at 20% 20%, #21143f 0%, transparent 40%), linear-gradient(135deg, #0c0b1b, #080b19 70%, #10142a)",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 460,
          borderRadius: "24px",
          background: "rgba(26, 25, 49, 0.88)",
          border: "1px solid rgba(139,92,246,0.22)",
          boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
          color: "#fff",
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
                width: 54,
                height: 54,
                borderRadius: "17px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "linear-gradient(135deg,#8738f4,#5739e8)",
                boxShadow: "0 0 30px rgba(124,58,237,0.55)",
              }}
            >
              <Layers sx={{ fontSize: 30, color: "#fff" }} />
            </Box>
          </Box>

          {/* Heading */}
          <Typography
            variant="h4"
            fontWeight={800}
            textAlign="center"
            sx={{ color: "#fff", fontSize: 29 }}
          >
            Welcome back
          </Typography>

          <Typography
            textAlign="center"
            sx={{ color: "#aaa8c3", mt: 1, mb: 3 }}
          >
            Sign in to continue to your account
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          

          {/* Divider */}
          <Divider
            sx={{
              color: "#aaa8c3",
              mb: 3,
              "&::before, &::after": {
                borderColor: "rgba(255,255,255,0.12)",
              },
            }}
          >
            <Typography sx={{ color: "#aaa8c3", fontSize: 12 }}>
              or continue with email
            </Typography>
          </Divider>

          {/* Login Form */}
          <Box component="form" onSubmit={handleLogin}>
            <Typography
              sx={{
                color: "#aaa8c3",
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

            <Typography
              sx={{
                color: "#aaa8c3",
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
                      onClick={() => setShowPassword((prev) => !prev)}
                      sx={{ color: "#aaa8c3" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Remember and Forgot Password */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 1,
                mb: 2.5,
              }}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    sx={{
                      color: "#625d83",
                      "&.Mui-checked": { color: "#8b5cf6" },
                    }}
                  />
                }
                label={
                  <Typography sx={{ fontSize: 12, color: "#aaa8c3" }}>
                    Remember me
                  </Typography>
                }
              />

              <Typography
                sx={{
                  color: "#a78bfa",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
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
                color: "#fff",
                fontSize: 16,
                fontWeight: 700,
                textTransform: "none",
                background: "linear-gradient(100deg,#8738f4,#5140e9)",
                boxShadow: "0 7px 25px rgba(124,58,237,0.35)",
                "&:hover": {
                  background: "linear-gradient(100deg,#7026df,#4030d9)",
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
            sx={{ color: "#aaa8c3", mt: 3, fontSize: 13 }}
          >
            Don't have an account?{" "}
            <Box
              component="span"
              onClick={() => navigate("/register")}
              sx={{
                color: "#a78bfa",
                fontWeight: 700,
                cursor: "pointer",
                "&:hover": { color: "#c4b5fd" },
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
