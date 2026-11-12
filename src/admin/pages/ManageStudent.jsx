// import { useEffect, useState } from "react";
// import {
//   Box,
//   Button,
//   Chip,
//   Container,
//   Dialog,
//   DialogActions,
//   DialogContent,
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
//   TablePagination,
//   TableRow,
//   TextField,
//   Typography,
// } from "@mui/material";

// import {
//   Add,
//   Delete,
//   Search,
// } from "@mui/icons-material";

// import { students as initialStudents } from "../../../public/data/User.js"

// const STORAGE_KEY = "placementHubStudents";

// export default function ManageStudent() {
//   const [students, setStudents] = useState(() => {
//     try {
//       const saved = localStorage.getItem(STORAGE_KEY);
//       return saved !== null
//         ? JSON.parse(saved)
//         : [...initialStudents];
//     } catch {
//       return [...initialStudents];
//     }
//   });

//   const [open, setOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(25);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "12345678",
//   });

//   // Save changes to localStorage
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
//   }, [students]);

//   // Search students
//   const filteredStudents = students.filter((student) =>
//     `${student.id} ${student.name} ${student.email}`
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   // Add student
//   const handleAddStudent = (event) => {
//     event.preventDefault();

//     const name = form.name.trim();
//     const email = form.email.trim().toLowerCase();

//     if (!name || !email || !form.password) return;

//     const alreadyExists = students.some(
//       (student) => student.email.toLowerCase() === email
//     );

//     if (alreadyExists) {
//       alert("Student email already exists!");
//       return;
//     }

//     const newStudent = {
//       id: Math.max(
//         100,
//         ...students.map((student) => Number(student.id) || 0)
//       ) + 1,
//       name,
//       email,
//       role: "student",
//       password: form.password,
//     };

//     setStudents((previous) => [...previous, newStudent]);

//     setForm({
//       name: "",
//       email: "",
//       password: "12345678",
//     });

//     setPage(0);
//     setOpen(false);
//   };

//   // Delete student
//   const handleDeleteStudent = (id) => {
//     if (!window.confirm("Do you want to delete this student?")) {
//       return;
//     }

//     setStudents((previous) =>
//       previous.filter((student) => student.id !== id)
//     );
//   };

//   return (
//     <Container maxWidth="xl" sx={{ py: 4 }}>
//       {/* Header */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "stretch", sm: "center" }}
//         spacing={2}
//         sx={{ mb: 3 }}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             Manage Students
//           </Typography>

//           <Typography color="text.secondary">
//             View, add, search and delete student records.
//           </Typography>
//         </Box>

//         <Button
//           variant="contained"
//           startIcon={<Add />}
//           onClick={() => setOpen(true)}
//         >
//           Add Student
//         </Button>
//       </Stack>

//       {/* Student count and search */}
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         spacing={2}
//         sx={{ mb: 3 }}
//       >
//         <Paper
//           variant="outlined"
//           sx={{ p: 2, flex: 1 }}
//         >
//           <Typography color="text.secondary">
//             Total Students
//           </Typography>

//           <Typography variant="h4" fontWeight={700}>
//             {students.length}
//           </Typography>
//         </Paper>

//         <TextField
//           placeholder="Search by ID, name or email..."
//           value={search}
//           onChange={(event) => {
//             setSearch(event.target.value);
//             setPage(0);
//           }}
//           sx={{ flex: 2 }}
//           InputProps={{
//             startAdornment: (
//               <InputAdornment position="start">
//                 <Search />
//               </InputAdornment>
//             ),
//           }}
//         />
//       </Stack>

//       {/* Students table */}
//       <TableContainer component={Paper} variant="outlined">
//         <Table>
//           <TableHead>
//             <TableRow sx={{ bgcolor: "action.hover" }}>
//               <TableCell><strong>ID</strong></TableCell>
//               <TableCell><strong>Name</strong></TableCell>
//               <TableCell><strong>Email</strong></TableCell>
//               <TableCell><strong>Role</strong></TableCell>
//               <TableCell align="center">
//                 <strong>Action</strong>
//               </TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredStudents
//               .slice(
//                 page * rowsPerPage,
//                 page * rowsPerPage + rowsPerPage
//               )
//               .map((student) => (
//                 <TableRow key={student.id} hover>
//                   <TableCell>{student.id}</TableCell>
//                   <TableCell>{student.name}</TableCell>
//                   <TableCell>{student.email}</TableCell>

//                   <TableCell>
//                     <Chip
//                       label={student.role}
//                       color="primary"
//                       size="small"
//                     />
//                   </TableCell>

//                   <TableCell align="center">
//                     <IconButton
//                       color="error"
//                       onClick={() =>
//                         handleDeleteStudent(student.id)
//                       }
//                       aria-label={`Delete ${student.name}`}
//                     >
//                       <Delete />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}

//             {filteredStudents.length === 0 && (
//               <TableRow>
//                 <TableCell colSpan={5} align="center">
//                   No students found.
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>

//         <TablePagination
//           component="div"
//           count={filteredStudents.length}
//           page={page}
//           rowsPerPage={rowsPerPage}
//           rowsPerPageOptions={[5, 10, 25, 50    ]}
//           onPageChange={(_, newPage) => setPage(newPage)}
//           onRowsPerPageChange={(event) => {
//             setRowsPerPage(Number(event.target.value));
//             setPage(0);
//           }}
//         />
//       </TableContainer>

//       {/* Add student dialog */}
//       <Dialog
//         open={open}
//         onClose={() => setOpen(false)}
//         fullWidth
//         maxWidth="sm"
//       >
//         <Box component="form" onSubmit={handleAddStudent}>
//           <DialogTitle>Add New Student</DialogTitle>

//           <DialogContent>
//             <Stack spacing={2} sx={{ pt: 1 }}>
//               <TextField
//                 label="Student Name"
//                 value={form.name}
//                 onChange={(event) =>
//                   setForm({
//                     ...form,
//                     name: event.target.value,
//                   })
//                 }
//                 required
//                 fullWidth
//               />

//               <TextField
//                 label="Email"
//                 type="email"
//                 value={form.email}
//                 onChange={(event) =>
//                   setForm({
//                     ...form,
//                     email: event.target.value,
//                   })
//                 }
//                 required
//                 fullWidth
//               />

//               <TextField
//                 label="Password"
//                 type="password"
//                 value={form.password}
//                 onChange={(event) =>
//                   setForm({
//                     ...form,
//                     password: event.target.value,
//                   })
//                 }
//                 inputProps={{ minLength: 8 }}
//                 helperText="Minimum 8 characters"
//                 required
//                 fullWidth
//               />
//             </Stack>
//           </DialogContent>

//           <DialogActions sx={{ p: 3 }}>
//             <Button onClick={() => setOpen(false)}>
//               Cancel
//             </Button>

//             <Button type="submit" variant="contained">
//               Add Student
//             </Button>
//           </DialogActions>
//         </Box>
//       </Dialog>
//     </Container>
//   );
// }

import React, { useCallback, useEffect, useState } from "react";

import {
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
  Refresh,
  Delete,
  Download,
  School,
  Person,
} from "@mui/icons-material";

// API CONFIGURATION
const API_URL = "http://localhost:8080/api/students";
const SERVER_URL = "http://localhost:8080";

// GET AUTH TOKEN
const getToken = () => {
  const loggedUser = JSON.parse(
    localStorage.getItem("loggedUser") || "{}"
  );

  return (
    localStorage.getItem("token") ||
    localStorage.getItem("accessToken") ||
    loggedUser.token ||
    loggedUser.accessToken ||
    ""
  );
};

// API HEADERS
const getHeaders = () => ({
  Authorization: `Bearer ${getToken()}`,
  "Content-Type": "application/json",
});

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

  return new Date(date).toLocaleDateString("en-IN");
};

// MAIN COMPONENT
const ManageStudent = () => {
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

  // DELETE DIALOG
  const [deleteStudent, setDeleteStudent] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // FETCH STUDENTS
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams();

      if (search.trim()) {
        params.append("search", search.trim());
      }

      if (department) {
        params.append("department", department);
      }

      if (passingYear) {
        params.append("passingYear", passingYear);
      }

      if (minCgpa !== "") {
        params.append("minCgpa", minCgpa);
      }

      if (placementStatus) {
        params.append("placementStatus", placementStatus);
      }

      params.append("page", page + 1);
      params.append("limit", rowsPerPage);

      const response = await fetch(
        `${API_URL}?${params.toString()}`,
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to load students"
        );
      }

      setStudents(data.students || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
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
    fetchStudents();
  }, [fetchStudents]);

  // RESET FILTERS
  const handleReset = () => {
    setSearch("");
    setDepartment("");
    setPassingYear("");
    setMinCgpa("");
    setPlacementStatus("");
    setPage(0);
  };

  // DELETE STUDENT
  const handleDelete = async () => {
    if (!deleteStudent) return;

    try {
      setDeleteLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/${deleteStudent._id}`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete student"
        );
      }

      setSuccess(data.message || "Student deleted successfully");

      const isLastRecordOnPage = students.length === 1;

      setDeleteStudent(null);

      if (isLastRecordOnPage && page > 0) {
        setPage((previous) => previous - 1);
      } else {
        await fetchStudents();
      }
    } catch (err) {
      setError(err.message || "Delete failed");
    } finally {
      setDeleteLoading(false);
    }
  };

  // RESUME URL
  const getResumeUrl = (resume) => {
    if (!resume) return "";

    return `${SERVER_URL}${
      resume.startsWith("/") ? "" : "/"
    }${resume}`;
  };

  // RESET ALERTS
  const closeError = () => setError("");
  const closeSuccess = () => setSuccess("");

  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>

      {/* PAGE HEADER */}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Manage Students
          </Typography>

          <Typography color="text.secondary">
            View and manage all registered student details.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Refresh />}
          onClick={fetchStudents}
          disabled={loading}
        >
          Refresh
        </Button>
      </Stack>

      {/* ALERTS */}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={closeError}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={closeSuccess}>
          {success}
        </Alert>
      )}

      {/* SUMMARY CARDS */}

      <Grid container spacing={2} mb={3}>

        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <School color="primary" fontSize="large" />

              <Box>
                <Typography color="text.secondary">
                  Total Students
                </Typography>

                <Typography variant="h5" fontWeight={700}>
                  {total}
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Person color="success" fontSize="large" />

              <Box>
                <Typography color="text.secondary">
                  Placed (Current Page)
                </Typography>

                <Typography variant="h5" fontWeight={700}>
                  {
                    students.filter(
                      (s) => s.placementStatus === "Placed"
                    ).length
                  }
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2, borderRadius: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Person color="warning" fontSize="large" />

              <Box>
                <Typography color="text.secondary">
                  Unplaced (Current Page)
                </Typography>

                <Typography variant="h5" fontWeight={700}>
                  {
                    students.filter(
                      (s) => s.placementStatus !== "Placed"
                    ).length
                  }
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Grid>

      </Grid>

      {/* SEARCH AND FILTER */}

      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>

        <Typography variant="h6" fontWeight={600} mb={2}>
          Search & Filter Students
        </Typography>

        <Grid container spacing={2}>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              size="small"
              label="Search Name / Roll Number"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              size="small"
              label="Department"
              value={department}
              onChange={(e) => {
                setDepartment(e.target.value);
                setPage(0);
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              size="small"
              label="Passing Year"
              type="number"
              value={passingYear}
              onChange={(e) => {
                setPassingYear(e.target.value);
                setPage(0);
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <TextField
              fullWidth
              size="small"
              label="Minimum CGPA"
              type="number"
              inputProps={{ min: 0, max: 10, step: 0.1 }}
              value={minCgpa}
              onChange={(e) => {
                setMinCgpa(e.target.value);
                setPage(0);
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6} md={2}>
            <TextField
              select
              fullWidth
              size="small"
              label="Placement Status"
              value={placementStatus}
              onChange={(e) => {
                setPlacementStatus(e.target.value);
                setPage(0);
              }}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="Placed">Placed</MenuItem>
              <MenuItem value="Unplaced">Unplaced</MenuItem>
            </TextField>
          </Grid>

        </Grid>

        <Stack direction="row" justifyContent="flex-end" mt={2}>
          <Button variant="outlined" onClick={handleReset}>
            Reset Filters
          </Button>
        </Stack>

      </Paper>

      {/* ALL STUDENT DETAILS TABLE */}

      <Paper sx={{ borderRadius: 2, overflow: "hidden" }}>

        <Box sx={{ p: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            All Student Details ({total})
          </Typography>

          <Typography variant="body2" color="text.secondary">
            All personal, academic and placement information.
          </Typography>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" p={5}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <TableContainer
              sx={{
                maxHeight: 750,
                overflowX: "auto",
              }}
            >
              <Table stickyHeader size="small">

                <TableHead>
                  <TableRow>
                    {[
                      "Name",
                      "Roll Number",
                      "Email",
                      "Phone",
                      "Department",
                      "Degree",
                      "Passing Year",
                      "CGPA",
                      "Percentage",
                      "10th %",
                      "12th %",
                      "Backlogs",
                      "Placement Status",
                      "Company",
                      "Package",
                      "Profile Completion",
                      "Resume",
                      "Registered Date",
                      "Actions",
                    ].map((heading) => (
                      <TableCell
                        key={heading}
                        sx={{
                          fontWeight: 700,
                          whiteSpace: "nowrap",
                          backgroundColor: "background.paper",
                        }}
                      >
                        {heading}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>

                <TableBody>

                  {students.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={19} align="center">
                        <Typography color="text.secondary" py={4}>
                          No student records found.
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ) : (
                    students.map((student) => (

                      <TableRow hover key={student._id}>

                        {/* PERSONAL DETAILS */}

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          <Typography fontWeight={600}>
                            {formatValue(student.name)}
                          </Typography>
                        </TableCell>

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          {formatValue(student.rollNumber)}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.user?.email)}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.phone)}
                        </TableCell>

                        {/* ACADEMIC DETAILS */}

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
                          {student.percentage != null
                            ? `${student.percentage}%`
                            : "N/A"}
                        </TableCell>

                        <TableCell>
                          {student.tenthPercentage != null
                            ? `${student.tenthPercentage}%`
                            : "N/A"}
                        </TableCell>

                        <TableCell>
                          {student.twelfthPercentage != null
                            ? `${student.twelfthPercentage}%`
                            : "N/A"}
                        </TableCell>

                        <TableCell>
                          {formatValue(student.backlogs)}
                        </TableCell>

                        {/* PLACEMENT DETAILS */}

                        <TableCell>
                          <Chip
                            size="small"
                            label={
                              student.placementStatus || "Unplaced"
                            }
                            color={
                              student.placementStatus === "Placed"
                                ? "success"
                                : "warning"
                            }
                          />
                        </TableCell>

                        <TableCell>
                          {formatValue(student.placedCompany)}
                        </TableCell>

                        <TableCell>
                          {student.placedPackage != null
                            ? `${student.placedPackage} LPA`
                            : "N/A"}
                        </TableCell>

                        {/* PROFILE COMPLETION */}

                        <TableCell>
                          <Chip
                            size="small"
                            label={`${student.profileCompletion ?? 0}%`}
                            color="info"
                          />
                        </TableCell>

                        {/* RESUME */}

                        <TableCell>
                          {student.resume ? (
                            <Button
                              size="small"
                              component="a"
                              href={getResumeUrl(student.resume)}
                              target="_blank"
                              rel="noopener noreferrer"
                              startIcon={<Download />}
                            >
                              Resume
                            </Button>
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              Not uploaded
                            </Typography>
                          )}
                        </TableCell>

                        {/* REGISTRATION DATE */}

                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                          {formatDate(student.createdAt)}
                        </TableCell>

                        {/* ACTIONS */}

                        <TableCell>
                          <Tooltip title="Delete Student">
                            <IconButton
                              color="error"
                              onClick={() => setDeleteStudent(student)}
                            >
                              <Delete />
                            </IconButton>
                          </Tooltip>
                        </TableCell>

                      </TableRow>

                    ))
                  )}

                </TableBody>

              </Table>
            </TableContainer>

            {/* PAGINATION */}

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
            />
          </>
        )}

      </Paper>

      {/* DELETE CONFIRMATION */}

      <Dialog
        open={Boolean(deleteStudent)}
        onClose={() => {
          if (!deleteLoading) setDeleteStudent(null);
        }}
        maxWidth="xs"
        fullWidth
      >

        <DialogTitle>
          Delete Student
        </DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete{" "}
            <b>{deleteStudent?.name}</b>?
          </Typography>

          <Alert severity="warning" sx={{ mt: 2 }}>
            This action will also delete the student's account,
            applications, interviews, results and notifications.
          </Alert>
        </DialogContent>

        <DialogActions>

          <Button
            onClick={() => setDeleteStudent(null)}
            disabled={deleteLoading}
          >
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
            disabled={deleteLoading}
          >
            {deleteLoading ? "Deleting..." : "Delete"}
          </Button>

        </DialogActions>

      </Dialog>

    </Box>
  );
};

export default ManageStudent;

