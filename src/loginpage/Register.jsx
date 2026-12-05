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
//   Person,
//   Email,
//   Lock,
//   Visibility,
//   VisibilityOff,
//   Layers,

//   Badge,
// } from "@mui/icons-material";

// import { useNavigate } from "react-router-dom";
// import { registerStudent } from "../api/api";

// const Register = () => {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     rollNumber: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [loading, setLoading] = useState(false);

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Input styling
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
//     "& .MuiInputBase-input": {
//       color: "#fff",
//     },
//     "& .MuiInputAdornment-root": {
//       color: "#aaa8c3",
//     },
//   };

//   // Registration API
//   const handleRegister = async (e) => {
//     e.preventDefault();

//     setError("");
//     setSuccess("");

//     const {
//       firstName,
//       lastName,
//       rollNumber,
//       email,
//       password,
//       confirmPassword,
//     } = formData;

//     // Required validation
//     if (
//       !firstName.trim() ||
//       !lastName.trim() ||
//       !rollNumber.trim() ||
//       !email.trim() ||
//       !password ||
//       !confirmPassword
//     ) {
//       setError("Please fill all fields.");
//       return;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     // Roll number validation
//     if (rollNumber.trim().length < 2) {
//       setError("Please enter a valid roll number.");
//       return;
//     }

//     // Password validation
//     if (password.length < 8) {
//       setError("Password must contain at least 8 characters.");
//       return;
//     }

//     // Confirm password validation
//     if (password !== confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     // Existing backend data structure
//     const registerData = {
//       name: `${firstName.trim()} ${lastName.trim()}`,
//       rollNumber: rollNumber.trim(),
//       email: email.trim().toLowerCase(),
//       role: "student",
//       password: password,
//     };

//     try {
//       setLoading(true);

//       const data = await registerStudent(registerData);

//       setSuccess(
//         data.message || "Student registered successfully!"
//       );

//       // Reset form
//       setFormData({
//         firstName: "",
//         lastName: "",
//         rollNumber: "",
//         email: "",
//         password: "",
//         confirmPassword: "",
//       });

//       // Navigate to login
//       setTimeout(() => {
//         navigate("/");
//       }, 1500);

//     } catch (err) {
//       console.error("Registration Error:", err);

//       setError(
//         err.message === "Failed to fetch"
//           ? "Cannot connect to backend. Please check your server and CORS settings."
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
//         px: 2,
//         py: 4,
//         background:
//           "radial-gradient(circle at 20% 20%, #21143f 0%, transparent 40%), linear-gradient(135deg, #0c0b1b, #080b19 70%, #10142a)",
//       }}
//     >
//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 480,
//           borderRadius: "24px",
//           background: "rgba(26, 25, 49, 0.88)",
//           border: "1px solid rgba(139,92,246,0.22)",
//           boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
//           color: "#fff",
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
//             Create account
//           </Typography>

//           <Typography
//             textAlign="center"
//             sx={{ color: "#aaa8c3", mt: 1, mb: 3 }}
//           >
//             Join thousands of users today — it's free
//           </Typography>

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

          

//           {/* Divider */}
//           <Divider
//             sx={{
//               mb: 3,
//               color: "#aaa8c3",
//               "&::before, &::after": {
//                 borderColor: "rgba(255,255,255,0.12)",
//               },
//             }}
//           >
//             <Typography sx={{ color: "#aaa8c3", fontSize: 12 }}>
//               or sign up with email
//             </Typography>
//           </Divider>

//           {/* Registration Form */}
//           <Box component="form" onSubmit={handleRegister}>
//             {/* First and Last Name */}
//             <Box
//               sx={{
//                 display: "flex",
//                 gap: 1.5,
//                 flexDirection: { xs: "column", sm: "row" },
//               }}
//             >
//               <Box sx={{ flex: 1 }}>
//                 <Typography sx={labelStyle}>
//                   FIRST NAME
//                 </Typography>

//                 <TextField
//                   fullWidth
//                   placeholder="John"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   required
//                   sx={inputStyle}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Person />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Box>

//               <Box sx={{ flex: 1 }}>
//                 <Typography sx={labelStyle}>
//                   LAST NAME
//                 </Typography>

//                 <TextField
//                   fullWidth
//                   placeholder="Doe"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   required
//                   sx={inputStyle}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <Person />
//                       </InputAdornment>
//                     ),
//                   }}
//                 />
//               </Box>
//             </Box>

//             {/* Roll Number */}
//             <Typography sx={{ ...labelStyle, mt: 2.5 }}>
//               ROLL NUMBER
//             </Typography>

//             <TextField
//               fullWidth
//               placeholder="Enter your roll number"
//               name="rollNumber"
//               value={formData.rollNumber}
//               onChange={handleChange}
//               required
//               sx={inputStyle}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Badge />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Email */}
//             <Typography sx={{ ...labelStyle, mt: 2.5 }}>
//               EMAIL ADDRESS
//             </Typography>

//             <TextField
//               fullWidth
//               placeholder="you@example.com"
//               name="email"
//               type="email"
//               value={formData.email}
//               onChange={handleChange}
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

//             {/* Password */}
//             <Typography sx={{ ...labelStyle, mt: 2.5 }}>
//               PASSWORD
//             </Typography>

//             <TextField
//               fullWidth
//               placeholder="Min. 8 characters"
//               name="password"
//               type={showPassword ? "text" : "password"}
//               value={formData.password}
//               onChange={handleChange}
//               required
//               autoComplete="new-password"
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
//                       onClick={() =>
//                         setShowPassword((prev) => !prev)
//                       }
//                       sx={{ color: "#aaa8c3" }}
//                     >
//                       {showPassword ? <VisibilityOff /> : <Visibility />}
//                     </IconButton>
//                   </InputAdornment>
//                 ),
//               }}
//             />

//             {/* Confirm Password */}
//             <Typography sx={{ ...labelStyle, mt: 2.5 }}>
//               CONFIRM PASSWORD
//             </Typography>

//             <TextField
//               fullWidth
//               placeholder="Re-enter your password"
//               name="confirmPassword"
//               type={showConfirmPassword ? "text" : "password"}
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               required
//               autoComplete="new-password"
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
//                       onClick={() =>
//                         setShowConfirmPassword((prev) => !prev)
//                       }
//                       sx={{ color: "#aaa8c3" }}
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
//               disabled={loading}
//               sx={{
//                 mt: 3,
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
//                 "Create account"
//               )}
//             </Button>
//           </Box>

//           {/* Login Navigation */}
//           <Typography
//             textAlign="center"
//             sx={{ color: "#aaa8c3", mt: 3, fontSize: 13 }}
//           >
//             Already have an account?{" "}
//             <Box
//               component="span"
//               onClick={() => navigate("/")}
//               sx={{
//                 color: "#a78bfa",
//                 fontWeight: 700,
//                 cursor: "pointer",
//                 "&:hover": { color: "#c4b5fd" },
//               }}
//             >
//               Sign in
//             </Box>
//           </Typography>
//         </CardContent>
//       </Card>
//     </Box>
//   );
// };

// // Common label styling
// const labelStyle = {
//   color: "#aaa8c3",
//   fontSize: 12,
//   fontWeight: 700,
//   mb: 1,
// };

// export default Register;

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
//   Divider,
//   CircularProgress,
// } from "@mui/material";

// import {
//   Person,
//   Email,
//   Lock,
//   Visibility,
//   VisibilityOff,
//   Layers,
//   Badge,
//   CalendarMonth,
//   VerifiedUser,
//   ArrowBack,
// } from "@mui/icons-material";

// import { useNavigate } from "react-router-dom";

// import {
//   registerStudent,
//   verifyOtp,
//   resendOtp,
//   getMe,
// } from "../api/api";

// import { toast, ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Register = () => {
//   const navigate = useNavigate();

//   const [step, setStep] = useState("register");

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     rollNumber: "",
//     email: "",
//     passingYear: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [otp, setOtp] = useState("");

//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] =
//     useState(false);

//   const [loading, setLoading] = useState(false);
//   const [resendLoading, setResendLoading] = useState(false);

//   // Input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Input styling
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

//     "& .MuiInputBase-input": {
//       color: "#fff",
//     },

//     "& .MuiInputAdornment-root": {
//       color: "#aaa8c3",
//     },
//   };

//   // Common error handler
//   const showError = (err, fallback) => {
//     console.error(err);

//     toast.error(
//       err.response?.data?.message ||
//       err.response?.data?.error ||
//       err.message ||
//       fallback
//     );
//   };

//   // STEP 1: Registration
//   const handleRegister = async (e) => {
//     e.preventDefault();

//     const {
//       firstName,
//       lastName,
//       rollNumber,
//       email,
//       passingYear,
//       password,
//       confirmPassword,
//     } = formData;

//     // Required validation
//     if (
//       !firstName.trim() ||
//       !lastName.trim() ||
//       !rollNumber.trim() ||
//       !email.trim() ||
//       !passingYear ||
//       !password ||
//       !confirmPassword
//     ) {
//       toast.warning("Please fill all fields.");
//       return;
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email.trim())) {
//       toast.error("Please enter a valid email address.");
//       return;
//     }

//     // Roll number validation
//     if (rollNumber.trim().length < 2) {
//       toast.error("Please enter a valid roll number.");
//       return;
//     }

//     // Passing year validation
//     const year = Number(passingYear);

//     if (
//       !Number.isInteger(year) ||
//       year < 2000 ||
//       year > 2100
//     ) {
//       toast.error("Please enter a valid passing year.");
//       return;
//     }

//     // Password validation
//     if (password.length < 8) {
//       toast.error("Password must contain at least 8 characters.");
//       return;
//     }

//     if (password !== confirmPassword) {
//       toast.error("Passwords do not match.");
//       return;
//     }

//     // Backend registration payload
//     const registerData = {
//       name: `${firstName.trim()} ${lastName.trim()}`,
//       rollNumber: rollNumber.trim(),
//       email: email.trim().toLowerCase(),
//       passingYear: year,
//       role: "student",
//       password,
//     };

//     try {
//       setLoading(true);

//       const data = await registerStudent(registerData);

//       toast.success(
//         data.message || "OTP sent successfully to your email!"
//       );

//       // Move to OTP screen
//       setStep("otp");

//     } catch (err) {
//       showError(err, "Registration failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // STEP 2: Verify OTP
//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();

//     if (!/^\d{6}$/.test(otp)) {
//       toast.warning("Please enter a valid 6-digit OTP.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const otpData = {
//         email: formData.email.trim().toLowerCase(),
//         otp: otp.trim(),
//       };

//       const data = await verifyOtp(otpData);

//       // Extract JWT from backend response
//       const token =
//         data.token ||
//         data.accessToken ||
//         data.data?.token ||
//         data.data?.accessToken;

//       if (!token) {
//         throw new Error(
//           "OTP verified, but JWT token was not returned by the server."
//         );
//       }

//       // Save JWT for authenticated API requests
//       localStorage.setItem("placementToken", token);

//       // Fetch authenticated user details
//       try {
//         const userData = await getMe();

//         const user = userData.user || userData.data || userData;

//         localStorage.setItem(
//           "loggedUser",
//           JSON.stringify({
//             ...user,
//             token,
//           })
//         );
//       } catch (meError) {
//         localStorage.removeItem("placementToken");
//         throw meError;
//       }

//       toast.success(
//         data.message || "Email verified! Registration completed."
//       );

//       // Move to login after successful verification
//       setTimeout(() => {
//         navigate("/");
//       }, 1500);

//     } catch (err) {
//       showError(err, "OTP verification failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // STEP 3: Resend OTP
//   const handleResendOtp = async () => {
//     try {
//       setResendLoading(true);

//       const data = await resendOtp(
//         formData.email.trim().toLowerCase()
//       );

//       setOtp("");

//       toast.success(
//         data.message || "A new OTP has been sent to your email."
//       );

//     } catch (err) {
//       showError(err, "Unable to resend OTP.");
//     } finally {
//       setResendLoading(false);
//     }
//   };

//   // Label style
//   const labelStyle = {
//     color: "#aaa8c3",
//     fontSize: 12,
//     fontWeight: 700,
//     mb: 1,
//     mt: 2.5,
//   };

//   // Reusable input
//   const renderInput = ({
//     label,
//     name,
//     placeholder,
//     icon,
//     type = "text",
//     extraProps = {},
//   }) => (
//     <>
//       <Typography sx={labelStyle}>{label}</Typography>

//       <TextField
//         fullWidth
//         name={name}
//         placeholder={placeholder}
//         type={type}
//         value={formData[name]}
//         onChange={handleChange}
//         required
//         sx={inputStyle}
//         InputProps={{
//           startAdornment: (
//             <InputAdornment position="start">
//               {icon}
//             </InputAdornment>
//           ),
//           ...extraProps,
//         }}
//       />
//     </>
//   );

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
//           "radial-gradient(circle at 20% 20%, #21143f 0%, transparent 40%), linear-gradient(135deg, #0c0b1b, #080b19 70%, #10142a)",
//       }}
//     >
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         theme="dark"
//         newestOnTop
//       />

//       <Card
//         sx={{
//           width: "100%",
//           maxWidth: 480,
//           borderRadius: "24px",
//           background: "rgba(26, 25, 49, 0.88)",
//           border: "1px solid rgba(139,92,246,0.22)",
//           boxShadow: "0 20px 70px rgba(0,0,0,0.5)",
//           color: "#fff",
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
//                 background:
//                   "linear-gradient(135deg,#8738f4,#5739e8)",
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
//             {step === "register"
//               ? "Create account"
//               : "Verify your email"}
//           </Typography>

//           <Typography
//             textAlign="center"
//             sx={{ color: "#aaa8c3", mt: 1, mb: 3 }}
//           >
//             {step === "register"
//               ? "Join Placement Hub today"
//               : `Enter the OTP sent to ${formData.email}`}
//           </Typography>

//           <Divider
//             sx={{
//               mb: 3,
//               "&::before, &::after": {
//                 borderColor: "rgba(255,255,255,0.12)",
//               },
//             }}
//           >
//             <Typography sx={{ color: "#aaa8c3", fontSize: 12 }}>
//               {step === "register"
//                 ? "REGISTER WITH EMAIL"
//                 : "EMAIL VERIFICATION"}
//             </Typography>
//           </Divider>

//           {/* REGISTRATION FORM */}
//           {step === "register" && (
//             <Box component="form" onSubmit={handleRegister}>
//               {/* First and Last Name */}
//               <Box
//                 sx={{
//                   display: "flex",
//                   gap: 1.5,
//                   flexDirection: {
//                     xs: "column",
//                     sm: "row",
//                   },
//                 }}
//               >
//                 <Box sx={{ flex: 1 }}>
//                   <Typography sx={labelStyle}>
//                     FIRST NAME
//                   </Typography>

//                   <TextField
//                     fullWidth
//                     name="firstName"
//                     placeholder="First name"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     required
//                     sx={inputStyle}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Person />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Box>

//                 <Box sx={{ flex: 1 }}>
//                   <Typography sx={labelStyle}>
//                     LAST NAME
//                   </Typography>

//                   <TextField
//                     fullWidth
//                     name="lastName"
//                     placeholder="Last name"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     required
//                     sx={inputStyle}
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Person />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Box>
//               </Box>

//               {/* Roll Number */}
//               {renderInput({
//                 label: "ROLL NUMBER",
//                 name: "rollNumber",
//                 placeholder: "Enter your roll number",
//                 icon: <Badge />,
//               })}

//               {/* Email */}
//               {renderInput({
//                 label: "EMAIL ADDRESS",
//                 name: "email",
//                 placeholder: "you@example.com",
//                 icon: <Email />,
//                 type: "email",
//               })}

//               {/* Year of Passing */}
//               <Typography sx={labelStyle}>
//                 YEAR OF PASSING
//               </Typography>

//               <TextField
//                 fullWidth
//                 name="passingYear"
//                 type="number"
//                 placeholder="e.g. 2027"
//                 value={formData.passingYear}
//                 onChange={handleChange}
//                 required
//                 sx={inputStyle}
//                 inputProps={{
//                   min: 2000,
//                   max: 2100,
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <CalendarMonth />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Password */}
//               <Typography sx={labelStyle}>
//                 PASSWORD
//               </Typography>

//               <TextField
//                 fullWidth
//                 name="password"
//                 placeholder="Minimum 8 characters"
//                 type={showPassword ? "text" : "password"}
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//                 sx={inputStyle}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <Lock />
//                     </InputAdornment>
//                   ),
//                   endAdornment: (
//                     <InputAdornment position="end">
//                       <IconButton
//                         type="button"
//                         onClick={() =>
//                           setShowPassword((prev) => !prev)
//                         }
//                         sx={{ color: "#aaa8c3" }}
//                       >
//                         {showPassword ? (
//                           <VisibilityOff />
//                         ) : (
//                           <Visibility />
//                         )}
//                       </IconButton>
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Confirm Password */}
//               <Typography sx={labelStyle}>
//                 CONFIRM PASSWORD
//               </Typography>

//               <TextField
//                 fullWidth
//                 name="confirmPassword"
//                 placeholder="Re-enter your password"
//                 type={
//                   showConfirmPassword ? "text" : "password"
//                 }
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required
//                 sx={inputStyle}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <Lock />
//                     </InputAdornment>
//                   ),
//                   endAdornment: (
//                     <InputAdornment position="end">
//                       <IconButton
//                         type="button"
//                         onClick={() =>
//                           setShowConfirmPassword((prev) => !prev)
//                         }
//                         sx={{ color: "#aaa8c3" }}
//                       >
//                         {showConfirmPassword ? (
//                           <VisibilityOff />
//                         ) : (
//                           <Visibility />
//                         )}
//                       </IconButton>
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Register Button */}
//               <Button
//                 type="submit"
//                 fullWidth
//                 disabled={loading}
//                 sx={{
//                   mt: 3,
//                   py: 1.6,
//                   borderRadius: "13px",
//                   color: "#fff",
//                   fontSize: 16,
//                   fontWeight: 700,
//                   textTransform: "none",
//                   background:
//                     "linear-gradient(100deg,#8738f4,#5140e9)",
//                   "&:hover": {
//                     background:
//                       "linear-gradient(100deg,#7026df,#4030d9)",
//                   },
//                 }}
//               >
//                 {loading ? (
//                   <CircularProgress size={24} color="inherit" />
//                 ) : (
//                   "Create account"
//                 )}
//               </Button>
//             </Box>
//           )}

//           {/* OTP VERIFICATION FORM */}
//           {step === "otp" && (
//             <Box
//               component="form"
//               onSubmit={handleVerifyOtp}
//             >
//               <Box sx={{ textAlign: "center", mb: 3 }}>
//                 <VerifiedUser
//                   sx={{
//                     fontSize: 55,
//                     color: "#a78bfa",
//                   }}
//                 />

//                 <Typography
//                   sx={{
//                     color: "#aaa8c3",
//                     mt: 1,
//                     fontSize: 14,
//                   }}
//                 >
//                   We have sent a 6-digit verification code
//                   to your registered email address.
//                 </Typography>
//               </Box>

//               <Typography sx={labelStyle}>
//                 ENTER 6-DIGIT OTP
//               </Typography>

//               <TextField
//                 fullWidth
//                 value={otp}
//                 onChange={(e) =>
//                   setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
//                 }
//                 placeholder="Enter OTP"
//                 required
//                 sx={inputStyle}
//                 inputProps={{
//                   maxLength: 6,
//                   inputMode: "numeric",
//                   style: {
//                     textAlign: "center",
//                     letterSpacing: "12px",
//                     fontSize: 22,
//                     fontWeight: 700,
//                   },
//                 }}
//                 InputProps={{
//                   startAdornment: (
//                     <InputAdornment position="start">
//                       <VerifiedUser />
//                     </InputAdornment>
//                   ),
//                 }}
//               />

//               {/* Verify */}
//               <Button
//                 type="submit"
//                 fullWidth
//                 disabled={loading || otp.length !== 6}
//                 sx={{
//                   mt: 3,
//                   py: 1.6,
//                   borderRadius: "13px",
//                   color: "#fff",
//                   fontSize: 16,
//                   fontWeight: 700,
//                   textTransform: "none",
//                   background:
//                     "linear-gradient(100deg,#8738f4,#5140e9)",
//                   "&:hover": {
//                     background:
//                       "linear-gradient(100deg,#7026df,#4030d9)",
//                   },
//                 }}
//               >
//                 {loading ? (
//                   <CircularProgress size={24} color="inherit" />
//                 ) : (
//                   "Verify OTP & Complete Registration"
//                 )}
//               </Button>

//               {/* Resend OTP */}
//               <Button
//                 fullWidth
//                 disabled={resendLoading || loading}
//                 onClick={handleResendOtp}
//                 sx={{
//                   mt: 2,
//                   color: "#a78bfa",
//                   textTransform: "none",
//                   fontWeight: 700,
//                 }}
//               >
//                 {resendLoading ? (
//                   <CircularProgress size={20} color="inherit" />
//                 ) : (
//                   "Resend OTP"
//                 )}
//               </Button>

//               {/* Back to Registration */}
//               <Button
//                 fullWidth
//                 startIcon={<ArrowBack />}
//                 onClick={() => {
//                   setStep("register");
//                   setOtp("");
//                 }}
//                 sx={{
//                   mt: 1,
//                   color: "#aaa8c3",
//                   textTransform: "none",
//                 }}
//               >
//                 Back to registration
//               </Button>
//             </Box>
//           )}

//           {/* Login Navigation */}
//           {step === "register" && (
//             <Typography
//               textAlign="center"
//               sx={{
//                 color: "#aaa8c3",
//                 mt: 3,
//                 fontSize: 13,
//               }}
//             >
//               Already have an account?{" "}
//               <Box
//                 component="span"
//                 onClick={() => navigate("/")}
//                 sx={{
//                   color: "#a78bfa",
//                   fontWeight: 700,
//                   cursor: "pointer",
//                 }}
//               >
//                 Sign in
//               </Box>
//             </Typography>
//           )}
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
  Badge,
  CalendarMonth,
  VerifiedUser,
  ArrowBack,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import {
  registerStudent,
  verifyOtp,
  resendOtp,
  getMe,
} from "../api/api";

import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Register = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState("register");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    rollNumber: "",
    email: "",
    passingYear: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  // Input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Input styling - White and Blue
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

    "& .MuiInputBase-input": {
      color: "#1e293b",
    },

    "& .MuiInputBase-input::placeholder": {
      color: "#94a3b8",
      opacity: 1,
    },

    "& .MuiInputAdornment-root": {
      color: "#64748b",
    },
  };

  // Common error handler
  const showError = (err, fallback) => {
    console.error(err);

    toast.error(
      err.response?.data?.message ||
      err.response?.data?.error ||
      err.message ||
      fallback
    );
  };

  // STEP 1: Registration
  const handleRegister = async (e) => {
    e.preventDefault();

    const {
      firstName,
      lastName,
      rollNumber,
      email,
      passingYear,
      password,
      confirmPassword,
    } = formData;

    // Required validation
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !rollNumber.trim() ||
      !email.trim() ||
      !passingYear ||
      !password ||
      !confirmPassword
    ) {
      toast.warning("Please fill all fields.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // Roll number validation
    if (rollNumber.trim().length < 2) {
      toast.error("Please enter a valid roll number.");
      return;
    }

    // Passing year validation
    const year = Number(passingYear);

    if (
      !Number.isInteger(year) ||
      year < 2000 ||
      year > 2100
    ) {
      toast.error("Please enter a valid passing year.");
      return;
    }

    // Password validation
    if (password.length < 8) {
      toast.error("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    // Backend registration payload
    const registerData = {
      name: `${firstName.trim()} ${lastName.trim()}`,
      rollNumber: rollNumber.trim(),
      email: email.trim().toLowerCase(),
      passingYear: year,
      role: "student",
      password,
    };

    try {
      setLoading(true);

      const data = await registerStudent(registerData);

      toast.success(
        data.message || "OTP sent successfully to your email!"
      );

      // Move to OTP screen
      setStep("otp");

    } catch (err) {
      showError(err, "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(otp)) {
      toast.warning("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const otpData = {
        email: formData.email.trim().toLowerCase(),
        otp: otp.trim(),
      };

      const data = await verifyOtp(otpData);

      // Extract JWT from backend response
      const token =
        data.token ||
        data.accessToken ||
        data.data?.token ||
        data.data?.accessToken;

      if (!token) {
        throw new Error(
          "OTP verified, but JWT token was not returned by the server."
        );
      }

      // Save JWT for authenticated API requests
      localStorage.setItem("placementToken", token);

      // Fetch authenticated user details
      try {
        const userData = await getMe();

        const user = userData.user || userData.data || userData;

        localStorage.setItem(
          "loggedUser",
          JSON.stringify({
            ...user,
            token,
          })
        );
      } catch (meError) {
        localStorage.removeItem("placementToken");
        throw meError;
      }

      toast.success(
        data.message || "Email verified! Registration completed."
      );

      // Move to login after successful verification
      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (err) {
      showError(err, "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  // STEP 3: Resend OTP
  const handleResendOtp = async () => {
    try {
      setResendLoading(true);

      const data = await resendOtp(
        formData.email.trim().toLowerCase()
      );

      setOtp("");

      toast.success(
        data.message || "A new OTP has been sent to your email."
      );

    } catch (err) {
      showError(err, "Unable to resend OTP.");
    } finally {
      setResendLoading(false);
    }
  };

  // Label style
  const labelStyle = {
    color: "#475569",
    fontSize: 12,
    fontWeight: 700,
    mb: 1,
    mt: 2.5,
  };

  // Reusable input
  const renderInput = ({
    label,
    name,
    placeholder,
    icon,
    type = "text",
    extraProps = {},
  }) => (
    <>
      <Typography sx={labelStyle}>{label}</Typography>

      <TextField
        fullWidth
        name={name}
        placeholder={placeholder}
        type={type}
        value={formData[name]}
        onChange={handleChange}
        required
        sx={inputStyle}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              {icon}
            </InputAdornment>
          ),
          ...extraProps,
        }}
      />
    </>
  );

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
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
        newestOnTop
      />

      <Card
        sx={{
          width: "100%",
          maxWidth: 480,
          borderRadius: "24px",
          background: "#ffffff",
          border: "1px solid #dbeafe",
          boxShadow: "0 20px 70px rgba(37,99,235,0.12)",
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
                width: 54,
                height: 54,
                borderRadius: "17px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background:
                  "linear-gradient(135deg,#2563eb,#1d4ed8)",
                boxShadow: "0 0 25px rgba(37,99,235,0.25)",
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
            sx={{ color: "#1e3a8a", fontSize: 29 }}
          >
            {step === "register"
              ? "Create account"
              : "Verify your email"}
          </Typography>

          <Typography
            textAlign="center"
            sx={{ color: "#64748b", mt: 1, mb: 3 }}
          >
            {step === "register"
              ? "Join Placement Hub today"
              : `Enter the OTP sent to ${formData.email}`}
          </Typography>

          <Divider
            sx={{
              mb: 3,
              "&::before, &::after": {
                borderColor: "#dbeafe",
              },
            }}
          >
            <Typography sx={{ color: "#64748b", fontSize: 12 }}>
              {step === "register"
                ? "REGISTER WITH EMAIL"
                : "EMAIL VERIFICATION"}
            </Typography>
          </Divider>

          {/* REGISTRATION FORM */}
          {step === "register" && (
            <Box component="form" onSubmit={handleRegister}>
              {/* First and Last Name */}
              <Box
                sx={{
                  display: "flex",
                  gap: 1.5,
                  flexDirection: {
                    xs: "column",
                    sm: "row",
                  },
                }}
              >
                <Box sx={{ flex: 1 }}>
                  <Typography sx={labelStyle}>
                    FIRST NAME
                  </Typography>

                  <TextField
                    fullWidth
                    name="firstName"
                    placeholder="First name"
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
                    name="lastName"
                    placeholder="Last name"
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
              {renderInput({
                label: "ROLL NUMBER",
                name: "rollNumber",
                placeholder: "Enter your roll number",
                icon: <Badge />,
              })}

              {/* Email */}
              {renderInput({
                label: "EMAIL ADDRESS",
                name: "email",
                placeholder: "you@example.com",
                icon: <Email />,
                type: "email",
              })}

              {/* Year of Passing */}
              <Typography sx={labelStyle}>
                YEAR OF PASSING
              </Typography>

              <TextField
                fullWidth
                name="passingYear"
                type="number"
                placeholder="e.g. 2027"
                value={formData.passingYear}
                onChange={handleChange}
                required
                sx={inputStyle}
                inputProps={{
                  min: 2000,
                  max: 2100,
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CalendarMonth />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Password */}
              <Typography sx={labelStyle}>
                PASSWORD
              </Typography>

              <TextField
                fullWidth
                name="password"
                placeholder="Minimum 8 characters"
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={handleChange}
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

              {/* Confirm Password */}
              <Typography sx={labelStyle}>
                CONFIRM PASSWORD
              </Typography>

              <TextField
                fullWidth
                name="confirmPassword"
                placeholder="Re-enter your password"
                type={
                  showConfirmPassword ? "text" : "password"
                }
                value={formData.confirmPassword}
                onChange={handleChange}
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
                          setShowConfirmPassword((prev) => !prev)
                        }
                        sx={{ color: "#64748b" }}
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
                  background:
                    "linear-gradient(100deg,#2563eb,#1d4ed8)",
                  "&:hover": {
                    background:
                      "linear-gradient(100deg,#1d4ed8,#1e40af)",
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
          )}

          {/* OTP VERIFICATION FORM */}
          {step === "otp" && (
            <Box
              component="form"
              onSubmit={handleVerifyOtp}
            >
              <Box sx={{ textAlign: "center", mb: 3 }}>
                <VerifiedUser
                  sx={{
                    fontSize: 55,
                    color: "#2563eb",
                  }}
                />

                <Typography
                  sx={{
                    color: "#64748b",
                    mt: 1,
                    fontSize: 14,
                  }}
                >
                  We have sent a 6-digit verification code
                  to your registered email address.
                </Typography>
              </Box>

              <Typography sx={labelStyle}>
                ENTER 6-DIGIT OTP
              </Typography>

              <TextField
                fullWidth
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="Enter OTP"
                required
                sx={inputStyle}
                inputProps={{
                  maxLength: 6,
                  inputMode: "numeric",
                  style: {
                    textAlign: "center",
                    letterSpacing: "12px",
                    fontSize: 22,
                    fontWeight: 700,
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <VerifiedUser />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Verify */}
              <Button
                type="submit"
                fullWidth
                disabled={loading || otp.length !== 6}
                sx={{
                  mt: 3,
                  py: 1.6,
                  borderRadius: "13px",
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: 700,
                  textTransform: "none",
                  background:
                    "linear-gradient(100deg,#2563eb,#1d4ed8)",
                  "&:hover": {
                    background:
                      "linear-gradient(100deg,#1d4ed8,#1e40af)",
                  },
                }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Verify OTP & Complete Registration"
                )}
              </Button>

              {/* Resend OTP */}
              <Button
                fullWidth
                disabled={resendLoading || loading}
                onClick={handleResendOtp}
                sx={{
                  mt: 2,
                  color: "#2563eb",
                  textTransform: "none",
                  fontWeight: 700,
                }}
              >
                {resendLoading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  "Resend OTP"
                )}
              </Button>

              {/* Back to Registration */}
              <Button
                fullWidth
                startIcon={<ArrowBack />}
                onClick={() => {
                  setStep("register");
                  setOtp("");
                }}
                sx={{
                  mt: 1,
                  color: "#64748b",
                  textTransform: "none",
                }}
              >
                Back to registration
              </Button>
            </Box>
          )}

          {/* Login Navigation */}
          {step === "register" && (
            <Typography
              textAlign="center"
              sx={{
                color: "#64748b",
                mt: 3,
                fontSize: 13,
              }}
            >
              Already have an account?{" "}
              <Box
                component="span"
                onClick={() => navigate("/")}
                sx={{
                  color: "#2563eb",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Sign in
              </Box>
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Register;
