

// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

// import API from "../../api/axios";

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
//   MenuItem,
//   Paper,
//   Snackbar,
//   Stack,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Typography,
// } from "@mui/material";

// // Application status options
// const statusOptions = [
//   "Applied",
//   "Under Review",
//   "Shortlisted",
//   "Interview Scheduled",
//   "Selected",
//   "Rejected",
//   "Withdrawn",
// ];

// const initialInterview = {
//   roundNumber: 1,
//   roundName: "",
//   date: "",
//   time: "",
//   mode: "Online",
//   venue: "",
// };

// const initialResult = {
//   status: "Selected",
//   package: "",
//   remarks: "",
// };

// export default function ApplicationManagement() {
//   const [applications, setApplications] = useState([]);
//   const [jobs, setJobs] = useState([]);
//   const [interviews, setInterviews] = useState([]);
//   const [results, setResults] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [updatingId, setUpdatingId] = useState(null);

//   // Filters
//   const [jobFilter, setJobFilter] = useState("all");
//   const [statusFilter, setStatusFilter] = useState("all");

//   // Interview dialog
//   const [openInterviewDialog, setOpenInterviewDialog] =
//     useState(false);

//   const [selectedApplication, setSelectedApplication] =
//     useState(null);

//   const [interview, setInterview] = useState(initialInterview);
//   const [scheduling, setScheduling] = useState(false);

//   // Result dialog
//   const [openResultDialog, setOpenResultDialog] =
//     useState(false);

//   const [resultApplication, setResultApplication] =
//     useState(null);

//   const [resultForm, setResultForm] = useState(initialResult);
//   const [declaringResult, setDeclaringResult] = useState(false);

//   // Snackbar
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });

//   const showMessage = (message, severity = "success") => {
//     setSnackbar({
//       open: true,
//       message,
//       severity,
//     });
//   };

//   const closeSnackbar = () => {
//     setSnackbar((prev) => ({
//       ...prev,
//       open: false,
//     }));
//   };

//   // ----------------------------------
//   // HELPER FUNCTIONS
//   // ----------------------------------

//   const getStudentName = (app) =>
//     app?.student?.name ||
//     app?.student?.fullName ||
//     app?.personalDetails?.fullName ||
//     app?.details?.personalDetails?.fullName ||
//     "Student";

//   const getRollNo = (app) =>
//     app?.student?.rollNo ||
//     app?.student?.rollNumber ||
//     app?.student?.registrationNumber ||
//     "-";

//   const getDepartment = (app) =>
//     app?.student?.department ||
//     app?.student?.course ||
//     app?.student?.qualification ||
//     app?.details?.department ||
//     app?.details?.qualification ||
//     "-";

//   const getCgpa = (app) => {
//     const value =
//       app?.student?.cgpa ??
//       app?.student?.CGPA ??
//       app?.student?.academicDetails?.cgpa ??
//       app?.student?.profile?.cgpa ??
//       app?.details?.cgpa ??
//       app?.details?.academicDetails?.cgpa;

//     return value !== undefined && value !== null && value !== ""
//       ? value
//       : "-";
//   };

//   const getBacklogs = (app) => {
//     const value =
//       app?.student?.backlogs ??
//       app?.student?.activeBacklogs ??
//       app?.student?.academicDetails?.backlogs ??
//       app?.student?.profile?.backlogs ??
//       app?.details?.backlogs ??
//       0;

//     return value;
//   };

//   const getJobId = (app) =>
//     app?.job?._id ||
//     app?.job?.id ||
//     app?.jobId?._id ||
//     app?.jobId ||
//     "";

//   const getJobTitle = (app) =>
//     app?.job?.title ||
//     app?.job?.role ||
//     app?.jobTitle ||
//     "Job";

//   const getCompany = (app) => {
//     const company =
//       app?.job?.company?.name ||
//       app?.job?.companyName ||
//       app?.job?.company;

//     return typeof company === "string"
//       ? company
//       : company?.name || "-";
//   };

//   const getResume = (app) => {
//     const resume =
//       app?.student?.resume ||
//       app?.student?.resumeUrl ||
//       app?.student?.profile?.resume ||
//       app?.resume ||
//       app?.resumeUrl ||
//       app?.details?.resume;

//     if (typeof resume === "string") return resume;

//     return (
//       resume?.url ||
//       resume?.fileUrl ||
//       resume?.path ||
//       ""
//     );
//   };

//   const getApplicationDate = (app) => {
//     const date = app?.createdAt || app?.appliedAt;

//     return date
//       ? new Date(date).toLocaleDateString("en-IN", {
//           day: "2-digit",
//           month: "short",
//           year: "numeric",
//         })
//       : "-";
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Selected":
//         return "success";

//       case "Rejected":
//         return "error";

//       case "Shortlisted":
//         return "info";

//       case "Interview Scheduled":
//         return "secondary";

//       case "Withdrawn":
//         return "default";

//       case "Applied":
//         return "primary";

//       default:
//         return "warning";
//     }
//   };

//   const getInterviewApplicationId = (item) =>
//     item?.application?._id ||
//     item?.application ||
//     item?.applicationId?._id ||
//     item?.applicationId;

//   const getResultApplicationId = (item) =>
//     item?.application?._id ||
//     item?.application ||
//     item?.applicationId?._id ||
//     item?.applicationId;

//   const getApplicationInterviews = (applicationId) =>
//     interviews
//       .filter(
//         (item) =>
//           String(getInterviewApplicationId(item)) ===
//           String(applicationId)
//       )
//       .sort(
//         (a, b) =>
//           Number(a.roundNumber || 0) -
//           Number(b.roundNumber || 0)
//       );

//   // ----------------------------------
//   // FETCH APPLICATIONS
//   // ----------------------------------

//   const fetchApplications = useCallback(async () => {
//     const response = await API.get("/applications/");

//     const data = response.data;

//     const list = Array.isArray(data)
//       ? data
//       : data?.applications || data?.data || [];

//     setApplications(list);
//   }, []);

//   // ----------------------------------
//   // FETCH JOBS FROM JOB API
//   // ----------------------------------

//   const fetchJobs = useCallback(async () => {
//     const response = await API.get("/jobs/");

//     const data = response.data;

//     const list = Array.isArray(data)
//       ? data
//       : data?.jobs || data?.data || [];

//     setJobs(list);
//   }, []);

//   // ----------------------------------
//   // FETCH INTERVIEWS
//   // ----------------------------------

//   const fetchInterviews = useCallback(async () => {
//     const response = await API.get("/interviews");

//     const data = response.data;

//     const list = Array.isArray(data)
//       ? data
//       : data?.interviews || data?.data || [];

//     setInterviews(list);
//   }, []);

//   // ----------------------------------
//   // FETCH RESULTS
//   // ----------------------------------

//   const fetchResults = useCallback(async () => {
//     const response = await API.get("/results");

//     const data = response.data;

//     const list = Array.isArray(data)
//       ? data
//       : data?.results || data?.data || [];

//     setResults(list);
//   }, []);

//   // ----------------------------------
//   // LOAD ALL DATA
//   // ----------------------------------

//   const loadData = useCallback(async () => {
//     setLoading(true);

//     const requests = await Promise.allSettled([
//       fetchApplications(),
//       fetchJobs(),
//       fetchInterviews(),
//       fetchResults(),
//     ]);

//     requests.forEach((request, index) => {
//       if (request.status === "rejected") {
//         console.error(
//           `Data loading error ${index}:`,
//           request.reason?.response?.data || request.reason
//         );
//       }
//     });

//     if (requests[0].status === "rejected") {
//       showMessage(
//         requests[0].reason?.response?.data?.message ||
//           "Unable to load applications.",
//         "error"
//       );
//     }

//     if (requests[1].status === "rejected") {
//       showMessage(
//         "Unable to load jobs. Check your Jobs API.",
//         "error"
//       );
//     }

//     setLoading(false);
//   }, [
//     fetchApplications,
//     fetchJobs,
//     fetchInterviews,
//     fetchResults,
//   ]);

//   useEffect(() => {
//     loadData();
//   }, [loadData]);

//   // ----------------------------------
//   // JOB FILTER OPTIONS
//   // ----------------------------------

//   const jobOptions = useMemo(() => {
//     const uniqueJobs = new Map();

//     jobs.forEach((job) => {
//       const id = job?._id || job?.id;

//       if (id) {
//         uniqueJobs.set(String(id), {
//           id: String(id),
//           title: job.title || job.role || "Job",
//           company:
//             typeof job.company === "string"
//               ? job.company
//               : job.company?.name || job.companyName || "",
//         });
//       }
//     });

//     // Include jobs found in applications if an API job
//     // is no longer available.
//     applications.forEach((app) => {
//       const id = getJobId(app);

//       if (id && !uniqueJobs.has(String(id))) {
//         uniqueJobs.set(String(id), {
//           id: String(id),
//           title: getJobTitle(app),
//           company: getCompany(app),
//         });
//       }
//     });

//     return Array.from(uniqueJobs.values());
//   }, [jobs, applications]);

//   // ----------------------------------
//   // STATUS FILTER OPTIONS
//   // ----------------------------------

//   const availableStatuses = useMemo(() => {
//     return [
//       ...new Set([
//         ...statusOptions,
//         ...applications.map((app) => app.status).filter(Boolean),
//       ]),
//     ];
//   }, [applications]);

//   // ----------------------------------
//   // APPLY FILTERS
//   // ----------------------------------

//   const filteredApplications = useMemo(() => {
//     return applications.filter((app) => {
//       const matchesJob =
//         jobFilter === "all" ||
//         String(getJobId(app)) === String(jobFilter);

//       const matchesStatus =
//         statusFilter === "all" ||
//         (app.status || "Applied") === statusFilter;

//       return matchesJob && matchesStatus;
//     });
//   }, [applications, jobFilter, statusFilter]);

//   // ----------------------------------
//   // UPDATE APPLICATION STATUS
//   // ----------------------------------

//   const updateStatus = async (applicationId, status) => {
//     if (["Selected", "Rejected"].includes(status)) {
//       showMessage(
//         "Please declare final results using the Result action.",
//         "warning"
//       );
//       return;
//     }

//     try {
//       setUpdatingId(applicationId);

//       await API.patch(
//         `/applications/${applicationId}/status`,
//         { status }
//       );

//       setApplications((prev) =>
//         prev.map((app) =>
//           String(app._id) === String(applicationId)
//             ? { ...app, status }
//             : app
//         )
//       );

//       showMessage("Application status updated successfully.");
//     } catch (err) {
//       showMessage(
//         err.response?.data?.message ||
//           "Unable to update application status.",
//         "error"
//       );
//     } finally {
//       setUpdatingId(null);
//     }
//   };

//   // ----------------------------------
//   // INTERVIEW MANAGEMENT
//   // ----------------------------------

//   const handleOpenInterviewDialog = (application) => {
//     const rounds = getApplicationInterviews(application._id);

//     const nextRound =
//       rounds.length > 0
//         ? Math.max(
//             ...rounds.map(
//               (item) => Number(item.roundNumber) || 0
//             )
//           ) + 1
//         : 1;

//     setSelectedApplication(application);

//     setInterview({
//       ...initialInterview,
//       roundNumber: nextRound,
//     });

//     setOpenInterviewDialog(true);
//   };

//   const handleScheduleInterview = async () => {
//     if (!selectedApplication) return;

//     if (
//       !interview.roundName.trim() ||
//       !interview.date ||
//       !interview.time
//     ) {
//       showMessage(
//         "Please fill all required interview details.",
//         "error"
//       );
//       return;
//     }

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

//       await API.post("/interviews", payload);

//       showMessage("Interview scheduled successfully.");

//       setOpenInterviewDialog(false);
//       setSelectedApplication(null);
//       setInterview(initialInterview);

//       await Promise.all([
//         fetchApplications(),
//         fetchInterviews(),
//       ]);
//     } catch (err) {
//       showMessage(
//         err.response?.data?.message ||
//           "Unable to schedule interview.",
//         "error"
//       );
//     } finally {
//       setScheduling(false);
//     }
//   };

//   // ----------------------------------
//   // RESULT MANAGEMENT
//   // ----------------------------------

//   const canSelectApplication = (app) =>
//     [
//       "Shortlisted",
//       "Interview Scheduled",
//       "Selected",
//     ].includes(app?.status);

//   const handleOpenResultDialog = (application) => {
//     if (application.status === "Withdrawn") {
//       showMessage(
//         "Cannot declare a result for a withdrawn application.",
//         "warning"
//       );
//       return;
//     }

//     const existingResult = results.find(
//       (item) =>
//         String(getResultApplicationId(item)) ===
//         String(application._id)
//     );

//     setResultApplication(application);

//     setResultForm({
//       status:
//         existingResult?.status ||
//         (canSelectApplication(application)
//           ? "Selected"
//           : "Rejected"),
//       package:
//         existingResult?.package ??
//         application.job?.package ??
//         "",
//       remarks: existingResult?.remarks || "",
//     });

//     setOpenResultDialog(true);
//   };

//   const handleDeclareResult = async () => {
//     if (!resultApplication) return;

//     if (
//       resultForm.status === "Selected" &&
//       !canSelectApplication(resultApplication)
//     ) {
//       showMessage(
//         "Only shortlisted or interviewed candidates can be selected.",
//         "error"
//       );
//       return;
//     }

//     if (
//       resultForm.status === "Selected" &&
//       (
//         resultForm.package === "" ||
//         !Number.isFinite(Number(resultForm.package)) ||
//         Number(resultForm.package) < 0
//       )
//     ) {
//       showMessage("Please enter a valid package.", "error");
//       return;
//     }

//     try {
//       setDeclaringResult(true);

//       const payload = {
//         applicationId: resultApplication._id,
//         status: resultForm.status,
//         remarks: resultForm.remarks.trim(),
//       };

//       if (
//         resultForm.status === "Selected" &&
//         resultForm.package !== ""
//       ) {
//         payload.package = Number(resultForm.package);
//       }

//       await API.post("/results", payload);

//       showMessage(
//         `Result declared successfully: ${resultForm.status}`
//       );

//       setOpenResultDialog(false);
//       setResultApplication(null);
//       setResultForm(initialResult);

//       await Promise.all([
//         fetchApplications(),
//         fetchResults(),
//       ]);
//     } catch (err) {
//       showMessage(
//         err.response?.data?.message ||
//           "Unable to declare placement result.",
//         "error"
//       );
//     } finally {
//       setDeclaringResult(false);
//     }
//   };

//   // ----------------------------------
//   // LOADING
//   // ----------------------------------

//   if (loading) {
//     return (
//       <Box
//         minHeight="60vh"
//         display="flex"
//         alignItems="center"
//         justifyContent="center"
//       >
//         <CircularProgress />
//       </Box>
//     );
//   }

//   // ----------------------------------
//   // MAIN UI
//   // ----------------------------------

//   return (
//     <Box
//       sx={{
//         p: { xs: 1.5, md: 3 },
//         backgroundColor: "#f8fafc",
//         minHeight: "100vh",
//       }}
//     >
//       {/* PAGE HEADING */}

//       <Typography
//         variant="h4"
//         fontWeight={800}
//         sx={{
//           color: "#172033",
//           mb: 3,
//           fontSize: { xs: 24, md: 30 },
//         }}
//       >
//         Applications
//       </Typography>

//       {/* FILTER SECTION */}

//       <Paper
//         elevation={0}
//         sx={{
//           p: 2,
//           mb: 3,
//           borderRadius: 2,
//           border: "1px solid #e5e7eb",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Stack
//           direction={{ xs: "column", sm: "row" }}
//           spacing={2}
//         >
//           <TextField
//             select
//             fullWidth
//             size="small"
//             label="Job"
//             value={jobFilter}
//             onChange={(e) => setJobFilter(e.target.value)}
//             sx={{
//               flex: 1,
//               "& .MuiOutlinedInput-root": {
//                 borderRadius: 2,
//               },
//             }}
//           >
//             <MenuItem value="all">All jobs</MenuItem>

//             {jobOptions.map((job) => (
//               <MenuItem key={job.id} value={job.id}>
//                 {job.company
//                   ? `${job.company} - ${job.title}`
//                   : job.title}
//               </MenuItem>
//             ))}
//           </TextField>

//           <TextField
//             select
//             fullWidth
//             size="small"
//             label="Status"
//             value={statusFilter}
//             onChange={(e) => setStatusFilter(e.target.value)}
//             sx={{
//               flex: 1,
//               "& .MuiOutlinedInput-root": {
//                 borderRadius: 2,
//               },
//             }}
//           >
//             <MenuItem value="all">All statuses</MenuItem>

//             {availableStatuses.map((status) => (
//               <MenuItem key={status} value={status}>
//                 {status}
//               </MenuItem>
//             ))}
//           </TextField>

//           <Button
//             variant="outlined"
//             onClick={() => {
//               setJobFilter("all");
//               setStatusFilter("all");
//             }}
//             sx={{
//               minWidth: 110,
//               borderRadius: 2,
//               textTransform: "none",
//               fontWeight: 600,
//             }}
//           >
//             Clear Filters
//           </Button>
//         </Stack>
//       </Paper>

//       {/* APPLICATION TABLE */}

//       <TableContainer
//         component={Paper}
//         elevation={0}
//         sx={{
//           borderRadius: 2,
//           border: "1px solid #e5e7eb",
//           overflowX: "auto",
//           backgroundColor: "#fff",
//         }}
//       >
//         <Table
//           sx={{
//             minWidth: 1250,
//             "& .MuiTableCell-root": {
//               borderBottom: "1px solid #edf0f4",
//               py: 2,
//               px: 2,
//               fontSize: 13,
//             },
//           }}
//         >
//           <TableHead>
//             <TableRow
//               sx={{
//                 backgroundColor: "#f8fafc",
//                 "& .MuiTableCell-head": {
//                   color: "#475569",
//                   fontWeight: 800,
//                   whiteSpace: "nowrap",
//                   fontSize: 13,
//                 },
//               }}
//             >
//               <TableCell>Student</TableCell>
//               <TableCell>Dept</TableCell>
//               <TableCell>CGPA</TableCell>
//               <TableCell>Backlogs</TableCell>
//               <TableCell>Job</TableCell>
//               <TableCell>Round</TableCell>
//               <TableCell>Applied</TableCell>
//               <TableCell>Resume</TableCell>
//               <TableCell>Status</TableCell>
//               <TableCell>Actions</TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredApplications.length === 0 ? (
//               <TableRow>
//                 <TableCell colSpan={10} align="center">
//                   <Box py={5}>
//                     <Typography
//                       fontWeight={700}
//                       color="text.secondary"
//                     >
//                       No applications found
//                     </Typography>

//                     <Typography
//                       variant="body2"
//                       color="text.secondary"
//                       mt={1}
//                     >
//                       Try changing the selected job or status filter.
//                     </Typography>
//                   </Box>
//                 </TableCell>
//               </TableRow>
//             ) : (
//               filteredApplications.map((app) => {
//                 const rounds = getApplicationInterviews(app._id);

//                 const currentRound =
//                   rounds.length > 0
//                     ? rounds[rounds.length - 1]
//                     : null;

//                 const isFinal = [
//                   "Selected",
//                   "Rejected",
//                 ].includes(app.status);

//                 const canSchedule = [
//                   "Shortlisted",
//                   "Interview Scheduled",
//                 ].includes(app.status);

//                 const existingResult = results.find(
//                   (item) =>
//                     String(getResultApplicationId(item)) ===
//                     String(app._id)
//                 );

//                 const resume = getResume(app);

//                 return (
//                   <TableRow
//                     key={app._id}
//                     hover
//                     sx={{
//                       "&:hover": {
//                         backgroundColor: "#f8fafc",
//                       },
//                     }}
//                   >
//                     {/* STUDENT */}

//                     <TableCell>
//                       <Typography
//                         fontWeight={700}
//                         color="#1e293b"
//                         sx={{ whiteSpace: "nowrap" }}
//                       >
//                         {getStudentName(app)}
//                       </Typography>

//                       <Typography
//                         variant="caption"
//                         color="text.secondary"
//                       >
//                         {getRollNo(app)}
//                       </Typography>
//                     </TableCell>

//                     {/* DEPARTMENT */}

//                     <TableCell>
//                       {getDepartment(app)}
//                     </TableCell>

//                     {/* CGPA */}

//                     <TableCell>
//                       <Typography fontWeight={600}>
//                         {getCgpa(app)}
//                       </Typography>
//                     </TableCell>

//                     {/* BACKLOGS */}

//                     <TableCell>
//                       {getBacklogs(app)}
//                     </TableCell>

//                     {/* JOB */}

//                     <TableCell>
//                       <Typography
//                         fontWeight={600}
//                         color="#334155"
//                       >
//                         {getCompany(app)}
//                       </Typography>

//                       <Typography
//                         variant="caption"
//                         color="text.secondary"
//                       >
//                         {getJobTitle(app)}
//                       </Typography>
//                     </TableCell>

//                     {/* ROUND */}

//                     <TableCell>
//                       {currentRound ? (
//                         <Chip
//                           size="small"
//                           label={`Rnd ${currentRound.roundNumber || 1}`}
//                           sx={{
//                             backgroundColor: "#eef2ff",
//                             color: "#4338ca",
//                             fontWeight: 700,
//                           }}
//                         />
//                       ) : (
//                         <Typography color="text.secondary">
//                           —
//                         </Typography>
//                       )}
//                     </TableCell>

//                     {/* APPLIED DATE */}

//                     <TableCell sx={{ whiteSpace: "nowrap" }}>
//                       {getApplicationDate(app)}
//                     </TableCell>

//                     {/* RESUME */}

//                     <TableCell>
//                       {resume ? (
//                         <Button
//                           size="small"
//                           component="a"
//                           href={resume}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           sx={{
//                             textTransform: "none",
//                             color: "#64748b",
//                             textDecoration: "underline",
//                             minWidth: "auto",
//                           }}
//                         >
//                           View
//                         </Button>
//                       ) : (
//                         <Typography color="text.secondary">
//                           —
//                         </Typography>
//                       )}
//                     </TableCell>

//                     {/* STATUS */}

//                     <TableCell>
//                       <Chip
//                         size="small"
//                         label={app.status || "Applied"}
//                         color={getStatusColor(
//                           app.status || "Applied"
//                         )}
//                         sx={{
//                           fontWeight: 700,
//                           whiteSpace: "nowrap",
//                         }}
//                       />
//                     </TableCell>

//                     {/* ACTIONS */}

//                     <TableCell>
//                       <Stack
//                         direction="row"
//                         spacing={1}
//                         alignItems="center"
//                       >
//                         {canSchedule && (
//                           <Button
//                             size="small"
//                             variant="text"
//                             onClick={() =>
//                               handleOpenInterviewDialog(app)
//                             }
//                             sx={{
//                               textTransform: "none",
//                               color: "#475569",
//                               fontWeight: 600,
//                               whiteSpace: "nowrap",
//                             }}
//                           >
//                             Schedule
//                           </Button>
//                         )}

//                         {!isFinal &&
//                           app.status !== "Withdrawn" && (
//                             <Button
//                               size="small"
//                               variant="contained"
//                               onClick={() =>
//                                 handleOpenResultDialog(app)
//                               }
//                               sx={{
//                                 textTransform: "none",
//                                 borderRadius: 2,
//                                 backgroundColor: "#3448a5",
//                                 fontWeight: 700,
//                                 boxShadow: "none",
//                                 "&:hover": {
//                                   backgroundColor: "#263782",
//                                   boxShadow: "none",
//                                 },
//                               }}
//                             >
//                               Result
//                             </Button>
//                           )}

//                         {existingResult && (
//                           <Button
//                             size="small"
//                             variant="outlined"
//                             onClick={() =>
//                               handleOpenResultDialog(app)
//                             }
//                             sx={{
//                               textTransform: "none",
//                               whiteSpace: "nowrap",
//                             }}
//                           >
//                             Update
//                           </Button>
//                         )}

//                         {isFinal && !existingResult && (
//                           <Typography
//                             variant="caption"
//                             color="text.secondary"
//                           >
//                             Declared
//                           </Typography>
//                         )}

//                         {app.status === "Withdrawn" && (
//                           <Typography
//                             variant="caption"
//                             color="text.secondary"
//                           >
//                             Withdrawn
//                           </Typography>
//                         )}
//                       </Stack>

//                       {rounds.length > 0 && (
//                         <Typography
//                           variant="caption"
//                           display="block"
//                           color="text.secondary"
//                           mt={0.5}
//                         >
//                           {rounds.length} round(s)
//                         </Typography>
//                       )}
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* RECORD COUNT */}

//       <Typography
//         variant="body2"
//         color="text.secondary"
//         mt={2}
//       >
//         Showing {filteredApplications.length} of{" "}
//         {applications.length} applications
//       </Typography>

//       {/* ----------------------------------
//           SCHEDULE INTERVIEW DIALOG
//       ---------------------------------- */}

//       <Dialog
//         open={openInterviewDialog}
//         onClose={() => {
//           if (!scheduling) {
//             setOpenInterviewDialog(false);
//             setSelectedApplication(null);
//             setInterview(initialInterview);
//           }
//         }}
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle fontWeight={800}>
//           Schedule Interview
//         </DialogTitle>

//         <DialogContent dividers>
//           {selectedApplication && (
//             <Box mb={3}>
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

//           <Stack spacing={2}>
//             <TextField
//               fullWidth
//               label="Round Number"
//               value={`Round ${interview.roundNumber}`}
//               disabled
//             />

//             <TextField
//               fullWidth
//               required
//               label="Round Name"
//               value={interview.roundName}
//               onChange={(e) =>
//                 setInterview((prev) => ({
//                   ...prev,
//                   roundName: e.target.value,
//                 }))
//               }
//               placeholder="Technical Interview"
//             />

//             <TextField
//               fullWidth
//               required
//               type="date"
//               label="Interview Date"
//               value={interview.date}
//               onChange={(e) =>
//                 setInterview((prev) => ({
//                   ...prev,
//                   date: e.target.value,
//                 }))
//               }
//               InputLabelProps={{ shrink: true }}
//               inputProps={{
//                 min: new Date().toLocaleDateString("en-CA"),
//               }}
//             />

//             <TextField
//               fullWidth
//               required
//               type="time"
//               label="Interview Time"
//               value={interview.time}
//               onChange={(e) =>
//                 setInterview((prev) => ({
//                   ...prev,
//                   time: e.target.value,
//                 }))
//               }
//               InputLabelProps={{ shrink: true }}
//             />

//             <TextField
//               fullWidth
//               select
//               label="Interview Mode"
//               value={interview.mode}
//               onChange={(e) =>
//                 setInterview((prev) => ({
//                   ...prev,
//                   mode: e.target.value,
//                 }))
//               }
//             >
//               <MenuItem value="Online">Online</MenuItem>
//               <MenuItem value="Offline">Offline</MenuItem>
//             </TextField>

//             <TextField
//               fullWidth
//               label="Venue / Meeting Link"
//               value={interview.venue}
//               onChange={(e) =>
//                 setInterview((prev) => ({
//                   ...prev,
//                   venue: e.target.value,
//                 }))
//               }
//               placeholder="Office address or meeting link"
//             />
//           </Stack>
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button
//             color="inherit"
//             disabled={scheduling}
//             onClick={() => {
//               setOpenInterviewDialog(false);
//               setSelectedApplication(null);
//               setInterview(initialInterview);
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             variant="contained"
//             disabled={scheduling}
//             onClick={handleScheduleInterview}
//           >
//             {scheduling ? (
//               <CircularProgress size={22} color="inherit" />
//             ) : (
//               "Confirm Schedule"
//             )}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* ----------------------------------
//           DECLARE RESULT DIALOG
//       ---------------------------------- */}

//       <Dialog
//         open={openResultDialog}
//         onClose={() => {
//           if (!declaringResult) {
//             setOpenResultDialog(false);
//             setResultApplication(null);
//             setResultForm(initialResult);
//           }
//         }}
//         fullWidth
//         maxWidth="sm"
//       >
//         <DialogTitle fontWeight={800}>
//           Declare Placement Result
//         </DialogTitle>

//         <DialogContent dividers>
//           {resultApplication && (
//             <Box mb={3}>
//               <Typography fontWeight={700}>
//                 {getStudentName(resultApplication)}
//               </Typography>

//               <Typography
//                 variant="body2"
//                 color="text.secondary"
//               >
//                 {getCompany(resultApplication)} -{" "}
//                 {getJobTitle(resultApplication)}
//               </Typography>

//               <Chip
//                 label={resultApplication.status}
//                 color={getStatusColor(resultApplication.status)}
//                 size="small"
//                 sx={{ mt: 1 }}
//               />

//               <Divider sx={{ mt: 2 }} />
//             </Box>
//           )}

//           <Stack spacing={2}>
//             <TextField
//               fullWidth
//               select
//               label="Final Result"
//               value={resultForm.status}
//               onChange={(e) =>
//                 setResultForm((prev) => ({
//                   ...prev,
//                   status: e.target.value,
//                 }))
//               }
//             >
//               <MenuItem
//                 value="Selected"
//                 disabled={
//                   !canSelectApplication(resultApplication)
//                 }
//               >
//                 Selected
//               </MenuItem>

//               <MenuItem value="Rejected">
//                 Rejected
//               </MenuItem>
//             </TextField>

//             {resultForm.status === "Selected" && (
//               <TextField
//                 fullWidth
//                 required
//                 type="number"
//                 label="Placement Package (LPA)"
//                 value={resultForm.package}
//                 onChange={(e) =>
//                   setResultForm((prev) => ({
//                     ...prev,
//                     package: e.target.value,
//                   }))
//                 }
//                 inputProps={{
//                   min: 0,
//                   step: 0.1,
//                 }}
//               />
//             )}

//             <TextField
//               fullWidth
//               multiline
//               rows={3}
//               label="Remarks"
//               value={resultForm.remarks}
//               onChange={(e) =>
//                 setResultForm((prev) => ({
//                   ...prev,
//                   remarks: e.target.value,
//                 }))
//               }
//               placeholder="Enter placement remarks..."
//             />
//           </Stack>
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button
//             color="inherit"
//             disabled={declaringResult}
//             onClick={() => {
//               setOpenResultDialog(false);
//               setResultApplication(null);
//               setResultForm(initialResult);
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             variant="contained"
//             color={
//               resultForm.status === "Selected"
//                 ? "success"
//                 : "error"
//             }
//             disabled={declaringResult}
//             onClick={handleDeclareResult}
//           >
//             {declaringResult ? (
//               <CircularProgress size={22} color="inherit" />
//             ) : (
//               "Publish Result"
//             )}
//           </Button>
//         </DialogActions>
//       </Dialog>

//       {/* NOTIFICATIONS */}

//       <Snackbar
//         open={snackbar.open}
//         autoHideDuration={4000}
//         onClose={closeSnackbar}
//         anchorOrigin={{
//           vertical: "bottom",
//           horizontal: "right",
//         }}
//       >
//         <Alert
//           severity={snackbar.severity}
//           variant="filled"
//           onClose={closeSnackbar}
//         >
//           {snackbar.message}
//         </Alert>
//       </Snackbar>
//     </Box>
//   );
// }
//////////////////////////////////////////////////////
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import API from "../../api/axios";
import BulkOperationsPanel from "../components/bulk/BulkOperationsPanel";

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
  MenuItem,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

// Application status options
const statusOptions = [
  "Applied",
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
  const [applications, setApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // Filters
  const [jobFilter, setJobFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Interview dialog
  const [openInterviewDialog, setOpenInterviewDialog] =
    useState(false);

  const [selectedApplication, setSelectedApplication] =
    useState(null);

  const [interview, setInterview] = useState(initialInterview);
  const [scheduling, setScheduling] = useState(false);

  // Result dialog
  const [openResultDialog, setOpenResultDialog] =
    useState(false);

  const [resultApplication, setResultApplication] =
    useState(null);

  const [resultForm, setResultForm] = useState(initialResult);
  const [declaringResult, setDeclaringResult] = useState(false);

  // Snackbar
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

  // ----------------------------------
  // HELPER FUNCTIONS
  // ----------------------------------

  const getStudentName = (app) =>
    app?.student?.name ||
    app?.student?.fullName ||
    app?.personalDetails?.fullName ||
    app?.details?.personalDetails?.fullName ||
    "Student";

  const getRollNo = (app) =>
    app?.student?.rollNo ||
    app?.student?.rollNumber ||
    app?.student?.registrationNumber ||
    "-";

  const getDepartment = (app) =>
    app?.student?.department ||
    app?.student?.course ||
    app?.student?.qualification ||
    app?.details?.department ||
    app?.details?.qualification ||
    "-";

  const getCgpa = (app) => {
    const value =
      app?.student?.cgpa ??
      app?.student?.CGPA ??
      app?.student?.academicDetails?.cgpa ??
      app?.student?.profile?.cgpa ??
      app?.details?.cgpa ??
      app?.details?.academicDetails?.cgpa;

    return value !== undefined && value !== null && value !== ""
      ? value
      : "-";
  };

  const getBacklogs = (app) => {
    const value =
      app?.student?.backlogs ??
      app?.student?.activeBacklogs ??
      app?.student?.academicDetails?.backlogs ??
      app?.student?.profile?.backlogs ??
      app?.details?.backlogs ??
      0;

    return value;
  };

  const getJobId = (app) =>
    app?.job?._id ||
    app?.job?.id ||
    app?.jobId?._id ||
    app?.jobId ||
    "";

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

  const getResume = (app) => {
    const resume =
      app?.student?.resume ||
      app?.student?.resumeUrl ||
      app?.student?.profile?.resume ||
      app?.resume ||
      app?.resumeUrl ||
      app?.details?.resume;

    if (typeof resume === "string") return resume;

    return (
      resume?.url ||
      resume?.fileUrl ||
      resume?.path ||
      ""
    );
  };

  const getApplicationDate = (app) => {
    const date = app?.createdAt || app?.appliedAt;

    return date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      : "-";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Selected":
        return "success";

      case "Rejected":
        return "error";

      case "Shortlisted":
        return "info";

      case "Interview Scheduled":
        return "secondary";

      case "Withdrawn":
        return "default";

      case "Applied":
        return "primary";

      default:
        return "warning";
    }
  };

  const getInterviewApplicationId = (item) =>
    item?.application?._id ||
    item?.application ||
    item?.applicationId?._id ||
    item?.applicationId;

  const getResultApplicationId = (item) =>
    item?.application?._id ||
    item?.application ||
    item?.applicationId?._id ||
    item?.applicationId;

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

  // ----------------------------------
  // FETCH APPLICATIONS
  // ----------------------------------

  const fetchApplications = useCallback(async () => {
    const response = await API.get("/applications/");

    const data = response.data;

    const list = Array.isArray(data)
      ? data
      : data?.applications || data?.data || [];

    setApplications(list);
  }, []);

  // ----------------------------------
  // FETCH JOBS FROM JOB API
  // ----------------------------------

  const fetchJobs = useCallback(async () => {
    const response = await API.get("/jobs/");

    const data = response.data;

    const list = Array.isArray(data)
      ? data
      : data?.jobs || data?.data || [];

    setJobs(list);
  }, []);

  // ----------------------------------
  // FETCH INTERVIEWS
  // ----------------------------------

  const fetchInterviews = useCallback(async () => {
    const response = await API.get("/interviews");

    const data = response.data;

    const list = Array.isArray(data)
      ? data
      : data?.interviews || data?.data || [];

    setInterviews(list);
  }, []);

  // ----------------------------------
  // FETCH RESULTS
  // ----------------------------------

  const fetchResults = useCallback(async () => {
    const response = await API.get("/results");

    const data = response.data;

    const list = Array.isArray(data)
      ? data
      : data?.results || data?.data || [];

    setResults(list);
  }, []);

  // ----------------------------------
  // LOAD ALL DATA
  // ----------------------------------

  const loadData = useCallback(async () => {
    setLoading(true);

    const requests = await Promise.allSettled([
      fetchApplications(),
      fetchJobs(),
      fetchInterviews(),
      fetchResults(),
    ]);

    requests.forEach((request, index) => {
      if (request.status === "rejected") {
        console.error(
          `Data loading error ${index}:`,
          request.reason?.response?.data || request.reason
        );
      }
    });

    if (requests[0].status === "rejected") {
      showMessage(
        requests[0].reason?.response?.data?.message ||
          "Unable to load applications.",
        "error"
      );
    }

    if (requests[1].status === "rejected") {
      showMessage(
        "Unable to load jobs. Check your Jobs API.",
        "error"
      );
    }

    setLoading(false);
  }, [
    fetchApplications,
    fetchJobs,
    fetchInterviews,
    fetchResults,
  ]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ----------------------------------
  // JOB FILTER OPTIONS
  // ----------------------------------

  const jobOptions = useMemo(() => {
    const uniqueJobs = new Map();

    jobs.forEach((job) => {
      const id = job?._id || job?.id;

      if (id) {
        uniqueJobs.set(String(id), {
          id: String(id),
          title: job.title || job.role || "Job",
          company:
            typeof job.company === "string"
              ? job.company
              : job.company?.name || job.companyName || "",
        });
      }
    });

    // Include jobs found in applications if an API job
    // is no longer available.
    applications.forEach((app) => {
      const id = getJobId(app);

      if (id && !uniqueJobs.has(String(id))) {
        uniqueJobs.set(String(id), {
          id: String(id),
          title: getJobTitle(app),
          company: getCompany(app),
        });
      }
    });

    return Array.from(uniqueJobs.values());
  }, [jobs, applications]);

  // ----------------------------------
  // STATUS FILTER OPTIONS
  // ----------------------------------

  const availableStatuses = useMemo(() => {
    return [
      ...new Set([
        ...statusOptions,
        ...applications.map((app) => app.status).filter(Boolean),
      ]),
    ];
  }, [applications]);

  // ----------------------------------
  // APPLY FILTERS
  // ----------------------------------

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesJob =
        jobFilter === "all" ||
        String(getJobId(app)) === String(jobFilter);

      const matchesStatus =
        statusFilter === "all" ||
        (app.status || "Applied") === statusFilter;

      return matchesJob && matchesStatus;
    });
  }, [applications, jobFilter, statusFilter]);

  // ----------------------------------
  // UPDATE APPLICATION STATUS
  // ----------------------------------

  const updateStatus = async (applicationId, status) => {
    if (["Selected", "Rejected"].includes(status)) {
      showMessage(
        "Please declare final results using the Result action.",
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
      showMessage(
        err.response?.data?.message ||
          "Unable to update application status.",
        "error"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // ----------------------------------
  // INTERVIEW MANAGEMENT
  // ----------------------------------

  const handleOpenInterviewDialog = (application) => {
    const rounds = getApplicationInterviews(application._id);

    const nextRound =
      rounds.length > 0
        ? Math.max(
            ...rounds.map(
              (item) => Number(item.roundNumber) || 0
            )
          ) + 1
        : 1;

    setSelectedApplication(application);

    setInterview({
      ...initialInterview,
      roundNumber: Math.max(
        nextRound,
        application.currentRound || 1
      ),
    });

    setOpenInterviewDialog(true);
  };

  const handleScheduleInterview = async () => {
    if (!selectedApplication) return;

    if (
      !interview.roundName.trim() ||
      !interview.date ||
      !interview.time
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

      showMessage("Interview scheduled successfully.");

      setOpenInterviewDialog(false);
      setSelectedApplication(null);
      setInterview(initialInterview);

      await Promise.all([
        fetchApplications(),
        fetchInterviews(),
      ]);
    } catch (err) {
      showMessage(
        err.response?.data?.message ||
          "Unable to schedule interview.",
        "error"
      );
    } finally {
      setScheduling(false);
    }
  };

  // ----------------------------------
  // RESULT MANAGEMENT
  // ----------------------------------

  const canSelectApplication = (app) =>
    [
      "Shortlisted",
      "Interview Scheduled",
      "Selected",
    ].includes(app?.status);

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

    setResultApplication(application);

    setResultForm({
      status:
        existingResult?.status ||
        (canSelectApplication(application)
          ? "Selected"
          : "Rejected"),
      package:
        existingResult?.package ??
        application.job?.package ??
        "",
      remarks: existingResult?.remarks || "",
    });

    setOpenResultDialog(true);
  };

  const handleDeclareResult = async () => {
    if (!resultApplication) return;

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

      await API.post("/results", payload);

      showMessage(
        `Result declared successfully: ${resultForm.status}`
      );

      setOpenResultDialog(false);
      setResultApplication(null);
      setResultForm(initialResult);

      await Promise.all([
        fetchApplications(),
        fetchResults(),
      ]);
    } catch (err) {
      showMessage(
        err.response?.data?.message ||
          "Unable to declare placement result.",
        "error"
      );
    } finally {
      setDeclaringResult(false);
    }
  };

  // ----------------------------------
  // LOADING
  // ----------------------------------

  if (loading) {
    return (
      <Box
        minHeight="60vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <CircularProgress />
      </Box>
    );
  }

  // ----------------------------------
  // MAIN UI
  // ----------------------------------

  return (
    <Box
      sx={{
        p: { xs: 1.5, md: 3 },
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* PAGE HEADING */}

      <Typography
        variant="h4"
        fontWeight={800}
        sx={{
          color: "#172033",
          mb: 3,
          fontSize: { xs: 24, md: 30 },
        }}
      >
        Applications
      </Typography>

      {/* FILTER SECTION */}

      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 2,
          border: "1px solid #e5e7eb",
          backgroundColor: "#fff",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
        >
          <TextField
            select
            fullWidth
            size="small"
            label="Job"
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          >
            <MenuItem value="all">All jobs</MenuItem>

            {jobOptions.map((job) => (
              <MenuItem key={job.id} value={job.id}>
                {job.company
                  ? `${job.company} - ${job.title}`
                  : job.title}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            size="small"
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
              },
            }}
          >
            <MenuItem value="all">All statuses</MenuItem>

            {availableStatuses.map((status) => (
              <MenuItem key={status} value={status}>
                {status}
              </MenuItem>
            ))}
          </TextField>

          <Button
            variant="outlined"
            onClick={() => {
              setJobFilter("all");
              setStatusFilter("all");
            }}
            sx={{
              minWidth: 110,
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Clear Filters
          </Button>
        </Stack>
      </Paper>

      {/* BULK OPERATIONS (shown after a job is selected) */}

      {jobFilter !== "all" && (
        <BulkOperationsPanel
          key={jobFilter}
          jobId={jobFilter}
          applications={applications.filter(
            (app) => String(getJobId(app)) === String(jobFilter)
          )}
          onChanged={() =>
            Promise.allSettled([
              fetchApplications(),
              fetchJobs(),
              fetchInterviews(),
              fetchResults(),
            ])
          }
        />
      )}

      {/* APPLICATION TABLE */}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: 2,
          border: "1px solid #e5e7eb",
          overflowX: "auto",
          backgroundColor: "#fff",
        }}
      >
        <Table
          sx={{
            minWidth: 1250,
            "& .MuiTableCell-root": {
              borderBottom: "1px solid #edf0f4",
              py: 2,
              px: 2,
              fontSize: 13,
            },
          }}
        >
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#f8fafc",
                "& .MuiTableCell-head": {
                  color: "#475569",
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                  fontSize: 13,
                },
              }}
            >
              <TableCell>Student</TableCell>
              <TableCell>Dept</TableCell>
              <TableCell>CGPA</TableCell>
              <TableCell>Backlogs</TableCell>
              <TableCell>Job</TableCell>
              <TableCell>Round</TableCell>
              <TableCell>Applied</TableCell>
              <TableCell>Resume</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {filteredApplications.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  <Box py={5}>
                    <Typography
                      fontWeight={700}
                      color="text.secondary"
                    >
                      No applications found
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      mt={1}
                    >
                      Try changing the selected job or status filter.
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              filteredApplications.map((app) => {
                const rounds = getApplicationInterviews(app._id);

                const currentRound =
                  app.currentRound > 0
                    ? { roundNumber: app.currentRound }
                    : rounds[rounds.length - 1];

                const isFinal = [
                  "Selected",
                  "Rejected",
                ].includes(app.status);

                const canSchedule = [
                  "Shortlisted",
                  "Interview Scheduled",
                ].includes(app.status);

                const existingResult = results.find(
                  (item) =>
                    String(getResultApplicationId(item)) ===
                    String(app._id)
                );

                const resume = getResume(app);

                return (
                  <TableRow
                    key={app._id}
                    hover
                    sx={{
                      "&:hover": {
                        backgroundColor: "#f8fafc",
                      },
                    }}
                  >
                    {/* STUDENT */}

                    <TableCell>
                      <Typography
                        fontWeight={700}
                        color="#1e293b"
                        sx={{ whiteSpace: "nowrap" }}
                      >
                        {getStudentName(app)}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {getRollNo(app)}
                      </Typography>
                    </TableCell>

                    {/* DEPARTMENT */}

                    <TableCell>
                      {getDepartment(app)}
                    </TableCell>

                    {/* CGPA */}

                    <TableCell>
                      <Typography fontWeight={600}>
                        {getCgpa(app)}
                      </Typography>
                    </TableCell>

                    {/* BACKLOGS */}

                    <TableCell>
                      {getBacklogs(app)}
                    </TableCell>

                    {/* JOB */}

                    <TableCell>
                      <Typography
                        fontWeight={600}
                        color="#334155"
                      >
                        {getCompany(app)}
                      </Typography>

                      <Typography
                        variant="caption"
                        color="text.secondary"
                      >
                        {getJobTitle(app)}
                      </Typography>
                    </TableCell>

                    {/* ROUND */}

                    <TableCell>
                      {currentRound ? (
                        <Chip
                          size="small"
                          label={`Rnd ${currentRound.roundNumber || 1}`}
                          sx={{
                            backgroundColor: "#eef2ff",
                            color: "#4338ca",
                            fontWeight: 700,
                          }}
                        />
                      ) : (
                        <Typography color="text.secondary">
                          —
                        </Typography>
                      )}
                    </TableCell>

                    {/* APPLIED DATE */}

                    <TableCell sx={{ whiteSpace: "nowrap" }}>
                      {getApplicationDate(app)}
                    </TableCell>

                    {/* RESUME */}

                    <TableCell>
                      {resume ? (
                        <Button
                          size="small"
                          component="a"
                          href={resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            textTransform: "none",
                            color: "#64748b",
                            textDecoration: "underline",
                            minWidth: "auto",
                          }}
                        >
                          View
                        </Button>
                      ) : (
                        <Typography color="text.secondary">
                          —
                        </Typography>
                      )}
                    </TableCell>

                    {/* STATUS */}

                    <TableCell>
                      <Chip
                        size="small"
                        label={app.status || "Applied"}
                        color={getStatusColor(
                          app.status || "Applied"
                        )}
                        sx={{
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                        }}
                      />
                    </TableCell>

                    {/* ACTIONS */}

                    <TableCell>
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                      >
                        {canSchedule && (
                          <Button
                            size="small"
                            variant="text"
                            onClick={() =>
                              handleOpenInterviewDialog(app)
                            }
                            sx={{
                              textTransform: "none",
                              color: "#475569",
                              fontWeight: 600,
                              whiteSpace: "nowrap",
                            }}
                          >
                            Schedule
                          </Button>
                        )}

                        {!isFinal &&
                          app.status !== "Withdrawn" && (
                            <Button
                              size="small"
                              variant="contained"
                              onClick={() =>
                                handleOpenResultDialog(app)
                              }
                              sx={{
                                textTransform: "none",
                                borderRadius: 2,
                                backgroundColor: "#3448a5",
                                fontWeight: 700,
                                boxShadow: "none",
                                "&:hover": {
                                  backgroundColor: "#263782",
                                  boxShadow: "none",
                                },
                              }}
                            >
                              Result
                            </Button>
                          )}

                        {existingResult && (
                          <Button
                            size="small"
                            variant="outlined"
                            onClick={() =>
                              handleOpenResultDialog(app)
                            }
                            sx={{
                              textTransform: "none",
                              whiteSpace: "nowrap",
                            }}
                          >
                            Update
                          </Button>
                        )}

                        {isFinal && !existingResult && (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            Declared
                          </Typography>
                        )}

                        {app.status === "Withdrawn" && (
                          <Typography
                            variant="caption"
                            color="text.secondary"
                          >
                            Withdrawn
                          </Typography>
                        )}
                      </Stack>

                      {rounds.length > 0 && (
                        <Typography
                          variant="caption"
                          display="block"
                          color="text.secondary"
                          mt={0.5}
                        >
                          {rounds.length} round(s)
                        </Typography>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* RECORD COUNT */}

      <Typography
        variant="body2"
        color="text.secondary"
        mt={2}
      >
        Showing {filteredApplications.length} of{" "}
        {applications.length} applications
      </Typography>

      {/* ----------------------------------
          SCHEDULE INTERVIEW DIALOG
      ---------------------------------- */}

      <Dialog
        open={openInterviewDialog}
        onClose={() => {
          if (!scheduling) {
            setOpenInterviewDialog(false);
            setSelectedApplication(null);
            setInterview(initialInterview);
          }
        }}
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

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {getCompany(selectedApplication)} -{" "}
                {getJobTitle(selectedApplication)}
              </Typography>

              <Divider sx={{ mt: 2 }} />
            </Box>
          )}

          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Round Number"
              value={`Round ${interview.roundNumber}`}
              disabled
            />

            <TextField
              fullWidth
              required
              label="Round Name"
              value={interview.roundName}
              onChange={(e) =>
                setInterview((prev) => ({
                  ...prev,
                  roundName: e.target.value,
                }))
              }
              placeholder="Technical Interview"
            />

            <TextField
              fullWidth
              required
              type="date"
              label="Interview Date"
              value={interview.date}
              onChange={(e) =>
                setInterview((prev) => ({
                  ...prev,
                  date: e.target.value,
                }))
              }
              InputLabelProps={{ shrink: true }}
              inputProps={{
                min: new Date().toLocaleDateString("en-CA"),
              }}
            />

            <TextField
              fullWidth
              required
              type="time"
              label="Interview Time"
              value={interview.time}
              onChange={(e) =>
                setInterview((prev) => ({
                  ...prev,
                  time: e.target.value,
                }))
              }
              InputLabelProps={{ shrink: true }}
            />

            <TextField
              fullWidth
              select
              label="Interview Mode"
              value={interview.mode}
              onChange={(e) =>
                setInterview((prev) => ({
                  ...prev,
                  mode: e.target.value,
                }))
              }
            >
              <MenuItem value="Online">Online</MenuItem>
              <MenuItem value="Offline">Offline</MenuItem>
            </TextField>

            <TextField
              fullWidth
              label="Venue / Meeting Link"
              value={interview.venue}
              onChange={(e) =>
                setInterview((prev) => ({
                  ...prev,
                  venue: e.target.value,
                }))
              }
              placeholder="Office address or meeting link"
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            color="inherit"
            disabled={scheduling}
            onClick={() => {
              setOpenInterviewDialog(false);
              setSelectedApplication(null);
              setInterview(initialInterview);
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            disabled={scheduling}
            onClick={handleScheduleInterview}
          >
            {scheduling ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Confirm Schedule"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* ----------------------------------
          DECLARE RESULT DIALOG
      ---------------------------------- */}

      <Dialog
        open={openResultDialog}
        onClose={() => {
          if (!declaringResult) {
            setOpenResultDialog(false);
            setResultApplication(null);
            setResultForm(initialResult);
          }
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle fontWeight={800}>
          Declare Placement Result
        </DialogTitle>

        <DialogContent dividers>
          {resultApplication && (
            <Box mb={3}>
              <Typography fontWeight={700}>
                {getStudentName(resultApplication)}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {getCompany(resultApplication)} -{" "}
                {getJobTitle(resultApplication)}
              </Typography>

              <Chip
                label={resultApplication.status}
                color={getStatusColor(resultApplication.status)}
                size="small"
                sx={{ mt: 1 }}
              />

              <Divider sx={{ mt: 2 }} />
            </Box>
          )}

          <Stack spacing={2}>
            <TextField
              fullWidth
              select
              label="Final Result"
              value={resultForm.status}
              onChange={(e) =>
                setResultForm((prev) => ({
                  ...prev,
                  status: e.target.value,
                }))
              }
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
                value={resultForm.package}
                onChange={(e) =>
                  setResultForm((prev) => ({
                    ...prev,
                    package: e.target.value,
                  }))
                }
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
              value={resultForm.remarks}
              onChange={(e) =>
                setResultForm((prev) => ({
                  ...prev,
                  remarks: e.target.value,
                }))
              }
              placeholder="Enter placement remarks..."
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            color="inherit"
            disabled={declaringResult}
            onClick={() => {
              setOpenResultDialog(false);
              setResultApplication(null);
              setResultForm(initialResult);
            }}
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
            disabled={declaringResult}
            onClick={handleDeclareResult}
          >
            {declaringResult ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Publish Result"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* NOTIFICATIONS */}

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

