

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
//   EmojiEvents,
//   Business,
//   Work,
//   Person,
//   School,
//   Add,
//   Refresh,
//   CheckCircle,
//   Cancel,
//   CurrencyRupee,
//   Assignment,
// } from "@mui/icons-material";

// const API_URL = "http://localhost:8080/api/results";

// const getToken = () => {
//   const user = JSON.parse(
//     localStorage.getItem("loggedUser") || "{}"
//   );

//   return (
//     localStorage.getItem("token") ||
//     localStorage.getItem("accessToken") ||
//     user.token ||
//     user.accessToken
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
//   status: "Selected",
//   package: "",
//   remarks: "",
// };

// export default function Result() {
//   const role = getUserRole();
//   const isAdmin = role === "admin";

//   const [results, setResults] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);

//   const [openDialog, setOpenDialog] = useState(false);
//   const [form, setForm] = useState(initialForm);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // FETCH RESULTS
//   const fetchResults = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const endpoint = isAdmin
//         ? API_URL
//         : `${API_URL}/my`;

//       const response = await axios.get(endpoint, {
//         headers: getHeaders(),
//       });

//       setResults(
//         Array.isArray(response.data)
//           ? response.data
//           : []
//       );
//     } catch (err) {
//       console.error("Result API Error:", err);

//       setError(
//         err.response?.data?.message ||
//         "Unable to fetch results. Please check your API."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [isAdmin]);

//   useEffect(() => {
//     fetchResults();
//   }, [fetchResults]);

//   // FORM CHANGE
//   const handleChange = (e) => {
//     setForm((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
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

//   // DECLARE RESULT
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSubmitting(true);
//       setError("");
//       setSuccess("");

//       const payload = {
//         applicationId: form.applicationId.trim(),
//         status: form.status,
//         remarks: form.remarks.trim(),
//       };

//       if (form.status === "Selected" && form.package !== "") {
//         payload.package = Number(form.package);
//       }

//       await axios.post(API_URL, payload, {
//         headers: getHeaders(),
//       });

//       setOpenDialog(false);
//       setForm(initialForm);

//       setSuccess("Result declared successfully!");

//       await fetchResults();

//     } catch (err) {
//       console.error("Declare Result Error:", err);

//       setError(
//         err.response?.data?.message ||
//         "Failed to declare result."
//       );
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   // FORMAT DATE
//   const formatDate = (date) => {
//     if (!date) return "Not available";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // RESULT CARD
//   const ResultCard = ({ result }) => {
//     const selected = result.status === "Selected";

//     const studentName =
//       result.student?.name || "Student";

//     const rollNo =
//       result.student?.rollNo || "Not available";

//     const companyName =
//       result.job?.company?.name || "Company";

//     const jobTitle =
//       result.job?.title || "Job Position";

//     return (
//       <Card
//         elevation={2}
//         sx={{
//           height: "100%",
//           borderRadius: 3,
//           border: "1px solid",
//           borderColor: "divider",
//           transition: "0.3s",
//           "&:hover": {
//             boxShadow: 5,
//             transform: "translateY(-3px)",
//           },
//         }}
//       >
//         <CardContent sx={{ p: 3 }}>

//           {/* STATUS */}
//           <Stack
//             direction="row"
//             justifyContent="space-between"
//             alignItems="center"
//             mb={2}
//           >
//             <Chip
//               icon={
//                 selected
//                   ? <CheckCircle />
//                   : <Cancel />
//               }
//               label={result.status || "Pending"}
//               color={selected ? "success" : "error"}
//               variant="filled"
//             />

//             <Typography
//               variant="caption"
//               color="text.secondary"
//             >
//               {formatDate(result.createdAt)}
//             </Typography>
//           </Stack>

//           {/* COMPANY */}
//           <Typography variant="h6" fontWeight={700}>
//             {companyName}
//           </Typography>

//           <Stack spacing={1.5} mt={2}>

//             <Stack direction="row" spacing={1}>
//               <Work color="primary" />
//               <Typography variant="body2">
//                 {jobTitle}
//               </Typography>
//             </Stack>

//             {isAdmin && (
//               <>
//                 <Stack direction="row" spacing={1}>
//                   <Person color="primary" />
//                   <Typography variant="body2">
//                     {studentName}
//                   </Typography>
//                 </Stack>

//                 <Stack direction="row" spacing={1}>
//                   <School color="primary" />
//                   <Typography variant="body2">
//                     Roll No: {rollNo}
//                   </Typography>
//                 </Stack>
//               </>
//             )}

//             {selected && (
//               <Stack direction="row" spacing={1}>
//                 <CurrencyRupee color="success" />

//                 <Typography
//                   variant="body2"
//                   fontWeight={700}
//                   color="success.main"
//                 >
//                   {result.package !== undefined &&
//                   result.package !== null
//                     ? `${result.package} LPA`
//                     : result.job?.package !== undefined
//                       ? `${result.job.package} LPA`
//                       : "Package not available"}
//                 </Typography>
//               </Stack>
//             )}

//           </Stack>

//           <Divider sx={{ my: 2 }} />

//           <Typography
//             variant="subtitle2"
//             fontWeight={700}
//             mb={0.5}
//           >
//             Remarks
//           </Typography>

//           <Typography
//             variant="body2"
//             color="text.secondary"
//             sx={{ wordBreak: "break-word" }}
//           >
//             {result.remarks || "No remarks provided."}
//           </Typography>

//         </CardContent>
//       </Card>
//     );
//   };

//   // AUTH CHECK
//   if (!getToken()) {
//     return (
//       <Box p={3}>
//         <Alert severity="warning">
//           Please login to view placement results.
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

//   // COUNTS
//   const selectedCount = results.filter(
//     (r) => r.status === "Selected"
//   ).length;

//   const rejectedCount = results.filter(
//     (r) => r.status === "Rejected"
//   ).length;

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
//               ? "Manage Placement Results"
//               : "My Placement Results"}
//           </Typography>

//           <Typography color="text.secondary" mt={1}>
//             {isAdmin
//               ? "Declare and manage final student placement results."
//               : "Check your final placement selection results."}
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={1}>
//           <Tooltip title="Refresh Results">
//             <IconButton
//               color="primary"
//               onClick={fetchResults}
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
//               Declare Result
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

//       {/* STATISTICS */}
//       <Grid container spacing={2} mb={3}>

//         <Grid item xs={12} sm={4}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Stack direction="row" spacing={2} alignItems="center">
//                 <Assignment color="primary" sx={{ fontSize: 35 }} />
//                 <Box>
//                   <Typography variant="h5" fontWeight={700}>
//                     {results.length}
//                   </Typography>
//                   <Typography color="text.secondary">
//                     Total Results
//                   </Typography>
//                 </Box>
//               </Stack>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Stack direction="row" spacing={2} alignItems="center">
//                 <CheckCircle color="success" sx={{ fontSize: 35 }} />
//                 <Box>
//                   <Typography variant="h5" fontWeight={700}>
//                     {selectedCount}
//                   </Typography>
//                   <Typography color="text.secondary">
//                     Selected
//                   </Typography>
//                 </Box>
//               </Stack>
//             </CardContent>
//           </Card>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Card sx={{ borderRadius: 3 }}>
//             <CardContent>
//               <Stack direction="row" spacing={2} alignItems="center">
//                 <Cancel color="error" sx={{ fontSize: 35 }} />
//                 <Box>
//                   <Typography variant="h5" fontWeight={700}>
//                     {rejectedCount}
//                   </Typography>
//                   <Typography color="text.secondary">
//                     Rejected
//                   </Typography>
//                 </Box>
//               </Stack>
//             </CardContent>
//           </Card>
//         </Grid>

//       </Grid>

//       {/* RESULT LIST */}
//       {loading ? (
//         <Box
//           display="flex"
//           justifyContent="center"
//           p={6}
//         >
//           <CircularProgress />
//         </Box>
//       ) : results.length === 0 ? (
//         <Card sx={{ borderRadius: 3 }}>
//           <CardContent sx={{ textAlign: "center", py: 7 }}>
//             <EmojiEvents
//               sx={{
//                 fontSize: 65,
//                 color: "text.disabled",
//                 mb: 2,
//               }}
//             />

//             <Typography variant="h6" fontWeight={600}>
//               No Results Found
//             </Typography>

//             <Typography color="text.secondary" mt={1}>
//               {isAdmin
//                 ? "No placement results have been declared yet."
//                 : "Your placement results have not been declared yet."}
//             </Typography>

//             {isAdmin && (
//               <Button
//                 sx={{ mt: 2 }}
//                 variant="contained"
//                 startIcon={<Add />}
//                 onClick={handleOpen}
//               >
//                 Declare First Result
//               </Button>
//             )}
//           </CardContent>
//         </Card>
//       ) : (
//         <Grid container spacing={3}>
//           {results.map((result) => (
//             <Grid
//               item
//               xs={12}
//               sm={6}
//               lg={4}
//               key={result._id}
//             >
//               <ResultCard result={result} />
//             </Grid>
//           ))}
//         </Grid>
//       )}

//       {/* DECLARE RESULT DIALOG */}
//       {isAdmin && (
//         <Dialog
//           open={openDialog}
//           onClose={handleClose}
//           fullWidth
//           maxWidth="sm"
//         >
//           <DialogTitle fontWeight={700}>
//             Declare Final Result
//           </DialogTitle>

//           <Box
//             component="form"
//             onSubmit={handleSubmit}
//           >
//             <DialogContent dividers>
//               <Stack spacing={2}>

//                 <TextField
//                   label="Application ID"
//                   name="applicationId"
//                   value={form.applicationId}
//                   onChange={handleChange}
//                   placeholder="Enter Application MongoDB ID"
//                   helperText="Enter the ID of the student's application."
//                   fullWidth
//                   required
//                 />

//                 <TextField
//                   select
//                   label="Final Result"
//                   name="status"
//                   value={form.status}
//                   onChange={handleChange}
//                   fullWidth
//                   required
//                 >
//                   <MenuItem value="Selected">
//                     Selected
//                   </MenuItem>

//                   <MenuItem value="Rejected">
//                     Rejected
//                   </MenuItem>
//                 </TextField>

//                 {form.status === "Selected" && (
//                   <TextField
//                     label="Package (LPA)"
//                     name="package"
//                     type="number"
//                     value={form.package}
//                     onChange={handleChange}
//                     fullWidth
//                     placeholder="Example: 7.5"
//                     helperText="Leave blank to use the job's existing package."
//                     inputProps={{
//                       min: 0,
//                       step: 0.01,
//                     }}
//                   />
//                 )}

//                 <TextField
//                   label="Remarks"
//                   name="remarks"
//                   value={form.remarks}
//                   onChange={handleChange}
//                   multiline
//                   rows={3}
//                   fullWidth
//                   placeholder="Enter final result remarks..."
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
//               >
//                 {submitting
//                   ? "Submitting..."
//                   : "Declare Result"}
//               </Button>
//             </DialogActions>
//           </Box>
//         </Dialog>
//       )}

//     </Box>
//   );
// }

import React, { useEffect, useState, useCallback } from "react";
import API from "../../api/api.js";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  TextField,
  MenuItem,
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
  EmojiEvents,
  Add,
  Refresh,
  CheckCircle,
  Cancel,
  CurrencyRupee,
  Assignment,
  Business,
  Work,
} from "@mui/icons-material";

const initialForm = {
  applicationId: "",
  status: "Selected",
  package: "",
  remarks: "",
};

const getToken = () => {
  const user = JSON.parse(
    localStorage.getItem("loggedUser") || "{}"
  );

  return (
    localStorage.getItem("token") ||
    localStorage.getItem("accessToken") ||
    user.token ||
    user.accessToken
  );
};

const getUserRole = () => {
  const user = JSON.parse(
    localStorage.getItem("loggedUser") || "{}"
  );

  return user.role?.toLowerCase();
};

export default function Result() {
  const role = getUserRole();
  const isAdmin = role === "admin";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [openDialog, setOpenDialog] = useState(false);
  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH RESULTS - EXISTING API
  const fetchResults = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const endpoint = isAdmin
        ? "/results"
        : "/results/my";

      const response = await API.get(endpoint);

      setResults(
        Array.isArray(response.data)
          ? response.data
          : []
      );
    } catch (err) {
      console.error("Result API Error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to fetch results. Please check your API."
      );
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  // FORM CHANGE
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // OPEN DIALOG
  const handleOpen = () => {
    setForm(initialForm);
    setError("");
    setSuccess("");
    setOpenDialog(true);
  };

  // CLOSE DIALOG
  const handleClose = () => {
    setOpenDialog(false);
  };

  // DECLARE RESULT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      const payload = {
        applicationId: form.applicationId.trim(),
        status: form.status,
        remarks: form.remarks.trim(),
      };

      if (
        form.status === "Selected" &&
        form.package !== ""
      ) {
        payload.package = Number(form.package);
      }

      await API.post("/results", payload);

      setOpenDialog(false);
      setForm(initialForm);

      setSuccess("Result declared successfully!");

      await fetchResults();
    } catch (err) {
      console.error("Declare Result Error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to declare result."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // RESULT ROW - NEW DESIGN
  const ResultRow = ({ result }) => {
    const selected = result.status === "Selected";

    const studentName =
      result.student?.name || "Student";

    const rollNo =
      result.student?.rollNo || "Not available";

    const companyName =
      result.job?.company?.name || "Company";

    const jobTitle =
      result.job?.title || "Job Position";

    const packageValue =
      result.package !== undefined &&
      result.package !== null
        ? result.package
        : result.job?.package;

    return (
      <Card
        elevation={0}
        sx={{
          width: "90%",
          borderRadius: "32px",
          backgroundColor: "#CBD4DC",
          border: "1px solid #CBD4DC",
          transition: "0.25s ease",
          overflow: "hidden",

          "&:hover": {
            backgroundColor: "#C2CDD7",
            boxShadow: "0 5px 18px rgba(0,0,0,0.08)",
          },
        }}
      >
        <CardContent
          sx={{
            px: { xs: 2, sm: 3, md: 4 },
            py: 2.5,
            "&:last-child": {
              pb: 2.5,
            },
          }}
        >
          {/* FOUR COLUMN LAYOUT */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr 1fr",
                md: "1.3fr 1fr 0.8fr 1.2fr",
              },
              alignItems: "center",
              columnGap: { xs: 1, md: 2 },
              rowGap: 2,
              textAlign: "center",
            }}
          >
            {/* COMPANY */}
            <Box>
              <Typography
                sx={{
                  fontSize: { xs: 12, sm: 17, md: 15 },
                  fontWeight: 500,
                  color: "#171717",
                  
                  letterSpacing: 0.3,
                }}
              >
                Company Name
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 15, sm: 18, md: 15 },
                  fontWeight: 700,
                  color: "#172B4D",
                  mt: 1,
                  overflowWrap: "anywhere",
                }}
              >
                {companyName}
              </Typography>

              {isAdmin && (
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#4B5563",
                    mt: 0.5,
                  }}
                >
                  {studentName} | Roll No: {rollNo}
                </Typography>
              )}
            </Box>

            {/* JOB ROLE */}
            <Box>
              <Typography
                sx={{
                  fontSize: {  xs: 12, sm: 17, md: 15 },
                  fontWeight: 400,
                  color: "#171717",
                  textTransform: "uppercase",
                }}
              >
                Job Role
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 15, sm: 18, md: 15  },
                  fontWeight: 600,
                  color: "#172B4D",
                  mt: 1,
                  overflowWrap: "anywhere",
                }}
              >
                {jobTitle}
              </Typography>
            </Box>

            {/* PACKAGE */}
            <Box>
              <Typography
                sx={{
                  fontSize: {  xs: 12, sm: 17, md: 15 },
                  fontWeight: 400,
                  color: "#171717",
                  textTransform: "uppercase",
                }}
              >
                Package
              </Typography>

              <Typography
                sx={{
                  fontSize: { xs: 15, sm: 18, md: 15 },
                  fontWeight: 600,
                  color: "#172B4D",
                  mt: 1,
                }}
              >
                {selected
                  ? packageValue !== undefined &&
                    packageValue !== null
                    ? `${packageValue} LPA`
                    : "Not available"
                  : "—"}
              </Typography>
            </Box>

            {/* SELECTED / REJECTED */}
            <Box>
             

              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 0.7,
                  mt: 1,
                  px: 2,
                  py: 0.7,
                  borderRadius: "30px",
                  backgroundColor: selected
                    ? "#D1F4DF"
                    : "#FCE1E1",
                  color: selected
                    ? "#137A42"
                    : "#C62828",
                  fontWeight: 700,
                  fontSize: { xs: 12, sm: 15 },
                }}
              >
                {selected ? (
                  <CheckCircle sx={{ fontSize: 18 }} />
                ) : (
                  <Cancel sx={{ fontSize: 18 }} />
                )}

                {result.status || "Pending"}
              </Box>
            </Box>
          </Box>

          {/* REMARKS */}
          <Box
            sx={{
              mt: 1.5,
              pt: 1,
              borderTop: "1px solid rgba(50,60,70,0.12)",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: 16, sm: 20 , md: 16 },
                fontWeight: 500,
                color: "#171717",
              }}
            >
              Remarks : {result.remarks || "No remarks provided."}
            </Typography>
            <Typography
              sx={{
                fontSize: 11,
                color: "#64748B",
                textAlign: "right",
                mt: 1,
              }}
            >
              Declared on: {formatDate(result.createdAt)}
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  };

  // AUTH CHECK
  if (!getToken()) {
    return (
      <Box p={3}>
        <Alert severity="warning">
          Please login to view placement results.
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

  // COUNTS
  const selectedCount = results.filter(
    (r) => r.status === "Selected"
  ).length;

  const rejectedCount = results.filter(
    (r) => r.status === "Rejected"
  ).length;

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#FFFFFF",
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
            sx={{ color: "#172B4D" }}
          >
            {isAdmin
              ? "Manage Placement Results"
              : "My Placement Results"}
          </Typography>

          <Typography color="text.secondary" mt={1}>
            {isAdmin
              ? "Declare and manage final student placement results."
              : "Check your final placement selection results."}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Tooltip title="Refresh Results">
            <IconButton
              color="primary"
              onClick={fetchResults}
            >
              <Refresh />
            </IconButton>
          </Tooltip>

          {isAdmin && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpen}
              sx={{
                borderRadius: 2,
                textTransform: "none",
                px: 2.5,
              }}
            >
              Declare Result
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

      {/* STATISTICS */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Assignment
                  color="primary"
                  sx={{ fontSize: 35 }}
                />
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    {results.length}
                  </Typography>
                  <Typography color="text.secondary">
                    Total Results
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <CheckCircle
                  color="success"
                  sx={{ fontSize: 35 }}
                />
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    {selectedCount}
                  </Typography>
                  <Typography color="text.secondary">
                    Selected
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Stack
                direction="row"
                spacing={2}
                alignItems="center"
              >
                <Cancel
                  color="error"
                  sx={{ fontSize: 35 }}
                />
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    {rejectedCount}
                  </Typography>
                  <Typography color="text.secondary">
                    Rejected
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 3 }} />

      {/* RESULT LIST */}
      <Stack spacing={3}>
        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            p={6}
          >
            <CircularProgress />
          </Box>
        ) : results.length === 0 ? (
          <Card sx={{ borderRadius: 3 }}>
            <CardContent
              sx={{
                textAlign: "center",
                py: 7,
              }}
            >
              <EmojiEvents
                sx={{
                  fontSize: 65,
                  color: "text.disabled",
                  mb: 2,
                }}
              />

              <Typography variant="h6" fontWeight={600}>
                No Results Found
              </Typography>

              <Typography color="text.secondary" mt={1}>
                {isAdmin
                  ? "No placement results have been declared yet."
                  : "Your placement results have not been declared yet."}
              </Typography>

              {isAdmin && (
                <Button
                  sx={{ mt: 2 }}
                  variant="contained"
                  startIcon={<Add />}
                  onClick={handleOpen}
                >
                  Declare First Result
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          results.map((result) => (
            <ResultRow
              key={result._id}
              result={result}
            />
          ))
        )}
      </Stack>

      {/* DECLARE RESULT DIALOG */}
      {isAdmin && (
        <Dialog
          open={openDialog}
          onClose={handleClose}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle fontWeight={700}>
            Declare Final Result
          </DialogTitle>

          <Box
            component="form"
            onSubmit={handleSubmit}
          >
            <DialogContent dividers>
              <Stack spacing={2}>
                <TextField
                  label="Application ID"
                  name="applicationId"
                  value={form.applicationId}
                  onChange={handleChange}
                  placeholder="Enter Application MongoDB ID"
                  helperText="Enter the ID of the student's application."
                  fullWidth
                  required
                />

                <TextField
                  select
                  label="Final Result"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  fullWidth
                  required
                >
                  <MenuItem value="Selected">
                    Selected
                  </MenuItem>

                  <MenuItem value="Rejected">
                    Rejected
                  </MenuItem>
                </TextField>

                {form.status === "Selected" && (
                  <TextField
                    label="Package (LPA)"
                    name="package"
                    type="number"
                    value={form.package}
                    onChange={handleChange}
                    fullWidth
                    placeholder="Example: 7.5"
                    helperText="Leave blank to use the job's existing package."
                    inputProps={{
                      min: 0,
                      step: 0.01,
                    }}
                  />
                )}

                <TextField
                  label="Remarks"
                  name="remarks"
                  value={form.remarks}
                  onChange={handleChange}
                  multiline
                  rows={3}
                  fullWidth
                  placeholder="Enter final result remarks..."
                />
              </Stack>
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
              <Button
                onClick={handleClose}
                color="inherit"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                disabled={submitting}
              >
                {submitting
                  ? "Submitting..."
                  : "Declare Result"}
              </Button>
            </DialogActions>
          </Box>
        </Dialog>
      )}
    </Box>
  );
}
