// import React from 'react'

// const Interview = () => {
//   return (
//     <div>
//       hi
      
//     </div>
//   )
// }

// export default Interview

import React, { useEffect, useState } from "react";
import API from "../../api/api.js";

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
  DialogContentText,
  DialogTitle,
  IconButton,
  InputAdornment,
  Paper,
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

import {
  Search,
  Refresh,
  Delete,
  Event,
  Videocam,
  LocationOn,
} from "@mui/icons-material";

const Interview = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch all interviews
  const fetchInterviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/interviews");

      setInterviews(
        Array.isArray(response.data) ? response.data : []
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

  // Open delete confirmation
  const handleDeleteClick = (interview) => {
    setSelectedInterview(interview);
    setDeleteDialog(true);
  };

  // Delete interview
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

  // Search filter
  const filteredInterviews = interviews.filter((interview) => {
    const studentName = interview.student?.name || "";
    const rollNo = interview.student?.rollNo || "";
    const company = interview.job?.company?.name || "";
    const jobTitle = interview.job?.title || "";
    const roundName = interview.roundName || "";
    const mode = interview.mode || "";

    const searchText = [
      studentName,
      rollNo,
      company,
      jobTitle,
      roundName,
      mode,
    ]
      .join(" ")
      .toLowerCase();

    return searchText.includes(search.toLowerCase());
  });

  // Format date
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Mode chip
  const getModeChip = (mode) => {
    const normalizedMode = mode?.toLowerCase();

    return (
      <Chip
        size="small"
        icon={
          normalizedMode === "online" ? (
            <Videocam />
          ) : (
            <LocationOn />
          )
        }
        label={mode || "N/A"}
        color={normalizedMode === "online" ? "success" : "primary"}
        variant="outlined"
      />
    );
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Interview Management
          </Typography>

          <Typography color="text.secondary" mt={0.5}>
            View and manage scheduled student interviews.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Refresh />}
          onClick={fetchInterviews}
          disabled={loading}
        >
          Refresh
        </Button>
      </Stack>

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

      {/* Statistics */}
      <Card sx={{ mb: 3, borderRadius: 3 }}>
        <CardContent>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Event color="primary" sx={{ fontSize: 40 }} />

            <Box>
              <Typography color="text.secondary" variant="body2">
                Total Scheduled Interviews
              </Typography>

              <Typography variant="h4" fontWeight={700}>
                {interviews.length}
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      {/* Search */}
      <TextField
        fullWidth
        placeholder="Search student, roll number, company, job or round..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />

      {/* Interview Table */}
      <TableContainer
        component={Paper}
        sx={{ borderRadius: 3, overflowX: "auto" }}
      >
        <Table sx={{ minWidth: 1100 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f7fb" }}>
              <TableCell><b>Student</b></TableCell>
              <TableCell><b>Roll Number</b></TableCell>
              <TableCell><b>Company</b></TableCell>
              <TableCell><b>Job Role</b></TableCell>
              <TableCell><b>Round</b></TableCell>
              <TableCell><b>Date</b></TableCell>
              <TableCell><b>Time</b></TableCell>
              <TableCell><b>Mode</b></TableCell>
              <TableCell><b>Venue</b></TableCell>
              <TableCell align="center"><b>Action</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  <CircularProgress sx={{ my: 4 }} />
                  <Typography color="text.secondary">
                    Loading interviews...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filteredInterviews.length > 0 ? (
              filteredInterviews.map((interview) => (
                <TableRow
                  key={interview._id}
                  hover
                >
                  <TableCell>
                    <Typography fontWeight={600}>
                      {interview.student?.name || "N/A"}
                    </Typography>
                  </TableCell>

                  <TableCell>
                    {interview.student?.rollNo || "N/A"}
                  </TableCell>

                  <TableCell>
                    {interview.job?.company?.name || "N/A"}
                  </TableCell>

                  <TableCell>
                    {interview.job?.title || "N/A"}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={
                        interview.roundName ||
                        `Round ${interview.roundNumber || "N/A"}`
                      }
                      color="primary"
                      size="small"
                    />
                  </TableCell>

                  <TableCell>
                    {formatDate(interview.date)}
                  </TableCell>

                  <TableCell>
                    {interview.time || "N/A"}
                  </TableCell>

                  <TableCell>
                    {getModeChip(interview.mode)}
                  </TableCell>

                  <TableCell>
                    {interview.venue || "N/A"}
                  </TableCell>

                  <TableCell align="center">
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteClick(interview)}
                      title="Cancel Interview"
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={10} align="center">
                  <Typography
                    color="text.secondary"
                    sx={{ py: 5 }}
                  >
                    {search
                      ? "No matching interviews found."
                      : "No interviews scheduled yet."}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog}
        onClose={() => !deleting && setDeleteDialog(false)}
      >
        <DialogTitle>Cancel Interview?</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to cancel this interview for{" "}
            <b>{selectedInterview?.student?.name || "this student"}</b>?
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setDeleteDialog(false)}
            disabled={deleting}
          >
            No, Keep It
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Cancelling..." : "Yes, Cancel"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Interview;
