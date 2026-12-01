

// import React, { useEffect, useState } from "react";
// import API from "../../api/api.js";

// import {
//   Alert,
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Chip,
//   CircularProgress,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogContentText,
//   DialogTitle,
//   IconButton,
//   InputAdornment,
//   Paper,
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

// import {
//   Search,
//   Refresh,
//   Delete,
//   Event,
//   Videocam,
//   LocationOn,
// } from "@mui/icons-material";

// const Interview = () => {
//   const [interviews, setInterviews] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");

//   const [deleteDialog, setDeleteDialog] = useState(false);
//   const [selectedInterview, setSelectedInterview] = useState(null);
//   const [deleting, setDeleting] = useState(false);

//   // Fetch all interviews
//   const fetchInterviews = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await API.get("/interviews");

//       setInterviews(
//         Array.isArray(response.data) ? response.data : []
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           "Failed to fetch interviews. Please try again."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchInterviews();
//   }, []);

//   // Open delete confirmation
//   const handleDeleteClick = (interview) => {
//     setSelectedInterview(interview);
//     setDeleteDialog(true);
//   };

//   // Delete interview
//   const handleDelete = async () => {
//     if (!selectedInterview?._id) return;

//     try {
//       setDeleting(true);
//       setError("");

//       await API.delete(`/interviews/${selectedInterview._id}`);

//       setInterviews((prev) =>
//         prev.filter(
//           (item) => item._id !== selectedInterview._id
//         )
//       );

//       setDeleteDialog(false);
//       setSelectedInterview(null);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           "Failed to cancel interview."
//       );
//     } finally {
//       setDeleting(false);
//     }
//   };

//   // Search filter
//   const filteredInterviews = interviews.filter((interview) => {
//     const studentName = interview.student?.name || "";
//     const rollNo = interview.student?.rollNo || "";
//     const company = interview.job?.company?.name || "";
//     const jobTitle = interview.job?.title || "";
//     const roundName = interview.roundName || "";
//     const mode = interview.mode || "";

//     const searchText = [
//       studentName,
//       rollNo,
//       company,
//       jobTitle,
//       roundName,
//       mode,
//     ]
//       .join(" ")
//       .toLowerCase();

//     return searchText.includes(search.toLowerCase());
//   });

//   // Format date
//   const formatDate = (date) => {
//     if (!date) return "N/A";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   // Mode chip
//   const getModeChip = (mode) => {
//     const normalizedMode = mode?.toLowerCase();

//     return (
//       <Chip
//         size="small"
//         icon={
//           normalizedMode === "online" ? (
//             <Videocam />
//           ) : (
//             <LocationOn />
//           )
//         }
//         label={mode || "N/A"}
//         color={normalizedMode === "online" ? "success" : "primary"}
//         variant="outlined"
//       />
//     );
//   };

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>
//       {/* Header */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             Interview Management
//           </Typography>

//           <Typography color="text.secondary" mt={0.5}>
//             View and manage scheduled student interviews.
//           </Typography>
//         </Box>

//         <Button
//           variant="contained"
//           startIcon={<Refresh />}
//           onClick={fetchInterviews}
//           disabled={loading}
//         >
//           Refresh
//         </Button>
//       </Stack>

//       {/* Error */}
//       {error && (
//         <Alert
//           severity="error"
//           sx={{ mb: 2 }}
//           onClose={() => setError("")}
//         >
//           {error}
//         </Alert>
//       )}

//       {/* Statistics */}
//       <Card sx={{ mb: 3, borderRadius: 3 }}>
//         <CardContent>
//           <Stack direction="row" alignItems="center" spacing={2}>
//             <Event color="primary" sx={{ fontSize: 40 }} />

//             <Box>
//               <Typography color="text.secondary" variant="body2">
//                 Total Scheduled Interviews
//               </Typography>

//               <Typography variant="h4" fontWeight={700}>
//                 {interviews.length}
//               </Typography>
//             </Box>
//           </Stack>
//         </CardContent>
//       </Card>

//       {/* Search */}
//       <TextField
//         fullWidth
//         placeholder="Search student, roll number, company, job or round..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         sx={{ mb: 3 }}
//         InputProps={{
//           startAdornment: (
//             <InputAdornment position="start">
//               <Search />
//             </InputAdornment>
//           ),
//         }}
//       />

//       {/* Interview Table */}
//       <TableContainer
//         component={Paper}
//         sx={{ borderRadius: 3, overflowX: "auto" }}
//       >
//         <Table sx={{ minWidth: 1100 }}>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: "#f5f7fb" }}>
//               <TableCell><b>Student</b></TableCell>
//               <TableCell><b>Roll Number</b></TableCell>
//               <TableCell><b>Company</b></TableCell>
//               <TableCell><b>Job Role</b></TableCell>
//               <TableCell><b>Round</b></TableCell>
//               <TableCell><b>Date</b></TableCell>
//               <TableCell><b>Time</b></TableCell>
//               <TableCell><b>Mode</b></TableCell>
//               <TableCell><b>Venue</b></TableCell>
//               <TableCell align="center"><b>Action</b></TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={10} align="center">
//                   <CircularProgress sx={{ my: 4 }} />
//                   <Typography color="text.secondary">
//                     Loading interviews...
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : filteredInterviews.length > 0 ? (
//               filteredInterviews.map((interview) => (
//                 <TableRow
//                   key={interview._id}
//                   hover
//                 >
//                   <TableCell>
//                     <Typography fontWeight={600}>
//                       {interview.student?.name || "N/A"}
//                     </Typography>
//                   </TableCell>

//                   <TableCell>
//                     {interview.student?.rollNo || "N/A"}
//                   </TableCell>

//                   <TableCell>
//                     {interview.job?.company?.name || "N/A"}
//                   </TableCell>

//                   <TableCell>
//                     {interview.job?.title || "N/A"}
//                   </TableCell>

//                   <TableCell>
//                     <Chip
//                       label={
//                         interview.roundName ||
//                         `Round ${interview.roundNumber || "N/A"}`
//                       }
//                       color="primary"
//                       size="small"
//                     />
//                   </TableCell>

//                   <TableCell>
//                     {formatDate(interview.date)}
//                   </TableCell>

//                   <TableCell>
//                     {interview.time || "N/A"}
//                   </TableCell>

//                   <TableCell>
//                     {getModeChip(interview.mode)}
//                   </TableCell>

//                   <TableCell>
//                     {interview.venue || "N/A"}
//                   </TableCell>

//                   <TableCell align="center">
//                     <IconButton
//                       color="error"
//                       onClick={() => handleDeleteClick(interview)}
//                       title="Cancel Interview"
//                     >
//                       <Delete />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={10} align="center">
//                   <Typography
//                     color="text.secondary"
//                     sx={{ py: 5 }}
//                   >
//                     {search
//                       ? "No matching interviews found."
//                       : "No interviews scheduled yet."}
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Delete Confirmation Dialog */}
//       <Dialog
//         open={deleteDialog}
//         onClose={() => !deleting && setDeleteDialog(false)}
//       >
//         <DialogTitle>Cancel Interview?</DialogTitle>

//         <DialogContent>
//           <DialogContentText>
//             Are you sure you want to cancel this interview for{" "}
//             <b>{selectedInterview?.student?.name || "this student"}</b>?
//             This action cannot be undone.
//           </DialogContentText>
//         </DialogContent>

//         <DialogActions>
//           <Button
//             onClick={() => setDeleteDialog(false)}
//             disabled={deleting}
//           >
//             No, Keep It
//           </Button>

//           <Button
//             color="error"
//             variant="contained"
//             onClick={handleDelete}
//             disabled={deleting}
//           >
//             {deleting ? "Cancelling..." : "Yes, Cancel"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default Interview;

import React, { useEffect, useState } from "react";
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
  DialogContentText,
  DialogTitle,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tabs,
  Tab,
} from "@mui/material";

import {
  Event,
  Videocam,
  LocationOn,
  CancelOutlined,
} from "@mui/icons-material";

const Interview = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState("All");

  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch interviews - Existing API unchanged
  const fetchInterviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/interviews");

      setInterviews(
        Array.isArray(response.data)
          ? response.data
          : response.data?.interviews || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to fetch interviews. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  // Status helper
  const getStatus = (interview) => {
    return (
      interview.status ||
      interview.interviewStatus ||
      "Scheduled"
    ).toLowerCase();
  };

  // Statistics
  const scheduledCount = interviews.filter(
    (item) => getStatus(item) === "scheduled"
  ).length;

  const cancelledCount = interviews.filter(
    (item) =>
      getStatus(item) === "cancelled" ||
      getStatus(item) === "canceled"
  ).length;

  // Tab filtering
  const filteredInterviews = interviews.filter((interview) => {
    const status = getStatus(interview);

    if (activeTab === "Scheduled") {
      return status === "scheduled";
    }

    if (activeTab === "Cancelled") {
      return status === "cancelled" || status === "canceled";
    }

    return true;
  });

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Mode
  const getMode = (mode) => {
    const online = mode?.toLowerCase() === "online";

    return (
      <Stack direction="row" spacing={0.8} alignItems="center">
        {online ? (
          <Videocam sx={{ fontSize: 17, color: "#64748b" }} />
        ) : (
          <LocationOn sx={{ fontSize: 17, color: "#64748b" }} />
        )}

        <Typography fontSize={13} color="#475569">
          {mode || "Offline"}
        </Typography>
      </Stack>
    );
  };

  // Open cancellation dialog
  const handleDeleteClick = (interview) => {
    setSelectedInterview(interview);
    setDeleteDialog(true);
  };

  // Existing DELETE API unchanged
  const handleDelete = async () => {
    if (!selectedInterview?._id) return;

    try {
      setDeleting(true);
      setError("");

      await API.delete(`/interviews/${selectedInterview._id}`);

      setInterviews((prev) =>
        prev.filter(
          (item) => item._id !== selectedInterview._id
        )
      );

      setDeleteDialog(false);
      setSelectedInterview(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to cancel interview."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#ffffff",
        p: { xs: 2, md: 3 },
      }}
    >
      {/* Header */}
      <Box mb={3}>
        <Typography
          sx={{
            fontSize: { xs: 23, md: 28 },
            fontWeight: 700,
            color: "#202124",
            mb: 1,
          }}
        >
          Interview Schedule
        </Typography>

        <Typography
          sx={{
            fontSize: 15,
            color: "#7b8190",
          }}
        >
          Schedule new rounds from the Applications page
          (shortlisted candidates only).
        </Typography>
      </Box>

      {/* Error */}
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setError("")}
        >
          {error}
        </Alert>
      )}

      {/* Tabs and Counts */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Tabs
          value={activeTab}
          onChange={(e, value) => setActiveTab(value)}
          sx={{
            minHeight: 40,

            "& .MuiTabs-indicator": {
              display: "none",
            },

            "& .MuiTab-root": {
              minHeight: 38,
              minWidth: 65,
              textTransform: "none",
              fontWeight: 600,
              fontSize: 14,
              color: "#475569",
              borderRadius: "7px",
              px: 2,
              mr: 1,
            },

            "& .Mui-selected": {
              backgroundColor: "#293f9f",
              color: "#ffffff !important",
            },
          }}
        >
          <Tab label="All" value="All" />
          <Tab label="Scheduled" value="Scheduled" />
          <Tab label="Cancelled" value="Cancelled" />
        </Tabs>

        <Typography
          sx={{
            fontSize: 13,
            color: "#7b8190",
            ml: { sm: 1 },
          }}
        >
          {scheduledCount} scheduled · {cancelledCount} cancelled
        </Typography>
      </Stack>

      {/* Interview Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: 0,
          overflowX: "auto",
          border: "none",
        }}
      >
        <Table
          sx={{
            minWidth: 1100,

            "& .MuiTableCell-root": {
              borderBottom: "none",
              py: 1.8,
              px: 1.5,
              fontSize: 14,
              color: "#475569",
            },
          }}
        >
          {/* Table Header */}
          <TableHead>
            <TableRow
              sx={{
                "& th": {
                  fontWeight: 700,
                  color: "#64748b",
                  fontSize: 13,
                  whiteSpace: "nowrap",
                  backgroundColor: "#ffffff",
                },
              }}
            >
              <TableCell>Date</TableCell>
              <TableCell>Time</TableCell>
              <TableCell>Student</TableCell>
              <TableCell>Company / Role</TableCell>
              <TableCell>Round</TableCell>
              <TableCell>Mode</TableCell>
              <TableCell>Venue / Link</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="center"> </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <CircularProgress sx={{ my: 4 }} />
                  <Typography color="text.secondary">
                    Loading interviews...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredInterviews.length > 0 ? (
              filteredInterviews.map((interview) => {
                const status = getStatus(interview);

                const isCancelled =
                  status === "cancelled" ||
                  status === "canceled";

                const company =
                  interview.job?.company?.name ||
                  interview.company?.name ||
                  interview.company ||
                  "N/A";

                const role =
                  interview.job?.title ||
                  interview.role ||
                  "N/A";

                return (
                  <TableRow
                    key={interview._id}
                    hover
                    sx={{
                      "&:hover": {
                        backgroundColor: "#f8fafc",
                      },
                    }}
                  >
                    {/* Date */}
                    <TableCell>
                      <Typography
                        fontSize={13}
                        fontWeight={500}
                        color="#475569"
                        whiteSpace="nowrap"
                      >
                        {formatDate(interview.date)}
                      </Typography>
                    </TableCell>

                    {/* Time */}
                    <TableCell>
                      <Typography
                        fontSize={13}
                        whiteSpace="nowrap"
                      >
                        {interview.time || "N/A"}
                      </Typography>
                    </TableCell>

                    {/* Student */}
                    <TableCell>
                      <Typography
                        fontSize={13}
                        fontWeight={600}
                        color="#334155"
                        whiteSpace="nowrap"
                      >
                        {interview.student?.name || "N/A"}
                      </Typography>

                      <Typography
                        fontSize={12}
                        color="#94a3b8"
                      >
                        {interview.student?.rollNo ||
                          interview.student?.registrationNumber ||
                          ""}
                      </Typography>
                    </TableCell>

                    {/* Company / Role */}
                    <TableCell>
                      <Typography
                        fontSize={13}
                        fontWeight={500}
                        color="#475569"
                      >
                        {company}
                      </Typography>

                      <Typography
                        fontSize={12}
                        color="#94a3b8"
                      >
                        {role}
                      </Typography>
                    </TableCell>

                    {/* Round */}
                    <TableCell>
                      <Typography
                        fontSize={13}
                        color="#475569"
                        minWidth={150}
                      >
                        {interview.roundName ||
                          `Round ${interview.roundNumber || "N/A"}`}
                      </Typography>
                    </TableCell>

                    {/* Mode */}
                    <TableCell>
                      {getMode(interview.mode)}
                    </TableCell>

                    {/* Venue */}
                    <TableCell>
                      <Typography
                        fontSize={13}
                        color="#64748b"
                      >
                        {interview.venue ||
                          interview.meetingLink ||
                          "N/A"}
                      </Typography>
                    </TableCell>

                    {/* Status */}
                    <TableCell>
                      <Typography
                        sx={{
                          fontSize: 13,
                          fontWeight: 600,
                          color: isCancelled
                            ? "#dc7777"
                            : "#6673b9",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {isCancelled ? "Cancelled" : "Scheduled"}
                      </Typography>
                    </TableCell>

                    {/* Action */}
                    <TableCell align="center">
                      {!isCancelled && (
                        <Button
                          variant="contained"
                          size="small"
                          onClick={() =>
                            handleDeleteClick(interview)
                          }
                          startIcon={<CancelOutlined />}
                          sx={{
                            backgroundColor: "#d9534f",
                            color: "#ffffff",
                            textTransform: "none",
                            fontSize: 12,
                            fontWeight: 600,
                            borderRadius: "7px",
                            px: 1.5,
                            minWidth: 75,
                            boxShadow: "none",

                            "&:hover": {
                              backgroundColor: "#c43d39",
                              boxShadow: "none",
                            },
                          }}
                        >
                          Cancel
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <Box py={7}>
                    <Event
                      sx={{
                        fontSize: 42,
                        color: "#cbd5e1",
                        mb: 1,
                      }}
                    />

                    <Typography
                      fontWeight={600}
                      color="#475569"
                    >
                      No interviews found
                    </Typography>

                    <Typography
                      fontSize={13}
                      color="text.secondary"
                      mt={0.5}
                    >
                      {activeTab === "All"
                        ? "No interviews scheduled yet."
                        : `No ${activeTab.toLowerCase()} interviews available.`}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Cancel Confirmation Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() =>
          !deleting && setDeleteDialog(false)
        }
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            color: "#1e293b",
          }}
        >
          Cancel Interview?
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel the interview
            scheduled for{" "}
            <b>
              {selectedInterview?.student?.name ||
                "this student"}
            </b>
            ?
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button
            onClick={() => setDeleteDialog(false)}
            disabled={deleting}
            sx={{
              color: "#64748b",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Keep Interview
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleDelete}
            disabled={deleting}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              boxShadow: "none",
            }}
          >
            {deleting ? "Cancelling..." : "Yes, Cancel"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Interview;
