
// import React, { useEffect, useState } from "react";

// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Container,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Grid,
//   TextField,
//   Typography,
//   MenuItem,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Chip,
//   IconButton,
//   Alert,
//   CircularProgress,
// } from "@mui/material";

// import AddIcon from "@mui/icons-material/Add";
// import DeleteIcon from "@mui/icons-material/Delete";

// import {
//   getAllJobs,
//   getAllCompanies,
//   addJob,
//   deleteJob,
// } from '../../api/api'

// const initialForm = {
//   company: "",
//   title: "",
//   description: "",
//   jobType: "Full-time",
//   location: "",
//   package: "",
//   minCgpa: 0,
//   minPercentage: 0,
//   maxBacklogs: 0,
//   passingYear: "",
//   deadline: "",
//   status: "Open",
// };

// const ManageJobs = () => {
//   const [jobs, setJobs] = useState([]);
//   const [companies, setCompanies] = useState([]);

//   const [open, setOpen] = useState(false);
//   const [form, setForm] = useState(initialForm);

//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   // Fetch jobs and companies
//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const [jobRes, companyRes] = await Promise.all([
//         getAllJobs(),
//         getAllCompanies(),
//       ]);

//       setJobs(Array.isArray(jobRes.data) ? jobRes.data : jobRes.data.jobs || []);
//       setCompanies(
//         Array.isArray(companyRes.data)
//           ? companyRes.data
//           : companyRes.data.companies || []
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to load jobs and companies."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // Handle form input
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Add new job
//   const handleSubmit = async () => {
//     try {
//       setSaving(true);
//       setError("");

//       const payload = {
//         company: form.company,
//         title: form.title,
//         description: form.description,
//         jobType: form.jobType,
//         location: form.location,
//         package: Number(form.package),
//         eligibility: {
//           minCgpa: Number(form.minCgpa),
//           minPercentage: Number(form.minPercentage),
//           maxBacklogs: Number(form.maxBacklogs),
//           degrees: ["MCA", "BCA", "B.Tech", "M.Tech"],
//           branches: [],
//           passingYear: Number(form.passingYear),
//         },
//         deadline: form.deadline,
//         status: form.status,
//       };

//       await addJob(payload);

//       setOpen(false);
//       setForm(initialForm);

//       await fetchData();
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to create job."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // Delete job
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this job?")) {
//       return;
//     }

//     try {
//       await deleteJob(id);
//       await fetchData();
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to delete job."
//       );
//     }
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header */}
//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={3}
//         flexWrap="wrap"
//         gap={2}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight="bold">
//             Manage Jobs
//           </Typography>

//           <Typography color="text.secondary">
//             Create, manage and view placement opportunities.
//           </Typography>
//         </Box>

//         <Button
//           variant="contained"
//           startIcon={<AddIcon />}
//           onClick={() => setOpen(true)}
//         >
//           Add New Job
//         </Button>
//       </Box>

//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }}>
//           {error}
//         </Alert>
//       )}

//       {/* Statistics */}
//       <Grid container spacing={2} mb={3}>
//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Total Jobs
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
//                 Open Jobs
//               </Typography>
//               <Typography variant="h4" fontWeight="bold" color="success.main">
//                 {jobs.filter((j) => j.status === "Open").length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Companies
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {companies.length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>
//       </Grid>

//       {/* All Jobs Table */}
//       <Card>
//         <CardContent>
//           <Typography variant="h6" fontWeight="bold" mb={2}>
//             All Jobs
//           </Typography>

//           {loading ? (
//             <Box display="flex" justifyContent="center" p={4}>
//               <CircularProgress />
//             </Box>
//           ) : (
//             <Box sx={{ overflowX: "auto" }}>
//               <Table>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell><b>Company</b></TableCell>
//                     <TableCell><b>Job Title</b></TableCell>
//                     <TableCell><b>Location</b></TableCell>
//                     <TableCell><b>Package</b></TableCell>
//                     <TableCell><b>Job Type</b></TableCell>
//                     <TableCell><b>Deadline</b></TableCell>
//                     <TableCell><b>Status</b></TableCell>
//                     <TableCell><b>Action</b></TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>
//                   {jobs.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={8} align="center">
//                         No jobs available. Add your first job.
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     jobs.map((job) => (
//                       <TableRow key={job._id}>
//                         <TableCell>
//                           {job.company?.name || "Unknown Company"}
//                         </TableCell>

//                         <TableCell>{job.title}</TableCell>

//                         <TableCell>{job.location || "-"}</TableCell>

//                         <TableCell>
//                           {job.package != null
//                             ? `${job.package} LPA`
//                             : "-"}
//                         </TableCell>

//                         <TableCell>{job.jobType}</TableCell>

//                         <TableCell>
//                           {job.deadline
//                             ? new Date(job.deadline).toLocaleDateString()
//                             : "-"}
//                         </TableCell>

//                         <TableCell>
//                           <Chip
//                             label={job.status}
//                             color={
//                               job.status === "Open"
//                                 ? "success"
//                                 : "default"
//                             }
//                             size="small"
//                           />
//                         </TableCell>

//                         <TableCell>
//                           <IconButton
//                             color="error"
//                             onClick={() => handleDelete(job._id)}
//                           >
//                             <DeleteIcon />
//                           </IconButton>
//                         </TableCell>
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </Box>
//           )}
//         </CardContent>
//       </Card>

//       {/* Add Job Dialog */}
//       <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         fullWidth
//         maxWidth="md"
//       >
//         <DialogTitle>Add New Job</DialogTitle>

//         <DialogContent>
//           <Grid container spacing={2} sx={{ mt: 0.5 }}>

//             <Grid item xs={12}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Select Company"
//                 name="company"
//                 value={form.company}
//                 onChange={handleChange}
//                 required
//               >
//                 {companies.map((company) => (
//                   <MenuItem key={company._id} value={company._id}>
//                     {company.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Job Title"
//                 name="title"
//                 value={form.title}
//                 onChange={handleChange}
//                 required
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Location"
//                 name="location"
//                 value={form.location}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 label="Job Description"
//                 name="description"
//                 value={form.description}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Job Type"
//                 name="jobType"
//                 value={form.jobType}
//                 onChange={handleChange}
//               >
//                 <MenuItem value="Full-time">Full-time</MenuItem>
//                 <MenuItem value="Internship">Internship</MenuItem>
//                 <MenuItem value="Internship + PPO">
//                   Internship + PPO
//                 </MenuItem>
//               </TextField>
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Package (LPA)"
//                 name="package"
//                 value={form.package}
//                 onChange={handleChange}
//                 inputProps={{ min: 0 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Minimum CGPA"
//                 name="minCgpa"
//                 value={form.minCgpa}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 10, step: 0.1 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Minimum Percentage"
//                 name="minPercentage"
//                 value={form.minPercentage}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 100 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Maximum Backlogs"
//                 name="maxBacklogs"
//                 value={form.maxBacklogs}
//                 onChange={handleChange}
//                 inputProps={{ min: 0 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Passing Year"
//                 name="passingYear"
//                 value={form.passingYear}
//                 onChange={handleChange}
//                 placeholder="2027"
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="date"
//                 label="Application Deadline"
//                 name="deadline"
//                 value={form.deadline}
//                 onChange={handleChange}
//                 InputLabelProps={{ shrink: true }}
//                 required
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Job Status"
//                 name="status"
//                 value={form.status}
//                 onChange={handleChange}
//               >
//                 <MenuItem value="Open">Open</MenuItem>
//                 <MenuItem value="Closed">Closed</MenuItem>
//               </TextField>
//             </Grid>

//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={() => setOpen(false)}>
//             Cancel
//           </Button>

//           <Button
//             variant="contained"
//             onClick={handleSubmit}
//             disabled={
//               saving ||
//               !form.company ||
//               !form.title.trim() ||
//               !form.deadline
//             }
//           >
//             {saving ? "Saving..." : "Create Job"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Container>
//   );
// };

// export default ManageJobs;

// import React, { useEffect, useState } from "react";

// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Container,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Grid,
//   TextField,
//   Typography,
//   MenuItem,
//   Table,
//   TableHead,
//   TableBody,
//   TableRow,
//   TableCell,
//   Chip,
//   IconButton,
//   Alert,
//   CircularProgress,
//   Tooltip,
//   Stack,
// } from "@mui/material";

// import AddIcon from "@mui/icons-material/Add";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import BlockIcon from "@mui/icons-material/Block";
// import LockOpenIcon from "@mui/icons-material/LockOpen";
// import RefreshIcon from "@mui/icons-material/Refresh";

// import {
//   getAllJobs,
//   getAllCompanies,
//   addJob,
//   updateJob,
//   deleteJob,
// } from "../../api/api";

// // ================= INITIAL FORM =================

// const initialForm = {
//   company: "",
//   title: "",
//   description: "",
//   jobType: "Full-time",
//   location: "",
//   package: "",
//   minCgpa: 0,
//   minPercentage: 0,
//   maxBacklogs: 0,
//   passingYear: "",
//   deadline: "",
//   status: "Open",
// };

// // ================= COMPONENT =================

// const ManageJobs = () => {
//   const [jobs, setJobs] = useState([]);
//   const [companies, setCompanies] = useState([]);

//   const [open, setOpen] = useState(false);
//   const [form, setForm] = useState(initialForm);

//   const [editId, setEditId] = useState(null);

//   const [loading, setLoading] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // ================= FETCH DATA =================

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const [jobRes, companyRes] = await Promise.all([
//         getAllJobs(),
//         getAllCompanies(),
//       ]);

//       const jobData = Array.isArray(jobRes.data)
//         ? jobRes.data
//         : jobRes.data.jobs || [];

//       const companyData = Array.isArray(companyRes.data)
//         ? companyRes.data
//         : companyRes.data.companies || [];

//       setJobs(jobData);
//       setCompanies(companyData);

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Failed to load jobs and companies."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   // ================= FORM INPUT =================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ================= OPEN ADD DIALOG =================

//   const handleAdd = () => {
//     setEditId(null);
//     setForm(initialForm);
//     setError("");
//     setSuccess("");
//     setOpen(true);
//   };

//   // ================= EDIT JOB =================

//   const handleEdit = (job) => {
//     setEditId(job._id);

//     setForm({
//       company: job.company?._id || job.company || "",
//       title: job.title || "",
//       description: job.description || "",
//       jobType: job.jobType || "Full-time",
//       location: job.location || "",
//       package: job.package ?? "",
//       minCgpa: job.eligibility?.minCgpa ?? 0,
//       minPercentage: job.eligibility?.minPercentage ?? 0,
//       maxBacklogs: job.eligibility?.maxBacklogs ?? 0,
//       passingYear: job.eligibility?.passingYear ?? "",
//       deadline: job.deadline
//         ? new Date(job.deadline).toISOString().slice(0, 10)
//         : "",
//       status: job.status || "Open",
//     });

//     setError("");
//     setSuccess("");
//     setOpen(true);
//   };

//   // ================= ADD / UPDATE JOB =================

//   const handleSubmit = async () => {
//     try {
//       setSaving(true);
//       setError("");
//       setSuccess("");

//       const payload = {
//         company: form.company,
//         title: form.title.trim(),
//         description: form.description,
//         jobType: form.jobType,
//         location: form.location,
//         package: Number(form.package),
//         eligibility: {
//           minCgpa: Number(form.minCgpa),
//           minPercentage: Number(form.minPercentage),
//           maxBacklogs: Number(form.maxBacklogs),
//           degrees: ["MCA", "BCA", "B.Tech", "M.Tech"],
//           branches: [],
//           passingYear: Number(form.passingYear),
//         },
//         deadline: form.deadline,
//         status: form.status,
//       };

//       if (editId) {
//         await updateJob(editId, payload);
//         setSuccess("Job updated successfully!");
//       } else {
//         await addJob(payload);
//         setSuccess("New job created successfully!");
//       }

//       setOpen(false);
//       setEditId(null);
//       setForm(initialForm);

//       await fetchData();

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Failed to save job."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ================= CLOSE JOB =================

//   const handleCloseJob = async (id) => {
//     const confirmed = window.confirm(
//       "Are you sure you want to close this job? Students will no longer be able to apply."
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       setSuccess("");

//       await updateJob(id, {
//         status: "Closed",
//       });

//       setSuccess("Job closed successfully!");

//       await fetchData();

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Failed to close job."
//       );
//     }
//   };

//   // ================= REOPEN JOB =================

//   const handleReopenJob = async (id) => {
//     const confirmed = window.confirm(
//       "Do you want to reopen this job?"
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       setSuccess("");

//       await updateJob(id, {
//         status: "Open",
//       });

//       setSuccess("Job reopened successfully!");

//       await fetchData();

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Failed to reopen job."
//       );
//     }
//   };

//   // ================= PERMANENT DELETE =================

//   const handleDelete = async (id) => {
//     const confirmed = window.confirm(
//       "WARNING: This will permanently delete this job from the database. This action cannot be undone. Continue?"
//     );

//     if (!confirmed) return;

//     try {
//       setError("");
//       setSuccess("");

//       await deleteJob(id);

//       setSuccess("Job permanently deleted!");

//       await fetchData();

//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Failed to delete job. Jobs with applications cannot be deleted."
//       );
//     }
//   };

//   // ================= STATISTICS =================

//   const totalJobs = jobs.length;

//   const openJobs = jobs.filter(
//     (job) => job.status === "Open"
//   ).length;

//   const closedJobs = jobs.filter(
//     (job) => job.status === "Closed"
//   ).length;

//   // ================= UI =================

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>

//       {/* HEADER */}

//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={3}
//         flexWrap="wrap"
//         gap={2}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight="bold">
//             Manage Jobs
//           </Typography>

//           <Typography color="text.secondary">
//             Create, edit, close and manage placement opportunities.
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={1}>
//           <Button
//             variant="outlined"
//             startIcon={<RefreshIcon />}
//             onClick={fetchData}
//           >
//             Refresh
//           </Button>

//           <Button
//             variant="contained"
//             startIcon={<AddIcon />}
//             onClick={handleAdd}
//           >
//             Add New Job
//           </Button>
//         </Stack>
//       </Box>

//       {/* ALERTS */}

//       {error && (
//         <Alert
//           severity="error"
//           sx={{ mb: 2 }}
//           onClose={() => setError("")}
//         >
//           {error}
//         </Alert>
//       )}

//       {success && (
//         <Alert
//           severity="success"
//           sx={{ mb: 2 }}
//           onClose={() => setSuccess("")}
//         >
//           {success}
//         </Alert>
//       )}

//       {/* STATISTICS */}

//       <Grid container spacing={2} mb={3}>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Total Jobs
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {totalJobs}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Open Jobs
//               </Typography>
//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//                 color="success.main"
//               >
//                 {openJobs}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Closed Jobs
//               </Typography>
//               <Typography
//                 variant="h4"
//                 fontWeight="bold"
//                 color="warning.main"
//               >
//                 {closedJobs}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={6} md={3}>
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Companies
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {companies.length}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Grid>

//       </Grid>

//       {/* JOB TABLE */}

//       <Card>
//         <CardContent>

//           <Typography variant="h6" fontWeight="bold" mb={2}>
//             All Placement Jobs
//           </Typography>

//           {loading ? (
//             <Box display="flex" justifyContent="center" p={5}>
//               <CircularProgress />
//             </Box>
//           ) : (
//             <Box sx={{ overflowX: "auto" }}>

//               <Table>

//                 <TableHead>
//                   <TableRow>
//                     <TableCell><b>Company</b></TableCell>
//                     <TableCell><b>Job Title</b></TableCell>
//                     <TableCell><b>Location</b></TableCell>
//                     <TableCell><b>Package</b></TableCell>
//                     <TableCell><b>Job Type</b></TableCell>
//                     <TableCell><b>Deadline</b></TableCell>
//                     <TableCell><b>Applications</b></TableCell>
//                     <TableCell><b>Status</b></TableCell>
//                     <TableCell align="center"><b>Actions</b></TableCell>
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>

//                   {jobs.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={9} align="center">
//                         No jobs available. Add your first job.
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     jobs.map((job) => (
//                       <TableRow key={job._id} hover>

//                         <TableCell>
//                           {job.company?.name || "Unknown Company"}
//                         </TableCell>

//                         <TableCell>
//                           {job.title}
//                         </TableCell>

//                         <TableCell>
//                           {job.location || "-"}
//                         </TableCell>

//                         <TableCell>
//                           {job.package != null
//                             ? `${job.package} LPA`
//                             : "-"}
//                         </TableCell>

//                         <TableCell>
//                           {job.jobType}
//                         </TableCell>

//                         <TableCell>
//                           {job.deadline
//                             ? new Date(job.deadline).toLocaleDateString()
//                             : "-"}
//                         </TableCell>

//                         <TableCell>
//                           {job.applicationCount ?? 0}
//                         </TableCell>

//                         <TableCell>
//                           <Chip
//                             label={job.status}
//                             color={
//                               job.status === "Open"
//                                 ? "success"
//                                 : "default"
//                             }
//                             size="small"
//                           />
//                         </TableCell>

//                         {/* ACTION BUTTONS */}

//                         <TableCell align="center">
//                           <Stack
//                             direction="row"
//                             spacing={0}
//                             justifyContent="center"
//                           >

//                             <Tooltip title="Edit Job">
//                               <IconButton
//                                 color="primary"
//                                 onClick={() => handleEdit(job)}
//                               >
//                                 <EditIcon />
//                               </IconButton>
//                             </Tooltip>

//                             {job.status === "Open" ? (
//                               <Tooltip title="Close Job">
//                                 <IconButton
//                                   color="warning"
//                                   onClick={() =>
//                                     handleCloseJob(job._id)
//                                   }
//                                 >
//                                   <BlockIcon />
//                                 </IconButton>
//                               </Tooltip>
//                             ) : (
//                               <Tooltip title="Reopen Job">
//                                 <IconButton
//                                   color="success"
//                                   onClick={() =>
//                                     handleReopenJob(job._id)
//                                   }
//                                 >
//                                   <LockOpenIcon />
//                                 </IconButton>
//                               </Tooltip>
//                             )}

//                             <Tooltip title="Permanently Delete">
//                               <IconButton
//                                 color="error"
//                                 onClick={() =>
//                                   handleDelete(job._id)
//                                 }
//                               >
//                                 <DeleteIcon />
//                               </IconButton>
//                             </Tooltip>

//                           </Stack>
//                         </TableCell>

//                       </TableRow>
//                     ))
//                   )}

//                 </TableBody>

//               </Table>
//             </Box>
//           )}

//         </CardContent>
//       </Card>

//       {/* ADD / EDIT JOB DIALOG */}

//       <Dialog
//         open={open}
//         onClose={() => {
//           if (!saving) {
//             setOpen(false);
//             setEditId(null);
//             setForm(initialForm);
//           }
//         }}
//         fullWidth
//         maxWidth="md"
//       >

//         <DialogTitle>
//           {editId ? "Edit Job Details" : "Add New Job"}
//         </DialogTitle>

//         <DialogContent>

//           <Grid container spacing={2} sx={{ mt: 0.5 }}>

//             {/* COMPANY */}

//             <Grid item xs={12}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Select Company"
//                 name="company"
//                 value={form.company}
//                 onChange={handleChange}
//                 required
//               >
//                 {companies.map((company) => (
//                   <MenuItem
//                     key={company._id}
//                     value={company._id}
//                   >
//                     {company.name}
//                   </MenuItem>
//                 ))}
//               </TextField>
//             </Grid>

//             {/* JOB TITLE */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Job Title"
//                 name="title"
//                 value={form.title}
//                 onChange={handleChange}
//                 required
//               />
//             </Grid>

//             {/* LOCATION */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Location"
//                 name="location"
//                 value={form.location}
//                 onChange={handleChange}
//               />
//             </Grid>

//             {/* DESCRIPTION */}

//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 multiline
//                 rows={3}
//                 label="Job Description"
//                 name="description"
//                 value={form.description}
//                 onChange={handleChange}
//               />
//             </Grid>

//             {/* JOB TYPE */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Job Type"
//                 name="jobType"
//                 value={form.jobType}
//                 onChange={handleChange}
//               >
//                 <MenuItem value="Full-time">
//                   Full-time
//                 </MenuItem>

//                 <MenuItem value="Internship">
//                   Internship
//                 </MenuItem>

//                 <MenuItem value="Internship + PPO">
//                   Internship + PPO
//                 </MenuItem>
//               </TextField>
//             </Grid>

//             {/* PACKAGE */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Package (LPA)"
//                 name="package"
//                 value={form.package}
//                 onChange={handleChange}
//                 inputProps={{ min: 0 }}
//               />
//             </Grid>

//             {/* MIN CGPA */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Minimum CGPA"
//                 name="minCgpa"
//                 value={form.minCgpa}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 10, step: 0.1 }}
//               />
//             </Grid>

//             {/* MIN PERCENTAGE */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Minimum Percentage"
//                 name="minPercentage"
//                 value={form.minPercentage}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 100 }}
//               />
//             </Grid>

//             {/* MAX BACKLOGS */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Maximum Backlogs"
//                 name="maxBacklogs"
//                 value={form.maxBacklogs}
//                 onChange={handleChange}
//                 inputProps={{ min: 0 }}
//               />
//             </Grid>

//             {/* PASSING YEAR */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Passing Year"
//                 name="passingYear"
//                 value={form.passingYear}
//                 onChange={handleChange}
//                 placeholder="2027"
//               />
//             </Grid>

//             {/* DEADLINE */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="date"
//                 label="Application Deadline"
//                 name="deadline"
//                 value={form.deadline}
//                 onChange={handleChange}
//                 InputLabelProps={{ shrink: true }}
//                 required
//               />
//             </Grid>

//             {/* STATUS */}

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Job Status"
//                 name="status"
//                 value={form.status}
//                 onChange={handleChange}
//               >
//                 <MenuItem value="Open">Open</MenuItem>
//                 <MenuItem value="Closed">Closed</MenuItem>
//               </TextField>
//             </Grid>

//           </Grid>

//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>

//           <Button
//             onClick={() => {
//               setOpen(false);
//               setEditId(null);
//               setForm(initialForm);
//             }}
//             disabled={saving}
//           >
//             Cancel
//           </Button>

//           <Button
//             variant="contained"
//             onClick={handleSubmit}
//             disabled={
//               saving ||
//               !form.company ||
//               !form.title.trim() ||
//               !form.deadline
//             }
//           >
//             {saving
//               ? "Saving..."
//               : editId
//                 ? "Update Job"
//                 : "Create Job"}
//           </Button>

//         </DialogActions>

//       </Dialog>

//     </Container>
//   );
// };

// export default ManageJobs;

import React, { useEffect, useState } from "react";


import {
  // Close as CloseIcon,
  Business,
  Work,
  School,
  Assignment,
  Groups,
} from "@mui/icons-material";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  Typography,
  MenuItem,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  IconButton,
  CircularProgress,
  Tooltip,
  Stack,
  TableContainer,
  Paper,
  Divider,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import RefreshIcon from "@mui/icons-material/Refresh";
import DownloadIcon from "@mui/icons-material/Download";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CloseIcon from "@mui/icons-material/Close";
import LockIcon from "@mui/icons-material/Lock";

import {
  getAllJobs,
  getAllCompanies,
  addJob,
  updateJob,
  deleteJob,
} from "../../api/api";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// ================= INITIAL FORM =================

const initialForm = {
  company: "",
  title: "",
  description: "",
  jobType: "Full-time",
  location: "",
  package: "",
  minCgpa: 0,
  minPercentage: 0,
  maxBacklogs: 0,
  passingYear: "",
  deadline: "",
  status: "Open",
};

// ================= COMPONENT =================

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // Confirmation popup
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  // ================= FETCH DATA =================

  const fetchData = async () => {
    try {
      setLoading(true);

      const [jobRes, companyRes] = await Promise.all([
        getAllJobs(),
        getAllCompanies(),
      ]);

      const jobData = Array.isArray(jobRes.data)
        ? jobRes.data
        : jobRes.data?.jobs || [];

      const companyData = Array.isArray(companyRes.data)
        ? companyRes.data
        : companyRes.data?.companies || [];

      setJobs(jobData);
      setCompanies(companyData);

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Failed to load jobs and companies."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ================= FORM INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= ADD JOB =================

  const handleAdd = () => {
    setEditId(null);
    setForm({ ...initialForm });
    setOpen(true);
  };

  // ================= EDIT JOB =================

  const handleEdit = (job) => {
    setEditId(job._id);

    setForm({
      company: job.company?._id || job.company || "",
      title: job.title || "",
      description: job.description || "",
      jobType: job.jobType || "Full-time",
      location: job.location || "",
      package: job.package ?? "",
      minCgpa: job.eligibility?.minCgpa ?? 0,
      minPercentage: job.eligibility?.minPercentage ?? 0,
      maxBacklogs: job.eligibility?.maxBacklogs ?? 0,
      passingYear: job.eligibility?.passingYear ?? "",
      deadline: job.deadline
        ? new Date(job.deadline).toISOString().slice(0, 10)
        : "",
      status: job.status || "Open",
    });

    setOpen(true);
  };


  //////
  const departments = [
  "Engineering",
  "Management",
  "Computer Applications",
  "Civil Engineering",
  "Information Technology",
];

const branches = [
  "CSE",
  "MCA",
  "Civil",
  "IT",
  "BCA",
];
// 
  // ================= CLOSE FORM =================

  const handleCloseForm = () => {
    if (saving) return;

    setOpen(false);
    setEditId(null);
    setForm({ ...initialForm });
  };

  // ================= ADD / UPDATE JOB =================

  const handleSubmit = async () => {
    if (!form.company || !form.title.trim() || !form.deadline) {
      toast.warning("Please fill all required fields.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        company: form.company,
        title: form.title.trim(),
        description: form.description,
        jobType: form.jobType,
        location: form.location,
        package:
          form.package === "" ? 0 : Number(form.package),

        eligibility: {
          minCgpa: Number(form.minCgpa),
          minPercentage: Number(form.minPercentage),
          maxBacklogs: Number(form.maxBacklogs),
          degrees: ["MCA", "BCA", "B.Tech", "M.Tech "],
          branches: [],
          passingYear: Number(form.passingYear),
        },

        deadline: form.deadline,
        status: form.status,
      };

      if (editId) {
        await updateJob(editId, payload);
        toast.success("Job updated successfully!");
      } else {
        await addJob(payload);
        toast.success("New job created successfully!");
      }

      setOpen(false);
      setEditId(null);
      setForm({ ...initialForm });

      await fetchData();

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Failed to save job."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= OPEN CONFIRMATION =================

  const openConfirmation = (action, job) => {
    setPendingAction(action);
    setSelectedJob(job);
    setConfirmOpen(true);
  };

  // ================= CONFIRM ACTION =================

  const handleConfirmAction = async () => {
    if (!selectedJob || !pendingAction) return;

    try {
      setSaving(true);

      if (pendingAction === "Close") {
        await updateJob(selectedJob._id, {
          status: "Closed",
        });

        toast.success("Job closed successfully!");
      }

      if (pendingAction === "Reopen") {
        await updateJob(selectedJob._id, {
          status: "Open",
        });

        toast.success("Job reopened successfully!");
      }

      if (pendingAction === "Delete") {
        await deleteJob(selectedJob._id);

        toast.success("Job deleted successfully!");
      }

      setConfirmOpen(false);
      setSelectedJob(null);
      setPendingAction("");

      await fetchData();

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        (pendingAction === "Delete"
          ? "Unable to delete job. Jobs with applications may not be deleted."
          : "Operation failed.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= CLOSE CONFIRMATION =================

  const handleCloseConfirmation = () => {
    if (saving) return;

    setConfirmOpen(false);
    setSelectedJob(null);
    setPendingAction("");
  };


  //================dilog box for confirmation========================

const dialogInputStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2,
    backgroundColor: "#FFFFFF",
    "&:hover fieldset": {
      borderColor: "#4055C8",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#4055C8",
    },
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#4055C8",
  },
};


  // ================= TEMPLATE DOWNLOAD =================

  const downloadTemplate = (type) => {
    try {
      const headers = [
        "Student Name",
        "Email",
        "Company",
        "Job Role",
        "Status",
        "Remarks",
      ];

      const csvContent =
        headers.map((value) => `"${value}"`).join(",") + "\n";

      const blob = new Blob(
        [csvContent],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${type}_Template.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      toast.success(`${type} template downloaded!`);

    } catch (err) {
      toast.error("Unable to download template.");
    }
  };

  // ================= DATE FORMAT =================

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ================= JOB STATUS =================

  const isResultDeclared = (job) =>
    job.resultsDeclared === true ||
    job.status === "Results Declared";

  const isExpired = (job) => {
    if (!job.deadline) return false;

    const deadline = new Date(job.deadline);
    deadline.setHours(23, 59, 59, 999);

    return deadline.getTime() < Date.now();
  };

  const getStatus = (job) => {
    if (isResultDeclared(job)) return "Results Declared";

    if (isExpired(job)) return "Expired";

    return job.status || "Closed";
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Open":
        return {
          backgroundColor: "#E4F6EA",
          color: "#188344",
        };

      case "Expired":
        return {
          backgroundColor: "#FFF1D6",
          color: "#946200",
        };

      case "Results Declared":
        return {
          backgroundColor: "#EEEEEE",
          color: "#555555",
        };

      default:
        return {
          backgroundColor: "#FCE8E8",
          color: "#B42318",
        };
    }
  };

  // ================= UI =================

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: { xs: 2, md: 3 },
        px: { xs: 1, sm: 2, md: 3 },
      }}
    >
      <ToastContainer
        position="top-right"
        autoClose={2500}
        theme="colored"
        newestOnTop
      />

      {/* ================= HEADER ================= */}

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
        mb={4}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          color="#252525"
        >
          Jobs & Eligibility
        </Typography>

        <Stack
          direction="row"
          spacing={1}
          flexWrap="wrap"
          useFlexGap
        >
          <Button
            startIcon={<DownloadIcon />}
            onClick={() => downloadTemplate("Shortlist")}
            sx={{
              color: "#444",
              textTransform: "none",
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            Shortlist Template
          </Button>

          <Button
            startIcon={<DownloadIcon />}
            onClick={() => downloadTemplate("Selection")}
            sx={{
              color: "#444",
              textTransform: "none",
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            Selection Template
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAdd}
            sx={{
              backgroundColor: "#4055C8",
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 600,
              px: 2.5,
              boxShadow: "none",

              "&:hover": {
                backgroundColor: "#3045B5",
                boxShadow: "none",
              },
            }}
          >
            Create job
          </Button>
        </Stack>
      </Box>

      {/* ================= JOB TABLE ================= */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid #E8EAF0",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            width: "100%",
            overflowX: "auto",
          }}
        >
          <Table
            sx={{
              minWidth: 1150,

              "& .MuiTableCell-root": {
                borderBottom: "1px solid #EEEEEE",
                px: 1.5,
                py: 1.8,
              },
            }}
          >
            {/* TABLE HEADER */}

            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#F3F5F9",
                }}
              >
                {[
                  "Company",
                  "Role",
                  "Package",
                  "Eligibility",
                  "Deadline",
                  "Applicants",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <TableCell
                    key={heading}
                    sx={{
                      fontWeight: 700,
                      color: "#343A40",
                      fontSize: 13,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* TABLE BODY */}

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <CircularProgress size={28} />
                    <Typography mt={1} color="text.secondary">
                      Loading jobs...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : jobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography py={3} color="text.secondary">
                      No jobs available. Create your first job.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                jobs.map((job) => {
                  const status = getStatus(job);
                  const declared = isResultDeclared(job);

                  return (
                    <TableRow
                      key={job._id}
                      hover
                      sx={{
                        "&:hover": {
                          backgroundColor: "#F8FAFF",
                        },
                      }}
                    >
                      {/* COMPANY */}

                      <TableCell>
                        <Typography
                          fontSize={13}
                          fontWeight={600}
                          color="#30343B"
                        >
                          {job.company?.name || "Unknown"}
                        </Typography>
                      </TableCell>

                      {/* ROLE */}

                      <TableCell>
                        <Typography
                          fontSize={13}
                          fontWeight={600}
                        >
                          {job.title}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                        >
                          {job.jobType || "Full-time"}
                        </Typography>
                      </TableCell>

                      {/* PACKAGE */}

                      <TableCell>
                        <Typography
                          fontSize={13}
                          whiteSpace="nowrap"
                        >
                          {job.package != null && job.package !== ""
                            ? `${job.package} LPA`
                            : "—"}
                        </Typography>
                      </TableCell>

                      {/* ELIGIBILITY */}

                      <TableCell sx={{ minWidth: 210 }}>
                        <Typography fontSize={12}>
                          CGPA ≥ {job.eligibility?.minCgpa ?? 0}
                          {" · "}
                          {job.eligibility?.minPercentage ?? 0}%
                          {" · "}
                          Backlogs ≤ {job.eligibility?.maxBacklogs ?? 0}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                          sx={{
                            mt: 0.5,
                            maxWidth: 210,
                            whiteSpace: "normal",
                          }}
                        >
                          {job.eligibility?.degrees?.join(", ") ||
                            "All degrees"}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                        >
                          Batch {job.eligibility?.passingYear || "—"}
                        </Typography>
                      </TableCell>

                      {/* DEADLINE */}

                      <TableCell>
                        <Typography
                          fontSize={12}
                          whiteSpace="nowrap"
                        >
                          {formatDate(job.deadline)}
                        </Typography>

                        {isExpired(job) && !declared && (
                          <Typography
                            fontSize={11}
                            color="error.main"
                          >
                            Expired
                          </Typography>
                        )}
                      </TableCell>

                      {/* APPLICANTS */}

                      <TableCell>
                        <Typography fontSize={13}>
                          {job.applicationCount ?? 0}
                        </Typography>
                      </TableCell>

                      {/* STATUS */}

                      <TableCell>
                        <Chip
                          size="small"
                          icon={
                            declared ? (
                              <LockIcon
                                sx={{ fontSize: "14px !important" }}
                              />
                            ) : undefined
                          }
                          label={status}
                          sx={{
                            ...getStatusStyle(status),
                            fontWeight: 600,
                            fontSize: 11,
                            height: 25,
                            whiteSpace: "nowrap",
                          }}
                        />
                      </TableCell>

                      {/* ACTIONS */}

                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          sx={{ minWidth: "max-content" }}
                        >
                          {/* EDIT */}

                          <Tooltip title="Edit Job">
                            <Button
                              size="small"
                              onClick={() => handleEdit(job)}
                              disabled={declared}
                              sx={{
                                color: "#444",
                                textTransform: "none",
                                minWidth: "auto",
                                fontSize: 12,
                              }}
                            >
                              Edit
                            </Button>
                          </Tooltip>

                          {/* CLOSE / REOPEN */}

                          {job.status === "Open" ? (
                            <Tooltip title="Close Job">
                              <Button
                                size="small"
                                onClick={() =>
                                  openConfirmation("Close", job)
                                }
                                disabled={declared}
                                sx={{
                                  color: "#777",
                                  textTransform: "none",
                                  minWidth: "auto",
                                  fontSize: 12,
                                }}
                              >
                                Close
                              </Button>
                            </Tooltip>
                          ) : (
                            <Tooltip title="Reopen Job">
                              <Button
                                size="small"
                                onClick={() =>
                                  openConfirmation("Reopen", job)
                                }
                                disabled={declared}
                                sx={{
                                  color: "#444",
                                  textTransform: "none",
                                  minWidth: "auto",
                                  fontSize: 12,
                                }}
                              >
                                Reopen
                              </Button>
                            </Tooltip>
                          )}

                          {/* DECLARE FINAL */}

                          {!declared && job.status !== "Open" && (
                            <Tooltip title="Final result declaration">
                              <Button
                                size="small"
                                variant="contained"
                                startIcon={<EmojiEventsIcon />}
                                onClick={() =>
                                  toast.info(
                                    "Use the Results page to declare applicant results."
                                  )
                                }
                                sx={{
                                  whiteSpace: "nowrap",
                                  textTransform: "none",
                                  fontSize: 11,
                                  backgroundColor: "#6254C7",
                                  boxShadow: "none",
                                  "&:hover": {
                                    backgroundColor: "#5043AD",
                                  },
                                }}
                              >
                                Declare Final
                              </Button>
                            </Tooltip>
                          )}

                          {/* RESULTS DECLARED */}

                          {declared && (
                            <Chip
                              size="small"
                              icon={<LockIcon />}
                              label="Locked"
                            />
                          )}

                          {/* DELETE */}

                          <Tooltip title="Delete Job">
                            <span>
                              <Button
                                size="small"
                                variant="contained"
                                color="error"
                                disabled={declared}
                                onClick={() =>
                                  openConfirmation("Delete", job)
                                }
                                sx={{
                                  textTransform: "none",
                                  minWidth: "auto",
                                  fontSize: 12,
                                  boxShadow: "none",
                                  "&:hover": {
                                    boxShadow: "none",
                                  },
                                }}
                              >
                                Delete
                              </Button>
                            </span>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* TABLE FOOTER */}

        {!loading && jobs.length > 0 && (
          <Box
            px={2}
            py={1.5}
            borderTop="1px solid #EEEEEE"
          >
            <Typography
              fontSize={12}
              color="text.secondary"
            >
              Total {jobs.length} placement jobs
            </Typography>
          </Box>
        )}
      </Card>

      {/* ================= ADD / EDIT JOB DIALOG ================= */}

{/*  */}

<Dialog
  open={open}
  onClose={handleCloseForm}
  fullWidth
  maxWidth="md"
  PaperProps={{
    sx: {
      borderRadius: 3,
      overflow: "hidden",
      boxShadow: "0 15px 45px rgba(30,64,175,0.15)",
      display: "flex",
     
    },
  }}
>
  {/* HEADER */}
  <DialogTitle
    sx={{
     
      color: "#fff",
      background: "linear-gradient(135deg, #1565C0, #3949AB)",
      
    }}
  >
    <Stack direction="row" sx={{ width: "100%" , display: "flex", justifyContent: "space-between", alignItems: "center"}}>
      <Box>
        <Stack direction="row" spacing={1} alignItems="center">
          <Work />
          <Typography variant="h6" fontWeight={700}>
            {editId ? "Edit Job Details" : "Create New Job"}
          </Typography>
        </Stack>

        <Typography variant="body2" sx={{ color: "#E3F2FD", mt: 0.5 }}>
          {editId
            ? "Update job information and eligibility criteria"
            : "Create a new placement opportunity for students"}
        </Typography>
      </Box>

      <IconButton
        onClick={handleCloseForm}
        disabled={saving}
        sx={{
          color: "#fff",
          backgroundColor: "rgba(255,255,255,0.15)",
          "&:hover": {
            backgroundColor: "rgba(255,255,255,0.3)",
          },
        }}
      >
        <CloseIcon />
      </IconButton>
    </Stack>
  </DialogTitle>

  {/* FORM CONTENT */}
  <DialogContent
    sx={{
      p: { xs: 2, sm: 3, md: 2 },
      backgroundColor: "#F7F9FE",
      // padding:" 24px 32px",
      
    }}
  >
    <Grid container spacing={4} sx={{ mt: 2}}>

      {/* COMPANY INFORMATION */}
      <Grid item xs={12}>
        <Stack direction="row" spacing={1} alignItems="center">
         
          <Typography fontWeight={700} color="#1E40AF">
            Company Information
          </Typography>
        </Stack>
        
      </Grid>

      <Grid item xs={12} sx={{ spacing: 1 , height: "100%" , width:"200px "}}>
        <TextField
          select
          fullWidth
          size="small"
          label="Select Company"
          name="company"
          value={form.company}
          onChange={handleChange}
          required
          sx={{dialogInputStyle , }}
        >
          {companies.map((company) => (
            <MenuItem key={company._id} value={company._id}>
              {company.name}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      {/* JOB DETAILS */}
      <Grid item xs={12}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography fontWeight={700} color="#1E40AF">
            Job Details
          </Typography>
        </Stack>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          size="small"
          label="Job Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          sx={dialogInputStyle}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          size="small"
          label="Location"
          name="location"
          value={form.location}
          onChange={handleChange}
          sx={dialogInputStyle}
        />
      </Grid>

      <Grid item xs={12}>
        <TextField
          fullWidth
          multiline
          rows={3}
          size="small"
          label="Job Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          sx={dialogInputStyle}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          select
          fullWidth
          size="small"
          label="Job Type"
          name="jobType"
          value={form.jobType}
          onChange={handleChange}
          sx={dialogInputStyle}
        >
          <MenuItem value="Full-time">Full-time</MenuItem>
          <MenuItem value="Internship">Internship</MenuItem>
          <MenuItem value="Internship + PPO">Internship + PPO</MenuItem>
        </TextField>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          size="small"
          type="number"
          label="Package (LPA)"
          name="package"
          value={form.package}
          onChange={handleChange}
          inputProps={{ min: 0 }}
          sx={dialogInputStyle}
        />
      </Grid>

      {/* DEPARTMENT AND BRANCH */}
      <Grid item xs={12}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography fontWeight={700} color="#1E40AF">
            Department & Branch Eligibility
          </Typography>
        </Stack>
      </Grid>

      <Grid item xs={12} sm={6} sx={{ height: "100%" , width:"200px "}}>
        <TextField
          select
          fullWidth
          size="small"
          label="Department"
          name="department"
          value={form.department || ""}
          onChange={handleChange}
          sx={dialogInputStyle}
        >
          {departments.map((department) => (
            <MenuItem key={department} value={department}>
              {department}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      <Grid item xs={12} sm={6} sx={{ height: "100%" , width:"200px "}}>
        <TextField
          select
          fullWidth
          size="small"
          label="Eligible Branches"
          name="branches"
          value={form.branches || []}
          onChange={handleChange}
          SelectProps={{
            multiple: true,
            renderValue: (selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5  }}>
                {selected.map((branch) => (
                  <Chip
                    key={branch}
                    label={branch}
                    size="small"
                    color="primary"
                  />
                ))}
              </Box>
            ),
          }}
          sx={dialogInputStyle}
        >
          {branches.map((branch) => (
            <MenuItem key={branch} value={branch}>
              {branch}
            </MenuItem>
          ))}
        </TextField>
      </Grid>

      {/* ELIGIBILITY */}
      <Grid item xs={12}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography fontWeight={700} color="#1E40AF">
            Academic Eligibility Criteria
          </Typography>
        </Stack>
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          size="small"
          type="number"
          label="Minimum CGPA"
          name="minCgpa"
          value={form.minCgpa}
          onChange={handleChange}
          inputProps={{ min: 0, max: 10, step: 0.1 }}
          sx={dialogInputStyle}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          size="small"
          type="number"
          label="Minimum Percentage"
          name="minPercentage"
          value={form.minPercentage}
          onChange={handleChange}
          inputProps={{ min: 0, max: 100 }}
          sx={dialogInputStyle}
        />
      </Grid>

      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          size="small"
          type="number"
          label="Maximum Backlogs"
          name="maxBacklogs"
          value={form.maxBacklogs}
          onChange={handleChange}
          inputProps={{ min: 0 }}
          sx={dialogInputStyle}
        />
      </Grid>

      <Grid item xs={12} sm={6} >
        <TextField
          fullWidth
          size="small"
          type="number"
          label="Passing Year"
          name="passingYear"
          value={form.passingYear}
          onChange={handleChange}
          placeholder="2027"
          sx={dialogInputStyle}
        />
      </Grid>

      {/* APPLICATION SETTINGS */}
      <Grid item xs={15} alignItems="center" sx={{ mt:2 }}>
        <Stack direction="row" spacing={5} alignItems="center">
          <Typography fontWeight={700} color="#1E40AF">
            Application Settings 
          </Typography>
        </Stack>
      </Grid>

      <Grid item xs={12} sm={6}>
        Application Deadline
        <TextField
          fullWidth
          size="small"
          type="date"
          // label="Application Deadline"
          name="deadline"
          value={form.deadline}
          onChange={handleChange}
          InputLabelProps={{ shrink: true  }}
          required
          sx={dialogInputStyle}
        />
        
      </Grid>

      <Grid item xs={12} sm={6}alignItems="center" sx={{ mt:2 }}>
        <TextField
          select
          fullWidth
          size="small"
          label="Job Status"
          name="status"
          value={form.status}
          onChange={handleChange}
          sx={dialogInputStyle}
        >
          <MenuItem value="Open">Open</MenuItem>
          <MenuItem value="Closed">Closed</MenuItem>
        </TextField>
      </Grid>

    </Grid>
  </DialogContent>

  {/* FOOTER */}
  <DialogActions
    sx={{
      px: 3,
      py: 2,
      borderTop: "1px solid #E5EAF5",
      backgroundColor: "#fff",
      gap: 1,
    }}
  >
    <Button
      variant="outlined"
      color="inherit"
      onClick={handleCloseForm}
      disabled={saving}
      sx={{
        borderRadius: 2,
        textTransform: "none",
        px: 3,
      }}
    >
      Cancel
    </Button>

    <Button
      variant="contained"
      onClick={handleSubmit}
      disabled={
        saving ||
        !form.company ||
        !form.title.trim() ||
        !form.deadline
      }
      sx={{
        // background: "linear-gradient(135deg, #1565C0, #3949AB)",
        borderRadius: 2,
        textTransform: "none",
        px: 3,
        fontWeight: 600,
        boxShadow: "none",
        "&:hover": {
          background: "#283593",
          boxShadow: "none",
                  // color: "#fff",

        },
      }}
    >
      {saving
        ? "Saving..."
        : editId
          ? "Update Job"
          : "Create Job"}
    </Button>
  </DialogActions>
</Dialog>



      {/* ================= CONFIRMATION DIALOG ================= */}

      <Dialog
        open={confirmOpen}
        onClose={handleCloseConfirmation}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            color:
              pendingAction === "Delete"
                ? "#DC2626"
                : "#303F9F",
          }}
        >
          Confirm {pendingAction}
        </DialogTitle>

        <DialogContent>
          <Typography color="text.secondary">
            Are you sure you want to{" "}
            {pendingAction?.toLowerCase()} the job{" "}
            <b>{selectedJob?.title}</b>?
          </Typography>

          {pendingAction === "Delete" && (
            <Typography
              color="error"
              fontSize={13}
              mt={1}
            >
              This action cannot be undone. Jobs with applications
              may be protected by your backend.
            </Typography>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            color="inherit"
            onClick={handleCloseConfirmation}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color={
              pendingAction === "Delete"
                ? "error"
                : "primary"
            }
            onClick={handleConfirmAction}
            disabled={saving}
          >
            {saving
              ? "Processing..."
              : `Yes, ${pendingAction}`}
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default ManageJobs;
