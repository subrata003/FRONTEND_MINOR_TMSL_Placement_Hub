// // import React, { useEffect, useMemo, useState } from "react";
// // import {
// //   Box, Card, CardContent, Typography, Chip, Grid, Divider, Stack,
// // } from "@mui/material";
// // import { CheckCircle, Cancel, BusinessCenter, LocationOn } from "@mui/icons-material";
// // import {
// //   getProfile,
// //   getLoggedUserId
// // } from "./ProfileStorage";
// // import { getPlacementEligibility } from "../utils/eligibiltyUtils"

// // const COMPANY_KEY = "placementHubCompanies";
// // const APPLICATION_KEY = "placementHubApplications";

// // const readCompanies = () => {
// //   try {
// //     const saved = localStorage.getItem(COMPANY_KEY);
// //     if (saved !== null) return JSON.parse(saved);
// //     return [];
// //   } catch {
// //     return [];
// //   }
// // };

// // export default function Eligibility({ profile: profileProp }) {
// //   const [profile, setProfile] = useState(profileProp || null);
// //   const [companies, setCompanies] = useState(readCompanies);

// //   useEffect(() => {
// //     const refreshProfile = () => {
// //       if (profileProp) setProfile(profileProp);
// //       else {
// //         const id = getLoggedUserId();
// //         setProfile(id ? getProfile(id) : null);
// //       }
// //     };
// //     const refreshCompanies = () => setCompanies(readCompanies());

// //     refreshProfile();
// //     refreshCompanies();
// //     window.addEventListener("studentProfileUpdated", refreshProfile);
// //     window.addEventListener("placementsUpdated", refreshCompanies);
// //     window.addEventListener("storage", refreshCompanies);
// //     window.addEventListener("focus", refreshCompanies);
// //     return () => {
// //       window.removeEventListener("studentProfileUpdated", refreshProfile);
// //       window.removeEventListener("placementsUpdated", refreshCompanies);
// //       window.removeEventListener("storage", refreshCompanies);
// //       window.removeEventListener("focus", refreshCompanies);
// //     };
// //   }, [profileProp]);

// //   const results = useMemo(
// //     () => profile ? getPlacementEligibility(profile, companies) : [],
// //     [profile, companies]
// //   );
// //   const eligible = results.filter((item) => item.eligibilityResult.eligible);
// //   const ineligible = results.filter((item) => !item.eligibilityResult.eligible);

// //   const JobCard = ({ job }) => {
// //     const result = job.eligibilityResult;
// //     return (
// //       <Grid item xs={12} md={6} key={job.id}>
// //         <Card variant="outlined" sx={{ height: "100%", borderRadius: 3, borderColor: result.eligible ? "success.light" : "error.light" }}>
// //           <CardContent>
// //             <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={1}>
// //               <Box>
// //                 <Typography variant="h6" fontWeight={700}>{job.companyName || job.company}</Typography>
// //                 <Typography color="text.secondary">{job.role}</Typography>
// //               </Box>
// //               <Chip icon={result.eligible ? <CheckCircle /> : <Cancel />} label={result.eligible ? "Eligible" : "Not Eligible"} color={result.eligible ? "success" : "error"} size="small" />
// //             </Box>
// //             <Divider sx={{ my: 2 }} />
// //             <Stack spacing={1}>
// //               <Box display="flex" gap={1} alignItems="center">
// //                 <BusinessCenter color="primary" fontSize="small" />
// //                 <Typography variant="body2">Package: {job.package || "Not specified"}</Typography>
// //               </Box>
// //               <Box display="flex" gap={1} alignItems="center">
// //                 <LocationOn color="primary" fontSize="small" />
// //                 <Typography variant="body2">Location: {job.location || "Not specified"}</Typography>
// //               </Box>
// //             </Stack>
// //             <Divider sx={{ my: 2 }} />
// //             <Typography fontWeight={700} mb={1}>Eligibility Details</Typography>
// //             {result.eligible ? (
// //               <Typography color="success.main" variant="body2">You satisfy all configured requirements.</Typography>
// //             ) : (
// //               <Stack spacing={0.7}>
// //                 {result.reasons.map((reason, index) => (
// //                   <Typography key={index} variant="body2" color="error.main">• {reason}</Typography>
// //                 ))}
// //               </Stack>
// //             )}
// //             {!!result.passed.length && (
// //               <Box mt={2}>
// //                 <Typography variant="caption" fontWeight={700} color="success.main">PASSED REQUIREMENTS</Typography>
// //                 {result.passed.map((item, index) => <Typography key={index} display="block" variant="caption" color="text.secondary">✓ {item}</Typography>)}
// //               </Box>
// //             )}
// //           </CardContent>
// //         </Card>
// //       </Grid>
// //     );
// //   };

// //   if (!profile) {
// //     return <Card sx={{ p: 3 }}><Typography>Please complete your profile to check placement eligibility.</Typography></Card>;
// //   }

// //   return (
// //     <Box sx={{ mt: 4 }}>
// //       <Typography variant="h5" fontWeight={800}>My Placement Eligibility</Typography>
// //       <Typography color="text.secondary" sx={{ mb: 3 }}>Your profile is checked against each company's configured requirements.</Typography>
// //       <Grid container spacing={2} sx={{ mb: 3 }}>
// //         {[
// //           ["Total Drives", results.length],
// //           ["Eligible", eligible.length],
// //           ["Not Eligible", ineligible.length],
// //         ].map(([label, value]) => (
// //           <Grid item xs={12} sm={4} key={label}>
// //             <Card variant="outlined"><CardContent><Typography color="text.secondary">{label}</Typography><Typography variant="h4" fontWeight={800}>{value}</Typography></CardContent></Card>
// //           </Grid>
// //         ))}
// //       </Grid>

// //       <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Eligible Placements</Typography>
// //       <Grid container spacing={2}>
// //         {eligible.length ? eligible.map((job) => <JobCard key={job.id} job={job} />) : (
// //           <Grid item xs={12}><Typography color="text.secondary">No eligible placements found.</Typography></Grid>
// //         )}
// //       </Grid>

// //       <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>Not Eligible Placements</Typography>
// //       <Grid container spacing={2}>
// //         {ineligible.length ? ineligible.map((job) => <JobCard key={job.id} job={job} />) : (
// //           <Grid item xs={12}><Typography color="success.main">You meet all configured placement requirements.</Typography></Grid>
// //         )}
// //       </Grid>
// //     </Box>
// //   );
// // }

// // import React, { useEffect, useMemo, useState } from "react";

// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   Typography,
// //   Chip,
// //   Grid,
// //   Divider,
// //   Stack,
// // } from "@mui/material";

// // import {
// //   CheckCircle,
// //   Cancel,
// //   BusinessCenter,
// //   LocationOn,
// // } from "@mui/icons-material";

// // import {
// //   getProfile,
// //   getLoggedUserId,
// // } from "./ProfileStorage";

// // import {
// //   getPlacementEligibility,
// // } from "../utils/eligibiltyUtils";

// // const COMPANY_KEY = "placementHubCompanies";

// // // Read company data from localStorage
// // const readCompanies = () => {
// //   try {
// //     const saved = localStorage.getItem(COMPANY_KEY);

// //     if (!saved) return [];

// //     const parsed = JSON.parse(saved);

// //     return Array.isArray(parsed) ? parsed : [];
// //   } catch (error) {
// //     console.error("Error reading placement companies:", error);
// //     return [];
// //   }
// // };

// // // Individual placement card
// // const JobCard = ({ job }) => {
// //   const result = job.eligibilityResult;

// //   return (
// //     <Grid item xs={12} md={6}>
// //       <Card
// //         variant="outlined"
// //         sx={{
// //           height: "100%",
// //           borderRadius: 3,
// //           borderColor: result.eligible
// //             ? "success.light"
// //             : "error.light",
// //         }}
// //       >
// //         <CardContent>
// //           <Box
// //             display="flex"
// //             justifyContent="space-between"
// //             alignItems="flex-start"
// //             gap={1}
// //           >
// //             <Box>
// //               <Typography variant="h6" fontWeight={700}>
// //                 {job.companyName || job.company || "Company"}
// //               </Typography>

// //               <Typography color="text.secondary">
// //                 {job.role || "Role not specified"}
// //               </Typography>
// //             </Box>

// //             <Chip
// //               icon={
// //                 result.eligible ? (
// //                   <CheckCircle />
// //                 ) : (
// //                   <Cancel />
// //                 )
// //               }
// //               label={
// //                 result.eligible
// //                   ? "Eligible"
// //                   : "Not Eligible"
// //               }
// //               color={result.eligible ? "success" : "error"}
// //               size="small"
// //             />
// //           </Box>

// //           <Divider sx={{ my: 2 }} />

// //           <Stack spacing={1}>
// //             <Box display="flex" gap={1} alignItems="center">
// //               <BusinessCenter color="primary" fontSize="small" />

// //               <Typography variant="body2">
// //                 Package: {job.package || job.salary || "Not specified"}
// //               </Typography>
// //             </Box>

// //             <Box display="flex" gap={1} alignItems="center">
// //               <LocationOn color="primary" fontSize="small" />

// //               <Typography variant="body2">
// //                 Location: {job.location || "Not specified"}
// //               </Typography>
// //             </Box>
// //           </Stack>

// //           <Divider sx={{ my: 2 }} />

// //           <Typography fontWeight={700} mb={1}>
// //             Eligibility Details
// //           </Typography>

// //           {result.eligible ? (
// //             <Typography
// //               color="success.main"
// //               variant="body2"
// //             >
// //               You satisfy all configured eligibility requirements.
// //             </Typography>
// //           ) : (
// //             <Stack spacing={0.7}>
// //               {result.reasons.map((reason, index) => (
// //                 <Typography
// //                   key={index}
// //                   variant="body2"
// //                   color="error.main"
// //                 >
// //                   • {reason}
// //                 </Typography>
// //               ))}
// //             </Stack>
// //           )}

// //           {result.passed.length > 0 && (
// //             <Box mt={2}>
// //               <Typography
// //                 variant="caption"
// //                 fontWeight={700}
// //                 color="success.main"
// //               >
// //                 PASSED REQUIREMENTS
// //               </Typography>

// //               {result.passed.map((item, index) => (
// //                 <Typography
// //                   key={index}
// //                   display="block"
// //                   variant="caption"
// //                   color="text.secondary"
// //                 >
// //                   ✓ {item}
// //                 </Typography>
// //               ))}
// //             </Box>
// //           )}
// //         </CardContent>
// //       </Card>
// //     </Grid>
// //   );
// // };

// // export default function Eligibility({ profile: profileProp }) {
// //   const [profile, setProfile] = useState(
// //     profileProp || null
// //   );

// //   const [companies, setCompanies] = useState(readCompanies);

// //   // Refresh profile and company data
// //   useEffect(() => {
// //     const refreshProfile = () => {
// //       if (profileProp) {
// //         setProfile(profileProp);
// //         return;
// //       }

// //       const userId = getLoggedUserId();

// //       const savedProfile = userId
// //         ? getProfile(userId)
// //         : null;

// //       setProfile(savedProfile);
// //     };

// //     const refreshCompanies = () => {
// //       setCompanies(readCompanies());
// //     };

// //     refreshProfile();
// //     refreshCompanies();

// //     window.addEventListener(
// //       "studentProfileUpdated",
// //       refreshProfile
// //     );

// //     window.addEventListener(
// //       "placementsUpdated",
// //       refreshCompanies
// //     );

// //     window.addEventListener(
// //       "storage",
// //       refreshCompanies
// //     );

// //     window.addEventListener(
// //       "focus",
// //       refreshCompanies
// //     );

// //     return () => {
// //       window.removeEventListener(
// //         "studentProfileUpdated",
// //         refreshProfile
// //       );

// //       window.removeEventListener(
// //         "placementsUpdated",
// //         refreshCompanies
// //       );

// //       window.removeEventListener(
// //         "storage",
// //         refreshCompanies
// //       );

// //       window.removeEventListener(
// //         "focus",
// //         refreshCompanies
// //       );
// //     };
// //   }, [profileProp]);

// //   // Check eligibility
// //   const results = useMemo(() => {
// //     if (!profile) return [];

// //     return getPlacementEligibility(profile, companies);
// //   }, [profile, companies]);

// //   const eligible = results.filter(
// //     (job) => job.eligibilityResult.eligible
// //   );

// //   const ineligible = results.filter(
// //     (job) => !job.eligibilityResult.eligible
// //   );

// //   // Profile missing
// //   if (!profile) {
// //     return (
// //       <Card sx={{ p: 3, borderRadius: 3 }}>
// //         <Typography>
// //           Please complete your profile to check placement eligibility.
// //         </Typography>
// //       </Card>
// //     );
// //   }

// //   return (
// //     <Box sx={{ mt: 4 }}>
// //       <Typography variant="h5" fontWeight={800}>
// //         My Placement Eligibility
// //       </Typography>

// //       <Typography
// //         color="text.secondary"
// //         sx={{ mb: 3 }}
// //       >
// //         Your CGPA, academic percentages and backlogs are
// //         checked against each company's role-wise requirements.
// //       </Typography>

// //       {/* Summary cards */}
// //       <Grid container spacing={2} sx={{ mb: 3 }}>
// //         {[
// //           ["Total Drives", results.length],
// //           ["Eligible", eligible.length],
// //           ["Not Eligible", ineligible.length],
// //         ].map(([label, value]) => (
// //           <Grid item xs={12} sm={4} key={label}>
// //             <Card variant="outlined" sx={{ borderRadius: 3 }}>
// //               <CardContent>
// //                 <Typography color="text.secondary">
// //                   {label}
// //                 </Typography>

// //                 <Typography
// //                   variant="h4"
// //                   fontWeight={800}
// //                 >
// //                   {value}
// //                 </Typography>
// //               </CardContent>
// //             </Card>
// //           </Grid>
// //         ))}
// //       </Grid>

// //       {/* No company data */}
// //       {companies.length === 0 && (
// //         <Card
// //           variant="outlined"
// //           sx={{ p: 3, borderRadius: 3, mb: 3 }}
// //         >
// //           <Typography fontWeight={700}>
// //             No placement drives found.
// //           </Typography>

// //           <Typography
// //             color="text.secondary"
// //             variant="body2"
// //           >
// //             Please add placement drives from the Admin
// //             Manage Placement section.
// //           </Typography>
// //         </Card>
// //       )}

// //       {/* Eligible placements */}
// //       <Typography
// //         variant="h6"
// //         fontWeight={700}
// //         sx={{ mb: 2 }}
// //       >
// //         Eligible Placements ({eligible.length})
// //       </Typography>

// //       <Grid container spacing={2}>
// //         {eligible.length > 0 ? (
// //           eligible.map((job) => (
// //             <JobCard
// //               key={job.id}
// //               job={job}
// //             />
// //           ))
// //         ) : (
// //           <Grid item xs={12}>
// //             <Typography color="text.secondary">
// //               No eligible placements found.
// //             </Typography>
// //           </Grid>
// //         )}
// //       </Grid>

// //       {/* Not eligible placements */}
// //       <Typography
// //         variant="h6"
// //         fontWeight={700}
// //         sx={{ mt: 4, mb: 2 }}
// //       >
// //         Not Eligible Placements ({ineligible.length})
// //       </Typography>

// //       <Grid container spacing={2}>
// //         {ineligible.length > 0 ? (
// //           ineligible.map((job) => (
// //             <JobCard
// //               key={job.id}
// //               job={job}
// //             />
// //           ))
// //         ) : (
// //           <Grid item xs={12}>
// //             <Typography color="success.main">
// //               You meet all configured placement requirements.
// //             </Typography>
// //           </Grid>
// //         )}
// //       </Grid>
// //     </Box>
// //   );
// // }
// // import React, { useEffect, useMemo, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   Box, Card, CardContent, Typography, Chip, Grid, Divider, Stack, Button,
// // } from "@mui/material";
// // import { CheckCircle, Cancel, BusinessCenter, LocationOn } from "@mui/icons-material";
// // import { getProfile, getLoggedUserId } from "./ProfileStorage";
// // import { getPlacementEligibility } from "../utils/eligibiltyUtils";

// // const COMPANY_KEY = "placementHubCompanies";

// // const readCompanies = () => {
// //   try {
// //     const saved = localStorage.getItem(COMPANY_KEY);
// //     if (saved !== null) {
// //       const parsed = JSON.parse(saved);
// //       return Array.isArray(parsed) ? parsed : [];
// //     }
// //     return [];
// //   } catch {
// //     return [];
// //   }
// // };

// // const JobCard = ({ job }) => {
// //   const navigate = useNavigate();
// //   const result = job.eligibilityResult || { eligible: false, reasons: [], passed: [] };

// //   const handleApply = () => {
// //     navigate("/student/apply", {
// //       state: {
// //         job: {
// //           id: job.id || job._id || "",
// //           companyName: job.companyName || job.company || "",
// //           role: job.role || "",
// //           package: job.package || job.salary || "",
// //           location: job.location || "",
// //         },
// //       },
// //     });
// //   };

// //   return (
// //     <Grid item xs={12} md={6}>
// //       <Card
// //         variant="outlined"
// //         sx={{
// //           height: "100%",
// //           borderRadius: 3,
// //           borderColor: result.eligible ? "success.light" : "error.light",
// //         }}
// //       >
// //         <CardContent>
// //           <Box display="flex" justifyContent="space-between" alignItems="flex-start" gap={1}>
// //             <Box>
// //               <Typography variant="h6" fontWeight={700}>
// //                 {job.companyName || job.company || "Company"}
// //               </Typography>
// //               <Typography color="text.secondary">
// //                 {job.role || "Role not specified"}
// //               </Typography>
// //             </Box>
// //             <Chip
// //               icon={result.eligible ? <CheckCircle /> : <Cancel />}
// //               label={result.eligible ? "Eligible" : "Not Eligible"}
// //               color={result.eligible ? "success" : "error"}
// //               size="small"
// //             />
// //           </Box>

// //           <Divider sx={{ my: 2 }} />
// //           <Stack spacing={1}>
// //             <Box display="flex" gap={1} alignItems="center">
// //               <BusinessCenter color="primary" fontSize="small" />
// //               <Typography variant="body2">
// //                 Package: {job.package || job.salary || "Not specified"}
// //               </Typography>
// //             </Box>
// //             <Box display="flex" gap={1} alignItems="center">
// //               <LocationOn color="primary" fontSize="small" />
// //               <Typography variant="body2">
// //                 Location: {job.location || "Not specified"}
// //               </Typography>
// //             </Box>
// //           </Stack>

// //           <Divider sx={{ my: 2 }} />
// //           <Typography fontWeight={700} mb={1}>Eligibility Details</Typography>
// //           {result.eligible ? (
// //             <Typography color="success.main" variant="body2">
// //               You satisfy all configured eligibility requirements.
// //             </Typography>
// //           ) : (
// //             <Stack spacing={0.7}>
// //               {(result.reasons || []).map((reason, index) => (
// //                 <Typography key={index} variant="body2" color="error.main">
// //                   • {reason}
// //                 </Typography>
// //               ))}
// //             </Stack>
// //           )}

// //           {!!(result.passed || []).length && (
// //             <Box mt={2}>
// //               <Typography variant="caption" fontWeight={700} color="success.main">
// //                 PASSED REQUIREMENTS
// //               </Typography>
// //               {(result.passed || []).map((item, index) => (
// //                 <Typography key={index} display="block" variant="caption" color="text.secondary">
// //                   ✓ {item}
// //                 </Typography>
// //               ))}
// //             </Box>
// //           )}

// //           {result.eligible && (
// //             <Button
// //               fullWidth
// //               variant="contained"
// //               onClick={handleApply}
// //               sx={{ mt: 2, py: 1.2, borderRadius: 2, textTransform: "none", fontWeight: 700 }}
// //             >
// //               Apply Now
// //             </Button>
// //           )}
// //         </CardContent>
// //       </Card>
// //     </Grid>
// //   );
// // };

// // export default function Eligibility({ profile: profileProp }) {
// //   const [profile, setProfile] = useState(profileProp || null);
// //   const [companies, setCompanies] = useState(readCompanies);

// //   useEffect(() => {
// //     const refreshProfile = () => {
// //       if (profileProp) {
// //         setProfile(profileProp);
// //       } else {
// //         const id = getLoggedUserId();
// //         setProfile(id ? getProfile(id) : null);
// //       }
// //     };
// //     const refreshCompanies = () => setCompanies(readCompanies());

// //     refreshProfile();
// //     refreshCompanies();
// //     window.addEventListener("studentProfileUpdated", refreshProfile);
// //     window.addEventListener("placementsUpdated", refreshCompanies);
// //     window.addEventListener("storage", refreshCompanies);
// //     window.addEventListener("focus", refreshCompanies);

// //     return () => {
// //       window.removeEventListener("studentProfileUpdated", refreshProfile);
// //       window.removeEventListener("placementsUpdated", refreshCompanies);
// //       window.removeEventListener("storage", refreshCompanies);
// //       window.removeEventListener("focus", refreshCompanies);
// //     };
// //   }, [profileProp]);

// //   const results = useMemo(
// //     () => profile ? getPlacementEligibility(profile, companies) : [],
// //     [profile, companies]
// //   );
// //   const eligible = results.filter((item) => item.eligibilityResult?.eligible);
// //   const ineligible = results.filter((item) => !item.eligibilityResult?.eligible);

// //   if (!profile) {
// //     return (
// //       <Card sx={{ p: 3 }}>
// //         <Typography>Please complete your profile to check placement eligibility.</Typography>
// //       </Card>
// //     );
// //   }

// //   return (
// //     <Box sx={{ mt: 4 }}>
// //       <Typography variant="h5" fontWeight={800}>My Placement Eligibility</Typography>
// //       <Typography color="text.secondary" sx={{ mb: 3 }}>
// //         Your profile is checked against each company's configured requirements.
// //       </Typography>

// //       <Grid container spacing={2} sx={{ mb: 3 }}>
// //         {[
// //           ["Total Drives", results.length],
// //           ["Eligible", eligible.length],
// //           ["Not Eligible", ineligible.length],
// //         ].map(([label, value]) => (
// //           <Grid item xs={12} sm={4} key={label}>
// //             <Card variant="outlined">
// //               <CardContent>
// //                 <Typography color="text.secondary">{label}</Typography>
// //                 <Typography variant="h4" fontWeight={800}>{value}</Typography>
// //               </CardContent>
// //             </Card>
// //           </Grid>
// //         ))}
// //       </Grid>

// //       <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
// //         Eligible Placements
// //       </Typography>
// //       <Grid container spacing={2}>
// //         {eligible.length ? eligible.map((job) => (
// //           <JobCard key={job.id || job._id} job={job} />
// //         )) : (
// //           <Grid item xs={12}>
// //             <Typography color="text.secondary">No eligible placements found.</Typography>
// //           </Grid>
// //         )}
// //       </Grid>

// //       <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>
// //         Not Eligible Placements
// //       </Typography>
// //       <Grid container spacing={2}>
// //         {ineligible.length ? ineligible.map((job) => (
// //           <JobCard key={job.id || job._id} job={job} />
// //         )) : (
// //           <Grid item xs={12}>
// //             <Typography color="success.main">You meet all configured placement requirements.</Typography>
// //           </Grid>
// //         )}
// //       </Grid>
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
//   Chip,
//   Grid,
//   Divider,
//   Stack,
//   Button,
//   Alert,
//   CircularProgress,
// } from "@mui/material";

// import {
//   CheckCircle,
//   Cancel,
//   BusinessCenter,
//   LocationOn,
//   Refresh,
// } from "@mui/icons-material";

// const API_URL = "http://localhost:8080/api/jobs";

// // ========================================
// // GET AUTH TOKEN
// // ========================================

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

// // ========================================
// // NORMALIZE JOB DATA FROM BACKEND
// // ========================================

// const normalizeJob = (job) => {
//   const company =
//     typeof job.company === "object" && job.company !== null
//       ? job.company
//       : {};

//   const isEligible =
//     typeof job.isEligible === "boolean"
//       ? job.isEligible
//       : null;

//   const reasons = Array.isArray(job.eligibilityReasons)
//     ? job.eligibilityReasons
//     : [];

//   const missingFields = Array.isArray(job.missingProfileFields)
//     ? job.missingProfileFields
//     : [];

//   const passed = Array.isArray(job.eligibilityPassed)
//     ? job.eligibilityPassed
//     : [];

//   return {
//     id: job._id || job.id,

//     companyName:
//       company.name ||
//       company.companyName ||
//       job.companyName ||
//       (typeof job.company === "string" ? job.company : "Company"),

//     role: job.title || job.role || "",

//     package:
//       job.package ||
//       job.salary ||
//       job.ctc ||
//       "",

//     location: job.location || "",

//     eligibilityResult: {
//       eligible: isEligible === true,
//       reasons,
//       passed,
//     },

//     eligibilityStatus:
//       job.eligibilityStatus ||
//       (isEligible === true
//         ? "Eligible"
//         : isEligible === false
//           ? "Not Eligible"
//           : "Profile Incomplete"),

//     missingProfileFields: missingFields,

//     profileComplete: Boolean(job.profileComplete),

//     applied: Boolean(job.applied || job.hasApplied),
//   };
// };

// // ========================================
// // JOB CARD
// // ========================================

// const JobCard = ({ job }) => {
//   const navigate = useNavigate();

//   const result = job.eligibilityResult;

//   const isEligible = result.eligible;
//   const isIncomplete =
//     job.eligibilityStatus === "Profile Incomplete";

//   const handleApply = () => {
//     navigate("/student/apply", {
//       state: {
//         job: {
//           id: job.id,
//           companyName: job.companyName,
//           role: job.role,
//           package: job.package,
//           location: job.location,
//         },
//       },
//     });
//   };

//   return (
//     <Grid item xs={12} md={6}>
//       <Card
//         variant="outlined"
//         sx={{
//           height: "100%",
//           borderRadius: 3,
//           borderColor: isEligible
//             ? "success.light"
//             : isIncomplete
//               ? "warning.light"
//               : "error.light",
//         }}
//       >
//         <CardContent>
//           {/* COMPANY DETAILS */}

//           <Box
//             display="flex"
//             justifyContent="space-between"
//             alignItems="flex-start"
//             gap={1}
//           >
//             <Box>
//               <Typography variant="h6" fontWeight={700}>
//                 {job.companyName}
//               </Typography>

//               <Typography color="text.secondary">
//                 {job.role || "Role not specified"}
//               </Typography>
//             </Box>

//             <Chip
//               icon={
//                 isEligible ? (
//                   <CheckCircle />
//                 ) : isIncomplete ? (
//                   <Refresh />
//                 ) : (
//                   <Cancel />
//                 )
//               }
//               label={job.eligibilityStatus}
//               color={
//                 isEligible
//                   ? "success"
//                   : isIncomplete
//                     ? "warning"
//                     : "error"
//               }
//               size="small"
//             />
//           </Box>

//           <Divider sx={{ my: 2 }} />

//           {/* JOB INFORMATION */}

//           <Stack spacing={1}>
//             <Box display="flex" gap={1} alignItems="center">
//               <BusinessCenter color="primary" fontSize="small" />

//               <Typography variant="body2">
//                 Package: {job.package || "Not specified"}
//               </Typography>
//             </Box>

//             <Box display="flex" gap={1} alignItems="center">
//               <LocationOn color="primary" fontSize="small" />

//               <Typography variant="body2">
//                 Location: {job.location || "Not specified"}
//               </Typography>
//             </Box>
//           </Stack>

//           <Divider sx={{ my: 2 }} />

//           {/* ELIGIBILITY DETAILS */}

//           <Typography fontWeight={700} mb={1}>
//             Eligibility Details
//           </Typography>

//           {isEligible ? (
//             <Alert severity="success">
//               You satisfy all configured eligibility requirements.
//             </Alert>
//           ) : isIncomplete ? (
//             <Alert severity="warning">
//               <Typography fontWeight={700}>
//                 Complete your student profile.
//               </Typography>

//               <Typography variant="body2">
//                 Missing fields:
//                 {" "}
//                 {job.missingProfileFields.join(", ") || "Academic details"}
//               </Typography>

//               <Button
//                 size="small"
//                 sx={{ mt: 1 }}
//                 onClick={() => navigate("/student/profile")}
//               >
//                 Complete Profile
//               </Button>
//             </Alert>
//           ) : (
//             <Alert severity="error">
//               <Typography fontWeight={700}>
//                 You do not meet the following requirements:
//               </Typography>

//               <Box component="ul" sx={{ pl: 2, mb: 0 }}>
//                 {result.reasons.map((reason, index) => (
//                   <li key={index}>
//                     <Typography variant="body2">
//                       {reason}
//                     </Typography>
//                   </li>
//                 ))}
//               </Box>
//             </Alert>
//           )}

//           {/* PASSED REQUIREMENTS */}

//           {!!result.passed.length && (
//             <Box mt={2}>
//               <Typography
//                 variant="caption"
//                 fontWeight={700}
//                 color="success.main"
//               >
//                 PASSED REQUIREMENTS
//               </Typography>

//               {result.passed.map((item, index) => (
//                 <Typography
//                   key={index}
//                   display="block"
//                   variant="caption"
//                   color="text.secondary"
//                 >
//                   ✓ {item}
//                 </Typography>
//               ))}
//             </Box>
//           )}

//           {/* APPLICATION STATUS */}

//           {job.applied && (
//             <Chip
//               label="Already Applied"
//               color="info"
//               sx={{ mt: 2 }}
//             />
//           )}

//           {/* APPLY BUTTON */}

//           {isEligible && !job.applied && (
//             <Button
//               fullWidth
//               variant="contained"
//               onClick={handleApply}
//               sx={{
//                 mt: 2,
//                 py: 1.2,
//                 borderRadius: 2,
//                 textTransform: "none",
//                 fontWeight: 700,
//               }}
//             >
//               Apply Now
//             </Button>
//           )}
//         </CardContent>
//       </Card>
//     </Grid>
//   );
// };

// // ========================================
// // MAIN ELIGIBILITY COMPONENT
// // ========================================

// export default function Eligibility() {
//   const [jobs, setJobs] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // ========================================
//   // FETCH ELIGIBILITY FROM BACKEND
//   // ========================================

//   const fetchEligibility = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const token = getAuthToken();

//       if (!token) {
//         throw new Error("Login token not found. Please login again.");
//       }

//       const response = await fetch(API_URL, {
//         method: "GET",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || "Unable to fetch placement eligibility."
//         );
//       }

//       const data = Array.isArray(result)
//         ? result
//         : result.jobs || result.data || [];

//       if (!Array.isArray(data)) {
//         throw new Error("Invalid jobs API response.");
//       }

//       setJobs(data.map(normalizeJob));

//     } catch (err) {
//       console.error("Eligibility API Error:", err);
//       setError(err.message || "Something went wrong.");
//       setJobs([]);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // ========================================
//   // LOAD DATA
//   // ========================================

//   useEffect(() => {
//     fetchEligibility();

//     const handleFocus = () => fetchEligibility();

//     window.addEventListener("focus", handleFocus);

//     return () => {
//       window.removeEventListener("focus", handleFocus);
//     };
//   }, [fetchEligibility]);

//   // ========================================
//   // FILTER ELIGIBILITY
//   // ========================================

//   const eligible = useMemo(
//     () =>
//       jobs.filter(
//         (job) => job.eligibilityStatus === "Eligible"
//       ),
//     [jobs]
//   );

//   const ineligible = useMemo(
//     () =>
//       jobs.filter(
//         (job) => job.eligibilityStatus === "Not Eligible"
//       ),
//     [jobs]
//   );

//   const incomplete = useMemo(
//     () =>
//       jobs.filter(
//         (job) => job.eligibilityStatus === "Profile Incomplete"
//       ),
//     [jobs]
//   );

//   // ========================================
//   // UI
//   // ========================================

//   return (
//     <Box sx={{ mt: 4 }}>
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h5" fontWeight={800}>
//             My Placement Eligibility
//           </Typography>

//           <Typography color="text.secondary">
//             Your academic profile is checked against every placement.
//           </Typography>
//         </Box>

//         <Button
//           variant="outlined"
//           startIcon={<Refresh />}
//           onClick={fetchEligibility}
//           disabled={loading}
//         >
//           Refresh
//         </Button>
//       </Stack>

//       {/* ERROR */}

//       {error && (
//         <Alert severity="error" sx={{ mb: 3 }}>
//           {error}
//           <Button size="small" onClick={fetchEligibility}>
//             Retry
//           </Button>
//         </Alert>
//       )}

//       {/* LOADING */}

//       {loading ? (
//         <Box textAlign="center" py={6}>
//           <CircularProgress />

//           <Typography sx={{ mt: 2 }} color="text.secondary">
//             Checking your placement eligibility...
//           </Typography>
//         </Box>
//       ) : (
//         <>
//           {/* STATISTICS */}

//           <Grid container spacing={2} sx={{ mb: 3 }}>
//             {[
//               ["Total Drives", jobs.length],
//               ["Eligible", eligible.length],
//               ["Not Eligible", ineligible.length],
//               ["Profile Incomplete", incomplete.length],
//             ].map(([label, value]) => (
//               <Grid item xs={6} md={3} key={label}>
//                 <Card variant="outlined" sx={{ borderRadius: 3 }}>
//                   <CardContent>
//                     <Typography color="text.secondary">
//                       {label}
//                     </Typography>

//                     <Typography variant="h4" fontWeight={800}>
//                       {value}
//                     </Typography>
//                   </CardContent>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>

//           {/* ELIGIBLE JOBS */}

//           <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
//             Eligible Placements
//           </Typography>

//           <Grid container spacing={2}>
//             {eligible.length ? (
//               eligible.map((job) => (
//                 <JobCard key={job.id} job={job} />
//               ))
//             ) : (
//               <Grid item xs={12}>
//                 <Typography color="text.secondary">
//                   No eligible placements found.
//                 </Typography>
//               </Grid>
//             )}
//           </Grid>

//           {/* NOT ELIGIBLE JOBS */}

//           <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>
//             Not Eligible Placements
//           </Typography>

//           <Grid container spacing={2}>
//             {ineligible.length ? (
//               ineligible.map((job) => (
//                 <JobCard key={job.id} job={job} />
//               ))
//             ) : (
//               <Grid item xs={12}>
//                 <Typography color="text.secondary">
//                   No ineligible placements found.
//                 </Typography>
//               </Grid>
//             )}
//           </Grid>

//           {/* INCOMPLETE PROFILE JOBS */}

//           {incomplete.length > 0 && (
//             <>
//               <Typography
//                 variant="h6"
//                 fontWeight={700}
//                 sx={{ mt: 4, mb: 2 }}
//               >
//                 Complete Profile to Check Eligibility
//               </Typography>

//               <Grid container spacing={2}>
//                 {incomplete.map((job) => (
//                   <JobCard key={job.id} job={job} />
//                 ))}
//               </Grid>
//             </>
//           )}
//         </>
//       )}
//     </Box>
//   );
// }rafc
import React from 'react'

const Eligibility = () => {
  return (
    <div>
      
    </div>
  )
}

export default Eligibility
