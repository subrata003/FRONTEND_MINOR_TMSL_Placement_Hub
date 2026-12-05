// import React, { useCallback, useEffect, useState } from "react";

// import {
//   Box,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Chip,
//   Button,
//   IconButton,
//   Stack,
//   CircularProgress,
//   Alert,
//   Grid,
//   InputAdornment,
//   TablePagination,
//   Tooltip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   MenuItem,
// } from "@mui/material";

// import {
//   Search,
//   Refresh,
//   Delete,
//   Download,
//   School,
//   Person,
// } from "@mui/icons-material";

// // API CONFIGURATION
// const API_URL = "http://localhost:8080/api/students";
// const SERVER_URL = "http://localhost:8080";

// // GET AUTH TOKEN
// const getToken = () => {
//   const loggedUser = JSON.parse(
//     localStorage.getItem("loggedUser") || "{}"
//   );

//   return (
//     localStorage.getItem("token") ||
//     localStorage.getItem("accessToken") ||
//     loggedUser.token ||
//     loggedUser.accessToken ||
//     ""
//   );
// };

// // API HEADERS
// const getHeaders = () => ({
//   Authorization: `Bearer ${getToken()}`,
//   "Content-Type": "application/json",
// });

// // FORMAT EMPTY VALUES
// const formatValue = (value) => {
//   if (value === undefined || value === null || value === "") {
//     return "N/A";
//   }

//   return value;
// };

// // FORMAT DATE
// const formatDate = (date) => {
//   if (!date) return "N/A";

//   return new Date(date).toLocaleDateString("en-IN");
// };

// // MAIN COMPONENT
// const ManageStudents = () => {
//   const [students, setStudents] = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // SEARCH AND FILTERS
//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("");
//   const [passingYear, setPassingYear] = useState("");
//   const [minCgpa, setMinCgpa] = useState("");
//   const [placementStatus, setPlacementStatus] = useState("");

//   // PAGINATION
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [total, setTotal] = useState(0);

//   // DELETE DIALOG
//   const [deleteStudent, setDeleteStudent] = useState(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   // FETCH STUDENTS
//   const fetchStudents = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const params = new URLSearchParams();

//       if (search.trim()) {
//         params.append("search", search.trim());
//       }

//       if (department) {
//         params.append("department", department);
//       }

//       if (passingYear) {
//         params.append("passingYear", passingYear);
//       }

//       if (minCgpa !== "") {
//         params.append("minCgpa", minCgpa);
//       }

//       if (placementStatus) {
//         params.append("placementStatus", placementStatus);
//       }

//       params.append("page", page + 1);
//       params.append("limit", rowsPerPage);

//       const response = await fetch(
//         `${API_URL}?${params.toString()}`,
//         {
//           method: "GET",
//           headers: getHeaders(),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || "Failed to load students"
//         );
//       }

//       setStudents(data.students || []);
//       setTotal(data.total || 0);
//     } catch (err) {
//       setError(err.message || "Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   }, [
//     search,
//     department,
//     passingYear,
//     minCgpa,
//     placementStatus,
//     page,
//     rowsPerPage,
//   ]);

//   useEffect(() => {
//     fetchStudents();
//   }, [fetchStudents]);

//   // RESET FILTERS
//   const handleReset = () => {
//     setSearch("");
//     setDepartment("");
//     setPassingYear("");
//     setMinCgpa("");
//     setPlacementStatus("");
//     setPage(0);
//   };

//   // DELETE STUDENT
//   const handleDelete = async () => {
//     if (!deleteStudent) return;

//     try {
//       setDeleteLoading(true);
//       setError("");
//       setSuccess("");

//       const response = await fetch(
//         `${API_URL}/${deleteStudent._id}`,
//         {
//           method: "DELETE",
//           headers: getHeaders(),
//         }
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           data.message || "Unable to delete student"
//         );
//       }

//       setSuccess(data.message || "Student deleted successfully");

//       const isLastRecordOnPage = students.length === 1;

//       setDeleteStudent(null);

//       if (isLastRecordOnPage && page > 0) {
//         setPage((previous) => previous - 1);
//       } else {
//         await fetchStudents();
//       }
//     } catch (err) {
//       setError(err.message || "Delete failed");
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   // // RESUME URL
//   // const getResumeUrl = (resume) => {
//   //   if (!resume) return "";

//   //   return `${SERVER_URL}${
//   //     resume.startsWith("/") ? "" : "/"
//   //   }${resume}`;
//   // };

//   // RESET ALERTS
//   const closeError = () => setError("");
//   const closeSuccess = () => setSuccess("");

//   return (
//     <Box sx={{ p: { xs: 1, md: 3 } }}>

//       {/* PAGE HEADER */}

//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             Manage Students
//           </Typography>

//           <Typography color="text.secondary">
//             View and manage all registered student details.
//           </Typography>
//         </Box>

//         <Button
//           variant="contained"
//           startIcon={<Refresh />}
//           onClick={fetchStudents}
//           disabled={loading}
//         >
//           Refresh
//         </Button>
//       </Stack>

//       {/* ALERTS */}

//       {error && (
//         <Alert severity="error" sx={{ mb: 2 }} onClose={closeError}>
//           {error}
//         </Alert>
//       )}

//       {success && (
//         <Alert severity="success" sx={{ mb: 2 }} onClose={closeSuccess}>
//           {success}
//         </Alert>
//       )}

//       {/* SUMMARY CARDS */}

//       <Grid container spacing={2} mb={3}>

//         <Grid item xs={12} sm={4}>
//           <Paper sx={{ p: 2, borderRadius: 2 }}>
//             <Stack direction="row" spacing={2} alignItems="center">
//               <School color="primary" fontSize="large" />

//               <Box>
//                 <Typography color="text.secondary">
//                   Total Students
//                 </Typography>

//                 <Typography variant="h5" fontWeight={700}>
//                   {total}
//                 </Typography>
//               </Box>
//             </Stack>
//           </Paper>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Paper sx={{ p: 2, borderRadius: 2 }}>
//             <Stack direction="row" spacing={2} alignItems="center">
//               <Person color="success" fontSize="large" />

//               <Box>
//                 <Typography color="text.secondary">
//                   Placed (Current Page)
//                 </Typography>

//                 <Typography variant="h5" fontWeight={700}>
//                   {
//                     students.filter(
//                       (s) => s.placementStatus === "Placed"
//                     ).length
//                   }
//                 </Typography>
//               </Box>
//             </Stack>
//           </Paper>
//         </Grid>

//         <Grid item xs={12} sm={4}>
//           <Paper sx={{ p: 2, borderRadius: 2 }}>
//             <Stack direction="row" spacing={2} alignItems="center">
//               <Person color="warning" fontSize="large" />

//               <Box>
//                 <Typography color="text.secondary">
//                   Unplaced (Current Page)
//                 </Typography>

//                 <Typography variant="h5" fontWeight={700}>
//                   {
//                     students.filter(
//                       (s) => s.placementStatus !== "Placed"
//                     ).length
//                   }
//                 </Typography>
//               </Box>
//             </Stack>
//           </Paper>
//         </Grid>

//       </Grid>

//       {/* SEARCH AND FILTER */}

//       <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>

//         <Typography variant="h6" fontWeight={600} mb={2}>
//           Search & Filter Students
//         </Typography>

//         <Grid container spacing={2}>

//           <Grid item xs={12} md={4}>
//             <TextField
//               fullWidth
//               size="small"
//               label="Search Name / Roll Number"
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(0);
//               }}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search />
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </Grid>

//           <Grid item xs={12} sm={6} md={2}>
//             <TextField
//               fullWidth
//               size="small"
//               label="Department"
//               value={department}
//               onChange={(e) => {
//                 setDepartment(e.target.value);
//                 setPage(0);
//               }}
//             />
//           </Grid>

//           <Grid item xs={12} sm={6} md={2}>
//             <TextField
//               fullWidth
//               size="small"
//               label="Passing Year"
//               type="number"
//               value={passingYear}
//               onChange={(e) => {
//                 setPassingYear(e.target.value);
//                 setPage(0);
//               }}
//             />
//           </Grid>

//           <Grid item xs={12} sm={6} md={2}>
//             <TextField
//               fullWidth
//               size="small"
//               label="Minimum CGPA"
//               type="number"
//               inputProps={{ min: 0, max: 10, step: 0.1 }}
//               value={minCgpa}
//               onChange={(e) => {
//                 setMinCgpa(e.target.value);
//                 setPage(0);
//               }}
//             />
//           </Grid>

//           <Grid item xs={12} sm={6} md={2}>
//             <TextField
//               select
//               fullWidth
//               size="small"
//               label="Placement Status"
//               value={placementStatus}
//               onChange={(e) => {
//                 setPlacementStatus(e.target.value);
//                 setPage(0);
//               }}
//             >
//               <MenuItem value="">All</MenuItem>
//               <MenuItem value="Placed">Placed</MenuItem>
//               <MenuItem value="Unplaced">Unplaced</MenuItem>
//             </TextField>
//           </Grid>

//         </Grid>

//         <Stack direction="row" justifyContent="flex-end" mt={2}>
//           <Button variant="outlined" onClick={handleReset}>
//             Reset Filters
//           </Button>
//         </Stack>

//       </Paper>

//       {/* ALL STUDENT DETAILS TABLE */}

//       <Paper sx={{ borderRadius: 2, overflow: "hidden" }}>

//         <Box sx={{ p: 2 }}>
//           <Typography variant="h6" fontWeight={700}>
//             All Student Details ({total})
//           </Typography>

//           <Typography variant="body2" color="text.secondary">
//             All personal, academic and placement information.
//           </Typography>
//         </Box>

//         {loading ? (
//           <Box display="flex" justifyContent="center" p={5}>
//             <CircularProgress />
//           </Box>
//         ) : (
//           <>
//             <TableContainer
//               sx={{
//                 maxHeight: 750,
//                 overflowX: "auto",
//               }}
//             >
//               <Table stickyHeader size="small">

//                 <TableHead>
//                   <TableRow>
//                     {[
//                       "Name",
//                       "Roll Number",
//                       "Email",
//                       "Phone",
//                       "Department",
//                       "Degree",
//                       "Passing Year",
//                       "CGPA",
//                       "Percentage",
//                       "10th %",
//                       "12th %",
//                       "Backlogs",
//                       "Placement Status",
//                       "Company",
//                       "Package",
//                       "Profile Completion",
//                       "Resume",
//                       "Registered Date",
//                       "Actions",
//                     ].map((heading) => (
//                       <TableCell
//                         key={heading}
//                         sx={{
//                           fontWeight: 700,
//                           whiteSpace: "nowrap",
//                           backgroundColor: "background.paper",
//                         }}
//                       >
//                         {heading}
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 </TableHead>

//                 <TableBody>

//                   {students.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={19} align="center">
//                         <Typography color="text.secondary" py={4}>
//                           No student records found.
//                         </Typography>
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     students.map((student) => (

//                       <TableRow hover key={student._id}>

//                         {/* PERSONAL DETAILS */}

//                         <TableCell sx={{ whiteSpace: "nowrap" }}>
//                           <Typography fontWeight={600}>
//                             {formatValue(student.name)}
//                           </Typography>
//                         </TableCell>

//                         <TableCell sx={{ whiteSpace: "nowrap" }}>
//                           {formatValue(student.rollNumber)}
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.user?.email)}
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.phone)}
//                         </TableCell>

//                         {/* ACADEMIC DETAILS */}

//                         <TableCell>
//                           {formatValue(student.department)}
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.degree)}
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.passingYear)}
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.cgpa)}
//                         </TableCell>

//                         <TableCell>
//                           {student.percentage != null
//                             ? `${student.percentage}%`
//                             : "N/A"}
//                         </TableCell>

//                         <TableCell>
//                           {student.tenthPercentage != null
//                             ? `${student.tenthPercentage}%`
//                             : "N/A"}
//                         </TableCell>

//                         <TableCell>
//                           {student.twelfthPercentage != null
//                             ? `${student.twelfthPercentage}%`
//                             : "N/A"}
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.backlogs)}
//                         </TableCell>

//                         {/* PLACEMENT DETAILS */}

//                         <TableCell>
//                           <Chip
//                             size="small"
//                             label={
//                               student.placementStatus || "Unplaced"
//                             }
//                             color={
//                               student.placementStatus === "Placed"
//                                 ? "success"
//                                 : "warning"
//                             }
//                           />
//                         </TableCell>

//                         <TableCell>
//                           {formatValue(student.placedCompany)}
//                         </TableCell>

//                         <TableCell>
//                           {student.placedPackage != null
//                             ? `${student.placedPackage} LPA`
//                             : "N/A"}
//                         </TableCell>

//                         {/* PROFILE COMPLETION */}

//                         <TableCell>
//                           <Chip
//                             size="small"
//                             label={`${student.profileCompletion ?? 0}%`}
//                             color="info"
//                           />
//                         </TableCell>

//                         {/* RESUME */}

//                         {/* <TableCell>
//                           {student.resume ? (
//                             <Button
//                               size="small"
//                               component="a"
//                               href={getResumeUrl(student.resume)}
//                               target="_blank"
//                               rel="noopener noreferrer"
//                               startIcon={<Download />}
//                             >
//                               Resume
//                             </Button>
//                           ) : (
//                             <Typography variant="body2" color="text.secondary">
//                               Not uploaded
//                             </Typography>
//                           )}
//                         </TableCell> */}

//                         {/* REGISTRATION DATE */}

//                         <TableCell sx={{ whiteSpace: "nowrap" }}>
//                           {formatDate(student.createdAt)}
//                         </TableCell>

//                         {/* ACTIONS */}

//                         <TableCell>
//                           <Tooltip title="Delete Student">
//                             <IconButton
//                               color="error"
//                               onClick={() => setDeleteStudent(student)}
//                             >
//                               <Delete />
//                             </IconButton>
//                           </Tooltip>
//                         </TableCell>

//                       </TableRow>

//                     ))
//                   )}

//                 </TableBody>

//               </Table>
//             </TableContainer>

//             {/* PAGINATION */}

//             <TablePagination
//               component="div"
//               count={total}
//               page={page}
//               onPageChange={(event, newPage) => setPage(newPage)}
//               rowsPerPage={rowsPerPage}
//               onRowsPerPageChange={(event) => {
//                 setRowsPerPage(Number(event.target.value));
//                 setPage(0);
//               }}
//               rowsPerPageOptions={[5, 10, 20, 50]}
//             />
//           </>
//         )}

//       </Paper>

//       {/* DELETE CONFIRMATION */}

//       <Dialog
//         open={Boolean(deleteStudent)}
//         onClose={() => {
//           if (!deleteLoading) setDeleteStudent(null);
//         }}
//         maxWidth="xs"
//         fullWidth
//       >

//         <DialogTitle>
//           Delete Student
//         </DialogTitle>

//         <DialogContent>
//           <Typography>
//             Are you sure you want to delete{" "}
//             <b>{deleteStudent?.name}</b>?
//           </Typography>

//           <Alert severity="warning" sx={{ mt: 2 }}>
//             This action will also delete the student's account,
//             applications, interviews, results and notifications.
//           </Alert>
//         </DialogContent>

//         <DialogActions>

//           <Button
//             onClick={() => setDeleteStudent(null)}
//             disabled={deleteLoading}
//           >
//             Cancel
//           </Button>

//           <Button
//             color="error"
//             variant="contained"
//             onClick={handleDelete}
//             disabled={deleteLoading}
//           >
//             {deleteLoading ? "Deleting..." : "Delete"}
//           </Button>

//         </DialogActions>

//       </Dialog>

//     </Box>
//   );
// };

// export default ManageStudents;


// import React, { useCallback, useEffect, useState } from "react";

// import {
//   Box,
//   Typography,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Chip,
//   Button,
//   IconButton,
//   Stack,
//   CircularProgress,
//   Alert,
//   Grid,
//   InputAdornment,
//   TablePagination,
//   Tooltip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   MenuItem,
// } from "@mui/material";

// import { Search, Delete } from "@mui/icons-material";

// import {
//   getAllStudents,
//   deleteStudent as deleteStudentApi,
// } from "../../api/api"

// // FORMAT EMPTY VALUES
// const formatValue = (value) => {
//   if (value === undefined || value === null || value === "") {
//     return "N/A";
//   }

//   return value;
// };

// // FORMAT DATE
// const formatDate = (date) => {
//   if (!date) return "N/A";

//   return new Date(date).toLocaleDateString("en-IN");
// };

// const ManageStudents = () => {
//   const [students, setStudents] = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   // SEARCH AND FILTERS
//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("");
//   const [passingYear, setPassingYear] = useState("");
//   const [minCgpa, setMinCgpa] = useState("");
//   const [placementStatus, setPlacementStatus] = useState("");

//   // PAGINATION
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [total, setTotal] = useState(0);

//   // DELETE DIALOG
//   const [deleteStudent, setDeleteStudent] = useState(null);
//   const [deleteLoading, setDeleteLoading] = useState(false);

//   // FETCH STUDENTS
//   const fetchStudents = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const params = {
//         search: search.trim(),
//         department,
//         passingYear,
//         minCgpa,
//         placementStatus,
//         page: page + 1,
//         limit: rowsPerPage,
//       };

//       const response = await getAllStudents(params);

//       const data = response.data;

//       setStudents(data.students || []);
//       setTotal(data.total || 0);
//     } catch (err) {
//       console.error("Fetch students error:", err);

//       setError(
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to load students"
//       );

//       setStudents([]);
//       setTotal(0);
//     } finally {
//       setLoading(false);
//     }
//   }, [
//     search,
//     department,
//     passingYear,
//     minCgpa,
//     placementStatus,
//     page,
//     rowsPerPage,
//   ]);

//   useEffect(() => {
//     fetchStudents();
//   }, [fetchStudents]);

//   // RESET FILTERS
//   const handleReset = () => {
//     setSearch("");
//     setDepartment("");
//     setPassingYear("");
//     setMinCgpa("");
//     setPlacementStatus("");
//     setPage(0);
//   };

//   // DELETE STUDENT
//   const handleDelete = async () => {
//     if (!deleteStudent?._id) {
//       setError("Student ID not found");
//       return;
//     }

//     const studentId = deleteStudent._id;

//     try {
//       setDeleteLoading(true);
//       setError("");
//       setSuccess("");

//       console.log("Deleting student:", studentId);

//       const response = await deleteStudentApi(studentId);

//       setDeleteStudent(null);

//       setSuccess(
//         response.data?.message || "Student deleted successfully"
//       );

//       // Update current page after deletion
//       if (students.length === 1 && page > 0) {
//         setPage((previous) => previous - 1);
//       } else {
//         await fetchStudents();
//       }
//     } catch (err) {
//       console.error("Delete student error:", err);

//       setError(
//         err.response?.data?.message ||
//         err.message ||
//         "Failed to delete student"
//       );
//     } finally {
//       setDeleteLoading(false);
//     }
//   };

//   const closeError = () => setError("");
//   const closeSuccess = () => setSuccess("");

//   // COMMON INPUT STYLE
//   const filterInputStyle = {
//     "& .MuiOutlinedInput-root": {
//       borderRadius: "7px",
//       backgroundColor: "#ffffff",
//       fontSize: "13px",
//       height: "43px",
//     },
//     "& .MuiInputLabel-root": {
//       fontSize: "13px",
//     },
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundColor: "#f8fafc",
//         p: { xs: 1.5, sm: 2.5, md: 3 },
//       }}
//     >
//       {/* PAGE HEADER */}
//       <Box sx={{ mb: 3 }}>
//         <Stack direction="row" alignItems="center" spacing={1}>
//           <Typography
//             sx={{
//               fontSize: { xs: "23px", md: "27px" },
//               fontWeight: 700,
//               color: "#172033",
//             }}
//           >
//             Students
//           </Typography>

//           <Typography
//             sx={{
//               fontSize: "15px",
//               fontWeight: 600,
//               color: "#64748b",
//               mt: 0.5,
//             }}
//           >
//             ({total})
//           </Typography>
//         </Stack>

//         <Typography
//           sx={{
//             color: "#64748b",
//             fontSize: "13px",
//             mt: 0.5,
//           }}
//         >
//           View and manage all registered student records.
//         </Typography>
//       </Box>

//       {/* ALERTS */}
//       {error && (
//         <Alert
//           severity="error"
//           sx={{ mb: 2, borderRadius: 2 }}
//           onClose={closeError}
//         >
//           {error}
//         </Alert>
//       )}

//       {success && (
//         <Alert
//           severity="success"
//           sx={{ mb: 2, borderRadius: 2 }}
//           onClose={closeSuccess}
//         >
//           {success}
//         </Alert>
//       )}

//       {/* SEARCH AND FILTER SECTION */}
//       <Paper
//         elevation={0}
//         sx={{
//           p: { xs: 2, md: 2.5 },
//           mb: 3,
//           border: "1px solid #e5eaf1",
//           borderRadius: "10px",
//           backgroundColor: "#ffffff",
//         }}
//       >
//         <Grid container spacing={1.5} alignItems="center">
//           {/* SEARCH */}
//           <Grid item xs={12} sm={6} md={3}>
//             <TextField
//               fullWidth
//               size="small"
//               placeholder="Search name / roll no"
//               value={search}
//               onChange={(e) => {
//                 setSearch(e.target.value);
//                 setPage(0);
//               }}
//               sx={filterInputStyle}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search
//                       sx={{
//                         color: "#94a3b8",
//                         fontSize: 19,
//                       }}
//                     />
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </Grid>

//           {/* DEPARTMENT */}
//           <Grid item xs={12} sm={6} md={2}>
//             <TextField
//               fullWidth
//               size="small"
//               placeholder="Department"
//               value={department}
//               onChange={(e) => {
//                 setDepartment(e.target.value);
//                 setPage(0);
//               }}
//               sx={filterInputStyle}
//             />
//           </Grid>

//           {/* PASSING YEAR */}
//           <Grid item xs={12} sm={6} md={2}>
//             <TextField
//               fullWidth
//               size="small"
//               type="number"
//               placeholder="Passing year"
//               value={passingYear}
//               onChange={(e) => {
//                 setPassingYear(e.target.value);
//                 setPage(0);
//               }}
//               sx={filterInputStyle}
//             />
//           </Grid>

//           {/* MIN CGPA */}
//           <Grid item xs={12} sm={6} md={1.5}>
//             <TextField
//               fullWidth
//               size="small"
//               type="number"
//               placeholder="Min CGPA"
//               inputProps={{
//                 min: 0,
//                 max: 10,
//                 step: 0.1,
//               }}
//               value={minCgpa}
//               onChange={(e) => {
//                 setMinCgpa(e.target.value);
//                 setPage(0);
//               }}
//               sx={filterInputStyle}
//             />
//           </Grid>

//           {/* PLACEMENT STATUS */}
//           <Grid item xs={12} sm={6} md={1.5}>
//             <TextField
//               select
//               fullWidth
//               size="small"
//               value={placementStatus || ""}
//               onChange={(e) => {
//                 setPlacementStatus(e.target.value);
//                 setPage(0);
//               }}
//               sx={filterInputStyle}
//               SelectProps={{
//                 displayEmpty: true,
//                 renderValue: (selected) => selected || "All status",
//               }}
//             >
//               <MenuItem value="">All status</MenuItem>
//               <MenuItem value="Placed">Placed</MenuItem>
//               <MenuItem value="Unplaced">Unplaced</MenuItem>
//             </TextField>
//           </Grid>

//           {/* FILTER BUTTON */}
//           <Grid item xs={6} sm={3} md={1}>
//             <Button
//               fullWidth
//               variant="contained"
//               onClick={fetchStudents}
//               disabled={loading}
//               sx={{
//                 height: "43px",
//                 borderRadius: "7px",
//                 textTransform: "none",
//                 fontWeight: 600,
//                 backgroundColor: "#3459db",
//                 boxShadow: "none",
//                 "&:hover": {
//                   backgroundColor: "#2546bd",
//                   boxShadow: "none",
//                 },
//               }}
//             >
//               Filter
//             </Button>
//           </Grid>

//           {/* RESET BUTTON */}
//           <Grid item xs={6} sm={3} md={1}>
//             <Button
//               fullWidth
//               onClick={handleReset}
//               sx={{
//                 height: "43px",
//                 borderRadius: "7px",
//                 textTransform: "none",
//                 color: "#475569",
//                 fontWeight: 600,
//                 "&:hover": {
//                   backgroundColor: "#f1f5f9",
//                 },
//               }}
//             >
//               Reset
//             </Button>
//           </Grid>
//         </Grid>
//       </Paper>

//       {/* STUDENTS TABLE */}
//       <Paper
//         elevation={0}
//         sx={{
//           border: "1px solid #e5eaf1",
//           borderRadius: "10px",
//           overflow: "hidden",
//           backgroundColor: "#ffffff",
//         }}
//       >
//         {/* TABLE HEADER */}
//         <Box
//           sx={{
//             px: 2.5,
//             py: 2,
//             borderBottom: "1px solid #edf0f4",
//           }}
//         >
//           <Typography
//             sx={{
//               fontSize: "17px",
//               fontWeight: 700,
//               color: "#172033",
//             }}
//           >
//             All Student Details
//           </Typography>

//           <Typography
//             sx={{
//               fontSize: "12px",
//               color: "#94a3b8",
//               mt: 0.5,
//             }}
//           >
//             Total registered students: {total}
//           </Typography>
//         </Box>

//         {loading ? (
//           <Box
//             display="flex"
//             justifyContent="center"
//             alignItems="center"
//             p={7}
//           >
//             <CircularProgress size={32} />
//           </Box>
//         ) : (
//           <>
//             <TableContainer
//               sx={{
//                 maxHeight: 650,
//                 overflowX: "auto",
//               }}
//             >
//               <Table
//                 stickyHeader
//                 size="medium"
//                 sx={{
//                   minWidth: 1000,

//                   "& .MuiTableCell-root": {
//                     borderBottom: "1px solid #edf0f4",
//                     py: 1.7,
//                     px: 2,
//                     fontSize: "12.5px",
//                   },

//                   "& .MuiTableBody-root .MuiTableRow-root:hover": {
//                     backgroundColor: "#f8faff",
//                   },
//                 }}
//               >
//                 {/* TABLE HEAD */}
//                 <TableHead>
//                   <TableRow>
//                     {[
//                       "Name",
//                       "Roll No",
//                       "Email",
//                       "Dept",
//                       "Degree",
//                       "Year",
//                       "CGPA",
//                       "Profile",
//                       "Status",
//                       "Registered Date",
//                       "Actions",
//                     ].map((heading) => (
//                       <TableCell
//                         key={heading}
//                         sx={{
//                           fontWeight: 700,
//                           color: "#475569",
//                           backgroundColor: "#f8fafc",
//                           whiteSpace: "nowrap",
//                           fontSize: "12px !important",
//                         }}
//                       >
//                         {heading}
//                       </TableCell>
//                     ))}
//                   </TableRow>
//                 </TableHead>

//                 {/* TABLE BODY */}
//                 <TableBody>
//                   {students.length === 0 ? (
//                     <TableRow>
//                       <TableCell colSpan={11} align="center">
//                         <Box sx={{ py: 5 }}>
//                           <Typography fontWeight={600} color="#475569">
//                             No student records found
//                           </Typography>

//                           <Typography
//                             variant="body2"
//                             color="text.secondary"
//                             mt={0.5}
//                           >
//                             Try changing your search or filters.
//                           </Typography>
//                         </Box>
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     students.map((student) => (
//                       <TableRow hover key={student._id}>
//                         {/* NAME */}
//                         <TableCell
//                           sx={{
//                             whiteSpace: "nowrap",
//                             fontWeight: 600,
//                             color: "#1e293b",
//                           }}
//                         >
//                           {formatValue(student.name)}
//                         </TableCell>

//                         {/* ROLL NUMBER */}
//                         <TableCell sx={{ whiteSpace: "nowrap" }}>
//                           {formatValue(student.rollNumber)}
//                         </TableCell>

//                         {/* EMAIL */}
//                         <TableCell sx={{ whiteSpace: "nowrap" }}>
//                           {formatValue(student.user?.email)}
//                         </TableCell>

//                         {/* DEPARTMENT */}
//                         <TableCell>
//                           {formatValue(student.department)}
//                         </TableCell>

//                         {/* DEGREE */}
//                         <TableCell>
//                           {formatValue(student.degree)}
//                         </TableCell>

//                         {/* PASSING YEAR */}
//                         <TableCell>
//                           {formatValue(student.passingYear)}
//                         </TableCell>

//                         {/* CGPA */}
//                         <TableCell>
//                           {formatValue(student.cgpa)}
//                         </TableCell>

//                         {/* PROFILE COMPLETION */}
//                         <TableCell>
//                           <Chip
//                             size="small"
//                             label={`${student.profileCompletion ?? 0}%`}
//                             sx={{
//                               backgroundColor: "#eff6ff",
//                               color: "#2563eb",
//                               fontWeight: 600,
//                               fontSize: "11px",
//                               borderRadius: "5px",
//                             }}
//                           />
//                         </TableCell>

//                         {/* PLACEMENT STATUS */}
//                         <TableCell>
//                           <Chip
//                             size="small"
//                             label={student.placementStatus || "Unplaced"}
//                             sx={{
//                               fontWeight: 600,
//                               fontSize: "11px",
//                               borderRadius: "5px",

//                               backgroundColor:
//                                 student.placementStatus === "Placed"
//                                   ? "#dcfce7"
//                                   : "#e0f2fe",

//                               color:
//                                 student.placementStatus === "Placed"
//                                   ? "#15803d"
//                                   : "#0369a1",
//                             }}
//                           />
//                         </TableCell>

//                         {/* REGISTERED DATE */}
//                         <TableCell sx={{ whiteSpace: "nowrap" }}>
//                           {formatDate(student.createdAt)}
//                         </TableCell>

//                         {/* ACTIONS */}
//                         <TableCell>
//                           <Tooltip title="Delete Student">
//                             <IconButton
//                               size="small"
//                               onClick={() => setDeleteStudent(student)}
//                               sx={{
//                                 backgroundColor: "#fee2e2",
//                                 color: "#dc2626",
//                                 borderRadius: "6px",
//                                 px: 1.2,

//                                 "&:hover": {
//                                   backgroundColor: "#fecaca",
//                                 },
//                               }}
//                             >
//                               <Delete fontSize="small" />
//                             </IconButton>
//                           </Tooltip>
//                         </TableCell>
//                       </TableRow>
//                     ))
//                   )}
//                 </TableBody>
//               </Table>
//             </TableContainer>

//             {/* PAGINATION */}
//             <Box
//               sx={{
//                 borderTop: "1px solid #edf0f4",
//                 display: "flex",
//                 justifyContent: "flex-end",
//               }}
//             >
//               <TablePagination
//                 component="div"
//                 count={total}
//                 page={page}
//                 onPageChange={(event, newPage) => setPage(newPage)}
//                 rowsPerPage={rowsPerPage}
//                 onRowsPerPageChange={(event) => {
//                   setRowsPerPage(Number(event.target.value));
//                   setPage(0);
//                 }}
//                 rowsPerPageOptions={[5, 10, 20, 50]}
//                 sx={{
//                   "& .MuiTablePagination-toolbar": {
//                     minHeight: "55px",
//                   },
//                   "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
//                     {
//                       fontSize: "12px",
//                       color: "#64748b",
//                     },
//                 }}
//               />
//             </Box>
//           </>
//         )}
//       </Paper>

//       {/* DELETE CONFIRMATION DIALOG */}
//       <Dialog
//         open={Boolean(deleteStudent)}
//         onClose={() => {
//           if (!deleteLoading) {
//             setDeleteStudent(null);
//           }
//         }}
//         maxWidth="xs"
//         fullWidth
//         PaperProps={{
//           sx: {
//             borderRadius: "12px",
//             p: 1,
//           },
//         }}
//       >
//         <DialogTitle
//           sx={{
//             fontWeight: 700,
//             color: "#172033",
//           }}
//         >
//           Delete Student
//         </DialogTitle>

//         <DialogContent>
//           <Typography color="text.secondary">
//             Are you sure you want to delete{" "}
//             <Box
//               component="span"
//               sx={{
//                 fontWeight: 700,
//                 color: "#172033",
//               }}
//             >
//               {deleteStudent?.name}
//             </Box>
//             ?
//           </Typography>

//           <Alert
//             severity="warning"
//             sx={{
//               mt: 2,
//               borderRadius: "8px",
//               fontSize: "12px",
//             }}
//           >
//             This action will also delete the student's account, applications,
//             interviews, results and notifications.
//           </Alert>
//         </DialogContent>

//         <DialogActions sx={{ px: 3, pb: 2 }}>
//           <Button
//             onClick={() => setDeleteStudent(null)}
//             disabled={deleteLoading}
//             sx={{
//               textTransform: "none",
//               color: "#64748b",
//             }}
//           >
//             Cancel
//           </Button>

//           <Button
//             color="error"
//             variant="contained"
//             onClick={handleDelete}
//             disabled={deleteLoading}
//             sx={{
//               textTransform: "none",
//               borderRadius: "7px",
//               boxShadow: "none",
//             }}
//           >
//             {deleteLoading ? "Deleting..." : "Delete"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default ManageStudents;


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

import { Search, Delete } from "@mui/icons-material";

import {
  getAllStudents,
  deleteStudent as deleteStudentApi,
} from "../../api/api";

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

  // DELETE DIALOG
  const [deleteStudent, setDeleteStudent] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // FETCH STUDENTS
  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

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

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load students"
      );

      setStudents([]);
      setTotal(0);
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
          <Grid item xs={12} sm={6} md={3}>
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
          <Grid item xs={12} sm={6} md={2}>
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
          <Grid item xs={12} sm={6} md={2}>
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
          <Grid item xs={12} sm={6} md={1.5}>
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
          <Grid item xs={12} sm={6} md={1.5}>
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
          <Grid item xs={6} sm={3} md={1}>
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
          <Grid item xs={6} sm={3} md={1}>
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
                      <TableRow hover key={student._id}>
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
                          <Tooltip title="Delete Student">
                            <span>
                              <IconButton
                                size="small"
                                disabled={deleteLoading}
                                onClick={() => handleOpenDelete(student)}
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
    </Box>
  );
};

export default ManageStudents;
