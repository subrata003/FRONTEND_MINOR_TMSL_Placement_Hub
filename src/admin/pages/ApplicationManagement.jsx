// // // import React from 'react'

// // // const ApplicationManagement = () => {
// // //   return (
// // //     <div>
      
// // //     </div>
// // //   )
// // // }

// // // export default ApplicationManagement

// // import React, { useEffect, useState } from "react";

// // import {
// //   Box,
// //   Paper,
// //   Typography,
// //   Accordion,
// //   AccordionSummary,
// //   AccordionDetails,
// //   Table,
// //   TableHead,
// //   TableBody,
// //   TableRow,
// //   TableCell,
// //   Button,
// //   Chip,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   Grid,
// //   Divider,
// //   Stack,
// // } from "@mui/material";

// // import {
// //   ExpandMore,
// //   Visibility,
// //   Download,
// //   BusinessCenter,
// // } from "@mui/icons-material";

// // import { getApplications } from '../utils/ApplicationStorage.js'

// // const ApplicationManagement = () => {
// //   const [applications, setApplications] = useState([]);
// //   const [selectedApplication, setSelectedApplication] =
// //     useState(null);

// //   const loadApplications = () => {
// //     setApplications(getApplications());
// //   };

// //   useEffect(() => {
// //     loadApplications();

// //     // Refresh if another tab updates localStorage
// //     const handleStorageChange = (event) => {
// //       if (
// //         event.key === "placementHubApplications"
// //       ) {
// //         loadApplications();
// //       }
// //     };

// //     window.addEventListener(
// //       "storage",
// //       handleStorageChange
// //     );

// //     return () => {
// //       window.removeEventListener(
// //         "storage",
// //         handleStorageChange
// //       );
// //     };
// //   }, []);

// //   // Group applications company-wise
// //   const groupedApplications = applications.reduce(
// //     (groups, application) => {
// //       const company =
// //         application.companyName || "Unknown Company";

// //       if (!groups[company]) {
// //         groups[company] = [];
// //       }

// //       groups[company].push(application);

// //       return groups;
// //     },
// //     {}
// //   );

// //   const downloadFile = (file) => {
// //     if (!file?.data) {
// //       alert("File not available");
// //       return;
// //     }

// //     const link = document.createElement("a");

// //     link.href = file.data;
// //     link.download = file.name || "download";

// //     document.body.appendChild(link);
// //     link.click();
// //     document.body.removeChild(link);
// //   };

// //   const detailItem = (label, value) => (
// //     <Grid size={{ xs: 12, sm: 6 }} key={label}>
// //       <Typography
// //         fontSize={13}
// //         color="text.secondary"
// //       >
// //         {label}
// //       </Typography>

// //       <Typography
// //         fontWeight={600}
// //         sx={{ wordBreak: "break-word" }}
// //       >
// //         {value || "Not provided"}
// //       </Typography>
// //     </Grid>
// //   );

// //   return (
// //     <Box
// //       sx={{
// //         p: { xs: 2, md: 4 },
// //         minHeight: "100vh",
// //         backgroundColor: "#F4F5FC",
// //       }}
// //     >
// //       {/* Header */}
// //       <Box
// //         display="flex"
// //         justifyContent="space-between"
// //         alignItems="center"
// //         flexWrap="wrap"
// //         gap={2}
// //         mb={3}
// //       >
// //         <Box>
// //           <Typography
// //             variant="h4"
// //             fontWeight={700}
// //             color="#171B35"
// //           >
// //             Applications
// //           </Typography>

// //           <Typography color="text.secondary">
// //             View student applications company-wise.
// //           </Typography>
// //         </Box>

// //         <Button
// //           variant="outlined"
// //           onClick={loadApplications}
// //         >
// //           Refresh
// //         </Button>
// //       </Box>

// //       {/* Statistics */}
// //       <Grid container spacing={2} mb={3}>
// //         <Grid size={{ xs: 12, sm: 6 }}>
// //           <Paper sx={{ p: 3, borderRadius: 3 }}>
// //             <Typography color="text.secondary">
// //               Total Applications
// //             </Typography>

// //             <Typography variant="h4" fontWeight={700}>
// //               {applications.length}
// //             </Typography>
// //           </Paper>
// //         </Grid>

// //         <Grid size={{ xs: 12, sm: 6 }}>
// //           <Paper sx={{ p: 3, borderRadius: 3 }}>
// //             <Typography color="text.secondary">
// //               Total Companies
// //             </Typography>

// //             <Typography variant="h4" fontWeight={700}>
// //               {Object.keys(groupedApplications).length}
// //             </Typography>
// //           </Paper>
// //         </Grid>
// //       </Grid>

// //       {/* Company-wise Applications */}
// //       {Object.keys(groupedApplications).length === 0 ? (
// //         <Paper sx={{ p: 5, textAlign: "center" }}>
// //           <BusinessCenter
// //             sx={{ fontSize: 55, color: "#635BEB" }}
// //           />

// //           <Typography variant="h6" mt={2}>
// //             No Applications Found
// //           </Typography>

// //           <Typography color="text.secondary">
// //             Submitted student applications will appear here.
// //           </Typography>
// //         </Paper>
// //       ) : (
// //         Object.entries(groupedApplications).map(
// //           ([company, companyApplications]) => (
// //             <Accordion
// //               key={company}
// //               sx={{
// //                 mb: 2,
// //                 borderRadius: "12px !important",
// //                 overflow: "hidden",
// //                 "&:before": { display: "none" },
// //               }}
// //             >
// //               <AccordionSummary
// //                 expandIcon={<ExpandMore />}
// //                 sx={{ backgroundColor: "#FFFFFF", p: 2 }}
// //               >
// //                 <Stack
// //                   direction="row"
// //                   alignItems="center"
// //                   spacing={2}
// //                   flexWrap="wrap"
// //                 >
// //                   <BusinessCenter color="primary" />

// //                   <Typography fontWeight={700}>
// //                     {company}
// //                   </Typography>

// //                   <Chip
// //                     label={`${companyApplications.length} Applicants`}
// //                     color="primary"
// //                     size="small"
// //                   />
// //                 </Stack>
// //               </AccordionSummary>

// //               <AccordionDetails>
// //                 <Box sx={{ overflowX: "auto" }}>
// //                   <Table>
// //                     <TableHead>
// //                       <TableRow>
// //                         <TableCell>
// //                           Student Name
// //                         </TableCell>

// //                         <TableCell>Email</TableCell>

// //                         <TableCell>Position</TableCell>

// //                         <TableCell>Submitted Date</TableCell>

// //                         <TableCell>Status</TableCell>

// //                         <TableCell>Action</TableCell>
// //                       </TableRow>
// //                     </TableHead>

// //                     <TableBody>
// //                       {companyApplications.map((app) => (
// //                         <TableRow key={app.id}>
// //                           <TableCell>
// //                             {app.studentName}
// //                           </TableCell>

// //                           <TableCell>
// //                             {app.personalDetails?.email}
// //                           </TableCell>

// //                           <TableCell>
// //                             {app.position}
// //                           </TableCell>

// //                           <TableCell>
// //                             {app.submittedAt
// //                               ? new Date(
// //                                   app.submittedAt
// //                                 ).toLocaleDateString()
// //                               : "-"}
// //                           </TableCell>

// //                           <TableCell>
// //                             <Chip
// //                               label={app.status || "Pending"}
// //                               color={
// //                                 app.status === "Selected"
// //                                   ? "success"
// //                                   : app.status === "Rejected"
// //                                   ? "error"
// //                                   : "warning"
// //                               }
// //                               size="small"
// //                             />
// //                           </TableCell>

// //                           <TableCell>
// //                             <Button
// //                               size="small"
// //                               variant="contained"
// //                               startIcon={<Visibility />}
// //                               onClick={() =>
// //                                 setSelectedApplication(app)
// //                               }
// //                             >
// //                               View
// //                             </Button>
// //                           </TableCell>
// //                         </TableRow>
// //                       ))}
// //                     </TableBody>
// //                   </Table>
// //                 </Box>
// //               </AccordionDetails>
// //             </Accordion>
// //           )
// //         )
// //       )}

// //       {/* Application Details Dialog */}
// //       <Dialog
// //         open={Boolean(selectedApplication)}
// //         onClose={() => setSelectedApplication(null)}
// //         fullWidth
// //         maxWidth="md"
// //       >
// //         {selectedApplication && (
// //           <>
// //             <DialogTitle>
// //               Application Details

// //               <Typography
// //                 color="text.secondary"
// //                 fontSize={14}
// //               >
// //                 {selectedApplication.companyName}
// //               </Typography>
// //             </DialogTitle>

// //             <DialogContent dividers>
// //               {/* Personal Details */}
// //               <Typography fontWeight={700} mb={2}>
// //                 Personal Information
// //               </Typography>

// //               <Grid container spacing={2}>
// //                 {Object.entries(
// //                   selectedApplication.personalDetails || {}
// //                 ).map(([key, value]) =>
// //                   detailItem(
// //                     key.replace(/([A-Z])/g, " $1"),
// //                     value
// //                   )
// //                 )}
// //               </Grid>

// //               <Divider sx={{ my: 3 }} />

// //               {/* Education Details */}
// //               <Typography fontWeight={700} mb={2}>
// //                 Educational Information
// //               </Typography>

// //               <Grid container spacing={2}>
// //                 {Object.entries(
// //                   selectedApplication.educationDetails || {}
// //                 ).map(([key, value]) =>
// //                   detailItem(
// //                     key.replace(/([A-Z])/g, " $1"),
// //                     String(value)
// //                   )
// //                 )}
// //               </Grid>

// //               <Divider sx={{ my: 3 }} />

// //               {/* Job Details */}
// //               <Typography fontWeight={700} mb={2}>
// //                 Job Information
// //               </Typography>

// //               <Grid container spacing={2}>
// //                 {detailItem(
// //                   "Company",
// //                   selectedApplication.companyName
// //                 )}

// //                 {detailItem(
// //                   "Position",
// //                   selectedApplication.position
// //                 )}

// //                 {detailItem(
// //                   "Job Location",
// //                   selectedApplication.jobLocation
// //                 )}

// //                 {detailItem(
// //                   "Package",
// //                   selectedApplication.salary
// //                 )}

// //                 {detailItem(
// //                   "Experience",
// //                   selectedApplication.experience
// //                 )}

// //                 {detailItem(
// //                   "Cover Letter",
// //                   selectedApplication.coverLetter
// //                 )}

// //                 {detailItem(
// //                   "Remarks",
// //                   selectedApplication.remarks
// //                 )}
// //               </Grid>

// //               <Divider sx={{ my: 3 }} />

// //               {/* Uploaded Documents */}
// //               <Typography fontWeight={700} mb={2}>
// //                 Uploaded Documents
// //               </Typography>

// //               <Stack spacing={2}>
// //                 {[
// //                   ["Resume", "resume"],
// //                   ["Profile Photo", "photo"],
// //                   ["Signature", "signature"],
// //                 ].map(([label, key]) => {
// //                   const file =
// //                     selectedApplication.uploadedFiles?.[key];

// //                   return (
// //                     <Box
// //                       key={key}
// //                       display="flex"
// //                       alignItems="center"
// //                       justifyContent="space-between"
// //                       gap={2}
// //                     >
// //                       <Typography>
// //                         {label}: {file?.name || "Not available"}
// //                       </Typography>

// //                       <Button
// //                         size="small"
// //                         startIcon={<Download />}
// //                         disabled={!file?.data}
// //                         onClick={() => downloadFile(file)}
// //                       >
// //                         Download
// //                       </Button>
// //                     </Box>
// //                   );
// //                 })}
// //               </Stack>

// //               <Divider sx={{ my: 3 }} />

// //               <Typography fontSize={13} color="text.secondary">
// //                 Application ID: {selectedApplication.id}
// //               </Typography>

// //               <Typography fontSize={13} color="text.secondary">
// //                 Submitted:{" "}
// //                 {selectedApplication.submittedAt
// //                   ? new Date(
// //                       selectedApplication.submittedAt
// //                     ).toLocaleString()
// //                   : "-"}
// //               </Typography>
// //             </DialogContent>

// //             <DialogActions>
// //               <Button
// //                 onClick={() => setSelectedApplication(null)}
// //               >
// //                 Close
// //               </Button>
// //             </DialogActions>
// //           </>
// //         )}
// //       </Dialog>
// //     </Box>
// //   );
// // };

// // export default ApplicationManagement;
// import React, { useEffect, useState } from "react";
// import { getApplications } from "../../student/utils/ApplicationStorage";

// function Applications() {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const loadData = () => {
//       const data = getApplications();

//       console.log("Admin received applications:", data);

//       setApplications(data);
//     };

//     loadData();
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Company-wise Applications</h2>

//       <h3>Total Applications: {applications.length}</h3>

//       {applications.length === 0 ? (
//         <p>No applications found.</p>
//       ) : (
//         Object.entries(
//           applications.reduce((groups, application) => {
//             const company = application.companyName || "Unknown Company";

//             if (!groups[company]) {
//               groups[company] = [];
//             }

//             groups[company].push(application);

//             return groups;
//           }, {})
//         ).map(([company, applicants]) => (
//           <div key={company} style={{ marginBottom: "20px" }}>
//             <h3>{company}</h3>

//             <p>Total Applicants: {applicants.length}</p>

//             {applicants.map((app) => (
//               <div
//                 key={app.id}
//                 style={{
//                   border: "1px solid #ccc",
//                   padding: "12px",
//                   marginBottom: "10px",
//                 }}
//               >
//                 <p>Name: {app.studentName}</p>
//                 <p>Email: {app.email}</p>
//                 <p>Position: {app.position}</p>
//                 <p>Status: {app.status}</p>
//               </div>
//             ))}
//           </div>
//         ))
//       )}
//     </div>
//   );
// }

// export default Applications;


// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Button,
//   TextField,
//   MenuItem,
//   Stack,
//   CircularProgress,
//   Alert,
// } from "@mui/material";
// import API from "../../api/axios";

// const statuses = [
//   "Under Review",
//   "Shortlisted",
//   "Selected",
//   "Rejected",
// ];

// export default function ApplicationManagement() {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [updatingId, setUpdatingId] = useState(null);

//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       // Admin endpoint: returns all applications.
//       const response = await API.get("/applications/");
//       const data = response.data;

//       setApplications(
//         Array.isArray(data)
//           ? data
//           : data.applications || data.data || []
//       );
//     } catch (err) {
//       console.error("Fetch applications error:", err.response?.data || err);
//       setError(
//         err.response?.data?.message ||
//           "Unable to load applications. Please check admin access."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const updateStatus = async (applicationId, status) => {
//     try {
//       setUpdatingId(applicationId);

//       await API.patch(`/applications/${applicationId}/status`, {
//         status,
//       });

//       setApplications((prev) =>
//         prev.map((app) =>
//           app._id === applicationId ? { ...app, status } : app
//         )
//       );
//     } catch (err) {
//       console.error("Update status error:", err.response?.data || err);
//       setError(
//         err.response?.data?.message || "Unable to update application status."
//       );
//     } finally {
//       setUpdatingId(null);
//     }
//   };

//   const getStudentName = (app) =>
//     app.student?.name ||
//     app.student?.fullName ||
//     app.personalDetails?.fullName ||
//     app.details?.personalDetails?.fullName ||
//     "Student";

//   const getEmail = (app) =>
//     app.student?.email ||
//     app.personalDetails?.email ||
//     app.details?.personalDetails?.email ||
//     "-";

//   const getJobTitle = (app) =>
//     app.job?.title || app.job?.role || app.jobTitle || "Job";

//   const getCompany = (app) =>
//     app.job?.company?.name ||
//     app.job?.companyName ||
//     app.job?.company ||
//     "-";

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Selected":
//         return "success";
//       case "Shortlisted":
//         return "info";
//       case "Rejected":
//         return "error";
//       case "Withdrawn":
//         return "default";
//       default:
//         return "warning";
//     }
//   };

//   const filteredApplications = applications.filter((app) => {
//     const value = search.toLowerCase();

//     return (
//       getStudentName(app).toLowerCase().includes(value) ||
//       getEmail(app).toLowerCase().includes(value) ||
//       getJobTitle(app).toLowerCase().includes(value) ||
//       getCompany(app).toLowerCase().includes(value)
//     );
//   });

//   return (
//     <Box sx={{ p: { xs: 1, md: 3 } }}>
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={800}>
//             Student Applications
//           </Typography>
//           <Typography color="text.secondary">
//             View applications and manage student selection status.
//           </Typography>
//         </Box>

//         <Button variant="outlined" onClick={fetchApplications}>
//           Refresh
//         </Button>
//       </Stack>

//       <Card sx={{ mb: 3, borderRadius: 3 }}>
//         <CardContent>
//           <Typography variant="h5" fontWeight={700}>
//             {applications.length}
//           </Typography>
//           <Typography color="text.secondary">
//             Total Applications
//           </Typography>
//         </CardContent>
//       </Card>

//       <TextField
//         fullWidth
//         size="small"
//         placeholder="Search student, email, company or job..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         sx={{ mb: 3 }}
//       />

//       {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

//       {loading ? (
//         <Box display="flex" justifyContent="center" p={5}>
//           <CircularProgress />
//         </Box>
//       ) : filteredApplications.length === 0 ? (
//         <Alert severity="info">No applications found.</Alert>
//       ) : (
//         <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell><b>Student</b></TableCell>
//                 <TableCell><b>Email</b></TableCell>
//                 <TableCell><b>Company</b></TableCell>
//                 <TableCell><b>Job Role</b></TableCell>
//                 <TableCell><b>Applied Date</b></TableCell>
//                 <TableCell><b>Status</b></TableCell>
//                 <TableCell><b>Update Status</b></TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredApplications.map((app) => (
//                 <TableRow key={app._id} hover>
//                   <TableCell>{getStudentName(app)}</TableCell>
//                   <TableCell>{getEmail(app)}</TableCell>
//                   <TableCell>{getCompany(app)}</TableCell>
//                   <TableCell>{getJobTitle(app)}</TableCell>
//                   <TableCell>
//                     {app.createdAt
//                       ? new Date(app.createdAt).toLocaleDateString()
//                       : "-"}
//                   </TableCell>
//                   <TableCell>
//                     <Chip
//                       label={app.status || "Under Review"}
//                       color={getStatusColor(app.status)}
//                       size="small"
//                     />
//                   </TableCell>
//                   <TableCell>
//                     <TextField
//                       select
//                       size="small"
//                       value={app.status || "Under Review"}
//                       disabled={updatingId === app._id}
//                       onChange={(e) =>
//                         updateStatus(app._id, e.target.value)
//                       }
//                       sx={{ minWidth: 140 }}
//                     >
//                       {statuses.map((status) => (
//                         <MenuItem key={status} value={status}>
//                           {status}
//                         </MenuItem>
//                       ))}
//                     </TextField>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </Box>
//   );
// }

// import React, { useEffect, useState, useCallback } from "react";
// import API from "../../api/axios";

// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   Chip,
//   Button,
//   TextField,
//   MenuItem,
//   Stack,
//   CircularProgress,
//   Alert,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Grid,
//   Snackbar,
//   Divider,
// } from "@mui/material";

// // All application statuses
// const statuses = [
//   "Under Review",
//   "Shortlisted",
//   "Interview Scheduled",
//   "Selected",
//   "Rejected",
//   "Withdrawn",
// ];

// // Initial interview form
// const initialInterview = {
//   roundNumber: 1,
//   roundName: "",
//   date: "",
//   time: "",
//   mode: "Online",
//   venue: "",
// };

// export default function ApplicationManagement() {
//   const [applications, setApplications] = useState([]);
//   const [interviews, setInterviews] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [updatingId, setUpdatingId] = useState(null);

//   // Interview dialog
//   const [openDialog, setOpenDialog] = useState(false);
//   const [selectedApplication, setSelectedApplication] = useState(null);
//   const [interview, setInterview] = useState(initialInterview);
//   const [scheduling, setScheduling] = useState(false);

//   // Snackbar
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   // Show notification
//   const showMessage = (message, severity = "success") => {
//     setSnackbar({
//       open: true,
//       message,
//       severity,
//     });
//   };

//   // Fetch applications
//   const fetchApplications = useCallback(async () => {
//     try {
//       const response = await API.get("/applications/");

//       const data = response.data;

//       const result = Array.isArray(data)
//         ? data
//         : data.applications || data.data || [];

//       setApplications(result);
//       setError("");
//     } catch (err) {
//       console.error(
//         "Fetch applications:",
//         err.response?.data || err
//       );

//       setError(
//         err.response?.data?.message ||
//           "Unable to load applications."
//       );
//     }
//   }, []);

//   // Fetch all interviews
//   const fetchInterviews = useCallback(async () => {
//     try {
//       const response = await API.get("/interviews");

//       const data = response.data;

//       const result = Array.isArray(data)
//         ? data
//         : data.interviews || data.data || [];

//       setInterviews(result);
//     } catch (err) {
//       console.error(
//         "Fetch interviews:",
//         err.response?.data || err
//       );

//       showMessage(
//         err.response?.data?.message ||
//           "Unable to load interview rounds.",
//         "error"
//       );
//     }
//   }, []);

//   // Initial loading
//   const loadData = useCallback(async () => {
//     setLoading(true);

//     await Promise.all([
//       fetchApplications(),
//       fetchInterviews(),
//     ]);

//     setLoading(false);
//   }, [fetchApplications, fetchInterviews]);

//   useEffect(() => {
//     loadData();
//   }, [loadData]);

//   // Student details
//   const getStudentName = (app) =>
//     app.student?.name ||
//     app.student?.fullName ||
//     app.personalDetails?.fullName ||
//     app.details?.personalDetails?.fullName ||
//     "Student";

//   const getEmail = (app) =>
//     app.student?.email ||
//     app.personalDetails?.email ||
//     app.details?.personalDetails?.email ||
//     "-";

//   const getJobTitle = (app) =>
//     app.job?.title ||
//     app.job?.role ||
//     app.jobTitle ||
//     "Job";

//   const getCompany = (app) => {
//     const company =
//       app.job?.company?.name ||
//       app.job?.companyName ||
//       app.job?.company;

//     return typeof company === "string"
//       ? company
//       : company?.name || "-";
//   };

//   // Status color
//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Selected":
//         return "success";

//       case "Shortlisted":
//         return "info";

//       case "Interview Scheduled":
//         return "secondary";

//       case "Rejected":
//         return "error";

//       case "Withdrawn":
//         return "default";

//       default:
//         return "warning";
//     }
//   };

//   // Get application ID from interview
//   const getInterviewApplicationId = (item) => {
//     return (
//       item.application?._id ||
//       item.application ||
//       item.applicationId?._id ||
//       item.applicationId
//     );
//   };

//   // Get all interviews for one application
//   const getApplicationInterviews = (applicationId) => {
//     return interviews
//       .filter((item) => {
//         const id = getInterviewApplicationId(item);

//         return String(id) === String(applicationId);
//       })
//       .sort(
//         (a, b) =>
//           Number(a.roundNumber) - Number(b.roundNumber)
//       );
//   };

//   // Update application status
//   const updateStatus = async (applicationId, status) => {
//     try {
//       setUpdatingId(applicationId);

//       await API.patch(
//         `/applications/${applicationId}/status`,
//         { status }
//       );

//       setApplications((prev) =>
//         prev.map((app) =>
//           app._id === applicationId
//             ? { ...app, status }
//             : app
//         )
//       );

//       showMessage(
//         `Application status updated to ${status}`
//       );
//     } catch (err) {
//       console.error(
//         "Update status:",
//         err.response?.data || err
//       );

//       showMessage(
//         err.response?.data?.message ||
//           "Unable to update application status.",
//         "error"
//       );
//     } finally {
//       setUpdatingId(null);
//     }
//   };

//   // Open interview dialog
//   const handleOpenDialog = (application) => {
//     const previousRounds = getApplicationInterviews(
//       application._id
//     );

//     // Automatically calculate next round number
//     const nextRound =
//       previousRounds.length > 0
//         ? Math.max(
//             ...previousRounds.map((item) =>
//               Number(item.roundNumber) || 0
//             )
//           ) + 1
//         : 1;

//     setSelectedApplication(application);

//     setInterview({
//       ...initialInterview,
//       roundNumber: nextRound,
//     });

//     setOpenDialog(true);
//   };

//   // Close dialog
//   const handleCloseDialog = () => {
//     if (scheduling) return;

//     setOpenDialog(false);
//     setSelectedApplication(null);
//     setInterview(initialInterview);
//   };

//   // Interview form changes
//   const handleInterviewChange = (e) => {
//     const { name, value } = e.target;

//     setInterview((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Schedule interview
//   const handleScheduleInterview = async () => {
//     if (!selectedApplication) return;

//     if (
//       !interview.roundName.trim() ||
//       !interview.date ||
//       !interview.time ||
//       !interview.mode
//     ) {
//       showMessage(
//         "Please fill all required interview details.",
//         "error"
//       );
//       return;
//     }

//     // Prevent scheduling in the past
//     const selectedDateTime = new Date(
//       `${interview.date}T${interview.time}`
//     );

//     if (selectedDateTime < new Date()) {
//       showMessage(
//         "Please select a future interview date and time.",
//         "error"
//       );
//       return;
//     }

//     try {
//       setScheduling(true);

//       const payload = {
//         applicationId: selectedApplication._id,
//         roundNumber: interview.roundNumber,
//         roundName: interview.roundName.trim(),
//         date: interview.date,
//         time: interview.time,
//         mode: interview.mode,
//         venue: interview.venue.trim(),
//       };

//       // POST /api/interviews
//       await API.post("/interviews", payload);

//       showMessage(
//         `Round ${interview.roundNumber} scheduled successfully!`
//       );

//       setOpenDialog(false);
//       setSelectedApplication(null);
//       setInterview(initialInterview);

//       // Refresh applications and interview rounds
//       await Promise.all([
//         fetchApplications(),
//         fetchInterviews(),
//       ]);
//     } catch (err) {
//       console.error(
//         "Schedule interview:",
//         err.response?.data || err
//       );

//       showMessage(
//         err.response?.data?.message ||
//           "Unable to schedule interview.",
//         "error"
//       );
//     } finally {
//       setScheduling(false);
//     }
//   };

//   // Search filter
//   const filteredApplications = applications.filter((app) => {
//     const value = search.toLowerCase();

//     return (
//       String(getStudentName(app))
//         .toLowerCase()
//         .includes(value) ||
//       String(getEmail(app))
//         .toLowerCase()
//         .includes(value) ||
//       String(getJobTitle(app))
//         .toLowerCase()
//         .includes(value) ||
//       String(getCompany(app))
//         .toLowerCase()
//         .includes(value)
//     );
//   });

//   return (
//     <Box sx={{ p: { xs: 1, md: 3 } }}>

//       {/* Header */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={800}>
//             Student Applications
//           </Typography>

//           <Typography color="text.secondary">
//             Manage applications, selection status and multiple interview rounds.
//           </Typography>
//         </Box>

//         <Button
//           variant="outlined"
//           onClick={loadData}
//           disabled={loading}
//         >
//           Refresh
//         </Button>
//       </Stack>

//       {/* Summary cards */}
//       <Grid container spacing={2} mb={3}>
//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Typography variant="h4" fontWeight={800}>
//                 {applications.length}
//               </Typography>
//               <Typography color="text.secondary">
//                 Total Applications
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Typography variant="h4" fontWeight={800}>
//                 {applications.filter(
//                   (app) => app.status === "Shortlisted"
//                 ).length}
//               </Typography>
//               <Typography color="text.secondary">
//                 Shortlisted
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Typography variant="h4" fontWeight={800}>
//                 {applications.filter(
//                   (app) => app.status === "Interview Scheduled"
//                 ).length}
//               </Typography>
//               <Typography color="text.secondary">
//                 Interview Scheduled
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Typography variant="h4" fontWeight={800}>
//                 {interviews.length}
//               </Typography>
//               <Typography color="text.secondary">
//                 Total Interview Rounds
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* Search */}
//       <TextField
//         fullWidth
//         size="small"
//         placeholder="Search student, email, company or job..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         sx={{ mb: 3 }}
//       />

//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {error}
//         </Alert>
//       )}

//       {/* Applications table */}
//       {loading ? (
//         <Box display="flex" justifyContent="center" p={5}>
//           <CircularProgress />
//         </Box>
//       ) : filteredApplications.length === 0 ? (
//         <Alert severity="info">
//           No applications found.
//         </Alert>
//       ) : (
//         <TableContainer
//           component={Paper}
//           sx={{
//             borderRadius: 3,
//             overflowX: "auto",
//           }}
//         >
//           <Table sx={{ minWidth: 1500 }}>
//             <TableHead>
//               <TableRow>
//                 <TableCell><b>Student</b></TableCell>
//                 <TableCell><b>Email</b></TableCell>
//                 <TableCell><b>Company</b></TableCell>
//                 <TableCell><b>Job Role</b></TableCell>
//                 <TableCell><b>Applied Date</b></TableCell>
//                 <TableCell><b>Status</b></TableCell>
//                 <TableCell><b>Update Status</b></TableCell>
              
//                 <TableCell><b>Interview Actions</b></TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {filteredApplications.map((app) => {
//                 const rounds = getApplicationInterviews(
//                   app._id
//                 );

//                 const canSchedule = [
//                   "Shortlisted",
//                   "Interview Scheduled",
//                 ].includes(app.status);

//                 return (
//                   <TableRow key={app._id} hover>

//                     <TableCell>
//                       {getStudentName(app)}
//                     </TableCell>

//                     <TableCell>
//                       {getEmail(app)}
//                     </TableCell>

//                     <TableCell>
//                       {getCompany(app)}
//                     </TableCell>

//                     <TableCell>
//                       {getJobTitle(app)}
//                     </TableCell>

//                     <TableCell>
//                       {app.createdAt
//                         ? new Date(
//                             app.createdAt
//                           ).toLocaleDateString()
//                         : "-"}
//                     </TableCell>

//                     {/* Current status */}
//                     <TableCell>
//                       <Chip
//                         label={app.status || "Under Review"}
//                         color={getStatusColor(app.status)}
//                         size="small"
//                       />
//                     </TableCell>

//                     {/* Update status */}
//                     <TableCell>
//                       <TextField
//                         select
//                         size="small"
//                         value={app.status || "Under Review"}
//                         disabled={updatingId === app._id}
//                         onChange={(e) =>
//                           updateStatus(
//                             app._id,
//                             e.target.value
//                           )
//                         }
//                         sx={{ minWidth: 170 }}
//                       >
//                         {statuses.map((status) => (
//                           <MenuItem
//                             key={status}
//                             value={status}
//                           >
//                             {status}
//                           </MenuItem>
//                         ))}
//                       </TextField>
//                     </TableCell>

                  
//                     {/* Schedule next round */}
//                     <TableCell>
//                       {canSchedule ? (
//                         <Button
//                           variant="contained"
//                           size="small"
//                           onClick={() =>
//                             handleOpenDialog(app)
//                           }
//                         >
//                           {rounds.length === 0
//                             ? "Schedule Interview"
//                             : "Schedule Next Round"}
//                         </Button>
//                       ) : (
//                         <Typography
//                           variant="caption"
//                           color="text.secondary"
//                         >
//                           Shortlist first
//                         </Typography>
//                       )}
//                     </TableCell>

//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}

//       {/* Schedule Interview Dialog */}
//       <Dialog
//         open={openDialog}
//         onClose={handleCloseDialog}
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle fontWeight={800}>
//           Schedule Interview
//         </DialogTitle>

//         <DialogContent dividers>

//           {selectedApplication && (
//             <Box sx={{ mb: 3 }}>
//               <Typography fontWeight={700}>
//                 {getStudentName(selectedApplication)}
//               </Typography>

//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//               >
//                 {getCompany(selectedApplication)} -{" "}
//                 {getJobTitle(selectedApplication)}
//               </Typography>

//               <Divider sx={{ mt: 2 }} />
//             </Box>
//           )}

//           <Grid container spacing={2}>

//             {/* Automatic round number */}
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Round Number"
//                 value={`Round ${interview.roundNumber}`}
//                 disabled
//               />
//             </Grid>

//             {/* Normal text field for round name */}
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 required
//                 label="Round Name"
//                 name="roundName"
//                 placeholder="Enter round name"
//                 value={interview.roundName}
//                 onChange={handleInterviewChange}
//               />
//             </Grid>

//             {/* Date */}
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 required
//                 type="date"
//                 label="Interview Date"
//                 name="date"
//                 value={interview.date}
//                 onChange={handleInterviewChange}
//                 InputLabelProps={{ shrink: true }}
//                 inputProps={{
//                   min: new Date()
//                     .toLocaleDateString("en-CA"),
//                 }}
//               />
//             </Grid>

//             {/* Time */}
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 required
//                 type="time"
//                 label="Interview Time"
//                 name="time"
//                 value={interview.time}
//                 onChange={handleInterviewChange}
//                 InputLabelProps={{ shrink: true }}
//               />
//             </Grid>

//             {/* Mode */}
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 required
//                 select
//                 label="Interview Mode"
//                 name="mode"
//                 value={interview.mode}
//                 onChange={handleInterviewChange}
//               >
//                 <MenuItem value="Online">
//                   Online
//                 </MenuItem>

//                 <MenuItem value="Offline">
//                   Offline
//                 </MenuItem>
//               </TextField>
//             </Grid>

//             {/* Venue */}
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Venue / Meeting Link"
//                 name="venue"
//                 placeholder="Enter office address or meeting link"
//                 value={interview.venue}
//                 onChange={handleInterviewChange}
//               />
//             </Grid>

//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button
//             onClick={handleCloseDialog}
//             color="inherit"
//             disabled={scheduling}
//           >
//             Cancel
//           </Button>

//           <Button
//             variant="contained"
//             onClick={handleScheduleInterview}
//             disabled={scheduling}
//           >
//             {scheduling ? (
//               <CircularProgress
//                 size={22}
//                 color="inherit"
//               />
//             ) : (
//               "Confirm Schedule"
//             )}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* Notifications */}
//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={() =>
//           setSnackbar((prev) => ({
//             ...prev,
//             open: false,
//           }))
//         }
//         anchorOrigin={{
//           vertical: "bottom",
//           horizontal: "right",
//         }}
//       >
//         <Alert
//           severity={snackbar.severity}
//           variant="filled"
//           onClose={() =>
//             setSnackbar((prev) => ({
//               ...prev,
//               open: false,
//             }))
//           }
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>

//     </Box>
//   );
// }

import React, { useCallback, useEffect, useMemo, useState } from "react";
import API from "../../api/axios";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

// Application statuses.
// Selected and Rejected must be declared through the Results API.
const statuses = [
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Selected",
  "Rejected",
  "Withdrawn",
];

const initialInterview = {
  roundNumber: 1,
  roundName: "",
  date: "",
  time: "",
  mode: "Online",
  venue: "",
};

const initialResult = {
  status: "Selected",
  package: "",
  remarks: "",
};

export default function ApplicationManagement() {
  // ================= MAIN STATES =================

  const [applications, setApplications] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState(0);

  const [updatingId, setUpdatingId] = useState(null);

  // ================= INTERVIEW STATES =================

  const [openInterviewDialog, setOpenInterviewDialog] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [interview, setInterview] = useState(initialInterview);
  const [scheduling, setScheduling] = useState(false);

  // ================= RESULT STATES =================

  const [openResultDialog, setOpenResultDialog] = useState(false);
  const [resultApplication, setResultApplication] = useState(null);
  const [resultForm, setResultForm] = useState(initialResult);
  const [declaringResult, setDeclaringResult] = useState(false);
  const [resultFilter, setResultFilter] = useState("All");

  const [resultsLoading, setResultsLoading] = useState(false);

  // ================= SNACKBAR =================

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const showMessage = (message, severity = "success") => {
    setSnackbar({
      open: true,
      message,
      severity,
    });
  };

  const closeSnackbar = () => {
    setSnackbar((prev) => ({
      ...prev,
      open: false,
    }));
  };

  // ================= HELPER FUNCTIONS =================

  const getStudentName = (app) =>
    app?.student?.name ||
    app?.student?.fullName ||
    app?.personalDetails?.fullName ||
    app?.details?.personalDetails?.fullName ||
    "Student";

  const getEmail = (app) =>
    app?.student?.email ||
    app?.personalDetails?.email ||
    app?.details?.personalDetails?.email ||
    "-";

  const getJobTitle = (app) =>
    app?.job?.title ||
    app?.job?.role ||
    app?.jobTitle ||
    "Job";

  const getCompany = (app) => {
    const company =
      app?.job?.company?.name ||
      app?.job?.companyName ||
      app?.job?.company;

    return typeof company === "string"
      ? company
      : company?.name || "-";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Selected":
        return "success";
      case "Shortlisted":
        return "info";
      case "Interview Scheduled":
        return "secondary";
      case "Rejected":
        return "error";
      case "Withdrawn":
        return "default";
      default:
        return "warning";
    }
  };

  const getInterviewApplicationId = (item) =>
    item?.application?._id ||
    item?.application ||
    item?.applicationId?._id ||
    item?.applicationId;

  const getResultApplicationId = (result) =>
    result?.application?._id ||
    result?.application ||
    result?.applicationId?._id ||
    result?.applicationId;

  const getApplicationInterviews = (applicationId) =>
    interviews
      .filter(
        (item) =>
          String(getInterviewApplicationId(item)) ===
          String(applicationId)
      )
      .sort(
        (a, b) =>
          Number(a.roundNumber || 0) -
          Number(b.roundNumber || 0)
      );

  // ================= FETCH APPLICATIONS =================

  const fetchApplications = useCallback(async () => {
    try {
      const response = await API.get("/applications/");

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.applications || data?.data || [];

      setApplications(list);
      setError("");
    } catch (err) {
      console.error(
        "Fetch applications:",
        err.response?.data || err
      );

      setError(
        err.response?.data?.message ||
          "Unable to load applications."
      );
    }
  }, []);

  // ================= FETCH INTERVIEWS =================

  const fetchInterviews = useCallback(async () => {
    try {
      const response = await API.get("/interviews");

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.interviews || data?.data || [];

      setInterviews(list);
    } catch (err) {
      console.error(
        "Fetch interviews:",
        err.response?.data || err
      );

      setSnackbar({
        open: true,
        message:
          err.response?.data?.message ||
          "Unable to load interviews.",
        severity: "error",
      });
    }
  }, []);

  // ================= FETCH RESULTS =================

  const fetchResults = useCallback(async () => {
    try {
      setResultsLoading(true);

      // GET http://localhost:8080/api/results
      const response = await API.get("/results");

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.results || data?.data || [];

      setResults(list);
    } catch (err) {
      console.error(
        "Fetch results:",
        err.response?.data || err
      );

      setSnackbar({
        open: true,
        message:
          err.response?.data?.message ||
          "Unable to load placement results.",
        severity: "error",
      });
    } finally {
      setResultsLoading(false);
    }
  }, []);

  // ================= LOAD ALL DATA =================

  const loadData = useCallback(async () => {
    setLoading(true);

    await Promise.all([
      fetchApplications(),
      fetchInterviews(),
      fetchResults(),
    ]);

    setLoading(false);
  }, [
    fetchApplications,
    fetchInterviews,
    fetchResults,
  ]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ================= UPDATE APPLICATION STATUS =================

  const updateStatus = async (applicationId, status) => {
    // Final results must use POST /results.
    if (["Selected", "Rejected"].includes(status)) {
      showMessage(
        "Please declare final results using the Results section.",
        "warning"
      );
      return;
    }

    try {
      setUpdatingId(applicationId);

      await API.patch(
        `/applications/${applicationId}/status`,
        { status }
      );

      setApplications((prev) =>
        prev.map((app) =>
          String(app._id) === String(applicationId)
            ? { ...app, status }
            : app
        )
      );

      showMessage("Application status updated successfully.");
    } catch (err) {
      console.error(
        "Update application:",
        err.response?.data || err
      );

      showMessage(
        err.response?.data?.message ||
          "Unable to update application status.",
        "error"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // ================= INTERVIEW MANAGEMENT =================

  const handleOpenInterviewDialog = (application) => {
    const previousRounds = getApplicationInterviews(
      application._id
    );

    const nextRound =
      previousRounds.length > 0
        ? Math.max(
            ...previousRounds.map(
              (item) => Number(item.roundNumber) || 0
            )
          ) + 1
        : 1;

    setSelectedApplication(application);

    setInterview({
      ...initialInterview,
      roundNumber: nextRound,
    });

    setOpenInterviewDialog(true);
  };

  const handleCloseInterviewDialog = () => {
    if (scheduling) return;

    setOpenInterviewDialog(false);
    setSelectedApplication(null);
    setInterview(initialInterview);
  };

  const handleInterviewChange = (event) => {
    const { name, value } = event.target;

    setInterview((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleScheduleInterview = async () => {
    if (!selectedApplication) return;

    if (
      !interview.roundName.trim() ||
      !interview.date ||
      !interview.time ||
      !interview.mode
    ) {
      showMessage(
        "Please fill all required interview details.",
        "error"
      );
      return;
    }

    const selectedDateTime = new Date(
      `${interview.date}T${interview.time}`
    );

    if (selectedDateTime < new Date()) {
      showMessage(
        "Please select a future interview date and time.",
        "error"
      );
      return;
    }

    try {
      setScheduling(true);

      const payload = {
        applicationId: selectedApplication._id,
        roundNumber: interview.roundNumber,
        roundName: interview.roundName.trim(),
        date: interview.date,
        time: interview.time,
        mode: interview.mode,
        venue: interview.venue.trim(),
      };

      await API.post("/interviews", payload);

      showMessage(
        `Round ${interview.roundNumber} scheduled successfully.`
      );

      setOpenInterviewDialog(false);
      setSelectedApplication(null);
      setInterview(initialInterview);

      await Promise.all([
        fetchApplications(),
        fetchInterviews(),
      ]);
    } catch (err) {
      console.error(
        "Schedule interview:",
        err.response?.data || err
      );

      showMessage(
        err.response?.data?.message ||
          "Unable to schedule interview.",
        "error"
      );
    } finally {
      setScheduling(false);
    }
  };

  // ================= RESULT MANAGEMENT =================

  const canSelectApplication = (application) =>
    [
      "Shortlisted",
      "Interview Scheduled",
      "Selected",
    ].includes(application?.status);

  const handleOpenResultDialog = (application) => {
    if (application.status === "Withdrawn") {
      showMessage(
        "Cannot declare a result for a withdrawn application.",
        "warning"
      );
      return;
    }

    const existingResult = results.find(
      (item) =>
        String(getResultApplicationId(item)) ===
        String(application._id)
    );

    const canSelect = canSelectApplication(application);

    setResultApplication(application);

    setResultForm({
      status:
        existingResult?.status ||
        (canSelect ? "Selected" : "Rejected"),
      package:
        existingResult?.package ??
        application.job?.package ??
        "",
      remarks: existingResult?.remarks || "",
    });

    setOpenResultDialog(true);
  };

  const handleCloseResultDialog = () => {
    if (declaringResult) return;

    setOpenResultDialog(false);
    setResultApplication(null);
    setResultForm(initialResult);
  };

  const handleResultFormChange = (event) => {
    const { name, value } = event.target;

    setResultForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDeclareResult = async () => {
    if (!resultApplication) return;

    if (
      !["Selected", "Rejected"].includes(resultForm.status)
    ) {
      showMessage("Please select a valid final result.", "error");
      return;
    }

    // Match the backend selection eligibility rule.
    if (
      resultForm.status === "Selected" &&
      !canSelectApplication(resultApplication)
    ) {
      showMessage(
        "Only shortlisted or interviewed candidates can be selected.",
        "error"
      );
      return;
    }

    if (
      resultForm.status === "Selected" &&
      (
        resultForm.package === "" ||
        !Number.isFinite(Number(resultForm.package)) ||
        Number(resultForm.package) < 0
      )
    ) {
      showMessage("Please enter a valid package.", "error");
      return;
    }

    try {
      setDeclaringResult(true);

      const payload = {
        applicationId: resultApplication._id,
        status: resultForm.status,
        remarks: resultForm.remarks.trim(),
      };

      if (
        resultForm.status === "Selected" &&
        resultForm.package !== ""
      ) {
        payload.package = Number(resultForm.package);
      }

      // POST http://localhost:8080/api/results
      const response = await API.post("/results", payload);

      console.log("Declared result:", response.data);

      showMessage(
        `Result declared successfully: ${resultForm.status}`
      );

      setOpenResultDialog(false);
      setResultApplication(null);
      setResultForm(initialResult);

      // Refresh data after result declaration.
      await Promise.all([
        fetchApplications(),
        fetchResults(),
      ]);
    } catch (err) {
      console.error(
        "Declare result:",
        err.response?.data || err
      );

      showMessage(
        err.response?.data?.message ||
          "Unable to declare placement result.",
        "error"
      );
    } finally {
      setDeclaringResult(false);
    }
  };

  // ================= SEARCH FILTERS =================

  const filteredApplications = useMemo(() => {
    const value = search.toLowerCase().trim();

    return applications.filter((app) => {
      return (
        String(getStudentName(app)).toLowerCase().includes(value) ||
        String(getEmail(app)).toLowerCase().includes(value) ||
        String(getJobTitle(app)).toLowerCase().includes(value) ||
        String(getCompany(app)).toLowerCase().includes(value)
      );
    });
  }, [applications, search]);

  const filteredResults = useMemo(() => {
    const value = search.toLowerCase().trim();

    return results.filter((result) => {
      const studentName = result.student?.name || "";
      const rollNo = result.student?.rollNo || "";
      const department = result.student?.department || "";
      const jobTitle = result.job?.title || "";

      const company =
        typeof result.job?.company === "string"
          ? result.job.company
          : result.job?.company?.name || "";

      const matchesSearch = [
        studentName,
        rollNo,
        department,
        jobTitle,
        company,
      ].some((item) =>
        String(item).toLowerCase().includes(value)
      );

      const matchesFilter =
        resultFilter === "All" ||
        result.status === resultFilter;

      return matchesSearch && matchesFilter;
    });
  }, [results, search, resultFilter]);

  // ================= STATISTICS =================

  const selectedCount = results.filter(
    (item) => item.status === "Selected"
  ).length;

  const rejectedCount = results.filter(
    (item) => item.status === "Rejected"
  ).length;

  const shortlistedCount = applications.filter(
    (app) => app.status === "Shortlisted"
  ).length;

  const scheduledCount = applications.filter(
    (app) => app.status === "Interview Scheduled"
  ).length;

  // ================= LOADING =================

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

  // ================= MAIN UI =================

  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      {/* HEADER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Application Management
          </Typography>

          <Typography color="text.secondary">
            Manage student applications, interviews and placement results.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          onClick={loadData}
          disabled={loading}
        >
          Refresh All
        </Button>
      </Stack>

      {/* STATISTICS */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={800}>
                {applications.length}
              </Typography>
              <Typography color="text.secondary">
                Total Applications
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={800} color="info.main">
                {shortlistedCount}
              </Typography>
              <Typography color="text.secondary">
                Shortlisted
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={800}>
                {interviews.length}
              </Typography>
              <Typography color="text.secondary">
                Interview Rounds
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h4" fontWeight={800} color="success.main">
                {selectedCount}
              </Typography>
              <Typography color="text.secondary">
                Selected Students
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* TABS */}
      <Paper sx={{ borderRadius: 3, mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={(event, value) => setActiveTab(value)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label={`Applications (${applications.length})`} />
          <Tab label={`Interviews (${interviews.length})`} />
          <Tab label={`Placement Results (${results.length})`} />
        </Tabs>
      </Paper>

      {/* SEARCH */}
      <TextField
        fullWidth
        size="small"
        placeholder="Search student, email, company, roll number or job..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        sx={{ mb: 3 }}
      />

      {error && activeTab === 0 && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* ================================================= */}
      {/* APPLICATIONS TAB */}
      {/* ================================================= */}

      {activeTab === 0 && (
        <Box>
          <Typography variant="h5" fontWeight={700} mb={2}>
            Student Applications
          </Typography>

          {filteredApplications.length === 0 ? (
            <Alert severity="info">
              No applications found.
            </Alert>
          ) : (
            <TableContainer
              component={Paper}
              sx={{
                borderRadius: 3,
                overflowX: "auto",
              }}
            >
              <Table sx={{ minWidth: 1450 }}>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Student</b></TableCell>
                    <TableCell><b>Email</b></TableCell>
                    <TableCell><b>Company</b></TableCell>
                    <TableCell><b>Job Role</b></TableCell>
                    <TableCell><b>Applied Date</b></TableCell>
                    <TableCell><b>Status</b></TableCell>
                    <TableCell><b>Update Status</b></TableCell>
                    <TableCell><b>Interview Actions</b></TableCell>
                    <TableCell><b>Result Actions</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredApplications.map((app) => {
                    const rounds = getApplicationInterviews(app._id);

                    const canSchedule = [
                      "Shortlisted",
                      "Interview Scheduled",
                    ].includes(app.status);

                    const isFinal = [
                      "Selected",
                      "Rejected",
                    ].includes(app.status);

                    const existingResult = results.find(
                      (item) =>
                        String(getResultApplicationId(item)) ===
                        String(app._id)
                    );

                    return (
                      <TableRow key={app._id} hover>
                        <TableCell>
                          <Typography fontWeight={600}>
                            {getStudentName(app)}
                          </Typography>
                        </TableCell>

                        <TableCell>{getEmail(app)}</TableCell>

                        <TableCell>{getCompany(app)}</TableCell>

                        <TableCell>{getJobTitle(app)}</TableCell>

                        <TableCell>
                          {app.createdAt
                            ? new Date(app.createdAt).toLocaleDateString("en-IN")
                            : "-"}
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={app.status || "Under Review"}
                            color={getStatusColor(app.status)}
                            size="small"
                          />
                        </TableCell>

                        <TableCell>
                          <TextField
                            select
                            size="small"
                            value={app.status || "Under Review"}
                            disabled={
                              updatingId === app._id || isFinal
                            }
                            onChange={(event) =>
                              updateStatus(app._id, event.target.value)
                            }
                            sx={{ minWidth: 175 }}
                          >
                            {statuses.map((status) => (
                              <MenuItem
                                key={status}
                                value={status}
                                disabled={
                                  ["Selected", "Rejected"].includes(status)
                                }
                              >
                                {status}
                              </MenuItem>
                            ))}
                          </TextField>
                        </TableCell>

                        <TableCell>
                          {canSchedule ? (
                            <Button
                              variant="contained"
                              size="small"
                              onClick={() =>
                                handleOpenInterviewDialog(app)
                              }
                            >
                              {rounds.length === 0
                                ? "Schedule Interview"
                                : "Next Round"}
                            </Button>
                          ) : (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {isFinal
                                ? "Result declared"
                                : "Shortlist first"}
                            </Typography>
                          )}

                          {rounds.length > 0 && (
                            <Typography
                              display="block"
                              variant="caption"
                              color="text.secondary"
                              mt={0.5}
                            >
                              {rounds.length} round(s)
                            </Typography>
                          )}
                        </TableCell>

                        <TableCell>
                          {app.status === "Withdrawn" ? (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Withdrawn
                            </Typography>
                          ) : (
                            <Button
                              variant="contained"
                              color="success"
                              size="small"
                              onClick={() =>
                                handleOpenResultDialog(app)
                              }
                            >
                              {existingResult
                                ? "Update Result"
                                : "Declare Result"}
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      )}

      {/* ================================================= */}
      {/* INTERVIEWS TAB */}
      {/* ================================================= */}

      {activeTab === 1 && (
        <Box>
          <Typography variant="h5" fontWeight={700} mb={2}>
            Scheduled Interviews
          </Typography>

          {interviews.length === 0 ? (
            <Alert severity="info">
              No interview rounds scheduled.
            </Alert>
          ) : (
            <TableContainer
              component={Paper}
              sx={{ borderRadius: 3, overflowX: "auto" }}
            >
              <Table sx={{ minWidth: 1100 }}>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Student</b></TableCell>
                    <TableCell><b>Company</b></TableCell>
                    <TableCell><b>Job Role</b></TableCell>
                    <TableCell><b>Round</b></TableCell>
                    <TableCell><b>Date</b></TableCell>
                    <TableCell><b>Time</b></TableCell>
                    <TableCell><b>Mode</b></TableCell>
                    <TableCell><b>Venue / Link</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {interviews
                    .filter((item) => {
                      const appId = getInterviewApplicationId(item);

                      const app = applications.find(
                        (application) =>
                          String(application._id) === String(appId)
                      );

                      const student = getStudentName(app || item);
                      const company = getCompany(app || item);
                      const job = getJobTitle(app || item);

                      const value = search.toLowerCase();

                      return [
                        student,
                        company,
                        job,
                        item.roundName,
                      ].some((field) =>
                        String(field || "").toLowerCase().includes(value)
                      );
                    })
                    .map((item) => {
                      const appId = getInterviewApplicationId(item);

                      const app = applications.find(
                        (application) =>
                          String(application._id) === String(appId)
                      );

                      return (
                        <TableRow key={item._id} hover>
                          <TableCell>
                            {getStudentName(app || item)}
                          </TableCell>

                          <TableCell>
                            {getCompany(app || item)}
                          </TableCell>

                          <TableCell>
                            {getJobTitle(app || item)}
                          </TableCell>

                          <TableCell>
                            <Chip
                              label={`Round ${item.roundNumber || 1} - ${
                                item.roundName || "Interview"
                              }`}
                              color="info"
                              size="small"
                            />
                          </TableCell>

                          <TableCell>
                            {item.date
                              ? new Date(item.date).toLocaleDateString("en-IN")
                              : "-"}
                          </TableCell>

                          <TableCell>{item.time || "-"}</TableCell>

                          <TableCell>{item.mode || "-"}</TableCell>

                          <TableCell>
                            {item.venue || "-"}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      )}

      {/* ================================================= */}
      {/* PLACEMENT RESULTS TAB */}
      {/* ================================================= */}

      {activeTab === 2 && (
        <Box>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ sm: "center" }}
            spacing={2}
            mb={3}
          >
            <Box>
              <Typography variant="h5" fontWeight={700}>
                Placement Results
              </Typography>

              <Typography color="text.secondary">
                Manage and view final student placement results.
              </Typography>
            </Box>

            <Button
              variant="outlined"
              onClick={fetchResults}
              disabled={resultsLoading}
            >
              Refresh Results
            </Button>
          </Stack>

          {/* RESULT STATISTICS */}
          <Grid container spacing={2} mb={3}>
            <Grid item xs={12} sm={4}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography variant="h4" fontWeight={800}>
                    {results.length}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Results
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    color="success.main"
                  >
                    {selectedCount}
                  </Typography>
                  <Typography color="text.secondary">
                    Selected Students
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={4}>
              <Card sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    color="error.main"
                  >
                    {rejectedCount}
                  </Typography>
                  <Typography color="text.secondary">
                    Rejected Students
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* RESULT FILTERS */}
          <Paper sx={{ borderRadius: 3, mb: 2 }}>
            <Tabs
              value={resultFilter}
              onChange={(event, value) => setResultFilter(value)}
              variant="scrollable"
              scrollButtons="auto"
            >
              <Tab
                label={`All (${results.length})`}
                value="All"
              />

              <Tab
                label={`Selected (${selectedCount})`}
                value="Selected"
              />

              <Tab
                label={`Rejected (${rejectedCount})`}
                value="Rejected"
              />
            </Tabs>
          </Paper>

          {/* RESULTS TABLE */}
          {resultsLoading ? (
            <Box display="flex" justifyContent="center" p={5}>
              <CircularProgress />
            </Box>
          ) : (
            <TableContainer
              component={Paper}
              sx={{ borderRadius: 3, overflowX: "auto" }}
            >
              <Table sx={{ minWidth: 1150 }}>
                <TableHead>
                  <TableRow>
                    <TableCell><b>Student</b></TableCell>
                    <TableCell><b>Roll Number</b></TableCell>
                    <TableCell><b>Department</b></TableCell>
                    <TableCell><b>Company</b></TableCell>
                    <TableCell><b>Job Role</b></TableCell>
                    <TableCell><b>Package</b></TableCell>
                    <TableCell><b>Final Result</b></TableCell>
                    <TableCell><b>Remarks</b></TableCell>
                    <TableCell><b>Declared Date</b></TableCell>
                    <TableCell><b>Action</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredResults.map((result) => {
                    const company = result.job?.company;

                    const application = applications.find(
                      (app) =>
                        String(app._id) ===
                        String(getResultApplicationId(result))
                    );

                    return (
                      <TableRow key={result._id} hover>
                        <TableCell>
                          <Typography fontWeight={600}>
                            {result.student?.name || "Student"}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          {result.student?.rollNo || "-"}
                        </TableCell>

                        <TableCell>
                          {result.student?.department || "-"}
                        </TableCell>

                        <TableCell>
                          {typeof company === "string"
                            ? company
                            : company?.name || "-"}
                        </TableCell>

                        <TableCell>
                          {result.job?.title || "-"}
                        </TableCell>

                        <TableCell>
                          {result.status === "Selected" &&
                          result.package != null
                            ? `${result.package} LPA`
                            : "-"}
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={result.status}
                            color={
                              result.status === "Selected"
                                ? "success"
                                : "error"
                            }
                            size="small"
                          />
                        </TableCell>

                        <TableCell>
                          {result.remarks || "-"}
                        </TableCell>

                        <TableCell>
                          {result.createdAt
                            ? new Date(
                                result.createdAt
                              ).toLocaleDateString("en-IN")
                            : "-"}
                        </TableCell>

                        <TableCell>
                          {application &&
                          application.status !== "Withdrawn" ? (
                            <Button
                              size="small"
                              variant="outlined"
                              onClick={() =>
                                handleOpenResultDialog(application)
                              }
                            >
                              Update
                            </Button>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}

                  {filteredResults.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={10} align="center">
                        <Typography color="text.secondary" py={3}>
                          No placement results found.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      )}

      {/* ================================================= */}
      {/* SCHEDULE INTERVIEW DIALOG */}
      {/* ================================================= */}

      <Dialog
        open={openInterviewDialog}
        onClose={handleCloseInterviewDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle fontWeight={800}>
          Schedule Interview
        </DialogTitle>

        <DialogContent dividers>
          {selectedApplication && (
            <Box mb={3}>
              <Typography fontWeight={700}>
                {getStudentName(selectedApplication)}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {getCompany(selectedApplication)} -{" "}
                {getJobTitle(selectedApplication)}
              </Typography>

              <Divider sx={{ mt: 2 }} />
            </Box>
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Round Number"
                value={`Round ${interview.roundNumber}`}
                disabled
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                label="Round Name"
                name="roundName"
                placeholder="Technical Interview"
                value={interview.roundName}
                onChange={handleInterviewChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                type="date"
                label="Interview Date"
                name="date"
                value={interview.date}
                onChange={handleInterviewChange}
                InputLabelProps={{ shrink: true }}
                inputProps={{
                  min: new Date().toLocaleDateString("en-CA"),
                }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                type="time"
                label="Interview Time"
                name="time"
                value={interview.time}
                onChange={handleInterviewChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                select
                required
                label="Interview Mode"
                name="mode"
                value={interview.mode}
                onChange={handleInterviewChange}
              >
                <MenuItem value="Online">Online</MenuItem>
                <MenuItem value="Offline">Offline</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Venue / Meeting Link"
                name="venue"
                placeholder="Office address or meeting link"
                value={interview.venue}
                onChange={handleInterviewChange}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={handleCloseInterviewDialog}
            color="inherit"
            disabled={scheduling}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleScheduleInterview}
            disabled={scheduling}
          >
            {scheduling ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Confirm Schedule"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ================================================= */}
      {/* DECLARE RESULT DIALOG */}
      {/* ================================================= */}

      <Dialog
        open={openResultDialog}
        onClose={handleCloseResultDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle fontWeight={800}>
          Declare Final Placement Result
        </DialogTitle>

        <DialogContent dividers>
          {resultApplication && (
            <Box mb={3}>
              <Typography fontWeight={700}>
                {getStudentName(resultApplication)}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {getCompany(resultApplication)} -{" "}
                {getJobTitle(resultApplication)}
              </Typography>

              <Chip
                label={resultApplication.status}
                size="small"
                color={getStatusColor(resultApplication.status)}
                sx={{ mt: 1 }}
              />

              <Divider sx={{ mt: 2 }} />
            </Box>
          )}

          <Stack spacing={2}>
            <TextField
              select
              fullWidth
              required
              label="Final Result"
              name="status"
              value={resultForm.status}
              onChange={handleResultFormChange}
            >
              <MenuItem
                value="Selected"
                disabled={
                  !canSelectApplication(resultApplication)
                }
              >
                Selected
              </MenuItem>

              <MenuItem value="Rejected">
                Rejected
              </MenuItem>
            </TextField>

            {resultForm.status === "Selected" && (
              <TextField
                fullWidth
                required
                type="number"
                label="Placement Package (LPA)"
                name="package"
                value={resultForm.package}
                onChange={handleResultFormChange}
                inputProps={{
                  min: 0,
                  step: 0.1,
                }}
              />
            )}

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Remarks"
              name="remarks"
              placeholder="Enter final placement remarks..."
              value={resultForm.remarks}
              onChange={handleResultFormChange}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={handleCloseResultDialog}
            color="inherit"
            disabled={declaringResult}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color={
              resultForm.status === "Selected"
                ? "success"
                : "error"
            }
            onClick={handleDeclareResult}
            disabled={declaringResult}
          >
            {declaringResult ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Publish Result"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ================= SNACKBAR ================= */}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={closeSnackbar}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={closeSnackbar}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
