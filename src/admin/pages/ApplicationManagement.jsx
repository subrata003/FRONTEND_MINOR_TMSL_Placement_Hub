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
// import React from 'react'

// const ApplicationManagement = () => {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default ApplicationManagement

import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  TextField,
  MenuItem,
  Stack,
  CircularProgress,
  Alert,
} from "@mui/material";
import API from "../../api/axios";

const statuses = [
  "Under Review",
  "Shortlisted",
  "Selected",
  "Rejected",
];

export default function ApplicationManagement() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      // Admin endpoint: returns all applications.
      const response = await API.get("/applications/");
      const data = response.data;

      setApplications(
        Array.isArray(data)
          ? data
          : data.applications || data.data || []
      );
    } catch (err) {
      console.error("Fetch applications error:", err.response?.data || err);
      setError(
        err.response?.data?.message ||
          "Unable to load applications. Please check admin access."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);

      await API.patch(`/applications/${applicationId}/status`, {
        status,
      });

      setApplications((prev) =>
        prev.map((app) =>
          app._id === applicationId ? { ...app, status } : app
        )
      );
    } catch (err) {
      console.error("Update status error:", err.response?.data || err);
      setError(
        err.response?.data?.message || "Unable to update application status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getStudentName = (app) =>
    app.student?.name ||
    app.student?.fullName ||
    app.personalDetails?.fullName ||
    app.details?.personalDetails?.fullName ||
    "Student";

  const getEmail = (app) =>
    app.student?.email ||
    app.personalDetails?.email ||
    app.details?.personalDetails?.email ||
    "-";

  const getJobTitle = (app) =>
    app.job?.title || app.job?.role || app.jobTitle || "Job";

  const getCompany = (app) =>
    app.job?.company?.name ||
    app.job?.companyName ||
    app.job?.company ||
    "-";

  const getStatusColor = (status) => {
    switch (status) {
      case "Selected":
        return "success";
      case "Shortlisted":
        return "info";
      case "Rejected":
        return "error";
      case "Withdrawn":
        return "default";
      default:
        return "warning";
    }
  };

  const filteredApplications = applications.filter((app) => {
    const value = search.toLowerCase();

    return (
      getStudentName(app).toLowerCase().includes(value) ||
      getEmail(app).toLowerCase().includes(value) ||
      getJobTitle(app).toLowerCase().includes(value) ||
      getCompany(app).toLowerCase().includes(value)
    );
  });

  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={800}>
            Student Applications
          </Typography>
          <Typography color="text.secondary">
            View applications and manage student selection status.
          </Typography>
        </Box>

        <Button variant="outlined" onClick={fetchApplications}>
          Refresh
        </Button>
      </Stack>

      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h5" fontWeight={700}>
            {applications.length}
          </Typography>
          <Typography color="text.secondary">
            Total Applications
          </Typography>
        </CardContent>
      </Card>

      <TextField
        fullWidth
        size="small"
        placeholder="Search student, email, company or job..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box display="flex" justifyContent="center" p={5}>
          <CircularProgress />
        </Box>
      ) : filteredApplications.length === 0 ? (
        <Alert severity="info">No applications found.</Alert>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Student</b></TableCell>
                <TableCell><b>Email</b></TableCell>
                <TableCell><b>Company</b></TableCell>
                <TableCell><b>Job Role</b></TableCell>
                <TableCell><b>Applied Date</b></TableCell>
                <TableCell><b>Status</b></TableCell>
                <TableCell><b>Update Status</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredApplications.map((app) => (
                <TableRow key={app._id} hover>
                  <TableCell>{getStudentName(app)}</TableCell>
                  <TableCell>{getEmail(app)}</TableCell>
                  <TableCell>{getCompany(app)}</TableCell>
                  <TableCell>{getJobTitle(app)}</TableCell>
                  <TableCell>
                    {app.createdAt
                      ? new Date(app.createdAt).toLocaleDateString()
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
                      disabled={updatingId === app._id}
                      onChange={(e) =>
                        updateStatus(app._id, e.target.value)
                      }
                      sx={{ minWidth: 140 }}
                    >
                      {statuses.map((status) => (
                        <MenuItem key={status} value={status}>
                          {status}
                        </MenuItem>
                      ))}
                    </TextField>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}
