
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

import React, { useEffect, useState } from "react";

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
  Alert,
  CircularProgress,
  Tooltip,
  Stack,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import RefreshIcon from "@mui/icons-material/Refresh";

import {
  getAllJobs,
  getAllCompanies,
  addJob,
  updateJob,
  deleteJob,
} from "../../api/api";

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
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ================= FETCH DATA =================

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [jobRes, companyRes] = await Promise.all([
        getAllJobs(),
        getAllCompanies(),
      ]);

      const jobData = Array.isArray(jobRes.data)
        ? jobRes.data
        : jobRes.data.jobs || [];

      const companyData = Array.isArray(companyRes.data)
        ? companyRes.data
        : companyRes.data.companies || [];

      setJobs(jobData);
      setCompanies(companyData);

    } catch (err) {
      setError(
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

  // ================= OPEN ADD DIALOG =================

  const handleAdd = () => {
    setEditId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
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

    setError("");
    setSuccess("");
    setOpen(true);
  };

  // ================= ADD / UPDATE JOB =================

  const handleSubmit = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        company: form.company,
        title: form.title.trim(),
        description: form.description,
        jobType: form.jobType,
        location: form.location,
        package: Number(form.package),
        eligibility: {
          minCgpa: Number(form.minCgpa),
          minPercentage: Number(form.minPercentage),
          maxBacklogs: Number(form.maxBacklogs),
          degrees: ["MCA", "BCA", "B.Tech", "M.Tech"],
          branches: [],
          passingYear: Number(form.passingYear),
        },
        deadline: form.deadline,
        status: form.status,
      };

      if (editId) {
        await updateJob(editId, payload);
        setSuccess("Job updated successfully!");
      } else {
        await addJob(payload);
        setSuccess("New job created successfully!");
      }

      setOpen(false);
      setEditId(null);
      setForm(initialForm);

      await fetchData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to save job."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= CLOSE JOB =================

  const handleCloseJob = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to close this job? Students will no longer be able to apply."
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await updateJob(id, {
        status: "Closed",
      });

      setSuccess("Job closed successfully!");

      await fetchData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to close job."
      );
    }
  };

  // ================= REOPEN JOB =================

  const handleReopenJob = async (id) => {
    const confirmed = window.confirm(
      "Do you want to reopen this job?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await updateJob(id, {
        status: "Open",
      });

      setSuccess("Job reopened successfully!");

      await fetchData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to reopen job."
      );
    }
  };

  // ================= PERMANENT DELETE =================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "WARNING: This will permanently delete this job from the database. This action cannot be undone. Continue?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteJob(id);

      setSuccess("Job permanently deleted!");

      await fetchData();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to delete job. Jobs with applications cannot be deleted."
      );
    }
  };

  // ================= STATISTICS =================

  const totalJobs = jobs.length;

  const openJobs = jobs.filter(
    (job) => job.status === "Open"
  ).length;

  const closedJobs = jobs.filter(
    (job) => job.status === "Closed"
  ).length;

  // ================= UI =================

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>

      {/* HEADER */}

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Manage Jobs
          </Typography>

          <Typography color="text.secondary">
            Create, edit, close and manage placement opportunities.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={fetchData}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAdd}
          >
            Add New Job
          </Button>
        </Stack>
      </Box>

      {/* ALERTS */}

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {success && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSuccess("")}
        >
          {success}
        </Alert>
      )}

      {/* STATISTICS */}

      <Grid container spacing={2} mb={3}>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Total Jobs
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {totalJobs}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Open Jobs
              </Typography>
              <Typography
                variant="h4"
                fontWeight="bold"
                color="success.main"
              >
                {openJobs}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Closed Jobs
              </Typography>
              <Typography
                variant="h4"
                fontWeight="bold"
                color="warning.main"
              >
                {closedJobs}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary">
                Companies
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {companies.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

      </Grid>

      {/* JOB TABLE */}

      <Card>
        <CardContent>

          <Typography variant="h6" fontWeight="bold" mb={2}>
            All Placement Jobs
          </Typography>

          {loading ? (
            <Box display="flex" justifyContent="center" p={5}>
              <CircularProgress />
            </Box>
          ) : (
            <Box sx={{ overflowX: "auto" }}>

              <Table>

                <TableHead>
                  <TableRow>
                    <TableCell><b>Company</b></TableCell>
                    <TableCell><b>Job Title</b></TableCell>
                    <TableCell><b>Location</b></TableCell>
                    <TableCell><b>Package</b></TableCell>
                    <TableCell><b>Job Type</b></TableCell>
                    <TableCell><b>Deadline</b></TableCell>
                    <TableCell><b>Applications</b></TableCell>
                    <TableCell><b>Status</b></TableCell>
                    <TableCell align="center"><b>Actions</b></TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>

                  {jobs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} align="center">
                        No jobs available. Add your first job.
                      </TableCell>
                    </TableRow>
                  ) : (
                    jobs.map((job) => (
                      <TableRow key={job._id} hover>

                        <TableCell>
                          {job.company?.name || "Unknown Company"}
                        </TableCell>

                        <TableCell>
                          {job.title}
                        </TableCell>

                        <TableCell>
                          {job.location || "-"}
                        </TableCell>

                        <TableCell>
                          {job.package != null
                            ? `${job.package} LPA`
                            : "-"}
                        </TableCell>

                        <TableCell>
                          {job.jobType}
                        </TableCell>

                        <TableCell>
                          {job.deadline
                            ? new Date(job.deadline).toLocaleDateString()
                            : "-"}
                        </TableCell>

                        <TableCell>
                          {job.applicationCount ?? 0}
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={job.status}
                            color={
                              job.status === "Open"
                                ? "success"
                                : "default"
                            }
                            size="small"
                          />
                        </TableCell>

                        {/* ACTION BUTTONS */}

                        <TableCell align="center">
                          <Stack
                            direction="row"
                            spacing={0}
                            justifyContent="center"
                          >

                            <Tooltip title="Edit Job">
                              <IconButton
                                color="primary"
                                onClick={() => handleEdit(job)}
                              >
                                <EditIcon />
                              </IconButton>
                            </Tooltip>

                            {job.status === "Open" ? (
                              <Tooltip title="Close Job">
                                <IconButton
                                  color="warning"
                                  onClick={() =>
                                    handleCloseJob(job._id)
                                  }
                                >
                                  <BlockIcon />
                                </IconButton>
                              </Tooltip>
                            ) : (
                              <Tooltip title="Reopen Job">
                                <IconButton
                                  color="success"
                                  onClick={() =>
                                    handleReopenJob(job._id)
                                  }
                                >
                                  <LockOpenIcon />
                                </IconButton>
                              </Tooltip>
                            )}

                            <Tooltip title="Permanently Delete">
                              <IconButton
                                color="error"
                                onClick={() =>
                                  handleDelete(job._id)
                                }
                              >
                                <DeleteIcon />
                              </IconButton>
                            </Tooltip>

                          </Stack>
                        </TableCell>

                      </TableRow>
                    ))
                  )}

                </TableBody>

              </Table>
            </Box>
          )}

        </CardContent>
      </Card>

      {/* ADD / EDIT JOB DIALOG */}

      <Dialog
        open={open}
        onClose={() => {
          if (!saving) {
            setOpen(false);
            setEditId(null);
            setForm(initialForm);
          }
        }}
        fullWidth
        maxWidth="md"
      >

        <DialogTitle>
          {editId ? "Edit Job Details" : "Add New Job"}
        </DialogTitle>

        <DialogContent>

          <Grid container spacing={2} sx={{ mt: 0.5 }}>

            {/* COMPANY */}

            <Grid item xs={12}>
              <TextField
                select
                fullWidth
                label="Select Company"
                name="company"
                value={form.company}
                onChange={handleChange}
                required
              >
                {companies.map((company) => (
                  <MenuItem
                    key={company._id}
                    value={company._id}
                  >
                    {company.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* JOB TITLE */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Job Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
              />
            </Grid>

            {/* LOCATION */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </Grid>

            {/* DESCRIPTION */}

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Job Description"
                name="description"
                value={form.description}
                onChange={handleChange}
              />
            </Grid>

            {/* JOB TYPE */}

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Job Type"
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
              >
                <MenuItem value="Full-time">
                  Full-time
                </MenuItem>

                <MenuItem value="Internship">
                  Internship
                </MenuItem>

                <MenuItem value="Internship + PPO">
                  Internship + PPO
                </MenuItem>
              </TextField>
            </Grid>

            {/* PACKAGE */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Package (LPA)"
                name="package"
                value={form.package}
                onChange={handleChange}
                inputProps={{ min: 0 }}
              />
            </Grid>

            {/* MIN CGPA */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Minimum CGPA"
                name="minCgpa"
                value={form.minCgpa}
                onChange={handleChange}
                inputProps={{ min: 0, max: 10, step: 0.1 }}
              />
            </Grid>

            {/* MIN PERCENTAGE */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Minimum Percentage"
                name="minPercentage"
                value={form.minPercentage}
                onChange={handleChange}
                inputProps={{ min: 0, max: 100 }}
              />
            </Grid>

            {/* MAX BACKLOGS */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Maximum Backlogs"
                name="maxBacklogs"
                value={form.maxBacklogs}
                onChange={handleChange}
                inputProps={{ min: 0 }}
              />
            </Grid>

            {/* PASSING YEAR */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Passing Year"
                name="passingYear"
                value={form.passingYear}
                onChange={handleChange}
                placeholder="2027"
              />
            </Grid>

            {/* DEADLINE */}

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="date"
                label="Application Deadline"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                required
              />
            </Grid>

            {/* STATUS */}

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Job Status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <MenuItem value="Open">Open</MenuItem>
                <MenuItem value="Closed">Closed</MenuItem>
              </TextField>
            </Grid>

          </Grid>

        </DialogContent>

        <DialogActions sx={{ p: 2 }}>

          <Button
            onClick={() => {
              setOpen(false);
              setEditId(null);
              setForm(initialForm);
            }}
            disabled={saving}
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
          >
            {saving
              ? "Saving..."
              : editId
                ? "Update Job"
                : "Create Job"}
          </Button>

        </DialogActions>

      </Dialog>

    </Container>
  );
};

export default ManageJobs;
