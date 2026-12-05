// // import React from 'react'

// // const Interviews = () => {
// //   return (
// //     <div>
      
// //     </div>
// //   )
// // }

// // export default Interviews

// import React, { useEffect, useState, useCallback } from "react";
// import axios from "axios";

// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   Grid,
//   TextField,
//   MenuItem,
//   Chip,
//   Divider,
//   Stack,
//   Alert,
//   CircularProgress,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   IconButton,
//   Tooltip,
// } from "@mui/material";

// import {
//   Add,
//   Delete,
//   Event,
//   AccessTime,
//   Business,
//   VideoCall,
//   LocationOn,
//   Refresh,
//   Work,
// } from "@mui/icons-material";

// // API CONFIGURATION
// const API_URL = "http://localhost:8080/api/interviews";

// const getToken = () => {
//   const loggedUser = JSON.parse(
//     localStorage.getItem("loggedUser") || "{}"
//   );

//   return (
//     localStorage.getItem("token") ||
//     localStorage.getItem("accessToken") ||
//     loggedUser.token ||
//     loggedUser.accessToken
//   );
// };

// const getUserRole = () => {
//   const user = JSON.parse(
//     localStorage.getItem("loggedUser") || "{}"
//   );

//   return user.role?.toLowerCase();
// };

// const getHeaders = () => ({
//   Authorization: `Bearer ${getToken()}`,
//   "Content-Type": "application/json",
// });

// const initialForm = {
//   applicationId: "",
//   roundNumber: 1,
//   roundName: "",
//   date: "",
//   time: "",
//   mode: "Online",
//   venue: "",
// };

// export default function Interviews() {
//   const role = getUserRole();
//   const isAdmin = role === "admin";

//   const [interviews, setInterviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);

//   const [openDialog, setOpenDialog] = useState(false);
//   const [form, setForm] = useState(initialForm);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // FETCH INTERVIEWS
//   const fetchInterviews = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const endpoint = isAdmin
//         ? API_URL
//         : `${API_URL}/my`;

//       const response = await axios.get(endpoint, {
//         headers: getHeaders(),
//       });

//       setInterviews(
//         Array.isArray(response.data) ? response.data : []
//       );
//     } catch (err) {
//       console.error("Interview API Error:", err);

//       setError(
//         err.response?.data?.message ||
//         "Unable to load interviews. Please check your API and login."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [isAdmin]);

//   useEffect(() => {
//     fetchInterviews();
//   }, [fetchInterviews]);

//   // FORM INPUT CHANGE
//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   // OPEN DIALOG
//   const handleOpen = () => {
//     setForm(initialForm);
//     setError("");
//     setSuccess("");
//     setOpenDialog(true);
//   };

//   // CLOSE DIALOG
//   const handleClose = () => {
//     setOpenDialog(false);
//   };

//   // SCHEDULE INTERVIEW - ADMIN
//   const handleSchedule = async (e) => {
//     e.preventDefault();

//     try {
//       setSubmitting(true);
//       setError("");
//       setSuccess("");

//       const payload = {
//         applicationId: form.applicationId.trim(),
//         roundNumber: Number(form.roundNumber),
//         roundName: form.roundName,
//         date: form.date,
//         time: form.time,
//         mode: form.mode,
//         venue: form.venue,
//       };

//       await axios.post(API_URL, payload, {
//         headers: getHeaders(),
//       });

//       setSuccess("Interview scheduled successfully!");

//       setOpenDialog(false);
//       setForm(initialForm);

//       await fetchInterviews();
//     } catch (err) {
//       console.error("Schedule Error:", err);

//       setError(
//         err.response?.data?.message ||
//         "Failed to schedule interview."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // CANCEL INTERVIEW - ADMIN
//   const handleDelete = async (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to cancel this interview?"
//     );

//     if (!confirmDelete) return;

//     try {
//       setError("");
//       setSuccess("");

//       await axios.delete(`${API_URL}/${id}`, {
//         headers: getHeaders(),
//       });

//       setSuccess("Interview cancelled successfully!");

//       await fetchInterviews();
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Failed to cancel interview."
//       );
//     }
//   };

//   // DATE FORMAT
//   const formatDate = (date) => {
//     if (!date) return "Not available";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // INTERVIEW CARD
//   const InterviewCard = ({ interview }) => {
//     const studentName =
//       interview.student?.name || "Student";

//     const companyName =
//       interview.job?.company?.name || "Company";

//     const jobTitle =
//       interview.job?.title || "Job Position";

//     return (
//       <Card
//         elevation={2}
//         sx={{
//           height: "100%",
//           borderRadius: 3,
//           border: "1px solid #e5e7eb",
//           transition: "0.3s",
//           "&:hover": {
//             boxShadow: 5,
//             transform: "translateY(-3px)",
//           },
//         }}
//       >
//         <CardContent sx={{ p: 3 }}>

//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={2}
//           >
//             <Chip
//               label={`Round ${interview.roundNumber || 1}`}
//               color="primary"
//               variant="outlined"
//             />

//             <Chip
//               label={interview.mode || "Online"}
//               color={
//                 interview.mode === "Online"
//                   ? "success"
//                   : "warning"
//               }
//               size="small"
//             />
//           </Stack>

//           <Typography variant="h6" fontWeight={700}>
//             {interview.roundName || "Interview"}
//           </Typography>

//           <Stack spacing={1.5} mt={2}>

//             <Stack direction="row" spacing={1}>
//               <Business color="primary" />
//               <Typography variant="body2">
//                 {companyName}
//               </Typography>
//             </Stack>

//             <Stack direction="row" spacing={1}>
//               <Work color="primary" />
//               <Typography variant="body2">
//                 {jobTitle}
//               </Typography>
//             </Stack>

//             {isAdmin && (
//               <Stack direction="row" spacing={1}>
//                 <Typography fontWeight={600} variant="body2">
//                   Student:
//                 </Typography>
//                 <Typography variant="body2">
//                   {studentName}
//                 </Typography>
//               </Stack>
//             )}

//             <Stack direction="row" spacing={1}>
//               <Event color="primary" />
//               <Typography variant="body2">
//                 {formatDate(interview.date)}
//               </Typography>
//             </Stack>

//             <Stack direction="row" spacing={1}>
//               <AccessTime color="primary" />
//               <Typography variant="body2">
//                 {interview.time || "Time not available"}
//               </Typography>
//             </Stack>

//             <Stack direction="row" spacing={1}>
//               {interview.mode === "Online" ? (
//                 <VideoCall color="primary" />
//               ) : (
//                 <LocationOn color="primary" />
//               )}

//               <Typography
//                 variant="body2"
//                 sx={{ wordBreak: "break-word" }}
//               >
//                 {interview.venue || "Details not provided"}
//               </Typography>
//             </Stack>

//           </Stack>

//           <Divider sx={{ my: 2 }} />

//           {isAdmin && (
//             <Button
//               fullWidth
//               color="error"
//               variant="outlined"
//               startIcon={<Delete />}
//               onClick={() => handleDelete(interview._id)}
//             >
//               Cancel Interview
//             </Button>
//           )}

//         </CardContent>
//       </Card>
//     );
//   };

//   if (!getToken()) {
//     return (
//       <Box p={3}>
//         <Alert severity="warning">
//           Please login to view interviews.
//         </Alert>
//       </Box>
//     );
//   }

//   if (!["admin", "student"].includes(role)) {
//     return (
//       <Box p={3}>
//         <Alert severity="error">
//           User role not found. Please login again.
//         </Alert>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>

//       {/* HEADER */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             {isAdmin
//               ? "Manage Interviews"
//               : "My Interviews"}
//           </Typography>

//           <Typography color="text.secondary" mt={1}>
//             {isAdmin
//               ? "Schedule and manage student interviews."
//               : "View your upcoming placement interviews."}
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={1}>
//           <Tooltip title="Refresh Interviews">
//             <IconButton
//               onClick={fetchInterviews}
//               color="primary"
//             >
//               <Refresh />
//             </IconButton>
//           </Tooltip>

//           {isAdmin && (
//             <Button
//               variant="contained"
//               startIcon={<Add />}
//               onClick={handleOpen}
//             >
//               Schedule Interview
//             </Button>
//           )}
//         </Stack>
//       </Stack>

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

//       {/* INTERVIEW COUNT */}
//       <Card sx={{ mb: 3, borderRadius: 3 }}>
//         <CardContent>
//           <Stack
//             direction="row"
//             alignItems="center"
//             spacing={2}
//           >
//             <Event color="primary" sx={{ fontSize: 35 }} />

//             <Box>
//               <Typography variant="h5" fontWeight={700}>
//                 {interviews.length}
//               </Typography>

//               <Typography color="text.secondary">
//                 {isAdmin
//                   ? "Total Scheduled Interviews"
//                   : "My Scheduled Interviews"}
//               </Typography>
//             </Box>
//           </Stack>
//         </CardContent>
//       </Card>

//       {/* LOADING */}
//       {loading ? (
//         <Box
//           display="flex"
//           justifyContent="center"
//           p={6}
//         >
//           <CircularProgress />
//         </Box>
//       ) : interviews.length === 0 ? (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent sx={{ textAlign: "center", py: 7 }}>
//             <Event
//               sx={{
//                 fontSize: 65,
//                 color: "text.disabled",
//                 mb: 2,
//               }}
//             />

//             <Typography variant="h6" fontWeight={600}>
//               No Interviews Found
//             </Typography>

//             <Typography color="text.secondary" mt={1}>
//               {isAdmin
//                 ? "No interviews have been scheduled yet."
//                 : "You don't have any scheduled interviews yet."}
//             </Typography>

//             {isAdmin && (
//               <Button
//                 sx={{ mt: 2 }}
//                 variant="contained"
//                 startIcon={<Add />}
//                 onClick={handleOpen}
//               >
//                 Schedule First Interview
//               </Button>
//             )}
//           </CardContent>
//         </Card>
//       ) : (
//         <Grid container spacing={3}>
//           {interviews.map((interview) => (
//             <Grid
//               item
//               xs={12}
//               sm={6}
//               lg={4}
//               key={interview._id}
//             >
//               <InterviewCard interview={interview} />
//             </Grid>
//           ))}
//         </Grid>
//       )}

//       {/* ADMIN SCHEDULE DIALOG */}
//       {isAdmin && (
//         <Dialog
//           open={openDialog}
//           onClose={handleClose}
//           fullWidth
//           maxWidth="sm"
//         >
//           <DialogTitle fontWeight={700}>
//             Schedule New Interview
//           </DialogTitle>

//           <Box component="form" onSubmit={handleSchedule}>
//             <DialogContent dividers>

//               <Stack spacing={2}>

//                 <TextField
//                   label="Application ID"
//                   name="applicationId"
//                   value={form.applicationId}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                   placeholder="Enter shortlisted Application ID"
//                   helperText="Use the MongoDB Application document ID."
//                 />

//                 <TextField
//                   label="Round Number"
//                   name="roundNumber"
//                   type="number"
//                   value={form.roundNumber}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                   inputProps={{ min: 1 }}
//                 />

//                 <TextField
//                   label="Round Name"
//                   name="roundName"
//                   value={form.roundName}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                   placeholder="Technical Interview"
//                 />

//                 <TextField
//                   label="Interview Date"
//                   name="date"
//                   type="date"
//                   value={form.date}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                   InputLabelProps={{ shrink: true }}
//                   inputProps={{
//                     min: new Date().toISOString().split("T")[0],
//                   }}
//                 />

//                 <TextField
//                   label="Interview Time"
//                   name="time"
//                   type="time"
//                   value={form.time}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                   InputLabelProps={{ shrink: true }}
//                 />

//                 <TextField
//                   select
//                   label="Interview Mode"
//                   name="mode"
//                   value={form.mode}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                 >
//                   <MenuItem value="Online">
//                     Online
//                   </MenuItem>

//                   <MenuItem value="Offline">
//                     Offline
//                   </MenuItem>
//                 </TextField>

//                 <TextField
//                   label={
//                     form.mode === "Online"
//                       ? "Meeting Link"
//                       : "Interview Venue"
//                   }
//                   name="venue"
//                   value={form.venue}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                   placeholder={
//                     form.mode === "Online"
//                       ? "Enter Google Meet / Zoom link"
//                       : "Enter office address"
//                   }
//                 />

//               </Stack>
//             </DialogContent>

//             <DialogActions sx={{ p: 2 }}>
//               <Button
//                 onClick={handleClose}
//                 color="inherit"
//               >
//                 Cancel
//               </Button>

//               <Button
//                 type="submit"
//                 variant="contained"
//                 disabled={submitting}
//                 startIcon={<Add />}
//               >
//                 {submitting
//                   ? "Scheduling..."
//                   : "Schedule Interview"}
//               </Button>
//             </DialogActions>
//           </Box>
//         </Dialog>
//       )}

//     </Box>
//   );
// }

import React, { useEffect, useState, useCallback } from "react";
import {
  getAllInterviews,
  getMyInterviews,
  scheduleInterview,
  cancelInterview,
} from "../../api/api";

import {
  Box,
  Card,
  Typography,
  Button,
  TextField,
  MenuItem,
  Chip,
  Divider,
  Stack,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
} from "@mui/material";

import {
  Add,
  Delete,
  Event,
  AccessTime,
  Business,
  VideoCall,
  LocationOn,
  Refresh,
  Work,
  Visibility,
  Close,
} from "@mui/icons-material";

// USER ROLE
const getUserRole = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("loggedUser") || "{}"
    );
    return user.role?.toLowerCase();
  } catch {
    return "";
  }
};

// TOKEN CHECK
const getToken = () => {
  try {
    const user = JSON.parse(
      localStorage.getItem("loggedUser") || "{}"
    );

    return (
      localStorage.getItem("placementToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      user.token ||
      user.accessToken
    );
  } catch {
    return null;
  }
};

// INITIAL FORM
const initialForm = {
  applicationId: "",
  roundNumber: 1,
  roundName: "",
  date: "",
  time: "",
  mode: "Online",
  venue: "",
};

export default function Interviews() {
  let role = getUserRole();
  console.log("User Role:", role);
  const isAdmin = role === "admin";

  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);

  const [selectedInterview, setSelectedInterview] = useState(null);

  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  // console.log("interviews", interviews);

  // FETCH INTERVIEWS
  console.log("isAdmin", isAdmin);
const fetchInterviews = useCallback(async () => {
  try {
    setLoading(true);
    setError("");

    const response = isAdmin
      ? await getAllInterviews()
      : await getMyInterviews();

    console.log("Role:", role);
    console.log("Is Admin:", isAdmin);
    console.log("Interview Data:", response.data);

    const data = response.data;

    setInterviews(
      Array.isArray(data)
        ? data
        : data.interviews || []
    );

  } catch (err) {
    console.error("Interview Error:", err);

    setInterviews([]);

    setError(
      err.response?.data?.message ||
      "Unable to load interviews."
    );
  } finally {
    setLoading(false);
  }
}, [isAdmin, role]);

  useEffect(() => {
    fetchInterviews();
  }, [fetchInterviews]);

  // FORM CHANGE
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // OPEN SCHEDULE DIALOG
  const handleOpen = () => {
    setForm(initialForm);
    setError("");
    setSuccess("");
    setOpenDialog(true);
  };

  // CLOSE SCHEDULE DIALOG
  const handleClose = () => {
    if (submitting) return;
    setOpenDialog(false);
  };

  // SHOW INTERVIEW DETAILS
  const handleShowDetails = (interview) => {
    setSelectedInterview(interview);
    setOpenDetails(true);
  };

  // CLOSE DETAILS
  const handleCloseDetails = () => {
    setOpenDetails(false);
    setSelectedInterview(null);
  };

  // SCHEDULE INTERVIEW
  const handleSchedule = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const payload = {
        applicationId: form.applicationId.trim(),
        roundNumber: Number(form.roundNumber),
        roundName: form.roundName,
        date: form.date,
        time: form.time,
        mode: form.mode,
        venue: form.venue,
      };

      await API.post("/interviews", payload);

      setSuccess("Interview scheduled successfully!");

      setOpenDialog(false);
      setForm(initialForm);

      await fetchInterviews();
    } catch (err) {
      console.error("Schedule Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to schedule interview."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // DELETE INTERVIEW
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to cancel this interview?"
    );

    if (!confirmDelete) return;

    try {
      setError("");
      setSuccess("");

      await API.delete(`/interviews/${id}`);

      setSuccess("Interview cancelled successfully!");

      setOpenDetails(false);
      setSelectedInterview(null);

      await fetchInterviews();
    } catch (err) {
      console.error("Delete Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to cancel interview."
      );
    }
  };

  // DATE FORMAT
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // TIME FORMAT
  const formatTime = (time) => {
    return time || "Time not available";
  };

  // GET COMPANY NAME
  const getCompanyName = (interview) => {
    return interview.job?.company?.name || "Company";
  };

  // GET JOB ROLE
  const getJobTitle = (interview) => {
    return interview.job?.title || "Job Position";
  };

  // LOGIN VALIDATION
  if (!getToken()) {
    return (
      <Box p={3}>
        <Alert severity="warning">
          Please login to view interviews.
        </Alert>
      </Box>
    );
  }

  if (!["admin", "student"].includes(role)) {
    return (
      <Box p={3}>
        <Alert severity="error">
          User role not found. Please login again.
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
      }}
    >
      {/* HEADER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight={700}
            color="#172554"
          >
            {isAdmin ? "Manage Interviews" : "My Interviews"}
          </Typography>

          <Typography color="text.secondary" mt={1}>
            {isAdmin
              ? "Schedule and manage student interviews."
              : "View your upcoming placement interviews."}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Tooltip title="Refresh Interviews">
            <IconButton
              onClick={fetchInterviews}
              color="primary"
            >
              <Refresh />
            </IconButton>
          </Tooltip>

          {isAdmin && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpen}
              sx={{ borderRadius: 2 }}
            >
              Schedule Interview
            </Button>
          )}
        </Stack>
      </Stack>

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

      {/* INTERVIEW COUNT */}
      <Card
        elevation={1}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 3,
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Event color="primary" sx={{ fontSize: 35 }} />

          <Box>
            <Typography variant="h5" fontWeight={700}>
              {interviews.length}
            </Typography>

            <Typography color="text.secondary">
              {isAdmin
                ? "Total Scheduled Interviews"
                : "My Scheduled Interviews"}
            </Typography>
          </Box>
        </Stack>
      </Card>

      {/* LOADING */}
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          p={6}
        >
          <CircularProgress />
        </Box>
      ) : interviews.length === 0 ? (
        <Card
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 3,
          }}
        >
          <Event
            sx={{
              fontSize: 60,
              color: "text.disabled",
              mb: 2,
            }}
          />

          <Typography variant="h6" fontWeight={600}>
            No Interviews Found
          </Typography>

          <Typography color="text.secondary" mt={1}>
            {isAdmin
              ? "No interviews have been scheduled yet."
              : "You don't have any scheduled interviews yet."}
          </Typography>

          {isAdmin && (
            <Button
              sx={{ mt: 2 }}
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpen}
            >
              Schedule First Interview
            </Button>
          )}
        </Card>
      ) : (
        /* INTERVIEW LIST */
        <Stack spacing={2}>
          {interviews.map((interview) => (
            <Card
              key={interview._id}
              elevation={0}
              onClick={() => handleShowDetails(interview)}
              sx={{
                borderRadius: 3,
                backgroundColor: "#cbd5e1",
                border: "1px solid #cbd5e1",
                cursor: "pointer",
                transition: "0.25s",
                "&:hover": {
                  backgroundColor: "#dbeafe",
                  borderColor: "#2563eb",
                  boxShadow: 3,
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Box
                sx={{
                  p: { xs: 2, md: 2.5 },
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr 1fr",
                    md: "1.35fr 1fr 1fr 1.3fr 0.8fr",
                  },
                  gap: 2,
                  alignItems: "center",
                }}
              >
                {/* COMPANY AND JOB ROLE */}
                <Box>
                  <Typography
                    fontWeight={700}
                    fontSize={16}
                    color="#172554"
                  >
                    {getCompanyName(interview)}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    mt={0.7}
                  >
                    {getJobTitle(interview)}
                  </Typography>
                </Box>

                {/* INTERVIEW TYPE */}
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Interview Type
                  </Typography>

                  <Typography fontWeight={600}>
                    {interview.roundName || "Interview"}
                  </Typography>
                </Box>

                {/* DATE AND TIME */}
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Date and Time
                  </Typography>

                  <Stack spacing={0.5} mt={0.5}>
                    <Stack
                      direction="row"
                      spacing={0.7}
                      alignItems="center"
                    >
                      <Event fontSize="small" color="primary" />
                      <Typography variant="body2" fontWeight={600}>
                        {formatDate(interview.date)}
                      </Typography>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={0.7}
                      alignItems="center"
                    >
                      <AccessTime fontSize="small" color="primary" />
                      <Typography variant="body2">
                        {formatTime(interview.time)}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                {/* VENUE / MODE */}
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Venue / Mode
                  </Typography>

                  <Stack spacing={0.7} mt={0.5}>
                    <Chip
                      size="small"
                      icon={
                        interview.mode === "Online"
                          ? <VideoCall />
                          : <LocationOn />
                      }
                      label={interview.mode || "Online"}
                      color={
                        interview.mode === "Online"
                          ? "success"
                          : "warning"
                      }
                      sx={{ width: "fit-content" }}
                    />

                    <Typography
                      variant="body2"
                      sx={{
                        wordBreak: "break-word",
                        maxWidth: 200,
                      }}
                    >
                      {interview.venue || "Not provided"}
                    </Typography>
                  </Stack>
                </Box>

                {/* ROUND NUMBER AND SHOW */}
                <Stack
                  alignItems={{ xs: "flex-start", md: "center" }}
                  spacing={1}
                >
                  <Chip
                    label={`Round ${interview.roundNumber || 1}`}
                    color="primary"
                    variant="outlined"
                    sx={{
                      fontWeight: "bold",
                      backgroundColor: "#ffffff",
                    }}
                  />

                  <Button
                    size="small"
                    variant="contained"
                    startIcon={<Visibility />}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleShowDetails(interview);
                    }}
                    sx={{
                      borderRadius: 2,
                      textTransform: "none",
                    }}
                  >
                    Show
                  </Button>
                </Stack>
              </Box>
            </Card>
          ))}
        </Stack>
      )}

      {/* INTERVIEW DETAILS POPUP */}
      <Dialog
        open={openDetails}
        onClose={handleCloseDetails}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: { borderRadius: 3 },
        }}
      >
        {selectedInterview && (
          <>
            <DialogTitle
              sx={{
                backgroundColor: "#172554",
                color: "white",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Interview Details
                  </Typography>

                  <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Complete interview information
                  </Typography>
                </Box>

                <IconButton
                  onClick={handleCloseDetails}
                  sx={{ color: "white" }}
                >
                  <Close />
                </IconButton>
              </Stack>
            </DialogTitle>

            <DialogContent sx={{ p: 3 }}>
              <Box mt={1} mb={3}>
                <Typography variant="h5" fontWeight={700}>
                  {getCompanyName(selectedInterview)}
                </Typography>

                <Typography color="primary" fontWeight={600} mt={1}>
                  {getJobTitle(selectedInterview)}
                </Typography>
              </Box>

              <Divider sx={{ mb: 2 }} />

              <Stack spacing={2.5}>
                {/* COMPANY */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <Business color="primary" />

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Company Name
                    </Typography>

                    <Typography fontWeight={600}>
                      {getCompanyName(selectedInterview)}
                    </Typography>
                  </Box>
                </Stack>

                {/* JOB ROLE */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <Work color="primary" />

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Job Role
                    </Typography>

                    <Typography fontWeight={600}>
                      {getJobTitle(selectedInterview)}
                    </Typography>
                  </Box>
                </Stack>

                {/* DATE */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <Event color="primary" />

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Interview Date
                    </Typography>

                    <Typography fontWeight={600}>
                      {formatDate(selectedInterview.date)}
                    </Typography>
                  </Box>
                </Stack>

                {/* TIME */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <AccessTime color="primary" />

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Interview Time
                    </Typography>

                    <Typography fontWeight={600}>
                      {formatTime(selectedInterview.time)}
                    </Typography>
                  </Box>
                </Stack>

                {/* INTERVIEW TYPE */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <VideoCall color="primary" />

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Interview Type
                    </Typography>

                    <Typography fontWeight={600}>
                      {selectedInterview.roundName || "Interview"}
                    </Typography>
                  </Box>
                </Stack>

                {/* ROUND NUMBER */}
                <Stack direction="row" spacing={2} alignItems="center">
                  <Event color="primary" />

                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Round Number
                    </Typography>

                    <Typography fontWeight={600}>
                      Round {selectedInterview.roundNumber || 1}
                    </Typography>
                  </Box>
                </Stack>

                {/* VENUE / MEETING LINK */}
                <Stack direction="row" spacing={2} alignItems="center">
                  {selectedInterview.mode === "Online"
                    ? <VideoCall color="primary" />
                    : <LocationOn color="primary" />
                  }

                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="caption" color="text.secondary">
                      Venue / Meeting Link
                    </Typography>

                    <Typography
                      fontWeight={600}
                      sx={{ wordBreak: "break-word" }}
                    >
                      {selectedInterview.venue || "Not provided"}
                    </Typography>

                    {selectedInterview.mode === "Online" &&
                      selectedInterview.venue?.startsWith("http") && (
                        <Button
                          size="small"
                          sx={{ mt: 1 }}
                          onClick={() =>
                            window.open(
                              selectedInterview.venue,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
                        >
                          Join Interview
                        </Button>
                      )}
                  </Box>
                </Stack>

                {/* INTERVIEW MODE */}
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Interview Mode
                  </Typography>

                  <Box mt={0.5}>
                    <Chip
                      label={selectedInterview.mode || "Online"}
                      color={
                        selectedInterview.mode === "Online"
                          ? "success"
                          : "warning"
                      }
                    />
                  </Box>
                </Box>

                {/* STUDENT NAME - ADMIN */}
                {isAdmin && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Student Name
                    </Typography>

                    <Typography fontWeight={600}>
                      {selectedInterview.student?.name || "Student"}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2.5 }}>
              {isAdmin && (
                <Button
                  color="error"
                  variant="outlined"
                  startIcon={<Delete />}
                  onClick={() =>
                    handleDelete(selectedInterview._id)
                  }
                >
                  Cancel Interview
                </Button>
              )}

              <Button
                variant="contained"
                onClick={handleCloseDetails}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* ADMIN SCHEDULE INTERVIEW DIALOG */}
      {isAdmin && (
        <Dialog
          open={openDialog}
          onClose={handleClose}
          fullWidth
          maxWidth="sm"
          PaperProps={{
            sx: { borderRadius: 3 },
          }}
        >
          <DialogTitle fontWeight={700}>
            Schedule New Interview
          </DialogTitle>

          <Box component="form" onSubmit={handleSchedule}>
            <DialogContent dividers>
              <Stack spacing={2}>
                <TextField
                  label="Application ID"
                  name="applicationId"
                  value={form.applicationId}
                  onChange={handleChange}
                  fullWidth
                  required
                  placeholder="Enter shortlisted Application ID"
                  helperText="Use the MongoDB Application document ID."
                />

                <TextField
                  label="Round Number"
                  name="roundNumber"
                  type="number"
                  value={form.roundNumber}
                  onChange={handleChange}
                  fullWidth
                  required
                  inputProps={{ min: 1 }}
                />

                <TextField
                  label="Round Name"
                  name="roundName"
                  value={form.roundName}
                  onChange={handleChange}
                  fullWidth
                  required
                  placeholder="Technical Interview"
                />

                <TextField
                  label="Interview Date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                  inputProps={{
                    min: new Date().toISOString().split("T")[0],
                  }}
                />

                <TextField
                  label="Interview Time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  fullWidth
                  required
                  InputLabelProps={{ shrink: true }}
                />

                <TextField
                  select
                  label="Interview Mode"
                  name="mode"
                  value={form.mode}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  <MenuItem value="Online">Online</MenuItem>
                  <MenuItem value="Offline">Offline</MenuItem>
                </TextField>

                <TextField
                  label={
                    form.mode === "Online"
                      ? "Meeting Link"
                      : "Interview Venue"
                  }
                  name="venue"
                  value={form.venue}
                  onChange={handleChange}
                  fullWidth
                  required
                  placeholder={
                    form.mode === "Online"
                      ? "Enter Google Meet / Zoom link"
                      : "Enter office address"
                  }
                />
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
              <Button
                onClick={handleClose}
                color="inherit"
                disabled={submitting}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
                startIcon={<Add />}
              >
                {submitting
                  ? "Scheduling..."
                  : "Schedule Interview"}
              </Button>
            </DialogActions>
          </Box>
        </Dialog>
      )}
    </Box>
  );
}
