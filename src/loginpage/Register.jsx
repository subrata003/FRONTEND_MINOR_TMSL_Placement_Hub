
// import { useState } from "react";

// import {
//   Box,
//   Card,
//   CardContent,
//   TextField,
//   Button,
//   Typography,
//   MenuItem,
//   Alert,
//   InputAdornment,
//   IconButton,
// } from "@mui/material";

// import {
//   Person,
//   Email,
//   Lock,
//   Visibility,
//   VisibilityOff,
//   School,
//   Badge,
// } from "@mui/icons-material";

// import { useNavigate } from "react-router-dom";

// // Registration API
// const API_URL = "http://localhost:8080/api/auth/register";

// const Register = () => {
//   const navigate = useNavigate();

//   // Form State
//   const [formData, setFormData] = useState({
//     name: "",
//     rollNumber: "",
//     email: "",
//     role: "student",
//     password: "",
//     confirmPassword: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] =
//     useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Handle Input Changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Registration API Function
//   const handleRegister = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     // Required Field Validation
//     if (
//       !formData.name.trim() ||
//       !formData.rollNumber.trim() ||
//       !formData.email.trim() ||
//       !formData.password ||
//       !formData.confirmPassword
//     ) {
//       setError("Please fill all fields.");
//       return;
//     }

//     // Email Validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(formData.email.trim())) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     // Roll Number Validation
//     if (formData.rollNumber.trim().length < 2) {
//       setError("Please enter a valid roll number.");
//       return;
//     }

//     // Password Validation
//     if (formData.password.length < 8) {
//       setError("Password must contain at least 8 characters.");
//       return;
//     }

//     // Confirm Password Validation
//     if (formData.password !== formData.confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     // Data Sent to Backend
//     const registerData = {
//       name: formData.name.trim(),
//       rollNumber: formData.rollNumber.trim(),
//       email: formData.email.trim().toLowerCase(),
//       role: "student",
//       password: formData.password,
//     };

//     try {
//       setLoading(true);

//       // API Request
//       const response = await fetch(API_URL, {
//         method: "POST",

//         headers: {
//           "Content-Type": "application/json",
//           Accept: "application/json",
//         },

//         body: JSON.stringify(registerData),
//       });

//       // Read Backend Response
//       const responseText = await response.text();

//       let data = {};

//       try {
//         data = responseText ? JSON.parse(responseText) : {};
//       } catch {
//         throw new Error(
//           "Invalid response received from backend."
//         );
//       }

//       console.log("Registration Status:", response.status);
//       console.log("Registration Response:", data);

//       // Check API Response
//       if (!response.ok) {
//         throw new Error(
//           data.message ||
//           data.error ||
//           `Registration failed. HTTP ${response.status}`
//         );
//       }

//       // Success Message
//       setSuccess(
//         data.message || "Student registered successfully!"
//       );

//       // Reset Form
//       setFormData({
//         name: "",
//         rollNumber: "",
//         email: "",
//         role: "student",
//         password: "",
//         confirmPassword: "",
//       });

//       // Navigate to Login
//       setTimeout(() => {
//         navigate("/");
//       }, 1500);

//     } catch (err) {
//       console.error("Registration Error:", err);

//       if (err.message === "Failed to fetch") {
//         setError(
//           "Cannot connect to backend. Please check your backend server and CORS settings."
//         );
//       } else {
//         setError(err.message);
//       }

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
//         py: 4,
//       }}
//     >
//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 480,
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
//                 width: 60,
//                 height: 60,
//                 borderRadius: 3,
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 background: "#2563eb",
//                 color: "white",
//               }}
//             >
//               <School sx={{ fontSize: 35 }} />
//             </Box>
//           </Box>

//           {/* Heading */}
//           <Typography
//             variant="h4"
//             fontWeight="700"
//             textAlign="center"
//           >
//             Student Registration
//           </Typography>

//           <Typography
//             textAlign="center"
//             color="text.secondary"
//             sx={{ mt: 1, mb: 3 }}
//           >
//             Create your Placement Hub account
//           </Typography>

//           {/* Error Message */}
//           {error && (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {error}
//             </Alert>
//           )}

//           {/* Success Message */}
//           {success && (
//             <Alert severity="success" sx={{ mb: 2 }}>
//               {success}
//             </Alert>
//           )}

//           {/* Registration Form */}
//           <Box component="form" onSubmit={handleRegister}>

//             {/* Full Name */}
//             <TextField
//               fullWidth
//               label="Full Name"
//               name="name"
//               value={formData.name}
//               onChange={handleChange}
//               margin="normal"
//               required
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Person />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Roll Number */}
//             <TextField
//               fullWidth
//               label="Roll Number"
//               name="rollNumber"
//               value={formData.rollNumber}
//               onChange={handleChange}
//               margin="normal"
//               required
//               placeholder="Enter your roll number"
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Badge />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Email */}
//             <TextField
//               fullWidth
//               label="Email Address"
//               name="email"
//               type="email"
//               value={formData.email}
//               onChange={handleChange}
//               margin="normal"
//               required
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Email />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Role */}
//             <TextField
//               fullWidth
//               select
//               label="Role"
//               name="role"
//               value="student"
//               margin="normal"
//               disabled
//             >
//               <MenuItem value="student">
//                 Student
//               </MenuItem>
//             </TextField>

//             {/* Password */}
//             <TextField
//               fullWidth
//               label="Password"
//               name="password"
//               type={showPassword ? "text" : "password"}
//               value={formData.password}
//               onChange={handleChange}
//               margin="normal"
//               required
//               helperText="Minimum 8 characters"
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
//                         setShowPassword((prev) => !prev)
//                       }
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

//             {/* Confirm Password */}
//             <TextField
//               fullWidth
//               label="Confirm Password"
//               name="confirmPassword"
//               type={
//                 showConfirmPassword ? "text" : "password"
//               }
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               margin="normal"
//               required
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
//                         setShowConfirmPassword((prev) => !prev)
//                       }
//                     >
//                       {showConfirmPassword ? (
//                         <VisibilityOff />
//                       ) : (
//                         <Visibility />
//                       )}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Register Button */}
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
//                 fontWeight: 600,
//               }}
//             >
//               {loading ? "Registering..." : "Register"}
//             </Button>

//             {/* Login Button */}
//             <Button
//               fullWidth
//               onClick={() => navigate("/")}
//               sx={{
//                 mt: 1,
//                 textTransform: "none",
//               }}
//             >
//               Already have an account? Login
//             </Button>

//           </Box>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// export default Register;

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
} from "@mui/material";

import {
  Person,
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Layers,
  GitHub,
  Google,
  Badge,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { registerStudent } from "../api/api";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    rollNumber: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Input styling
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
    "& .MuiInputBase-input": {
      color: "#fff",
    },
    "& .MuiInputAdornment-root": {
      color: "#aaa8c3",
    },
  };

  // Registration API
  const handleRegister = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const {
      firstName,
      lastName,
      rollNumber,
      email,
      password,
      confirmPassword,
    } = formData;

    // Required validation
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !rollNumber.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill all fields.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Roll number validation
    if (rollNumber.trim().length < 2) {
      setError("Please enter a valid roll number.");
      return;
    }

    // Password validation
    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // Existing backend data structure
    const registerData = {
      name: `${firstName.trim()} ${lastName.trim()}`,
      rollNumber: rollNumber.trim(),
      email: email.trim().toLowerCase(),
      role: "student",
      password: password,
    };

    try {
      setLoading(true);

      const data = await registerStudent(registerData);

      setSuccess(
        data.message || "Student registered successfully!"
      );

      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        rollNumber: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Navigate to login
      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      console.error("Registration Error:", err);

      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to backend. Please check your server and CORS settings."
          : err.message
      );
    } finally {
      setLoading(false);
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
          "radial-gradient(circle at 20% 20%, #21143f 0%, transparent 40%), linear-gradient(135deg, #0c0b1b, #080b19 70%, #10142a)",
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 480,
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
            Create account
          </Typography>

          <Typography
            textAlign="center"
            sx={{ color: "#aaa8c3", mt: 1, mb: 3 }}
          >
            Join thousands of users today — it's free
          </Typography>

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

          

          {/* Divider */}
          <Divider
            sx={{
              mb: 3,
              color: "#aaa8c3",
              "&::before, &::after": {
                borderColor: "rgba(255,255,255,0.12)",
              },
            }}
          >
            <Typography sx={{ color: "#aaa8c3", fontSize: 12 }}>
              or sign up with email
            </Typography>
          </Divider>

          {/* Registration Form */}
          <Box component="form" onSubmit={handleRegister}>
            {/* First and Last Name */}
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                flexDirection: { xs: "column", sm: "row" },
              }}
            >
              <Box sx={{ flex: 1 }}>
                <Typography sx={labelStyle}>
                  FIRST NAME
                </Typography>

                <TextField
                  fullWidth
                  placeholder="John"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  sx={inputStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              <Box sx={{ flex: 1 }}>
                <Typography sx={labelStyle}>
                  LAST NAME
                </Typography>

                <TextField
                  fullWidth
                  placeholder="Doe"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  sx={inputStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person />
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>
            </Box>

            {/* Roll Number */}
            <Typography sx={{ ...labelStyle, mt: 2.5 }}>
              ROLL NUMBER
            </Typography>

            <TextField
              fullWidth
              placeholder="Enter your roll number"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              required
              sx={inputStyle}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Badge />
                  </InputAdornment>
                ),
              }}
            />

            {/* Email */}
            <Typography sx={{ ...labelStyle, mt: 2.5 }}>
              EMAIL ADDRESS
            </Typography>

            <TextField
              fullWidth
              placeholder="you@example.com"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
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
            <Typography sx={{ ...labelStyle, mt: 2.5 }}>
              PASSWORD
            </Typography>

            <TextField
              fullWidth
              placeholder="Min. 8 characters"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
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
                      sx={{ color: "#aaa8c3" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Confirm Password */}
            <Typography sx={{ ...labelStyle, mt: 2.5 }}>
              CONFIRM PASSWORD
            </Typography>

            <TextField
              fullWidth
              placeholder="Re-enter your password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              autoComplete="new-password"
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
                        setShowConfirmPassword((prev) => !prev)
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

            {/* Register Button */}
            <Button
              type="submit"
              fullWidth
              disabled={loading}
              sx={{
                mt: 3,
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
                "Create account"
              )}
            </Button>
          </Box>

          {/* Login Navigation */}
          <Typography
            textAlign="center"
            sx={{ color: "#aaa8c3", mt: 3, fontSize: 13 }}
          >
            Already have an account?{" "}
            <Box
              component="span"
              onClick={() => navigate("/")}
              sx={{
                color: "#a78bfa",
                fontWeight: 700,
                cursor: "pointer",
                "&:hover": { color: "#c4b5fd" },
              }}
            >
              Sign in
            </Box>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

// Common label styling
const labelStyle = {
  color: "#aaa8c3",
  fontSize: 12,
  fontWeight: 700,
  mb: 1,
};

export default Register;
