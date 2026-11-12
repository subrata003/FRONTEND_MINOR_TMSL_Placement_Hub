import React, { useEffect, useState } from "react";
import {
  Alert, Box, Chip, CircularProgress, MenuItem, Paper,
  Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TextField, Typography
} from "@mui/material";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
const STATUSES = ["Under Review", "Shortlisted", "Rejected"];

export default function PlacementManagement() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`${API_BASE}/api/applications/`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to load applications");
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadApplications(); }, []);

  const updateStatus = async (applicationId, status) => {
    try {
      setUpdatingId(applicationId);
      setError("");
      const response = await fetch(`${API_BASE}/api/applications/${applicationId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to update status");
      setApplications((current) =>
        current.map((app) => app._id === applicationId ? { ...app, status: data.status } : app)
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId("");
    }
  };

  if (loading) return <Box display="flex" justifyContent="center" py={8}><CircularProgress /></Box>;

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} mb={1}>Manage Applications</Typography>
      <Typography color="text.secondary" mb={3}>
        Review applications submitted by students and update their status.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Student</b></TableCell>
              <TableCell><b>Roll Number</b></TableCell>
              <TableCell><b>Company</b></TableCell>
              <TableCell><b>Job Position</b></TableCell>
              <TableCell><b>Applied On</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Update Status</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {applications.map((app) => (
              <TableRow key={app._id} hover>
                <TableCell>
                  <Typography fontWeight={600}>{app.student?.name || "Student"}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {app.student?.user?.email || "Email unavailable"}
                  </Typography>
                </TableCell>
                <TableCell>{app.student?.rollNumber || app.student?.rollNo || "—"}</TableCell>
                <TableCell>{app.job?.company?.name || "—"}</TableCell>
                <TableCell>{app.job?.title || "—"}</TableCell>
                <TableCell>{app.createdAt ? new Date(app.createdAt).toLocaleDateString() : "—"}</TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    label={app.status || "Applied"}
                    color={app.status === "Selected" ? "success" : app.status === "Rejected" ? "error" : "primary"}
                  />
                </TableCell>
                <TableCell>
                  {["Selected", "Rejected", "Withdrawn"].includes(app.status) ? (
                    <Typography variant="body2" color="text.secondary">Final status</Typography>
                  ) : (
                    <TextField
                      select
                      size="small"
                      value={STATUSES.includes(app.status) ? app.status : ""}
                      disabled={updatingId === app._id}
                      displayEmpty
                      onChange={(e) => updateStatus(app._id, e.target.value)}
                      sx={{ minWidth: 155 }}
                    >
                      <MenuItem value="" disabled>Choose status</MenuItem>
                      {STATUSES.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
                    </TextField>
                  )}
                </TableCell>
              </TableRow>
            ))}
            {applications.length === 0 && (
              <TableRow><TableCell colSpan={7} align="center">No student applications submitted yet.</TableCell></TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

