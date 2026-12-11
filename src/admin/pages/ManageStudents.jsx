import React, { useCallback, useEffect, useState } from "react";

import {
  Avatar,
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Chip,
  Button,
  Divider,
  IconButton,
  Stack,
  CircularProgress,
  Alert,
  Grid,
  InputAdornment,
  TablePagination,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
} from "@mui/material";

import {
  Search,
  Delete,
  Visibility,
  Close,
  Download,
  Description,
} from "@mui/icons-material";
import { toast } from "react-toastify";

import {
  getAllStudents,
  deleteStudent as deleteStudentApi,
  openResume,
} from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

// FORMAT EMPTY VALUES
const formatValue = (value) => {
  if (value === undefined || value === null || value === "") {
    return "N/A";
  }

  return value;
};

// FORMAT DATE
const formatDate = (date) => {
  if (!date) return "N/A";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "N/A";

  return parsedDate.toLocaleDateString("en-IN");
};

const getInitials = (name) => {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const DetailField = ({ label, value }) => (
  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
    <Box
      sx={{
        p: 1.5,
        borderRadius: 2,
        bgcolor: "#F8FAFC",
        border: "1px solid #E2E8F0",
        height: "100%",
      }}
    >
      <Typography fontSize={11.5} fontWeight={500} color="#64748B">
        {label}
      </Typography>
      <Typography
        fontSize={13.5}
        fontWeight={600}
        color={value === "N/A" ? "#94A3B8" : "#0F172A"}
        mt={0.3}
        sx={{ overflowWrap: "anywhere" }}
      >
        {value}
      </Typography>
    </Box>
  </Grid>
);

const ManageStudents = () => {
  const [students, setStudents] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // SEARCH AND FILTERS
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [passingYear, setPassingYear] = useState("");
  const [minCgpa, setMinCgpa] = useState("");
  const [placementStatus, setPlacementStatus] = useState("");

  // PAGINATION
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);

  // VIEW STUDENT DIALOG
  const [selectedStudent, setSelectedStudent] = useState(null);

  // DELETE DIALOG
  const [deleteStudent, setDeleteStudent] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // FETCH STUDENTS
  const fetchStudents = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
        setError("");
      }

      const params = {
        search: search.trim(),
        department,
        passingYear,
        minCgpa,
        placementStatus,
        page: page + 1,
        limit: rowsPerPage,
      };

      const response = await getAllStudents(params);
      const data = response.data;

      setStudents(Array.isArray(data.students) ? data.students : []);
      setTotal(Number(data.total) || 0);
    } catch (err) {
      console.error("Fetch students error:", err);

      if (!silent) {
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load students"
        );

        setStudents([]);
        setTotal(0);
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, [
    search,
    department,
    passingYear,
    minCgpa,
    placementStatus,
    page,
    rowsPerPage,
  ]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchStudents]);

  useAutoRefresh(fetchStudents, {
    intervalMs: 20000,
    enabled: !selectedStudent && !deleteStudent,
  });

  // RESET FILTERS
  const handleReset = () => {
    setSearch("");
    setDepartment("");
    setPassingYear("");
    setMinCgpa("");
    setPlacementStatus("");
    setPage(0);
  };

  // OPEN DELETE DIALOG
  const handleOpenDelete = (student) => {
    setError("");
    setSuccess("");
    setDeleteStudent(student);
  };

  // CLOSE DELETE DIALOG
  const handleCloseDelete = () => {
    if (!deleteLoading) {
      setDeleteStudent(null);
    }
  };

  // DELETE STUDENT
  const handleDelete = async () => {
    if (!deleteStudent?._id) {
      setError("Student ID not found");
      return;
    }

    const studentId = deleteStudent._id;

    try {
      setDeleteLoading(true);
      setError("");
      setSuccess("");

      console.log("Deleting student:", studentId);

      // Call backend DELETE API
      const response = await deleteStudentApi(studentId);

      // Close dialog after successful deletion
      setDeleteStudent(null);

      setSuccess(
        response.data?.message || "Student deleted successfully"
      );

      // Update total count
      setTotal((previous) => Math.max(0, previous - 1));

      // Remove deleted student immediately from UI
      setStudents((previous) =>
        previous.filter((student) => student._id !== studentId)
      );

      // If last student on current page was deleted,
      // move to previous page.
      if (students.length === 1 && page > 0) {
        setPage((previous) => previous - 1);
      } else {
        // Reload current page with updated data
        await fetchStudents();
      }
    } catch (err) {
      console.error("Delete student error:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to delete student"
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  const closeError = () => setError("");
  const closeSuccess = () => setSuccess("");

  // COMMON INPUT STYLE
  const filterInputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "7px",
      backgroundColor: "#ffffff",
      fontSize: "13px",
      height: "43px",
    },
    "& .MuiInputLabel-root": {
      fontSize: "13px",
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f8fafc",
        p: { xs: 1.5, sm: 2.5, md: 3 },
      }}
    >
      {/* PAGE HEADER */}
      <Box sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography
            sx={{
              fontSize: { xs: "23px", md: "27px" },
              fontWeight: 700,
              color: "#172033",
            }}
          >
            Students
          </Typography>

          <Typography
            sx={{
              fontSize: "15px",
              fontWeight: 600,
              color: "#64748b",
              mt: 0.5,
            }}
          >
            ({total})
          </Typography>
        </Stack>

        <Typography
          sx={{
            color: "#64748b",
            fontSize: "13px",
            mt: 0.5,
          }}
        >
          View and manage all registered student records.
        </Typography>
      </Box>

      {/* ALERTS */}
      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2, borderRadius: 2 }}
          onClose={closeError}
        >
          {error}
        </Alert>
      )}

      {success && (
        <Alert
          severity="success"
          sx={{ mb: 2, borderRadius: 2 }}
          onClose={closeSuccess}
        >
          {success}
        </Alert>
      )}

      {/* SEARCH AND FILTER SECTION */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 2.5 },
          mb: 3,
          border: "1px solid #e5eaf1",
          borderRadius: "10px",
          backgroundColor: "#ffffff",
        }}
      >
        <Grid container spacing={1.5} alignItems="center">
          {/* SEARCH */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Search name / roll no"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              sx={filterInputStyle}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search
                      sx={{
                        color: "#94a3b8",
                        fontSize: 19,
                      }}
                    />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* DEPARTMENT */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <TextField
              fullWidth
              size="small"
              placeholder="Department"
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                setPage(0);
              }}
              sx={filterInputStyle}
            />
          </Grid>

          {/* PASSING YEAR */}
          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <TextField
              fullWidth
              size="small"
              type="number"
              placeholder="Passing year"
              value={passingYear}
              onChange={(e) => {
                setPassingYear(e.target.value);
                setPage(0);
              }}
              sx={filterInputStyle}
            />
          </Grid>

          {/* MIN CGPA */}
          <Grid size={{ xs: 12, sm: 6, md: 1.5 }}>
            <TextField
              fullWidth
              size="small"
              type="number"
              placeholder="Min CGPA"
              inputProps={{
                min: 0,
                max: 10,
                step: 0.1,
              }}
              value={minCgpa}
              onChange={(e) => {
                setMinCgpa(e.target.value);
                setPage(0);
              }}
              sx={filterInputStyle}
            />
          </Grid>

          {/* PLACEMENT STATUS */}
          <Grid size={{ xs: 12, sm: 6, md: 1.5 }}>
            <TextField
              select
              fullWidth
              size="small"
              value={placementStatus}
              onChange={(e) => {
                setPlacementStatus(e.target.value);
                setPage(0);
              }}
              sx={filterInputStyle}
              SelectProps={{
                displayEmpty: true,
                renderValue: (selected) => selected || "All status",
              }}
            >
              <MenuItem value="">All status</MenuItem>
              <MenuItem value="Placed">Placed</MenuItem>
              <MenuItem value="Unplaced">Unplaced</MenuItem>
            </TextField>
          </Grid>

          {/* FILTER BUTTON */}
          <Grid size={{ xs: 6, sm: 3, md: 1 }}>
            <Button
              fullWidth
              variant="contained"
              onClick={fetchStudents}
              disabled={loading}
              sx={{
                height: "43px",
                borderRadius: "7px",
                textTransform: "none",
                fontWeight: 600,
                backgroundColor: "#3459db",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#2546bd",
                  boxShadow: "none",
                },
              }}
            >
              Filter
            </Button>
          </Grid>

          {/* RESET BUTTON */}
          <Grid size={{ xs: 6, sm: 3, md: 1 }}>
            <Button
              fullWidth
              onClick={handleReset}
              sx={{
                height: "43px",
                borderRadius: "7px",
                textTransform: "none",
                color: "#475569",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "#f1f5f9",
                },
              }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* STUDENTS TABLE */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e5eaf1",
          borderRadius: "10px",
          overflow: "hidden",
          backgroundColor: "#ffffff",
        }}
      >
        {/* TABLE HEADER */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: "1px solid #edf0f4",
          }}
        >
          <Typography
            sx={{
              fontSize: "17px",
              fontWeight: 700,
              color: "#172033",
            }}
          >
            All Student Details
          </Typography>

          <Typography
            sx={{
              fontSize: "12px",
              color: "#94a3b8",
              mt: 0.5,
            }}
          >
            Total registered students: {total}
          </Typography>
        </Box>

        {loading ? (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            p={7}
          >
            <CircularProgress size={32} />
          </Box>
        ) : (
          <>
            <TableContainer
              sx={{
                maxHeight: 650,
                overflowX: "auto",
              }}
            >
              <Table
                stickyHeader
                size="medium"
                sx={{
                  minWidth: 1000,

                  "& .MuiTableCell-root": {
                    borderBottom: "1px solid #edf0f4",
                    py: 1.7,
                    px: 2,
                    fontSize: "12.5px",
                  },

                  "& .MuiTableBody-root .MuiTableRow-root:hover": {
                    backgroundColor: "#f8faff",
                  },
                }}
              >
                {/* TABLE HEAD */}
                <TableHead>
                  <TableRow>
                    {[
                      "Name",
                      "Roll No",
                      "Email",
                      "Dept",
                      "Degree",
                      "Year",
                      "CGPA",
                      "Profile",
                      "Status",
                      "Registered Date",
                      "Actions",
                    ].map((heading) => (
                      <TableCell
                        key={heading}
                        sx={{
                          fontWeight: 700,
                          color: "#475569",
                          backgroundColor: "#f8fafc",
                          whiteSpace: "nowrap",
                          fontSize: "12px !important",
                        }}
                      >
                        {heading}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                {/* TABLE BODY */}
                <TableBody>
                  {students.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={11} align="center">
                        <Box sx={{ py: 5 }}>
                          <Typography fontWeight={600} color="#475569">
                            No student records found
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                            mt={0.5}
                          >
                            Try changing your search or filters.
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ) : (
                    students.map((student) => (
                      <TableRow
                        hover
                        key={student._id}
                        onClick={() => setSelectedStudent(student)}
                        sx={{ cursor: "pointer" }}
                      >
                        <TableCell
                          sx={{
                            whiteSpace: "nowrap",
                            fontWeight: 600,
                            color: "#1e293b",
                          }}
                        >
                          {formatValue(student.name)}
                        </TableCell>

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          {formatValue(student.rollNumber)}
                        </TableCell>

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          {formatValue(student.user?.email)}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.department)}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.degree)}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.passingYear)}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.cgpa)}
                        </TableCell>

                        <TableCell>
                          <Chip
                            size="small"
                            label={`${student.profileCompletion ?? 0}%`}
                            sx={{
                              backgroundColor: "#eff6ff",
                              color: "#2563eb",
                              fontWeight: 600,
                              fontSize: "11px",
                              borderRadius: "5px",
                            }}
                          />
                        </TableCell>

                        <TableCell>
                          <Chip
                            size="small"
                            label={student.placementStatus || "Unplaced"}
                            sx={{
                              fontWeight: 600,
                              fontSize: "11px",
                              borderRadius: "5px",
                              backgroundColor:
                                student.placementStatus === "Placed"
                                  ? "#dcfce7"
                                  : "#e0f2fe",
                              color:
                                student.placementStatus === "Placed"
                                  ? "#15803d"
                                  : "#0369a1",
                            }}
                          />
                        </TableCell>

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          {formatDate(student.createdAt)}
                        </TableCell>

                        {/* ACTIONS */}
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Tooltip title="View Details">
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedStudent(student);
                                }}
                                sx={{
                                  backgroundColor: "#eff6ff",
                                  color: "#1e40af",
                                  borderRadius: "6px",
                                  px: 1.2,
                                  "&:hover": {
                                    backgroundColor: "#dbeafe",
                                  },
                                }}
                              >
                                <Visibility fontSize="small" />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Delete Student">
                              <span>
                                <IconButton
                                  size="small"
                                  disabled={deleteLoading}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleOpenDelete(student);
                                  }}
                                  sx={{
                                    backgroundColor: "#fee2e2",
                                    color: "#dc2626",
                                    borderRadius: "6px",
                                    px: 1.2,
                                    "&:hover": {
                                      backgroundColor: "#fecaca",
                                    },
                                  }}
                                >
                                  <Delete fontSize="small" />
                                </IconButton>
                              </span>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* PAGINATION */}
            <Box
              sx={{
                borderTop: "1px solid #edf0f4",
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <TablePagination
                component="div"
                count={total}
                page={page}
                onPageChange={(event, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(event) => {
                  setRowsPerPage(Number(event.target.value));
                  setPage(0);
                }}
                rowsPerPageOptions={[5, 10, 20, 50]}
                sx={{
                  "& .MuiTablePagination-toolbar": {
                    minHeight: "55px",
                  },
                  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                    fontSize: "12px",
                    color: "#64748b",
                  },
                }}
              />
            </Box>
          </>
        )}
      </Paper>

      {/* DELETE CONFIRMATION DIALOG */}
      <Dialog
        open={Boolean(deleteStudent)}
        onClose={handleCloseDelete}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: "12px",
            p: 1,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            color: "#172033",
          }}
        >
          Delete Student
        </DialogTitle>

        <DialogContent>
          <Typography color="text.secondary">
            Are you sure you want to delete{" "}
            <Box
              component="span"
              sx={{
                fontWeight: 700,
                color: "#172033",
              }}
            >
              {deleteStudent?.name}
            </Box>
            ?
          </Typography>

          <Alert
            severity="warning"
            sx={{
              mt: 2,
              borderRadius: "8px",
              fontSize: "12px",
            }}
          >
            This action will also delete the student's account, applications,
            interviews, results and notifications.
          </Alert>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={handleCloseDelete}
            disabled={deleteLoading}
            sx={{
              textTransform: "none",
              color: "#64748b",
            }}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
            disabled={deleteLoading}
            startIcon={
              deleteLoading ? (
                <CircularProgress size={16} color="inherit" />
              ) : (
                <Delete />
              )
            }
            sx={{
              textTransform: "none",
              borderRadius: "7px",
              boxShadow: "none",
            }}
          >
            {deleteLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* STUDENT DETAILS DIALOG */}
      <Dialog
        open={Boolean(selectedStudent)}
        onClose={() => setSelectedStudent(null)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            border: "1px solid #E2E8F0",
          },
        }}
      >
        {selectedStudent && (() => {
          const hasResume = Boolean(
            selectedStudent.resume &&
              (typeof selectedStudent.resume === "string"
                ? selectedStudent.resume
                : selectedStudent.resume?.url)
          );

          return (
            <>
              <DialogTitle
                sx={{
                  px: 3,
                  py: 2.2,
                  borderBottom: "1px solid #E2E8F0",
                  bgcolor: "#FFFFFF",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={2}
                >
                  <Stack direction="row" spacing={2} alignItems="center" minWidth={0}>
                    <Avatar
                      sx={{
                        width: 52,
                        height: 52,
                        bgcolor: "#1E40AF",
                        fontSize: 18,
                        fontWeight: 700,
                      }}
                    >
                      {getInitials(selectedStudent.name)}
                    </Avatar>

                    <Box minWidth={0}>
                      <Typography fontSize={19} fontWeight={700} color="#0F172A">
                        {formatValue(selectedStudent.name)}
                      </Typography>
                      <Typography fontSize={13.5} color="#475569">
                        {formatValue(selectedStudent.user?.email)}
                      </Typography>
                      <Stack direction="row" spacing={1} mt={0.8} flexWrap="wrap" useFlexGap>
                        <Chip
                          size="small"
                          label={selectedStudent.placementStatus || "Unplaced"}
                          color={
                            selectedStudent.placementStatus === "Placed"
                              ? "success"
                              : "info"
                          }
                          sx={{ fontWeight: 600, fontSize: 11.5 }}
                        />
                        <Chip
                          size="small"
                          label={`Profile: ${selectedStudent.profileCompletion ?? 0}%`}
                          sx={{
                            bgcolor: "#EFF6FF",
                            color: "#1E40AF",
                            fontWeight: 600,
                            fontSize: 11.5,
                          }}
                        />
                      </Stack>
                    </Box>
                  </Stack>

                  <IconButton
                    size="small"
                    onClick={() => setSelectedStudent(null)}
                    sx={{ color: "#64748B" }}
                  >
                    <Close fontSize="small" />
                  </IconButton>
                </Stack>
              </DialogTitle>

              <DialogContent sx={{ p: 3, bgcolor: "#FFFFFF" }}>
                {/* PERSONAL DETAILS */}
                <Typography
                  fontSize={12}
                  fontWeight={700}
                  color="#64748B"
                  letterSpacing={0.6}
                  mb={1.5}
                >
                  PERSONAL & CONTACT DETAILS
                </Typography>

                <Grid container spacing={1.5}>
                  <DetailField
                    label="Full Name"
                    value={formatValue(selectedStudent.name)}
                  />
                  <DetailField
                    label="Roll Number"
                    value={formatValue(selectedStudent.rollNumber)}
                  />
                  <DetailField
                    label="Email"
                    value={formatValue(selectedStudent.user?.email)}
                  />
                  <DetailField
                    label="Phone Number"
                    value={formatValue(selectedStudent.phone)}
                  />
                  <DetailField
                    label="Department"
                    value={formatValue(selectedStudent.department)}
                  />
                  <DetailField
                    label="Registered Date"
                    value={formatDate(selectedStudent.createdAt)}
                  />
                </Grid>

                <Divider sx={{ my: 2.5, borderColor: "#E2E8F0" }} />

                {/* ACADEMIC DETAILS */}
                <Typography
                  fontSize={12}
                  fontWeight={700}
                  color="#64748B"
                  letterSpacing={0.6}
                  mb={1.5}
                >
                  ACADEMIC DETAILS
                </Typography>

                <Grid container spacing={1.5}>
                  <DetailField
                    label="Degree"
                    value={formatValue(selectedStudent.degree)}
                  />
                  <DetailField
                    label="Branch"
                    value={formatValue(selectedStudent.branch)}
                  />
                  <DetailField
                    label="Passing Year"
                    value={formatValue(selectedStudent.passingYear)}
                  />
                  <DetailField
                    label="Current CGPA"
                    value={formatValue(selectedStudent.cgpa)}
                  />
                  <DetailField
                    label="Overall Percentage"
                    value={
                      selectedStudent.percentage != null
                        ? `${selectedStudent.percentage}%`
                        : "N/A"
                    }
                  />
                  <DetailField
                    label="10th Percentage"
                    value={
                      selectedStudent.tenthPercentage != null
                        ? `${selectedStudent.tenthPercentage}%`
                        : "N/A"
                    }
                  />
                  <DetailField
                    label="12th Percentage"
                    value={
                      selectedStudent.twelfthPercentage != null
                        ? `${selectedStudent.twelfthPercentage}%`
                        : "N/A"
                    }
                  />
                  <DetailField
                    label="Active Backlogs"
                    value={selectedStudent.backlogs ?? 0}
                  />
                </Grid>

                {selectedStudent.placementStatus === "Placed" && (
                  <>
                    <Divider sx={{ my: 2.5, borderColor: "#E2E8F0" }} />
                    <Typography
                      fontSize={12}
                      fontWeight={700}
                      color="#64748B"
                      letterSpacing={0.6}
                      mb={1.5}
                    >
                      PLACEMENT DETAILS
                    </Typography>
                    <Grid container spacing={1.5}>
                      <DetailField
                        label="Placement Status"
                        value="Placed"
                      />
                      <DetailField
                        label="Placed Company"
                        value={formatValue(selectedStudent.placedCompany)}
                      />
                      <DetailField
                        label="Package"
                        value={
                          selectedStudent.placedPackage != null
                            ? `${selectedStudent.placedPackage} LPA`
                            : "N/A"
                        }
                      />
                    </Grid>
                  </>
                )}

                <Divider sx={{ my: 2.5, borderColor: "#E2E8F0" }} />

                {/* RESUME */}
                <Typography
                  fontSize={12}
                  fontWeight={700}
                  color="#64748B"
                  letterSpacing={0.6}
                  mb={1.5}
                >
                  RESUME
                </Typography>

                <Box
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    border: "1px solid #E2E8F0",
                    bgcolor: "#F8FAFC",
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    alignItems: { xs: "flex-start", sm: "center" },
                    justifyContent: "space-between",
                    gap: 2,
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        bgcolor: hasResume ? "#DCFCE7" : "#EFF6FF",
                        color: hasResume ? "#16A34A" : "#2563EB",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Description fontSize="small" />
                    </Box>
                    <Box>
                      <Typography fontSize={14} fontWeight={600} color="#0F172A">
                        {hasResume ? "Resume Uploaded" : "No Resume Uploaded"}
                      </Typography>
                      <Typography fontSize={12.5} color="#64748B">
                        {hasResume
                          ? "Click View or Download to inspect the student's PDF resume."
                          : "This student has not uploaded a resume yet."}
                      </Typography>
                    </Box>
                  </Stack>

                  {hasResume && (
                    <Stack direction="row" spacing={1.2}>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Visibility fontSize="small" />}
                        onClick={() =>
                          openResume(selectedStudent._id).catch((err) =>
                            toast.error(err.message || "Unable to view resume.")
                          )
                        }
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          borderRadius: 2,
                          borderColor: "#CBD5E1",
                          color: "#1E293B",
                        }}
                      >
                        View Resume
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<Download fontSize="small" />}
                        onClick={() =>
                          openResume(selectedStudent._id, {
                            download: true,
                            fileName: `${selectedStudent.name || "resume"}_${
                              selectedStudent.rollNumber || ""
                            }.pdf`,
                          }).catch((err) =>
                            toast.error(
                              err.message || "Unable to download resume."
                            )
                          )
                        }
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          borderRadius: 2,
                          bgcolor: "#1E40AF",
                          boxShadow: "none",
                          "&:hover": { bgcolor: "#1D4ED8", boxShadow: "none" },
                        }}
                      >
                        Download
                      </Button>
                    </Stack>
                  )}
                </Box>
              </DialogContent>

              <DialogActions
                sx={{
                  px: 3,
                  py: 2,
                  borderTop: "1px solid #E2E8F0",
                  bgcolor: "#F8FAFC",
                }}
              >
                <Button
                  variant="outlined"
                  onClick={() => setSelectedStudent(null)}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 2,
                    borderColor: "#CBD5E1",
                    color: "#334155",
                  }}
                >
                  Close
                </Button>
              </DialogActions>
            </>
          );
        })()}
      </Dialog>
    </Box>
  );
};

export default ManageStudents;
