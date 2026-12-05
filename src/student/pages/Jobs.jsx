// import React, { useEffect, useState } from "react";
// import API from "../../api/api.js";

// import {
//   Alert,
//   Box,
//   Button,
//   Chip,
//   CircularProgress,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   Divider,
//   Paper,
//   Stack,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Typography,
// } from "@mui/material";

// import BusinessIcon from "@mui/icons-material/Business";
// import LocationOnIcon from "@mui/icons-material/LocationOn";
// import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
// import WorkIcon from "@mui/icons-material/Work";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
// import RefreshIcon from "@mui/icons-material/Refresh";
// import CloseIcon from "@mui/icons-material/Close";

// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// const Jobs = () => {
//   const [jobs, setJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [applying, setApplying] = useState(null);
//   const [error, setError] = useState("");

//   const [selectedJob, setSelectedJob] = useState(null);
//   const [open, setOpen] = useState(false);

//   // Fetch jobs
//   const fetchJobs = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await API.get("/jobs/");

//       setJobs(
//         Array.isArray(response.data)
//           ? response.data
//           : []
//       );

//     } catch (err) {
//       console.error("Jobs API Error:", err);

//       setError(
//         err.response?.data?.message ||
//         "Failed to load jobs."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   // Open job details popup
//   const handleJobClick = (job) => {
//     setSelectedJob(job);
//     setOpen(true);
//   };

//   // Close popup
//   const handleClose = () => {
//     if (applying) return;

//     setOpen(false);
//     setSelectedJob(null);
//   };

//   // Apply for job
//   const handleApply = async (job) => {
//     try {
//       if (!job.eligible) {
//         toast.error("You are not eligible for this job!");
//         return;
//       }

//       if (job.deadlinePassed) {
//         toast.error("Application deadline has passed!");
//         return;
//       }

//       if (job.applicationStatus) {
//         toast.info("You have already applied!");
//         return;
//       }

//       setApplying(job._id);

//       const response = await API.post("/applications/", {
//         jobId: job._id,
//       });

//       console.log("Application submitted:", response.data);

//       // Refresh jobs
//       await fetchJobs();

//       // Close popup
//       setOpen(false);
//       setSelectedJob(null);

//       // Success notification
//       toast.success("Application submitted successfully!", {
//         position: "top-right",
//         autoClose: 3000,
//       });

//     } catch (error) {
//       console.error(
//         "Application Error:",
//         error.response?.data || error
//       );

//       toast.error(
//         error.response?.data?.message ||
//         "Application submission failed!"
//       );

//     } finally {
//       setApplying(null);
//     }
//   };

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
//     <Box sx={{ p: { xs: 1.5, md: 3 }, minHeight: "100vh" }}>

//       {/* Header */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         mb={3}
//         spacing={2}
//       >
//         <Box>
//           <Typography
//             variant="h4"
//             fontWeight="bold"
//             color="#172554"
//           >
//             Available Jobs
//           </Typography>

//           <Typography color="text.secondary" mt={0.5}>
//             Explore companies and apply for eligible placements.
//           </Typography>
//         </Box>

//         <Button
//           variant="outlined"
//           startIcon={<RefreshIcon />}
//           onClick={fetchJobs}
//         >
//           Refresh Jobs
//         </Button>
//       </Stack>

//       {/* Error */}
//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {error}
//         </Alert>
//       )}

//       {/* Jobs Table */}
//       {jobs.length === 0 ? (
//         <Alert severity="info">
//           No open jobs available.
//         </Alert>
//       ) : (
//         <TableContainer
//           component={Paper}
//           elevation={2}
//           sx={{
//             borderRadius: 3,
//             overflowX: "auto",
//           }}
//         >
//           <Table sx={{ minWidth: 850 }}>

//             {/* Table Header */}
//             <TableHead>
//               <TableRow
//                 sx={{
//                   backgroundColor: "#cbd5e1",
//                   "& th": {
//                     fontWeight: "bold",
//                     color: "#172554",
//                     fontSize: "14px",
//                     py: 2.5,
//                     whiteSpace: "nowrap",
//                   },
//                 }}
//               >
//                 <TableCell>Eligibility</TableCell>
//                 <TableCell>Company Name</TableCell>
//                 <TableCell>Job Role</TableCell>
//                 <TableCell>Package</TableCell>
//                 <TableCell>Type of Job</TableCell>
//                 <TableCell align="center">Apply</TableCell>
//               </TableRow>
//             </TableHead>

//             {/* Table Body */}
//             <TableBody>
//               {jobs.map((job) => {
//                 const eligible = job.eligible === true;
//                 const applied = Boolean(job.applicationStatus);
//                 const expired = job.deadlinePassed === true;

//                 return (
//                   <TableRow
//                     key={job._id}
//                     hover
//                     onClick={() => handleJobClick(job)}
//                     sx={{
//                       cursor: "pointer",
//                       transition: "0.2s",
//                       "&:hover": {
//                         backgroundColor: "#eff6ff",
//                       },
//                       "& td": {
//                         py: 2.5,
//                       },
//                     }}
//                   >

//                     {/* Eligibility First */}
//                     <TableCell>
//                       <Chip
//                         label={
//                           eligible ? "Eligible" : "Not Eligible"
//                         }
//                         color={eligible ? "success" : "error"}
//                         size="small"
//                         sx={{ fontWeight: "bold" }}
//                       />
//                     </TableCell>

//                     {/* Company */}
//                     <TableCell>
//                       <Typography fontWeight="bold">
//                         {job.company?.name || "Company Name"}
//                       </Typography>
//                     </TableCell>

//                     {/* Job Role */}
//                     <TableCell>
//                       <Typography color="primary" fontWeight="medium">
//                         {job.title || "Job Role"}
//                       </Typography>
//                     </TableCell>

//                     {/* Package */}
//                     <TableCell>
//                       <Typography fontWeight="medium">
//                         ₹{job.package ?? "N/A"} LPA
//                       </Typography>
//                     </TableCell>

//                     {/* Job Type */}
//                     <TableCell>
//                       <Chip
//                         label={job.jobType || "Full-time"}
//                         variant="outlined"
//                         size="small"
//                       />
//                     </TableCell>

//                     {/* Apply / View Details */}
//                     <TableCell align="center">
//                       <Button
//                         variant="contained"
//                         size="small"
//                         color="primary"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           handleJobClick(job);
//                         }}
//                         sx={{
//                           borderRadius: 2,
//                           textTransform: "none",
//                           px: 2.5,
//                         }}
//                       >
//                         {applied ? "Applied" : "View / Apply"}
//                       </Button>
//                     </TableCell>

//                   </TableRow>
//                 );
//               })}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}

//       {/* JOB DETAILS POPUP */}
//       <Dialog
//         open={open}
//         onClose={handleClose}
//         fullWidth
//         maxWidth="md"
//         PaperProps={{
//           sx: {
//             borderRadius: 3,
//           },
//         }}
//       >
//         {selectedJob && (
//           <>
//             {/* Popup Header */}
//             <DialogTitle
//               sx={{
//                 backgroundColor: "#172554",
//                 color: "white",
//                 py: 2.5,
//               }}
//             >
//               <Stack
//                 direction="row"
//                 justifyContent="space-between"
//                 alignItems="center"
//               >
//                 <Box>
//                   <Typography variant="h5" fontWeight="bold">
//                     Job Details
//                   </Typography>

//                   <Typography variant="body2" sx={{ opacity: 0.8 }}>
//                     Complete job information
//                   </Typography>
//                 </Box>

//                 <Button
//                   onClick={handleClose}
//                   disabled={Boolean(applying)}
//                   sx={{ color: "white", minWidth: "auto" }}
//                 >
//                   <CloseIcon />
//                 </Button>
//               </Stack>
//             </DialogTitle>

//             {/* Popup Content */}
//             <DialogContent sx={{ p: 3 }}>

//               {/* Company Details */}
//               <Box mt={1} mb={3}>
//                 <Stack
//                   direction="row"
//                   justifyContent="space-between"
//                   alignItems="flex-start"
//                   spacing={2}
//                 >
//                   <Box>
//                     <Typography variant="h5" fontWeight="bold">
//                       {selectedJob.title}
//                     </Typography>

//                     <Typography
//                       color="primary"
//                       fontWeight="bold"
//                       mt={1}
//                     >
//                       {selectedJob.company?.name || "Company Name"}
//                     </Typography>
//                   </Box>

//                   <Chip
//                     label={
//                       selectedJob.eligible
//                         ? "Eligible"
//                         : "Not Eligible"
//                     }
//                     color={
//                       selectedJob.eligible
//                         ? "success"
//                         : "error"
//                     }
//                   />
//                 </Stack>
//               </Box>

//               <Divider sx={{ mb: 3 }} />

//               {/* Job Overview */}
//               <Typography variant="h6" fontWeight="bold" mb={2}>
//                 Job Overview
//               </Typography>

//               <Stack spacing={2}>

//                 <Stack direction="row" spacing={2} alignItems="center">
//                   <BusinessIcon color="primary" />
//                   <Box>
//                     <Typography variant="caption" color="text.secondary">
//                       Industry
//                     </Typography>
//                     <Typography>
//                       {selectedJob.company?.industry || "Industry N/A"}
//                     </Typography>
//                   </Box>
//                 </Stack>

//                 <Stack direction="row" spacing={2} alignItems="center">
//                   <LocationOnIcon color="primary" />
//                   <Box>
//                     <Typography variant="caption" color="text.secondary">
//                       Location
//                     </Typography>
//                     <Typography>
//                       {selectedJob.location || "Location N/A"}
//                     </Typography>
//                   </Box>
//                 </Stack>

//                 <Stack direction="row" spacing={2} alignItems="center">
//                   <CurrencyRupeeIcon color="primary" />
//                   <Box>
//                     <Typography variant="caption" color="text.secondary">
//                       Package
//                     </Typography>
//                     <Typography>
//                       {selectedJob.package ?? "N/A"} LPA
//                     </Typography>
//                   </Box>
//                 </Stack>

//                 <Stack direction="row" spacing={2} alignItems="center">
//                   <WorkIcon color="primary" />
//                   <Box>
//                     <Typography variant="caption" color="text.secondary">
//                       Job Type
//                     </Typography>
//                     <Typography>
//                       {selectedJob.jobType || "Full-time"}
//                     </Typography>
//                   </Box>
//                 </Stack>

//                 <Stack direction="row" spacing={2} alignItems="center">
//                   <CalendarMonthIcon color="primary" />
//                   <Box>
//                     <Typography variant="caption" color="text.secondary">
//                       Application Deadline
//                     </Typography>
//                     <Typography>
//                       {selectedJob.deadline
//                         ? new Date(selectedJob.deadline).toLocaleDateString()
//                         : "N/A"}
//                     </Typography>
//                   </Box>
//                 </Stack>

//               </Stack>

//               <Divider sx={{ my: 3 }} />

//               {/* Eligibility Criteria */}
//               <Typography variant="h6" fontWeight="bold" mb={2}>
//                 Eligibility Criteria
//               </Typography>

//               <Paper
//                 variant="outlined"
//                 sx={{
//                   p: 2,
//                   borderRadius: 2,
//                   backgroundColor: "#f8fafc",
//                 }}
//               >
//                 <Stack spacing={1.5}>
//                   <Typography>
//                     Minimum CGPA:{" "}
//                     <b>
//                       {selectedJob.eligibility?.minCgpa ?? "N/A"}
//                     </b>
//                   </Typography>

//                   <Typography>
//                     Minimum Percentage:{" "}
//                     <b>
//                       {selectedJob.eligibility?.minPercentage ?? "N/A"}%
//                     </b>
//                   </Typography>

//                   <Typography>
//                     Maximum Backlogs:{" "}
//                     <b>
//                       {selectedJob.eligibility?.maxBacklogs ?? "N/A"}
//                     </b>
//                   </Typography>
//                 </Stack>
//               </Paper>

//               {/* Not Eligible Reasons */}
//               {!selectedJob.eligible && (
//                 <Alert
//                   severity="error"
//                   sx={{ mt: 3 }}
//                 >
//                   <Typography fontWeight="bold" mb={1}>
//                     Why are you not eligible?
//                   </Typography>

//                   {selectedJob.reasons?.length > 0 ? (
//                     selectedJob.reasons.map((reason, index) => (
//                       <Typography key={index} variant="body2">
//                         • {reason}
//                       </Typography>
//                     ))
//                   ) : (
//                     <Typography variant="body2">
//                       Please complete or update your student profile
//                       to check eligibility.
//                     </Typography>
//                   )}
//                 </Alert>
//               )}

//               {/* Deadline Warning */}
//               {selectedJob.deadlinePassed && (
//                 <Alert severity="error" sx={{ mt: 2 }}>
//                   Application deadline has passed.
//                 </Alert>
//               )}

//               {/* Already Applied */}
//               {selectedJob.applicationStatus && (
//                 <Alert severity="info" sx={{ mt: 2 }}>
//                   You have already applied for this job.
//                 </Alert>
//               )}

//             </DialogContent>

//             {/* Popup Footer */}
//             <DialogActions
//               sx={{
//                 px: 3,
//                 pb: 3,
//                 justifyContent: "space-between",
//               }}
//             >
//               <Button
//                 variant="outlined"
//                 onClick={handleClose}
//                 disabled={Boolean(applying)}
//               >
//                 Close
//               </Button>

//               <Button
//                 variant="contained"
//                 size="large"
//                 disabled={
//                   !selectedJob.eligible ||
//                   selectedJob.deadlinePassed ||
//                   selectedJob.applicationStatus ||
//                   applying === selectedJob._id
//                 }
//                 onClick={() => handleApply(selectedJob)}
//                 sx={{
//                   px: 4,
//                   borderRadius: 2,
//                 }}
//               >
//                 {applying === selectedJob._id
//                   ? "Applying..."
//                   : selectedJob.applicationStatus
//                   ? "Already Applied"
//                   : selectedJob.deadlinePassed
//                   ? "Deadline Passed"
//                   : selectedJob.eligible
//                   ? "Apply Now"
//                   : "Not Eligible"}
//               </Button>
//             </DialogActions>
//           </>
//         )}
//       </Dialog>

//       {/* React Toastify */}
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         newestOnTop
//         closeOnClick
//         pauseOnHover
//         theme="colored"
//       />

//     </Box>
//   );
// };

// export default Jobs;

import React, { useCallback, useEffect, useState } from "react";
import API from "../../api/api.js";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import WorkIcon from "@mui/icons-material/Work";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloseIcon from "@mui/icons-material/Close";
import SchoolIcon from "@mui/icons-material/School";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);
  const [error, setError] = useState("");

  const [selectedJob, setSelectedJob] = useState(null);
  const [open, setOpen] = useState(false);

  // =====================================
  // FETCH ALL JOBS
  // =====================================

  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/jobs/");

      setJobs(
        Array.isArray(response.data)
          ? response.data
          : []
      );

    } catch (err) {
      console.error("Jobs API Error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to load jobs."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  // =====================================
  // GET ELIGIBILITY REASONS
  // =====================================

  const getReasons = (job) => {
    if (!job) return [];

    if (Array.isArray(job.reasons) && job.reasons.length > 0) {
      return job.reasons;
    }

    if (typeof job.reasons === "string" && job.reasons.trim()) {
      return [job.reasons];
    }

    if (job.eligible === false) {
      return [
        "Your academic details do not satisfy the job eligibility criteria. Please check and update your student profile."
      ];
    }

    return [];
  };

  // =====================================
  // OPEN JOB DETAILS
  // =====================================

  const handleJobClick = (job) => {
    setSelectedJob(job);
    setOpen(true);
  };

  // =====================================
  // CLOSE DIALOG
  // =====================================

  const handleClose = () => {
    if (applying) return;

    setOpen(false);
    setSelectedJob(null);
  };

  // =====================================
  // APPLY FOR JOB
  // =====================================

  const handleApply = async (job) => {
    if (!job) return;

    if (job.eligible !== true) {
      toast.error("You are not eligible for this job!");
      return;
    }

    if (job.deadlinePassed || job.isExpired) {
      toast.error("Application deadline has passed!");
      return;
    }

    if (job.applicationStatus) {
      toast.info("You have already applied!");
      return;
    }

    try {
      setApplying(job._id);

      const response = await API.post("/applications/", {
        jobId: job._id,
      });

      toast.success(
        response.data?.message ||
        "Application submitted successfully!"
      );

      setOpen(false);
      setSelectedJob(null);

      await fetchJobs();

    } catch (err) {
      console.error(
        "Application Error:",
        err.response?.data || err
      );

      toast.error(
        err.response?.data?.message ||
        "Application submission failed!"
      );

    } finally {
      setApplying(null);
    }
  };

  // =====================================
  // LOADING
  // =====================================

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

  // =====================================
  // MAIN UI
  // =====================================

  return (
    <Box sx={{ p: { xs: 1.5, md: 3 }, minHeight: "100vh" }}>

      {/* HEADER */}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        mb={3}
        spacing={2}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight="bold"
            color="#172554"
          >
            Available Jobs
          </Typography>

          <Typography color="text.secondary" mt={0.5}>
            Explore companies and apply for eligible placements.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchJobs}
          disabled={Boolean(applying)}
        >
          Refresh Jobs
        </Button>
      </Stack>

      {/* ERROR */}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* JOBS TABLE */}

      {jobs.length === 0 ? (
        <Alert severity="info">
          No jobs available currently.
        </Alert>
      ) : (
        <TableContainer
          component={Paper}
          elevation={2}
          sx={{
            borderRadius: 3,
            overflowX: "auto",
          }}
        >
          <Table sx={{ minWidth: 850 }}>

            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#cbd5e1",
                  "& th": {
                    fontWeight: "bold",
                    color: "#172554",
                    fontSize: "14px",
                    py: 2.5,
                    whiteSpace: "nowrap",
                  },
                }}
              >
                <TableCell>Eligibility</TableCell>
                <TableCell>Company Name</TableCell>
                <TableCell>Job Role</TableCell>
                <TableCell>Package</TableCell>
                <TableCell>Type of Job</TableCell>
                <TableCell align="center">Apply</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {jobs.map((job) => {
                const eligible = job.eligible === true;
                const applied = Boolean(job.applicationStatus);

                const expired =
                  job.deadlinePassed === true ||
                  job.isExpired === true;

                return (
                  <TableRow
                    key={job._id}
                    hover
                    onClick={() => handleJobClick(job)}
                    sx={{
                      cursor: "pointer",
                      "&:hover": {
                        backgroundColor: "#eff6ff",
                      },
                      "& td": {
                        py: 2.5,
                      },
                    }}
                  >

                    {/* ELIGIBILITY */}

                    <TableCell>
                      <Chip
                        icon={
                          eligible
                            ? <CheckCircleIcon />
                            : <CancelIcon />
                        }
                        label={
                          eligible
                            ? "Eligible"
                            : "Not Eligible"
                        }
                        color={eligible ? "success" : "error"}
                        size="small"
                        sx={{ fontWeight: "bold" }}
                      />
                    </TableCell>

                    {/* COMPANY */}

                    <TableCell>
                      <Typography fontWeight="bold">
                        {job.company?.name || "Company Name"}
                      </Typography>
                    </TableCell>

                    {/* JOB ROLE */}

                    <TableCell>
                      <Typography
                        color="primary"
                        fontWeight="medium"
                      >
                        {job.title || "Job Role"}
                      </Typography>
                    </TableCell>

                    {/* PACKAGE */}

                    <TableCell>
                      <Typography fontWeight="medium">
                        ₹{job.package ?? "N/A"} LPA
                      </Typography>
                    </TableCell>

                    {/* JOB TYPE */}

                    <TableCell>
                      <Chip
                        label={job.jobType || "Full-time"}
                        variant="outlined"
                        size="small"
                      />
                    </TableCell>

                    {/* VIEW DETAILS */}

                    <TableCell align="center">
                      <Button
                        variant="contained"
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleJobClick(job);
                        }}
                        sx={{
                          borderRadius: 2,
                          textTransform: "none",
                          px: 2.5,
                        }}
                      >
                        {applied ? "Applied" : "View / Apply"}
                      </Button>
                    </TableCell>

                  </TableRow>
                );
              })}
            </TableBody>

          </Table>
        </TableContainer>
      )}

      {/* =====================================
          JOB DETAILS DIALOG
      ===================================== */}

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: 3,
          },
        }}
      >

        {selectedJob && (
          <>

            {/* DIALOG HEADER */}

            <DialogTitle
              sx={{
                backgroundColor: "#172554",
                color: "white",
                py: 2.5,
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    Job Details
                  </Typography>

                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Complete job information
                  </Typography>
                </Box>

                <Button
                  onClick={handleClose}
                  disabled={Boolean(applying)}
                  sx={{ color: "white", minWidth: "auto" }}
                >
                  <CloseIcon />
                </Button>
              </Stack>
            </DialogTitle>

            {/* DIALOG CONTENT */}

            <DialogContent sx={{ p: 3 }}>

              {/* COMPANY AND ROLE */}

              <Box mt={1} mb={3}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={2}
                >
                  <Box>
                    <Typography variant="h5" fontWeight="bold">
                      {selectedJob.title}
                    </Typography>

                    <Typography
                      color="primary"
                      fontWeight="bold"
                      mt={1}
                    >
                      {selectedJob.company?.name || "Company Name"}
                    </Typography>
                  </Box>

                  <Chip
                    label={
                      selectedJob.eligible === true
                        ? "Eligible"
                        : "Not Eligible"
                    }
                    color={
                      selectedJob.eligible === true
                        ? "success"
                        : "error"
                    }
                  />
                </Stack>
              </Box>

              <Divider sx={{ mb: 3 }} />

              {/* JOB OVERVIEW */}

              <Typography variant="h6" fontWeight="bold" mb={2}>
                Job Overview
              </Typography>

              <Stack spacing={2}>

                <Stack direction="row" spacing={2} alignItems="center">
                  <BusinessIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Industry
                    </Typography>
                    <Typography>
                      {selectedJob.company?.industry || "Industry N/A"}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <LocationOnIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Location
                    </Typography>
                    <Typography>
                      {selectedJob.location || "Location N/A"}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <CurrencyRupeeIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Package
                    </Typography>
                    <Typography>
                      {selectedJob.package ?? "N/A"} LPA
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <WorkIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Job Type
                    </Typography>
                    <Typography>
                      {selectedJob.jobType || "Full-time"}
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <CalendarMonthIcon color="primary" />
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Application Deadline
                    </Typography>
                    <Typography>
                      {selectedJob.deadline
                        ? new Date(selectedJob.deadline).toLocaleDateString("en-IN")
                        : "N/A"}
                    </Typography>
                  </Box>
                </Stack>

              </Stack>

              <Divider sx={{ my: 3 }} />

              {/* ELIGIBILITY CRITERIA */}

              <Typography variant="h6" fontWeight="bold" mb={2}>
                <SchoolIcon
                  color="primary"
                  sx={{ verticalAlign: "middle", mr: 1 }}
                />
                Eligibility Criteria
              </Typography>

              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "#f8fafc",
                }}
              >
                <Stack spacing={1.5}>

                  <Typography>
                    Minimum CGPA:{" "}
                    <b>
                      {selectedJob.eligibility?.minCgpa ?? "Not specified"}
                    </b>
                  </Typography>

                  <Typography>
                    Minimum Percentage:{" "}
                    <b>
                      {selectedJob.eligibility?.minPercentage != null
                        ? `${selectedJob.eligibility.minPercentage}%`
                        : "Not specified"}
                    </b>
                  </Typography>

                  <Typography>
                    Maximum Backlogs:{" "}
                    <b>
                      {selectedJob.eligibility?.maxBacklogs ?? "Not specified"}
                    </b>
                  </Typography>

                  <Typography>
                    Required Degrees:{" "}
                    <b>
                      {selectedJob.eligibility?.degrees?.length
                        ? selectedJob.eligibility.degrees.join(", ")
                        : "All degrees"}
                    </b>
                  </Typography>

                  <Typography>
                    Required Branches:{" "}
                    <b>
                      {selectedJob.eligibility?.branches?.length
                        ? selectedJob.eligibility.branches.join(", ")
                        : "All branches"}
                    </b>
                  </Typography>

                  <Typography>
                    Passing Year:{" "}
                    <b>
                      {selectedJob.eligibility?.passingYear || "All batches"}
                    </b>
                  </Typography>

                </Stack>
              </Paper>

              {/* WHY NOT ELIGIBLE */}

              {selectedJob.eligible !== true && (
                <Alert
                  severity="error"
                  sx={{ mt: 3, borderRadius: 2 }}
                >

                  <Typography fontWeight="bold" mb={1}>
                    Why are you not eligible?
                  </Typography>

                  <Stack spacing={1}>
                    {getReasons(selectedJob).map((reason, index) => (
                      <Typography
                        key={index}
                        variant="body2"
                        sx={{ lineHeight: 1.7 }}
                      >
                        • {reason}
                      </Typography>
                    ))}
                  </Stack>

                  <Typography
                    variant="body2"
                    mt={2}
                    fontWeight="medium"
                  >
                    Please update your student academic profile
                    if any details are incorrect.
                  </Typography>

                </Alert>
              )}

              {/* ELIGIBLE MESSAGE */}

              {selectedJob.eligible === true && (
                <Alert severity="success" sx={{ mt: 3 }}>
                  Congratulations! Your academic details satisfy
                  this job's eligibility criteria.
                </Alert>
              )}

              {/* DEADLINE WARNING */}

              {(selectedJob.deadlinePassed || selectedJob.isExpired) && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  Application deadline has passed. You cannot apply.
                </Alert>
              )}

              {/* ALREADY APPLIED */}

              {selectedJob.applicationStatus && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  You have already applied for this job.

                  <Typography variant="body2" mt={0.5}>
                    Application Status:{" "}
                    <b>{selectedJob.applicationStatus}</b>
                  </Typography>
                </Alert>
              )}

            </DialogContent>

            {/* DIALOG FOOTER */}

            <DialogActions
              sx={{
                px: 3,
                pb: 3,
                justifyContent: "space-between",
              }}
            >

              <Button
                variant="outlined"
                onClick={handleClose}
                disabled={Boolean(applying)}
              >
                Close
              </Button>

              <Button
                variant="contained"
                size="large"
                disabled={
                  selectedJob.eligible !== true ||
                  selectedJob.deadlinePassed ||
                  selectedJob.isExpired ||
                  Boolean(selectedJob.applicationStatus) ||
                  applying === selectedJob._id
                }
                onClick={() => handleApply(selectedJob)}
                sx={{
                  px: 4,
                  borderRadius: 2,
                }}
              >
                {applying === selectedJob._id
                  ? "Applying..."
                  : selectedJob.applicationStatus
                  ? "Already Applied"
                  : selectedJob.deadlinePassed || selectedJob.isExpired
                  ? "Deadline Passed"
                  : selectedJob.eligible
                  ? "Apply Now"
                  : "Not Eligible"}
              </Button>

            </DialogActions>

          </>
        )}

      </Dialog>

      {/* TOAST NOTIFICATIONS */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

    </Box>
  );
};

export default Jobs;
