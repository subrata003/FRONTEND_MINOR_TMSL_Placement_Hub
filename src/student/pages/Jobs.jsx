// // import { useState } from "react";

// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   Typography,
// //   Button,
// //   Chip,
// //   Grid,
// //   TextField,
// //   Avatar,
// //   Stack,
// //   Divider,
// //   InputAdornment,
// // } from "@mui/material";

// // import {
// //   LocationOn,
// //   CalendarMonth,
// //   EventAvailable,
// //   School,
// //   Work,
// //   ArrowForward,
// //   Search,
// //   BusinessCenter,
// //   AccessTime,
// // } from "@mui/icons-material";

// // import { useNavigate } from "react-router-dom";

// // import upcomingCompanies from "../../../public/CompanyData/upcommingCompany.js";

// // function Jobs() {
// //   const navigate = useNavigate();
// //   const [search, setSearch] = useState("");

// //   const filteredCompanies = upcomingCompanies.filter((company) => {
// //     const searchText = search.toLowerCase();

// //     return (
// //       company.company.toLowerCase().includes(searchText) ||
// //       company.role.toLowerCase().includes(searchText) ||
// //       company.location.toLowerCase().includes(searchText) ||
// //       company.skills.some((skill) =>
// //         skill.toLowerCase().includes(searchText)
// //       )
// //     );
// //   });

// //   return (
// //     <Box
// //       sx={{
// //         minHeight: "100vh",
// //         background:
// //           "linear-gradient(180deg, #f8faff 0%, #ffffff 45%)",
// //         px: { xs: 1, sm: 2, md: 3 },
// //         py: 3,
// //       }}
// //     >
// //       {/* Header */}
// //       <Box
// //         sx={{
// //           mb: 4,
// //           p: { xs: 2.5, md: 4 },
// //           borderRadius: 4,
// //           background:
// //             "linear-gradient(135deg, #1976d2 0%, #5e35b1 100%)",
// //           color: "white",
// //           boxShadow: "0 12px 30px rgba(25, 118, 210, 0.20)",
// //         }}
// //       >
// //         <Box
// //           display="flex"
// //           alignItems={{ xs: "flex-start", md: "center" }}
// //           justifyContent="space-between"
// //           gap={3}
// //           flexDirection={{ xs: "column", md: "row" }}
// //         >
// //           <Box>
// //             <Box display="flex" alignItems="center" gap={1.5}>
// //               <BusinessCenter sx={{ fontSize: 34 }} />

// //               <Typography
// //                 variant="h4"
// //                 fontWeight={800}
// //                 sx={{
// //                   fontSize: {
// //                     xs: "1.8rem",
// //                     md: "2.2rem",
// //                   },
// //                 }}
// //               >
// //                 Jobs & Drives
// //               </Typography>
// //             </Box>

// //             <Typography
// //               sx={{
// //                 mt: 1,
// //                 opacity: 0.9,
// //                 fontSize: "0.98rem",
// //               }}
// //             >
// //               Explore upcoming placement opportunities and
// //               start your career journey.
// //             </Typography>
// //           </Box>

// //           <Box
// //             sx={{
// //               minWidth: 150,
// //               p: 2,
// //               borderRadius: 3,
// //               backgroundColor: "rgba(255,255,255,0.15)",
// //               backdropFilter: "blur(10px)",
// //               border: "1px solid rgba(255,255,255,0.2)",
// //               textAlign: "center",
// //             }}
// //           >
// //             <Typography variant="h4" fontWeight={800}>
// //               {filteredCompanies.length}
// //             </Typography>

// //             <Typography variant="body2" sx={{ opacity: 0.85 }}>
// //               Opportunities
// //             </Typography>
// //           </Box>
// //         </Box>
// //       </Box>

// //       {/* Search */}
// //       <Card
// //         elevation={0}
// //         sx={{
// //           mb: 4,
// //           borderRadius: 3,
// //           border: "1px solid #e5e7eb",
// //           boxShadow: "0 5px 20px rgba(0,0,0,0.05)",
// //         }}
// //       >
// //         <CardContent sx={{ p: 2 }}>
// //           <TextField
// //             fullWidth
// //             value={search}
// //             onChange={(e) => setSearch(e.target.value)}
// //             placeholder="Search company, role, location or skill..."
// //             InputProps={{
// //               startAdornment: (
// //                 <InputAdornment position="start">
// //                   <Search color="primary" />
// //                 </InputAdornment>
// //               ),
// //             }}
// //             sx={{
// //               "& .MuiOutlinedInput-root": {
// //                 borderRadius: 2.5,
// //                 backgroundColor: "#fafafa",
// //               },
// //             }}
// //           />
// //         </CardContent>
// //       </Card>

// //       {/* Result Header */}
// //       <Box
// //         display="flex"
// //         justifyContent="space-between"
// //         alignItems="center"
// //         mb={2}
// //       >
// //         <Box>
// //           <Typography variant="h6" fontWeight={800}>
// //             Available Opportunities
// //           </Typography>

// //           <Typography variant="body2" color="text.secondary">
// //             Find the right opportunity for your career.
// //           </Typography>
// //         </Box>

// //         <Chip
// //           label={`${filteredCompanies.length} Jobs`}
// //           color="primary"
// //           variant="outlined"
// //           sx={{
// //             fontWeight: 700,
// //             borderRadius: 2,
// //           }}
// //         />
// //       </Box>

// //       {/* Job Cards */}
// //       <Grid container spacing={3}>
// //         {filteredCompanies.map((company) => (
// //           <Grid item xs={12} md={6} key={company.id}>
// //             <Card
// //               sx={{
// //                 height: "100%",
// //                 borderRadius: 4,
// //                 overflow: "hidden",
// //                 border: "1px solid #e5e7eb",
// //                 boxShadow:
// //                   "0 8px 25px rgba(15, 23, 42, 0.07)",
// //                 transition: "all 0.3s ease",

// //                 "&:hover": {
// //                   transform: "translateY(-7px)",
// //                   boxShadow:
// //                     "0 18px 40px rgba(15, 23, 42, 0.13)",
// //                   borderColor: "primary.light",
// //                 },
// //               }}
// //             >
// //               {/* Top Bar */}
// //               <Box
// //                 sx={{
// //                   height: 6,
// //                   background:
// //                     "linear-gradient(90deg, #1976d2, #7b1fa2)",
// //                 }}
// //               />

// //               <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
// //                 {/* Company Header */}
// //                 <Box
// //                   display="flex"
// //                   justifyContent="space-between"
// //                   alignItems="flex-start"
// //                   gap={2}
// //                 >
// //                   <Box
// //                     display="flex"
// //                     alignItems="center"
// //                     gap={2}
// //                   >
// //                     <Avatar
// //                       sx={{
// //                         width: 60,
// //                         height: 60,
// //                         fontSize: 23,
// //                         fontWeight: 800,
// //                         background:
// //                           "linear-gradient(135deg, #1976d2, #7b1fa2)",
// //                         boxShadow:
// //                           "0 6px 15px rgba(25,118,210,0.25)",
// //                       }}
// //                     >
// //                       {company.logo}
// //                     </Avatar>

// //                     <Box>
// //                       <Typography variant="h6" fontWeight={800}>
// //                         {company.company}
// //                       </Typography>

// //                       <Typography
// //                         variant="body2"
// //                         color="text.secondary"
// //                       >
// //                         {company.role}
// //                       </Typography>
// //                     </Box>
// //                   </Box>

// //                   <Chip
// //                     label={company.status}
// //                     size="small"
// //                     color={
// //                       company.status === "Open"
// //                         ? "success"
// //                         : "default"
// //                     }
// //                     sx={{
// //                       fontWeight: 700,
// //                       borderRadius: 2,
// //                     }}
// //                   />
// //                 </Box>

// //                 <Divider sx={{ my: 2.5 }} />

// //                 {/* Details */}
// //                 <Stack spacing={1.5}>
// //                   <Box display="flex" alignItems="center" gap={1.5}>
// //                     <Box
// //                       sx={{
// //                         width: 36,
// //                         height: 36,
// //                         borderRadius: 2,
// //                         display: "flex",
// //                         alignItems: "center",
// //                         justifyContent: "center",
// //                         backgroundColor: "#e3f2fd",
// //                       }}
// //                     >
// //                       <LocationOn
// //                         fontSize="small"
// //                         color="primary"
// //                       />
// //                     </Box>

// //                     <Box>
// //                       <Typography
// //                         variant="caption"
// //                         color="text.secondary"
// //                       >
// //                         Location
// //                       </Typography>

// //                       <Typography
// //                         variant="body2"
// //                         fontWeight={600}
// //                       >
// //                         {company.location}
// //                       </Typography>
// //                     </Box>
// //                   </Box>

// //                   <Box display="flex" alignItems="center" gap={1.5}>
// //                     <Box
// //                       sx={{
// //                         width: 36,
// //                         height: 36,
// //                         borderRadius: 2,
// //                         display: "flex",
// //                         alignItems: "center",
// //                         justifyContent: "center",
// //                         backgroundColor: "#f3e5f5",
// //                       }}
// //                     >
// //                       <Work
// //                         fontSize="small"
// //                         sx={{ color: "#7b1fa2" }}
// //                       />
// //                     </Box>

// //                     <Box>
// //                       <Typography
// //                         variant="caption"
// //                         color="text.secondary"
// //                       >
// //                         Employment
// //                       </Typography>

// //                       <Typography
// //                         variant="body2"
// //                         fontWeight={600}
// //                       >
// //                         {company.type} • {company.experience}
// //                       </Typography>
// //                     </Box>
// //                   </Box>

// //                   <Box display="flex" alignItems="center" gap={1.5}>
// //                     <Box
// //                       sx={{
// //                         width: 36,
// //                         height: 36,
// //                         borderRadius: 2,
// //                         display: "flex",
// //                         alignItems: "center",
// //                         justifyContent: "center",
// //                         backgroundColor: "#fff3e0",
// //                       }}
// //                     >
// //                       <School
// //                         fontSize="small"
// //                         sx={{ color: "#ef6c00" }}
// //                       />
// //                     </Box>

// //                     <Box>
// //                       <Typography
// //                         variant="caption"
// //                         color="text.secondary"
// //                       >
// //                         Eligibility
// //                       </Typography>

// //                       <Typography
// //                         variant="body2"
// //                         fontWeight={600}
// //                       >
// //                         {company.eligibility}
// //                       </Typography>
// //                     </Box>
// //                   </Box>
// //                 </Stack>

// //                 {/* Package */}
// //                 <Box
// //                   sx={{
// //                     mt: 2.5,
// //                     p: 2,
// //                     borderRadius: 3,
// //                     background:
// //                       "linear-gradient(135deg, #ecfdf5, #f0fdf4)",
// //                     border: "1px solid #bbf7d0",
// //                   }}
// //                 >
// //                   <Typography
// //                     variant="caption"
// //                     color="text.secondary"
// //                     fontWeight={600}
// //                   >
// //                     PACKAGE
// //                   </Typography>

// //                   <Typography
// //                     variant="h5"
// //                     fontWeight={800}
// //                     color="success.dark"
// //                   >
// //                     {company.package}
// //                   </Typography>
// //                 </Box>

// //                 {/* Dates */}
// //                 <Grid container spacing={1.5} sx={{ mt: 1 }}>
// //                   <Grid item xs={6}>
// //                     <Box
// //                       sx={{
// //                         p: 1.5,
// //                         borderRadius: 2.5,
// //                         backgroundColor: "#f8fafc",
// //                       }}
// //                     >
// //                       <Box
// //                         display="flex"
// //                         alignItems="center"
// //                         gap={0.7}
// //                       >
// //                         <CalendarMonth
// //                           fontSize="small"
// //                           color="primary"
// //                         />

// //                         <Typography
// //                           variant="caption"
// //                           color="text.secondary"
// //                         >
// //                           Drive Date
// //                         </Typography>
// //                       </Box>

// //                       <Typography
// //                         variant="body2"
// //                         fontWeight={700}
// //                         mt={0.5}
// //                       >
// //                         {company.driveDate}
// //                       </Typography>
// //                     </Box>
// //                   </Grid>

// //                   <Grid item xs={6}>
// //                     <Box
// //                       sx={{
// //                         p: 1.5,
// //                         borderRadius: 2.5,
// //                         backgroundColor: "#fff7ed",
// //                       }}
// //                     >
// //                       <Box
// //                         display="flex"
// //                         alignItems="center"
// //                         gap={0.7}
// //                       >
// //                         <AccessTime
// //                           fontSize="small"
// //                           sx={{ color: "#ea580c" }}
// //                         />

// //                         <Typography
// //                           variant="caption"
// //                           color="text.secondary"
// //                         >
// //                           Apply Before
// //                         </Typography>
// //                       </Box>

// //                       <Typography
// //                         variant="body2"
// //                         fontWeight={700}
// //                         color="error.main"
// //                         mt={0.5}
// //                       >
// //                         {company.lastDate}
// //                       </Typography>
// //                     </Box>
// //                   </Grid>
// //                 </Grid>

// //                 {/* CGPA */}
// //                 <Box
// //                   sx={{
// //                     mt: 2,
// //                     p: 1.5,
// //                     borderRadius: 2.5,
// //                     backgroundColor: "#f5f3ff",
// //                   }}
// //                 >
// //                   <Typography
// //                     variant="caption"
// //                     color="text.secondary"
// //                   >
// //                     Minimum CGPA
// //                   </Typography>

// //                   <Typography
// //                     variant="h6"
// //                     fontWeight={800}
// //                     sx={{ color: "#6d28d9" }}
// //                   >
// //                     {company.minCGPA}
// //                   </Typography>
// //                 </Box>

// //                 {/* Skills */}
// //                 <Box mt={2.5}>
// //                   <Typography
// //                     variant="body2"
// //                     fontWeight={700}
// //                     mb={1}
// //                   >
// //                     Required Skills
// //                   </Typography>

// //                   <Box
// //                     display="flex"
// //                     gap={1}
// //                     flexWrap="wrap"
// //                   >
// //                     {company.skills.map((skill) => (
// //                       <Chip
// //                         key={skill}
// //                         label={skill}
// //                         size="small"
// //                         variant="outlined"
// //                         sx={{
// //                           borderRadius: 2,
// //                           fontWeight: 600,
// //                           backgroundColor: "#fafafa",
// //                         }}
// //                       />
// //                     ))}
// //                   </Box>
// //                 </Box>

// //                 {/* Button */}
// //                 <Button
// //                   fullWidth
// //                   variant="contained"
// //                   endIcon={<ArrowForward />}
// //                   onClick={() =>
// //                     navigate(`/student/jobs/${company.id}`)
// //                   }
// //                   sx={{
// //                     mt: 3,
// //                     py: 1.4,
// //                     borderRadius: 2.5,
// //                     textTransform: "none",
// //                     fontWeight: 800,
// //                     fontSize: "0.95rem",
// //                     background:
// //                       "linear-gradient(135deg, #1976d2, #5e35b1)",
// //                     boxShadow:
// //                       "0 6px 15px rgba(25,118,210,0.25)",

// //                     "&:hover": {
// //                       background:
// //                         "linear-gradient(135deg, #1565c0, #4527a0)",
// //                       transform: "translateY(-2px)",
// //                     },
// //                   }}
// //                 >
// //                   View Job Details
// //                 </Button>
// //               </CardContent>
// //             </Card>
// //           </Grid>
// //         ))}
// //       </Grid>

// //       {/* No Result */}
// //       {filteredCompanies.length === 0 && (
// //         <Card
// //           sx={{
// //             mt: 3,
// //             py: 8,
// //             textAlign: "center",
// //             borderRadius: 4,
// //             border: "1px solid #e5e7eb",
// //             boxShadow: "none",
// //           }}
// //         >
// //           <BusinessCenter
// //             sx={{
// //               fontSize: 55,
// //               color: "text.disabled",
// //               mb: 1,
// //             }}
// //           />

// //           <Typography
// //             variant="h6"
// //             fontWeight={700}
// //             color="text.secondary"
// //           >
// //             No placement opportunities found
// //           </Typography>

// //           <Typography
// //             variant="body2"
// //             color="text.secondary"
// //             mt={1}
// //           >
// //             Try searching with another company, role,
// //             location or skill.
// //           </Typography>
// //         </Card>
// //       )}
// //     </Box>
// //   );
// // }

// // export default Jobs;
// // import React, { useEffect, useMemo, useState } from "react";
// // import {
// //   Box, Card, CardContent, Typography, Button, Chip, Grid,
// //   TextField, Avatar, Stack, Divider, InputAdornment,
// // } from "@mui/material";
// // import {
// //   LocationOn, CalendarMonth, Work, ArrowForward, Search,
// //   BusinessCenter, AccessTime, School,
// // } from "@mui/icons-material";
// // import { useNavigate } from "react-router-dom";
// // import upcomingCompanies from "../../../public/CompanyData/upcommingCompany.js";
// // import Eligibility from "./Eligibility.jsx";

// // const COMPANY_KEY = "placementHubCompanies";

// // const readCompanies = () => {
// //   try {
// //     const saved = localStorage.getItem(COMPANY_KEY);
// //     if (saved !== null) return JSON.parse(saved);
// //     return upcomingCompanies;
// //   } catch {
// //     return upcomingCompanies;
// //   }
// // };

// // export default function Jobs() {
// //   const navigate = useNavigate();
// //   const [search, setSearch] = useState("");
// //   const [companies, setCompanies] = useState(readCompanies);

// //   useEffect(() => {
// //     const refresh = () => setCompanies(readCompanies());
// //     window.addEventListener("placementsUpdated", refresh);
// //     window.addEventListener("storage", refresh);
// //     window.addEventListener("focus", refresh);
// //     return () => {
// //       window.removeEventListener("placementsUpdated", refresh);
// //       window.removeEventListener("storage", refresh);
// //       window.removeEventListener("focus", refresh);
// //     };
// //   }, []);

// //   const filtered = useMemo(() => companies.filter((company) => {
// //     const q = search.toLowerCase();
// //     const skills = Array.isArray(company.skills) ? company.skills : String(company.skills || "").split(",");
// //     return [
// //       company.companyName || company.company,
// //       company.role,
// //       company.location,
// //       ...skills,
// //     ].some((value) => String(value || "").toLowerCase().includes(q));
// //   }), [companies, search]);

// //   return (
// //     <Box sx={{ minHeight: "100vh", background: "linear-gradient(180deg,#f8faff 0%,#fff 45%)", px: { xs: 1, sm: 2, md: 3 }, py: 3 }}>
// //       <Box sx={{ mb: 4, p: { xs: 2.5, md: 4 }, borderRadius: 4, background: "linear-gradient(135deg,#1976d2 0%,#5e35b1 100%)", color: "white" }}>
// //         <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
// //           <Box><Typography variant="h4" fontWeight={800}>Jobs & Drives</Typography><Typography sx={{ mt: 1 }}>Explore placement opportunities and start your career journey.</Typography></Box>
// //           <Box textAlign="center"><Typography variant="h4" fontWeight={800}>{filtered.length}</Typography><Typography>Opportunities</Typography></Box>
// //         </Box>
// //       </Box>

// //       <Card sx={{ mb: 4, borderRadius: 3 }}><CardContent>
// //         <TextField fullWidth value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search company, role, location or skill..." InputProps={{ startAdornment: <InputAdornment position="start"><Search color="primary" /></InputAdornment> }} />
// //       </CardContent></Card>

// //       <Box mb={2}><Typography variant="h6" fontWeight={800}>Available Opportunities</Typography><Typography variant="body2" color="text.secondary">Find the right opportunity for your career.</Typography></Box>
// //       <Grid container spacing={3}>
// //         {filtered.map((company) => {
// //           const id = company.id;
// //           const name = company.companyName || company.company || "Company";
// //           const skills = Array.isArray(company.skills) ? company.skills : String(company.skills || "").split(",").map((s) => s.trim()).filter(Boolean);
// //           return <Grid item xs={12} md={6} key={id}>
// //             <Card sx={{ height: "100%", borderRadius: 4, border: "1px solid #e5e7eb" }}>
// //               <Box sx={{ height: 6, background: "linear-gradient(90deg,#1976d2,#7b1fa2)" }} />
// //               <CardContent sx={{ p: 3 }}>
// //                 <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={2}>
// //                   <Box display="flex" alignItems="center" gap={2}>
// //                     <Avatar sx={{ width: 55, height: 55, fontWeight: 800 }}>{company.logo || name.charAt(0)}</Avatar>
// //                     <Box><Typography variant="h6" fontWeight={800}>{name}</Typography><Typography variant="body2" color="text.secondary">{company.role}</Typography></Box>
// //                   </Box>
// //                   <Chip label={company.status || "Upcoming"} color={(company.status || "").toLowerCase() === "open" || company.status === "Ongoing" ? "success" : "default"} size="small" />
// //                 </Box>
// //                 <Divider sx={{ my: 2 }} />
// //                 <Stack spacing={1.5}>
// //                   <Box display="flex" gap={1.5} alignItems="center"><LocationOn color="primary" /><Typography variant="body2">{company.location || "Location not specified"}</Typography></Box>
// //                   <Box display="flex" gap={1.5} alignItems="center"><Work color="primary" /><Typography variant="body2">{company.jobType || company.type || "Full Time"} • {company.experience || "Fresher"}</Typography></Box>
// //                   <Box display="flex" gap={1.5} alignItems="center"><School color="primary" /><Typography variant="body2">{company.eligibility || company.qualifications || "See eligibility criteria"}</Typography></Box>
// //                 </Stack>
// //                 <Box mt={2.5} p={2} borderRadius={2} sx={{ bgcolor: "#f0fdf4" }}>
// //                   <Typography variant="caption" color="text.secondary">PACKAGE</Typography>
// //                   <Typography variant="h5" fontWeight={800} color="success.dark">{company.package || company.salary || "Not specified"}</Typography>
// //                 </Box>
// //                 <Grid container spacing={1} sx={{ mt: 1 }}>
// //                   <Grid item xs={6}><Box p={1.5} bgcolor="#f8fafc" borderRadius={2}><Typography variant="caption" color="text.secondary"><CalendarMonth fontSize="inherit" /> Drive Date</Typography><Typography variant="body2" fontWeight={700}>{company.driveDate || "TBA"}</Typography></Box></Grid>
// //                   <Grid item xs={6}><Box p={1.5} bgcolor="#fff7ed" borderRadius={2}><Typography variant="caption" color="text.secondary"><AccessTime fontSize="inherit" /> Apply Before</Typography><Typography variant="body2" fontWeight={700}>{company.lastDate || "TBA"}</Typography></Box></Grid>
// //                 </Grid>
// //                 <Box mt={2}><Typography variant="body2" fontWeight={700} mb={1}>Required Skills</Typography><Box display="flex" gap={1} flexWrap="wrap">{skills.map((skill) => <Chip key={skill} label={skill} size="small" variant="outlined" />)}</Box></Box>
// //                 <Button fullWidth variant="contained" endIcon={<ArrowForward />} onClick={() => navigate(`/student/jobs/${id}`)} sx={{ mt: 3 }}>View Job Details</Button>
// //               </CardContent>
// //             </Card>
// //           </Grid>;
// //         })}
// //       </Grid>
// //       {filtered.length === 0 && <Card sx={{ mt: 3, p: 5, textAlign: "center" }}><BusinessCenter sx={{ fontSize: 48, color: "text.disabled" }} /><Typography variant="h6">No placement opportunities found</Typography><Typography color="text.secondary">Try another search.</Typography></Card>}


// //       <Eligibility/>
// //     </Box>
// //   );
// // }

// // import React, { useCallback, useEffect, useMemo, useState } from "react";

// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   Typography,
// //   Button,
// //   Chip,
// //   Grid,
// //   TextField,
// //   Avatar,
// //   Stack,
// //   Divider,
// //   InputAdornment,
// //   CircularProgress,
// //   Alert,
// //   MenuItem,
// // } from "@mui/material";

// // import {
// //   LocationOn,
// //   CalendarMonth,
// //   Work,
// //   ArrowForward,
// //   Search,
// //   BusinessCenter,
// //   AccessTime,
// //   School,
// //   Refresh,
// // } from "@mui/icons-material";

// // import { useNavigate } from "react-router-dom";

// // // ========================================
// // // BACKEND API
// // // ========================================

// // const API_URL = "http://localhost:8080/api/jobs";

// // // ========================================
// // // GET AUTH TOKEN
// // // ========================================

// // const getAuthToken = () => {
// //   try {
// //     const user = JSON.parse(
// //       localStorage.getItem("loggedUser") || "{}"
// //     );

// //     return (
// //       localStorage.getItem("token") ||
// //       localStorage.getItem("accessToken") ||
// //       user.token ||
// //       user.accessToken ||
// //       ""
// //     );
// //   } catch {
// //     return "";
// //   }
// // };

// // // ========================================
// // // NORMALIZE JOB DATA
// // // ========================================

// // const normalizeJob = (job) => {
// //   const company =
// //     typeof job.company === "object" && job.company !== null
// //       ? job.company
// //       : {};

// //   const criteria =
// //     job.eligibility && typeof job.eligibility === "object"
// //       ? job.eligibility
// //       : {};

// //   const eligibilityValue =
// //     job.isEligible ??
// //     job.eligible ??
// //     criteria.isEligible ??
// //     criteria.eligible;

// //   const skills = Array.isArray(job.skills)
// //     ? job.skills
// //     : Array.isArray(job.requiredSkills)
// //       ? job.requiredSkills
// //       : String(job.skills || job.requiredSkills || "")
// //           .split(",")
// //           .map((s) => s.trim())
// //           .filter(Boolean);

// //   return {
// //     id: job._id || job.id,

// //     companyName:
// //       company.name ||
// //       company.companyName ||
// //       job.companyName ||
// //       job.company ||
// //       "Unknown Company",

// //     logo: company.logo || job.logo || "",

// //     role: job.title || job.role || "",

// //     location: job.location || "",

// //     package:
// //       job.package ??
// //       job.salary ??
// //       job.ctc ??
// //       "",

// //     jobType: job.jobType || job.type || "Full-time",

// //     experience: job.experience || "Fresher",

// //     eligibility:
// //       criteria.degrees?.join?.(", ") ||
// //       criteria.branches?.join?.(", ") ||
// //       job.qualifications ||
// //       "See eligibility criteria",

// //     minCGPA:
// //       criteria.minCgpa ??
// //       criteria.minCGPA ??
// //       job.minCGPA ??
// //       "",

// //     maxBacklogs:
// //       criteria.maxBacklogs ??
// //       job.maxBacklogs ??
// //       "",

// //     skills,

// //     driveDate: job.driveDate || job.startDate || "",

// //     lastDate: job.deadline
// //       ? String(job.deadline).split("T")[0]
// //       : job.lastDate || "",

// //     status: job.status || "Open",

// //     isEligible:
// //       typeof eligibilityValue === "boolean"
// //         ? eligibilityValue
// //         : null,

// //     applied: Boolean(job.applied || job.hasApplied),

// //     deadlinePassed: Boolean(job.deadlinePassed),

// //     description: job.description || "",
// //   };
// // };

// // // ========================================
// // // JOBS COMPONENT
// // // ========================================

// // export default function Jobs() {
// //   const navigate = useNavigate();

// //   const [jobs, setJobs] = useState([]);

// //   const [search, setSearch] = useState("");

// //   const [filter, setFilter] = useState("All");

// //   const [loading, setLoading] = useState(true);

// //   const [error, setError] = useState("");

// //   // ========================================
// //   // FETCH JOBS FROM BACKEND
// //   // ========================================

// //   const fetchJobs = useCallback(async () => {
// //     try {
// //       setLoading(true);
// //       setError("");

// //       const token = getAuthToken();

// //       if (!token) {
// //         throw new Error("Login token not found. Please login again.");
// //       }

// //       const response = await fetch(API_URL, {
// //         method: "GET",
// //         headers: {
// //           "Content-Type": "application/json",
// //           Authorization: `Bearer ${token}`,
// //         },
// //       });

// //       const result = await response.json();

// //       if (!response.ok) {
// //         throw new Error(
// //           result.message || "Unable to fetch placement jobs."
// //         );
// //       }

// //       // Supports array and common API response formats
// //       const data = Array.isArray(result)
// //         ? result
// //         : result.jobs || result.data || [];

// //       if (!Array.isArray(data)) {
// //         throw new Error("Invalid jobs API response.");
// //       }

// //       setJobs(data.map(normalizeJob));

// //     } catch (err) {
// //       console.error("Student Jobs API Error:", err);
// //       setError(err.message || "Something went wrong.");
// //       setJobs([]);
// //     } finally {
// //       setLoading(false);
// //     }
// //   }, []);

// //   // ========================================
// //   // LOAD JOBS
// //   // ========================================

// //   useEffect(() => {
// //     fetchJobs();

// //     const handleFocus = () => fetchJobs();

// //     window.addEventListener("focus", handleFocus);

// //     return () => {
// //       window.removeEventListener("focus", handleFocus);
// //     };
// //   }, [fetchJobs]);

// //   // ========================================
// //   // SEARCH AND ELIGIBILITY FILTER
// //   // ========================================

// //   const filtered = useMemo(() => {
// //     return jobs.filter((job) => {
// //       const query = search.toLowerCase().trim();

// //       const matchesSearch = [
// //         job.companyName,
// //         job.role,
// //         job.location,
// //         job.jobType,
// //         ...job.skills,
// //       ].some((value) =>
// //         String(value || "").toLowerCase().includes(query)
// //       );

// //       const matchesFilter =
// //         filter === "All" ||
// //         (filter === "Eligible" && job.isEligible === true) ||
// //         (filter === "Not Eligible" && job.isEligible === false);

// //       return matchesSearch && matchesFilter;
// //     });
// //   }, [jobs, search, filter]);

// //   // ========================================
// //   // STATISTICS
// //   // ========================================

// //   const eligibleCount = jobs.filter(
// //     (job) => job.isEligible === true
// //   ).length;

// //   const notEligibleCount = jobs.filter(
// //     (job) => job.isEligible === false
// //   ).length;

// //   // ========================================
// //   // UI
// //   // ========================================

// //   return (
// //     <Box
// //       sx={{
// //         minHeight: "100vh",
// //         background: "linear-gradient(180deg,#f8faff 0%,#fff 45%)",
// //         px: { xs: 1, sm: 2, md: 3 },
// //         py: 3,
// //       }}
// //     >
// //       {/* HEADER */}

// //       <Box
// //         sx={{
// //           mb: 4,
// //           p: { xs: 2.5, md: 4 },
// //           borderRadius: 4,
// //           background: "linear-gradient(135deg,#1976d2 0%,#5e35b1 100%)",
// //           color: "white",
// //         }}
// //       >
// //         <Stack
// //           direction={{ xs: "column", sm: "row" }}
// //           justifyContent="space-between"
// //           alignItems={{ xs: "flex-start", sm: "center" }}
// //           spacing={2}
// //         >
// //           <Box>
// //             <Typography variant="h4" fontWeight={800}>
// //               Jobs & Drives
// //             </Typography>

// //             <Typography sx={{ mt: 1 }}>
// //               Explore placement opportunities and check your eligibility.
// //             </Typography>
// //           </Box>

// //           <Box textAlign={{ xs: "left", sm: "center" }}>
// //             <Typography variant="h4" fontWeight={800}>
// //               {jobs.length}
// //             </Typography>
// //             <Typography>Available Jobs</Typography>
// //           </Box>
// //         </Stack>
// //       </Box>

// //       {/* STATISTICS */}

// //       <Grid container spacing={2} sx={{ mb: 3 }}>
// //         {[
// //           { label: "All Jobs", value: jobs.length },
// //           { label: "Eligible Jobs", value: eligibleCount },
// //           { label: "Not Eligible", value: notEligibleCount },
// //         ].map((item) => (
// //           <Grid item xs={12} sm={4} key={item.label}>
// //             <Card sx={{ borderRadius: 3 }}>
// //               <CardContent>
// //                 <Typography color="text.secondary">
// //                   {item.label}
// //                 </Typography>

// //                 <Typography variant="h4" fontWeight={800}>
// //                   {item.value}
// //                 </Typography>
// //               </CardContent>
// //             </Card>
// //           </Grid>
// //         ))}
// //       </Grid>

// //       {/* SEARCH AND FILTER */}

// //       <Card sx={{ mb: 4, borderRadius: 3 }}>
// //         <CardContent>
// //           <Grid container spacing={2}>
// //             <Grid item xs={12} md={8}>
// //               <TextField
// //                 fullWidth
// //                 value={search}
// //                 onChange={(e) => setSearch(e.target.value)}
// //                 placeholder="Search company, role, location or skill..."
// //                 InputProps={{
// //                   startAdornment: (
// //                     <InputAdornment position="start">
// //                       <Search color="primary" />
// //                     </InputAdornment>
// //                   ),
// //                 }}
// //               />
// //             </Grid>

// //             <Grid item xs={12} md={3}>
// //               <TextField
// //                 select
// //                 fullWidth
// //                 label="Filter Jobs"
// //                 value={filter}
// //                 onChange={(e) => setFilter(e.target.value)}
// //               >
// //                 <MenuItem value="All">All Jobs</MenuItem>
// //                 <MenuItem value="Eligible">Eligible Only</MenuItem>
// //                 <MenuItem value="Not Eligible">Not Eligible</MenuItem>
// //               </TextField>
// //             </Grid>

// //             <Grid item xs={12} md={1}>
// //               <Button
// //                 fullWidth
// //                 variant="outlined"
// //                 onClick={fetchJobs}
// //                 disabled={loading}
// //                 sx={{ height: 56 }}
// //               >
// //                 <Refresh />
// //               </Button>
// //             </Grid>
// //           </Grid>
// //         </CardContent>
// //       </Card>

// //       {/* ERROR */}

// //       {error && (
// //         <Alert severity="error" sx={{ mb: 3 }}>
// //           {error}
// //           <Button onClick={fetchJobs} size="small">
// //             Retry
// //           </Button>
// //         </Alert>
// //       )}

// //       {/* JOBS */}

// //       <Box mb={2}>
// //         <Typography variant="h6" fontWeight={800}>
// //           Available Opportunities
// //         </Typography>

// //         <Typography variant="body2" color="text.secondary">
// //           Jobs published by the placement administrator.
// //         </Typography>
// //       </Box>

// //       {loading ? (
// //         <Box textAlign="center" py={6}>
// //           <CircularProgress />
// //           <Typography sx={{ mt: 2 }}>
// //             Loading jobs from MongoDB...
// //           </Typography>
// //         </Box>
// //       ) : (
// //         <Grid container spacing={3}>
// //           {filtered.map((job) => (
// //             <Grid item xs={12} md={6} key={job.id}>
// //               <Card
// //                 sx={{
// //                   height: "100%",
// //                   borderRadius: 4,
// //                   border: "1px solid #e5e7eb",
// //                 }}
// //               >
// //                 <Box
// //                   sx={{
// //                     height: 6,
// //                     background: "linear-gradient(90deg,#1976d2,#7b1fa2)",
// //                   }}
// //                 />

// //                 <CardContent sx={{ p: 3 }}>
// //                   {/* COMPANY */}

// //                   <Stack
// //                     direction="row"
// //                     justifyContent="space-between"
// //                     alignItems="flex-start"
// //                     spacing={2}
// //                   >
// //                     <Stack direction="row" alignItems="center" spacing={2}>
// //                       <Avatar
// //                         sx={{
// //                           width: 55,
// //                           height: 55,
// //                           fontWeight: 800,
// //                         }}
// //                       >
// //                         {job.logo || job.companyName.charAt(0)}
// //                       </Avatar>

// //                       <Box>
// //                         <Typography variant="h6" fontWeight={800}>
// //                           {job.companyName}
// //                         </Typography>

// //                         <Typography variant="body2" color="text.secondary">
// //                           {job.role}
// //                         </Typography>
// //                       </Box>
// //                     </Stack>

// //                     <Chip
// //                       label={job.status}
// //                       color={
// //                         job.status.toLowerCase() === "open"
// //                           ? "success"
// //                           : "default"
// //                       }
// //                       size="small"
// //                     />
// //                   </Stack>

// //                   <Divider sx={{ my: 2 }} />

// //                   {/* JOB DETAILS */}

// //                   <Stack spacing={1.5}>
// //                     <Stack direction="row" spacing={1.5} alignItems="center">
// //                       <LocationOn color="primary" />
// //                       <Typography variant="body2">
// //                         {job.location || "Location not specified"}
// //                       </Typography>
// //                     </Stack>

// //                     <Stack direction="row" spacing={1.5} alignItems="center">
// //                       <Work color="primary" />
// //                       <Typography variant="body2">
// //                         {job.jobType} • {job.experience}
// //                       </Typography>
// //                     </Stack>

// //                     <Stack direction="row" spacing={1.5} alignItems="center">
// //                       <School color="primary" />
// //                       <Typography variant="body2">
// //                         {job.eligibility}
// //                       </Typography>
// //                     </Stack>
// //                   </Stack>

// //                   {/* PACKAGE */}

// //                   <Box
// //                     mt={2.5}
// //                     p={2}
// //                     borderRadius={2}
// //                     sx={{ bgcolor: "#f0fdf4" }}
// //                   >
// //                     <Typography variant="caption" color="text.secondary">
// //                       PACKAGE
// //                     </Typography>

// //                     <Typography
// //                       variant="h5"
// //                       fontWeight={800}
// //                       color="success.dark"
// //                     >
// //                       {job.package || "Not specified"}
// //                     </Typography>
// //                   </Box>

// //                   {/* DATES */}

// //                   <Grid container spacing={1} sx={{ mt: 1 }}>
// //                     <Grid item xs={6}>
// //                       <Box p={1.5} bgcolor="#f8fafc" borderRadius={2}>
// //                         <Typography variant="caption" color="text.secondary">
// //                           <CalendarMonth fontSize="inherit" /> Drive Date
// //                         </Typography>

// //                         <Typography variant="body2" fontWeight={700}>
// //                           {job.driveDate
// //                             ? String(job.driveDate).split("T")[0]
// //                             : "TBA"}
// //                         </Typography>
// //                       </Box>
// //                     </Grid>

// //                     <Grid item xs={6}>
// //                       <Box p={1.5} bgcolor="#fff7ed" borderRadius={2}>
// //                         <Typography variant="caption" color="text.secondary">
// //                           <AccessTime fontSize="inherit" /> Apply Before
// //                         </Typography>

// //                         <Typography variant="body2" fontWeight={700}>
// //                           {job.lastDate || "TBA"}
// //                         </Typography>
// //                       </Box>
// //                     </Grid>
// //                   </Grid>

// //                   {/* SKILLS */}

// //                   <Box mt={2}>
// //                     <Typography variant="body2" fontWeight={700} mb={1}>
// //                       Required Skills
// //                     </Typography>

// //                     <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
// //                       {job.skills.length > 0 ? (
// //                         job.skills.map((skill, index) => (
// //                           <Chip
// //                             key={`${skill}-${index}`}
// //                             label={skill}
// //                             size="small"
// //                             variant="outlined"
// //                           />
// //                         ))
// //                       ) : (
// //                         <Typography variant="body2" color="text.secondary">
// //                           Not specified
// //                         </Typography>
// //                       )}
// //                     </Stack>
// //                   </Box>

// //                   {/* ELIGIBILITY */}

// //                   <Box mt={2}>
// //                     {job.isEligible === true ? (
// //                       <Chip
// //                         label="Eligible to Apply"
// //                         color="success"
// //                       />
// //                     ) : job.isEligible === false ? (
// //                       <Chip
// //                         label="Not Eligible"
// //                         color="error"
// //                       />
// //                     ) : (
// //                       <Chip
// //                         label="Eligibility Not Available"
// //                         color="warning"
// //                       />
// //                     )}
// //                   </Box>

// //                   {/* APPLICATION STATUS */}

// //                   {job.applied && (
// //                     <Chip
// //                       label="Already Applied"
// //                       color="info"
// //                       sx={{ mt: 1, ml: 1 }}
// //                     />
// //                   )}

// //                   {/* VIEW DETAILS */}

// //                   <Button
// //                     fullWidth
// //                     variant="contained"
// //                     endIcon={<ArrowForward />}
// //                     onClick={() => navigate(`/student/jobs/${job.id}`)}
// //                     disabled={!job.id}
// //                     sx={{ mt: 3 }}
// //                   >
// //                     View Job Details
// //                   </Button>
// //                 </CardContent>
// //               </Card>
// //             </Grid>
// //           ))}
// //         </Grid>
// //       )}

// //       {/* EMPTY DATA */}

// //       {!loading && filtered.length === 0 && (
// //         <Card sx={{ mt: 3, p: 5, textAlign: "center" }}>
// //           <BusinessCenter
// //             sx={{ fontSize: 48, color: "text.disabled" }}
// //           />

// //           <Typography variant="h6">
// //             No placement opportunities found
// //           </Typography>

// //           <Typography color="text.secondary">
// //             Try changing your search or job filter.
// //           </Typography>
// //         </Card>
// //       )}

// //       {!loading && (
// //         <Typography color="text.secondary" variant="body2" sx={{ mt: 2 }}>
// //           Showing {filtered.length} of {jobs.length} jobs
// //         </Typography>
// //       )}
      
// //     </Box>
// //   );
// // }

// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   Chip,
//   Grid,
//   Stack,
//   TextField,
//   InputAdornment,
//   CircularProgress,
//   Alert,
//   Divider,
// } from "@mui/material";

// import {
//   Search,
//   Business,
//   LocationOn,
//   CheckCircle,
//   Cancel,
//   Refresh,
//   Work,
// } from "@mui/icons-material";

// const API_URL = "http://localhost:8080/api/jobs";

// // Get authentication token
// const getAuthToken = () => {
//   try {
//     const user = JSON.parse(
//       localStorage.getItem("loggedUser") || "{}"
//     );

//     return (
//       localStorage.getItem("token") ||
//       localStorage.getItem("accessToken") ||
//       user.token ||
//       user.accessToken ||
//       ""
//     );
//   } catch {
//     return "";
//   }
// };

// // Convert API job data into a consistent format
// const normalizeJob = (job) => {
//   const company =
//     typeof job.company === "object" && job.company !== null
//       ? job.company
//       : {};

//   const isEligible =
//     typeof job.isEligible === "boolean"
//       ? job.isEligible
//       : null;

//   const eligibilityStatus =
//     job.eligibilityStatus ||
//     (isEligible === true
//       ? "Eligible"
//       : isEligible === false
//       ? "Not Eligible"
//       : "Profile Incomplete");

//   return {
//     id: job._id || job.id,

//     companyName:
//       company.name ||
//       company.companyName ||
//       job.companyName ||
//       (typeof job.company === "string"
//         ? job.company
//         : "Unknown Company"),

//     role: job.title || job.role || "Role not specified",

//     package:
//       job.package ||
//       job.salary ||
//       job.ctc ||
//       "",

//     location: job.location || "",

//     jobType: job.jobType || "Full-time",

//     description: job.description || "",

//     isEligible,

//     eligibilityStatus,

//     eligibilityReasons: Array.isArray(job.eligibilityReasons)
//       ? job.eligibilityReasons
//       : [],

//     missingProfileFields: Array.isArray(job.missingProfileFields)
//       ? job.missingProfileFields
//       : [],

//     applied: Boolean(job.applied || job.hasApplied),
//   };
// };

// // Reusable Job Card
// const JobCard = ({ job }) => {
//   const navigate = useNavigate();

//   const isEligible = job.isEligible === true;

//   const isIncomplete =
//     job.eligibilityStatus === "Profile Incomplete";

//   const handleViewDetails = () => {
//     navigate(`/student/jobs/${job.id}`, {
//       state: { job },
//     });
//   };

//   const handleUpdateProfile = () => {
//     navigate("/student/profile");
//   };

//   return (
//     <Card
//       elevation={2}
//       sx={{
//         height: "100%",
//         borderRadius: 3,
//         transition: "0.3s",
//         "&:hover": {
//           transform: "translateY(-4px)",
//           boxShadow: 5,
//         },
//       }}
//     >
//       <CardContent sx={{ p: 3 }}>
//         <Stack
//           direction="row"
//           justifyContent="space-between"
//           alignItems="flex-start"
//           spacing={1}
//         >
//           <Box>
//             <Typography variant="h6" fontWeight="bold">
//               {job.companyName}
//             </Typography>

//             <Typography
//               variant="body2"
//               color="text.secondary"
//             >
//               {job.role}
//             </Typography>
//           </Box>

//           <Chip
//             size="small"
//             label={job.eligibilityStatus}
//             color={
//               isEligible
//                 ? "success"
//                 : isIncomplete
//                 ? "warning"
//                 : "error"
//             }
//           />
//         </Stack>

//         <Divider sx={{ my: 2 }} />

//         <Stack spacing={1.5}>
//           <Stack direction="row" spacing={1} alignItems="center">
//             <Work color="action" fontSize="small" />

//             <Typography variant="body2">
//               {job.jobType}
//             </Typography>
//           </Stack>

//           <Stack direction="row" spacing={1} alignItems="center">
//             <Business color="action" fontSize="small" />

//             <Typography variant="body2">
//               Package: {job.package || "Not specified"}
//             </Typography>
//           </Stack>

//           <Stack direction="row" spacing={1} alignItems="center">
//             <LocationOn color="action" fontSize="small" />

//             <Typography variant="body2">
//               {job.location || "Location not specified"}
//             </Typography>
//           </Stack>
//         </Stack>

//         {/* Eligible job */}
//         {isEligible && (
//           <Alert
//             severity="success"
//             icon={<CheckCircle />}
//             sx={{ mt: 2 }}
//           >
//             You are eligible for this job.
//           </Alert>
//         )}

//         {/* Profile incomplete */}
//         {isIncomplete && (
//           <Alert severity="warning" sx={{ mt: 2 }}>
//             <Typography variant="body2" fontWeight="bold">
//               Complete your profile to check eligibility.
//             </Typography>

//             {job.missingProfileFields.length > 0 && (
//               <Typography variant="body2" sx={{ mt: 0.5 }}>
//                 Missing: {job.missingProfileFields.join(", ")}
//               </Typography>
//             )}

//             <Button
//               size="small"
//               onClick={handleUpdateProfile}
//               sx={{ mt: 1 }}
//             >
//               Update Profile
//             </Button>
//           </Alert>
//         )}

//         {/* Not eligible */}
//         {!isEligible && !isIncomplete && (
//           <Alert severity="error" sx={{ mt: 2 }}>
//             <Typography variant="body2" fontWeight="bold">
//               You are not eligible for this job.
//             </Typography>

//             {job.eligibilityReasons.map((reason, index) => (
//               <Typography
//                 key={index}
//                 variant="body2"
//                 sx={{ mt: 0.5 }}
//               >
//                 • {reason}
//               </Typography>
//             ))}
//           </Alert>
//         )}

//         {job.applied && (
//           <Chip
//             label="Already Applied"
//             color="info"
//             size="small"
//             sx={{ mt: 2 }}
//           />
//         )}

//         <Stack
//           direction="row"
//           spacing={1}
//           sx={{ mt: 3 }}
//         >
//           <Button
//             fullWidth
//             variant="outlined"
//             onClick={handleViewDetails}
//           >
//             View Details
//           </Button>

//           {isEligible && !job.applied && (
//             <Button
//               fullWidth
//               variant="contained"
//               color="success"
//               onClick={() =>
//                 navigate("/student/apply", {
//                   state: { job },
//                 })
//               }
//             >
//               Apply Now
//             </Button>
//           )}
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// };

// // Main Jobs Component
// const Jobs = () => {
//   const [jobs, setJobs] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch jobs from backend
//   const fetchJobs = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const token = getAuthToken();

//       const response = await fetch(API_URL, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           ...(token && {
//             Authorization: `Bearer ${token}`,
//           }),
//         },
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Failed to fetch jobs"
//         );
//       }

//       const jobList = Array.isArray(result)
//         ? result
//         : result.jobs || result.data || [];

//       setJobs(jobList.map(normalizeJob));
//     } catch (err) {
//       setError(err.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchJobs();
//   }, [fetchJobs]);

//   // Search filter
//   const filteredJobs = useMemo(() => {
//     const searchText = search.trim().toLowerCase();

//     if (!searchText) return jobs;

//     return jobs.filter((job) =>
//       [
//         job.companyName,
//         job.role,
//         job.location,
//         job.jobType,
//       ]
//         .join(" ")
//         .toLowerCase()
//         .includes(searchText)
//     );
//   }, [jobs, search]);

//   // Only eligible jobs
//   const eligibleJobs = useMemo(
//     () => filteredJobs.filter((job) => job.isEligible === true),
//     [filteredJobs]
//   );

//   if (loading) {
//     return (
//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         minHeight="60vh"
//       >
//         <CircularProgress />
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>
//       {/* Page Heading */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "stretch", sm: "center" }}
//         spacing={2}
//         sx={{ mb: 3 }}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight="bold">
//             Placement Jobs
//           </Typography>

//           <Typography color="text.secondary">
//             Find companies and check your job eligibility.
//           </Typography>
//         </Box>

//         <Button
//           variant="outlined"
//           startIcon={<Refresh />}
//           onClick={fetchJobs}
//         >
//           Refresh
//         </Button>
//       </Stack>

//       {/* Search */}
//       <TextField
//         fullWidth
//         placeholder="Search company, job role or location..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         sx={{ mb: 4 }}
//         InputProps={{
//           startAdornment: (
//             <InputAdornment position="start">
//               <Search />
//             </InputAdornment>
//           ),
//         }}
//       />

//       {error && (
//         <Alert severity="error" sx={{ mb: 3 }}>
//           {error}
//         </Alert>
//       )}

//       {/* Statistics */}
//       <Grid container spacing={2} sx={{ mb: 4 }}>
//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Total Companies / Jobs
//               </Typography>

//               <Typography variant="h4" fontWeight="bold">
//                 {jobs.length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Eligible Jobs
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//                 color="success.main"
//               >
//                 {jobs.filter((job) => job.isEligible === true).length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Not Eligible Jobs
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//                 color="error.main"
//               >
//                 {jobs.filter(
//                   (job) =>
//                     job.isEligible === false &&
//                     job.eligibilityStatus !== "Profile Incomplete"
//                 ).length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* SECTION 1: ELIGIBLE COMPANIES */}
//       <Box sx={{ mb: 5 }}>
//         <Stack
//           direction="row"
//           alignItems="center"
//           spacing={1}
//           sx={{ mb: 2 }}
//         >
//           <CheckCircle color="success" />

//           <Typography variant="h5" fontWeight="bold">
//             Eligible Companies
//           </Typography>

//           <Chip
//             label={eligibleJobs.length}
//             color="success"
//             size="small"
//           />
//         </Stack>

//         <Typography color="text.secondary" sx={{ mb: 3 }}>
//           These are the jobs you are eligible to apply for.
//         </Typography>

//         {eligibleJobs.length === 0 ? (
//           <Alert severity="info">
//             No eligible companies found.
//           </Alert>
//         ) : (
//           <Grid container spacing={3}>
//             {eligibleJobs.map((job) => (
//               <Grid item xs={12} sm={6} md={4} key={job.id}>
//                 <JobCard job={job} />
//               </Grid>
//             ))}
//           </Grid>
//         )}
//       </Box>

//       <Divider sx={{ my: 4 }} />

//       {/* SECTION 2: ALL COMPANIES */}
//       <Box>
//         <Stack
//           direction="row"
//           alignItems="center"
//           spacing={1}
//           sx={{ mb: 2 }}
//         >
//           <Business color="primary" />

//           <Typography variant="h5" fontWeight="bold">
//             All Companies
//           </Typography>

//           <Chip
//             label={filteredJobs.length}
//             color="primary"
//             size="small"
//           />
//         </Stack>

//         <Typography color="text.secondary" sx={{ mb: 3 }}>
//           Explore all available jobs and their eligibility status.
//         </Typography>

//         {filteredJobs.length === 0 ? (
//           <Alert severity="info">
//             No companies or jobs found.
//           </Alert>
//         ) : (
//           <Grid container spacing={3}>
//             {filteredJobs.map((job) => (
//               <Grid item xs={12} sm={6} md={4} key={job.id}>
//                 <JobCard job={job} />
//               </Grid>
//             ))}
//           </Grid>
//         )}
//       </Box>
//     </Box>
//   );
// };

// export default Jobs;

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Grid,
  Stack,
  TextField,
  InputAdornment,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";

import {
  Search,
  Business,
  LocationOn,
  CheckCircle,
  Cancel,
  Refresh,
  Work,
  Send,
} from "@mui/icons-material";

const API_URL = "http://localhost:8080/api/jobs";

// Authentication token
const getAuthToken = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("loggedUser") || "{}"
    );

    return (
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      user.token ||
      user.accessToken ||
      ""
    );
  } catch {
    return "";
  }
};

// Convert backend job response into frontend format
const normalizeJob = (job) => {
  const company =
    typeof job.company === "object" && job.company !== null
      ? job.company
      : {};

  const isEligible = job.eligible === true;

  const applicationStatus = job.applicationStatus || null;

  return {
    id: job._id || job.id,

    companyName:
      company.name ||
      company.companyName ||
      job.companyName ||
      "Unknown Company",

    role: job.title || job.role || "Role not specified",

    package:
      job.package ??
      job.salary ??
      job.ctc ??
      "",

    location: job.location || "Not specified",

    jobType: job.jobType || "Full-time",

    description: job.description || "",

    eligibility: job.eligibility || {},

    isEligible,

    eligibilityStatus: isEligible
      ? "Eligible"
      : "Not Eligible",

    eligibilityReasons: Array.isArray(job.reasons)
      ? job.reasons
      : [],

    applicationStatus,

    applied: Boolean(applicationStatus),

    deadline: job.deadline || null,

    deadlinePassed: Boolean(job.deadlinePassed),

    companyId:
      company._id || job.company,

    originalJob: job,
  };
};

// Reusable Job Card
const JobCard = ({ job }) => {
  const navigate = useNavigate();

  const isEligible = job.isEligible;

  const isApplied = job.applied;

  const isExpired = job.deadlinePassed;

  // Open job details
  const handleViewDetails = () => {
    navigate(`/student/jobs/${job.id}`, {
      state: { job },
    });
  };

  // Open student profile
  const handleUpdateProfile = () => {
    navigate("/student/profile");
  };

  // Open application form
  const handleApply = () => {
    navigate("/student/apply", {
      state: {
        job: {
          ...job.originalJob,
          _id: job.id,
          jobId: job.id,
          companyName: job.companyName,
          position: job.role,
          title: job.role,
          salary: job.package,
          package: job.package,
          location: job.location,
          jobType: job.jobType,
        },
      },
    });
  };

  return (
    <Card
      elevation={2}
      sx={{
        height: "100%",
        borderRadius: 3,
        display: "flex",
        flexDirection: "column",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 5,
        },
      }}
    >
      <CardContent
        sx={{
          p: 3,
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        {/* Company and Eligibility */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-start"
          spacing={1}
        >
          <Box>
            <Typography variant="h6" fontWeight="bold">
              {job.companyName}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {job.role}
            </Typography>
          </Box>

          <Chip
            size="small"
            label={job.eligibilityStatus}
            color={isEligible ? "success" : "error"}
          />
        </Stack>

        <Divider sx={{ my: 2 }} />

        {/* Job Information */}
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} alignItems="center">
            <Work color="action" fontSize="small" />

            <Typography variant="body2">
              {job.jobType}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Business color="action" fontSize="small" />

            <Typography variant="body2">
              Package: {job.package || "Not specified"}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <LocationOn color="action" fontSize="small" />

            <Typography variant="body2">
              {job.location}
            </Typography>
          </Stack>

          {job.deadline && (
            <Typography variant="body2" color="text.secondary">
              Deadline:{" "}
              {new Date(job.deadline).toLocaleDateString("en-IN")}
            </Typography>
          )}
        </Stack>

        {/* Eligible */}
        {isEligible && (
          <Alert severity="success" sx={{ mt: 2 }}>
            <CheckCircle
              fontSize="small"
              sx={{ verticalAlign: "middle", mr: 0.5 }}
            />
            You are eligible for this job.
          </Alert>
        )}

        {/* Not Eligible */}
        {!isEligible && (
          <Alert severity="error" sx={{ mt: 2 }}>
            <Typography fontWeight="bold" variant="body2">
              You are not eligible for this job.
            </Typography>

            {job.eligibilityReasons.length > 0 ? (
              job.eligibilityReasons.map((reason, index) => (
                <Typography
                  key={index}
                  variant="body2"
                  sx={{ mt: 0.5 }}
                >
                  • {reason}
                </Typography>
              ))
            ) : (
              <Typography variant="body2">
                Check your student profile and eligibility criteria.
              </Typography>
            )}

            <Button
              size="small"
              onClick={handleUpdateProfile}
              sx={{ mt: 1 }}
            >
              Update Profile
            </Button>
          </Alert>
        )}

        {/* Already Applied */}
        {isApplied && (
          <Alert severity="info" sx={{ mt: 2 }}>
            Already Applied
            {job.applicationStatus
              ? ` - ${job.applicationStatus}`
              : ""}
          </Alert>
        )}

        {/* Deadline Passed */}
        {isExpired && (
          <Alert severity="warning" sx={{ mt: 2 }}>
            Application deadline has passed.
          </Alert>
        )}

        {/* Buttons */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ mt: "auto", pt: 3 }}
        >
          <Button
            fullWidth
            variant="outlined"
            onClick={handleViewDetails}
          >
            View Details
          </Button>

          {isEligible && !isApplied && !isExpired && (
            <Button
              fullWidth
              variant="contained"
              color="success"
              startIcon={<Send />}
              onClick={handleApply}
            >
              Apply Now
            </Button>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
};

// Main Jobs Component
const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // Fetch jobs from backend
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const token = getAuthToken();

      if (!token) {
        throw new Error(
          "Authentication token not found. Please login again."
        );
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to fetch jobs"
        );
      }

      const jobList = Array.isArray(result)
        ? result
        : result.jobs || result.data || [];

      setJobs(jobList.map(normalizeJob));

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // Search filter
  const filteredJobs = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) return jobs;

    return jobs.filter((job) =>
      [
        job.companyName,
        job.role,
        job.location,
        job.jobType,
      ]
        .join(" ")
        .toLowerCase()
        .includes(searchText)
    );
  }, [jobs, search]);

  // Eligible jobs only
  const eligibleJobs = useMemo(
    () => filteredJobs.filter((job) => job.isEligible),
    [filteredJobs]
  );

  // All jobs
  const allJobs = filteredJobs;

  const appliedCount = jobs.filter(
    (job) => job.applied
  ).length;

  const notEligibleCount = jobs.filter(
    (job) => !job.isEligible
  ).length;

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>

      {/* Heading */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "stretch", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Placement Jobs
          </Typography>

          <Typography color="text.secondary">
            Explore placement opportunities and check your eligibility.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={fetchJobs}
        >
          Refresh
        </Button>
      </Stack>

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
          <Button onClick={fetchJobs} size="small">
            Retry
          </Button>
        </Alert>
      )}

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Search company, job role or location..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 4 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />

      {/* Statistics */}
      <Grid container spacing={2} sx={{ mb: 4 }}>

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Total Jobs
              </Typography>

              <Typography variant="h4" fontWeight="bold">
                {jobs.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Eligible Jobs
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="success.main"
              >
                {jobs.filter((job) => job.isEligible).length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Applied Jobs
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                color="primary.main"
              >
                {appliedCount}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* SECTION 1: ELIGIBLE COMPANIES */}
      <Box sx={{ mb: 5 }}>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mb: 2 }}
        >
          <CheckCircle color="success" />

          <Typography variant="h5" fontWeight="bold">
            Eligible Companies
          </Typography>

          <Chip
            label={eligibleJobs.length}
            color="success"
            size="small"
          />
        </Stack>

        <Typography color="text.secondary" sx={{ mb: 3 }}>
          These are the companies where you meet the eligibility criteria.
        </Typography>

        {eligibleJobs.length === 0 ? (
          <Alert severity="info">
            No eligible companies found.
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {eligibleJobs.map((job) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={job.id}
              >
                <JobCard job={job} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      <Divider sx={{ my: 4 }} />

      {/* SECTION 2: ALL COMPANIES */}
      <Box>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ mb: 2 }}
        >
          <Business color="primary" />

          <Typography variant="h5" fontWeight="bold">
            All Companies
          </Typography>

          <Chip
            label={allJobs.length}
            color="primary"
            size="small"
          />
        </Stack>

        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Explore all available jobs, including jobs where you are not eligible.
        </Typography>

        {allJobs.length === 0 ? (
          <Alert severity="info">
            No companies or jobs found.
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {allJobs.map((job) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={4}
                key={job.id}
              >
                <JobCard job={job} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

    </Box>
  );
};

export default Jobs;
