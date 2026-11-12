
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TextField,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   MenuItem,
//   IconButton,
//   Chip,
//   Grid,
//   InputAdornment,
// } from "@mui/material";

// import {
//   Add,
//   Edit,
//   Delete,
//   Search,
//   Close,
// } from "@mui/icons-material";

// import upcomingCompanies from "../../../public/CompanyData/upcommingCompany.js";

// const STORAGE_KEY = "placementHubCompanies";
// const APPLICATION_KEY = "placementHubApplications";

// const emptyForm = {
//   companyName: "",
//   role: "",
//   location: "",
//   package: "",
//   jobType: "Full Time",
//   status: "Upcoming",
//   driveDate: "",
//   lastDate: "",
//   eligibility: "",
//   minCGPA: "",
//   skills: "",
//   vacancies: "",
//   description: "",
//   website: "",
// };

// const normalizeCompany = (company, index = 0) => ({
//   id: company.id || Date.now() + index,
//   companyName: company.companyName || company.company || "",
//   role: company.role || company.position || "",
//   location: company.location || "",
//   package: company.package || company.salary || "",
//   jobType: company.jobType || company.type || "Full Time",
//   status: company.status || "Upcoming",
//   driveDate: company.driveDate || "",
//   lastDate: company.lastDate || company.applicationDeadline || "",
//   eligibility: company.eligibility || "",
//   minCGPA: company.minCGPA ?? "",
//   skills: Array.isArray(company.skills)
//     ? company.skills.join(", ")
//     : company.skills || "",
//   vacancies: company.vacancies ?? "",
//   description: company.description || "",
//   website: company.website || "",
// });

// const getInitialPlacements = () => {
//   try {
//     const saved = localStorage.getItem(STORAGE_KEY);

//     if (saved !== null) {
//       const parsed = JSON.parse(saved);
//       return Array.isArray(parsed)
//         ? parsed.map((company, index) =>
//             normalizeCompany(company, index)
//           )
//         : [];
//     }

//     const initialData = Array.isArray(upcomingCompanies)
//       ? upcomingCompanies.map((company, index) =>
//           normalizeCompany(company, index)
//         )
//       : [];

//     localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
//     return initialData;
//   } catch (error) {
//     console.error("Error loading companies:", error);
//     return [];
//   }
// };

// const getToday = () => {
//   const date = new Date();
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0");
//   const day = String(date.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// };

// const ManagePlacement = () => {
//   const [placements, setPlacements] = useState(getInitialPlacements);
//   const [applications, setApplications] = useState(() => {
//     try {
//       const saved = localStorage.getItem(APPLICATION_KEY);
//       return saved ? JSON.parse(saved) : [];
//     } catch {
//       return [];
//     }
//   });

//   const [open, setOpen] = useState(false);
//   const [editId, setEditId] = useState(null);
//   const [search, setSearch] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [formData, setFormData] = useState({ ...emptyForm });

//   // Save company data in localStorage whenever placements change.
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(placements));
//   }, [placements]);

//   // Refresh applications when the student applies.
//   useEffect(() => {
//     const loadApplications = () => {
//       try {
//         const saved = localStorage.getItem(APPLICATION_KEY);
//         setApplications(saved ? JSON.parse(saved) : []);
//       } catch {
//         setApplications([]);
//       }
//     };

//     window.addEventListener("focus", loadApplications);
//     window.addEventListener("storage", loadApplications);
//     window.addEventListener("applicationsUpdated", loadApplications);

//     return () => {
//       window.removeEventListener("focus", loadApplications);
//       window.removeEventListener("storage", loadApplications);
//       window.removeEventListener(
//         "applicationsUpdated",
//         loadApplications
//       );
//     };
//   }, []);

//   const getEffectiveStatus = (company) => {
//     if (company.lastDate && company.lastDate < getToday()) {
//       return "Closed";
//     }
//     return company.status || "Upcoming";
//   };

//   const getApplicantCount = (company) => {
//     return applications.filter((application) => {
//       if (application.companyId != null) {
//         return String(application.companyId) === String(company.id);
//       }

//       if (application.jobId != null) {
//         return String(application.jobId) === String(company.id);
//       }

//       const applicationName =
//         application.companyName || application.company || "";

//       return (
//         String(applicationName).toLowerCase() ===
//         String(company.companyName).toLowerCase()
//       );
//     }).length;
//   };

//   const totalApplications = applications.length;

//   const upcomingCount = placements.filter(
//     (company) => getEffectiveStatus(company) === "Upcoming"
//   ).length;

//   const ongoingCount = placements.filter(
//     (company) => getEffectiveStatus(company) === "Ongoing"
//   ).length;

//   const closedCount = placements.filter(
//     (company) => getEffectiveStatus(company) === "Closed"
//   ).length;

//   const handleAdd = () => {
//     setEditId(null);
//     setFormData({ ...emptyForm });
//     setOpen(true);
//   };

//   const handleEdit = (company) => {
//     setEditId(company.id);
//     setFormData({
//       ...emptyForm,
//       ...company,
//     });
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//     setEditId(null);
//     setFormData({ ...emptyForm });
//   };

//   const handleChange = (event) => {
//     const { name, value } = event.target;

//     setFormData((previous) => ({
//       ...previous,
//       [name]: value,
//     }));
//   };

//   const handleSave = () => {
//     if (
//       !formData.companyName.trim() ||
//       !formData.role.trim() ||
//       !formData.location.trim() ||
//       !String(formData.package).trim() ||
//       !formData.driveDate ||
//       !formData.lastDate
//     ) {
//       alert(
//         "Please fill in company name, role, location, package, drive date and application deadline."
//       );
//       return;
//     }

//     if (formData.lastDate < formData.driveDate) {
//       alert("Application deadline cannot be before the drive date.");
//       return;
//     }

//     const companyData = {
//       ...formData,
//       id: editId || Date.now(),
//       companyName: formData.companyName.trim(),
//       role: formData.role.trim(),
//       location: formData.location.trim(),
//       package: formData.package,
//       minCGPA:
//         formData.minCGPA === "" ? "" : Number(formData.minCGPA),
//       vacancies:
//         formData.vacancies === "" ? "" : Number(formData.vacancies),
//       skills: formData.skills.trim(),
//     };

//     let updatedCompanies;

//     if (editId !== null) {
//       updatedCompanies = placements.map((company) =>
//         company.id === editId ? companyData : company
//       );
//     } else {
//       updatedCompanies = [...placements, companyData];
//     }

//     try {
//       localStorage.setItem(
//         STORAGE_KEY,
//         JSON.stringify(updatedCompanies)
//       );

//       setPlacements(updatedCompanies);
//       handleClose();

//       alert(
//         editId !== null
//           ? "Company updated successfully!"
//           : "Company added successfully!"
//       );
//     } catch (error) {
//       console.error("Error saving company:", error);
//       alert("Unable to save company data. Check localStorage space.");
//     }
//   };

//   const handleDelete = (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this placement?"
//     );

//     if (!confirmDelete) return;

//     const updatedCompanies = placements.filter(
//       (company) => company.id !== id
//     );

//     localStorage.setItem(
//       STORAGE_KEY,
//       JSON.stringify(updatedCompanies)
//     );

//     setPlacements(updatedCompanies);
//   };

//   const filteredPlacements = placements.filter((company) => {
//     const searchText = search.toLowerCase();

//     const matchesSearch =
//       String(company.companyName).toLowerCase().includes(searchText) ||
//       String(company.role).toLowerCase().includes(searchText) ||
//       String(company.location).toLowerCase().includes(searchText);

//     const matchesStatus =
//       filterStatus === "All" ||
//       getEffectiveStatus(company) === filterStatus;

//     return matchesSearch && matchesStatus;
//   });

//   const getStatusColor = (status) => {
//     if (status === "Ongoing") return "success";
//     if (status === "Closed") return "error";
//     return "warning";
//   };

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>
//       {/* Header */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           flexWrap: "wrap",
//           gap: 2,
//           mb: 3,
//         }}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight="bold">
//             Manage Placements
//           </Typography>
//           <Typography color="text.secondary">
//             Add and manage company placement drives.
//           </Typography>
//         </Box>

//         <Button
//           variant="contained"
//           startIcon={<Add />}
//           onClick={handleAdd}
//         >
//           Add Placement
//         </Button>
//       </Box>

//       {/* Statistics */}
//       <Grid container spacing={2} sx={{ mb: 3 }}>
//         {[
//           {
//             title: "Total Companies",
//             value: placements.length,
//           },
//           {
//             title: "Upcoming",
//             value: upcomingCount,
//           },
//           {
//             title: "Ongoing",
//             value: ongoingCount,
//           },
//           {
//             title: "Closed",
//             value: closedCount,
//           },
//           {
//             title: "Total Applications",
//             value: totalApplications,
//           },
//         ].map((item) => (
//           <Grid item xs={12} sm={6} md={2.4} key={item.title}>
//             <Paper sx={{ p: 2, borderRadius: 2 }}>
//               <Typography color="text.secondary" variant="body2">
//                 {item.title}
//               </Typography>
//               <Typography variant="h4" fontWeight="bold">
//                 {item.value}
//               </Typography>
//             </Paper>
//           </Grid>
//         ))}
//       </Grid>

//       {/* Search and filter */}
//       <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
//         <Grid container spacing={2}>
//           <Grid item xs={12} md={8}>
//             <TextField
//               fullWidth
//               placeholder="Search company, role or location..."
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search />
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </Grid>

//           <Grid item xs={12} md={4}>
//             <TextField
//               select
//               fullWidth
//               label="Filter by status"
//               value={filterStatus}
//               onChange={(event) =>
//                 setFilterStatus(event.target.value)
//               }
//             >
//               <MenuItem value="All">All Status</MenuItem>
//               <MenuItem value="Upcoming">Upcoming</MenuItem>
//               <MenuItem value="Ongoing">Ongoing</MenuItem>
//               <MenuItem value="Closed">Closed</MenuItem>
//             </TextField>
//           </Grid>
//         </Grid>
//       </Paper>

//       {/* Company table */}
//       <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell><b>Company</b></TableCell>
//               <TableCell><b>Role</b></TableCell>
//               <TableCell><b>Location</b></TableCell>
//               <TableCell><b>Package</b></TableCell>
//               <TableCell><b>Drive Date</b></TableCell>
//               <TableCell><b>Last Date</b></TableCell>
//               <TableCell><b>Vacancies</b></TableCell>
//               <TableCell><b>Applicants</b></TableCell>
//               <TableCell><b>Eligibility</b></TableCell>
//               <TableCell><b>Min CGPA</b></TableCell>
//               <TableCell><b>Skills</b></TableCell>
//               <TableCell><b>Status</b></TableCell>
//               <TableCell align="center"><b>Actions</b></TableCell>
//             </TableRow>
//           </TableHead>

//           <TableBody>
//             {filteredPlacements.length > 0 ? (
//               filteredPlacements.map((company) => {
//                 const status = getEffectiveStatus(company);

//                 return (
//                   <TableRow key={company.id} hover>
//                     <TableCell>
//                       <Typography fontWeight="bold">
//                         {company.companyName}
//                       </Typography>
//                     </TableCell>

//                     <TableCell>{company.role}</TableCell>
//                     <TableCell>{company.location}</TableCell>
//                     <TableCell>{company.package}</TableCell>
//                     <TableCell>{company.driveDate}</TableCell>
//                     <TableCell>{company.lastDate}</TableCell>
//                     <TableCell>{company.vacancies || "-"}</TableCell>
//                     <TableCell>
//                       <Chip
//                         label={getApplicantCount(company)}
//                         color="primary"
//                         size="small"
//                       />
//                     </TableCell>
//                     <TableCell>{company.eligibility || "-"}</TableCell>
//                     <TableCell>{company.minCGPA || "-"}</TableCell>
//                     <TableCell>{company.skills || "-"}</TableCell>

//                     <TableCell>
//                       <Chip
//                         label={status}
//                         color={getStatusColor(status)}
//                         size="small"
//                       />
//                     </TableCell>

//                     <TableCell>
//                       <Box
//                         sx={{
//                           display: "flex",
//                           alignItems: "center",
//                         }}
//                       >
//                         <IconButton
//                           color="primary"
//                           onClick={() => handleEdit(company)}
//                         >
//                           <Edit />
//                         </IconButton>

//                         <IconButton
//                           color="error"
//                           onClick={() => handleDelete(company.id)}
//                         >
//                           <Delete />
//                         </IconButton>
//                       </Box>
//                     </TableCell>
//                   </TableRow>
//                 );
//               })
//             ) : (
//               <TableRow>
//                 <TableCell colSpan={13} align="center">
//                   <Typography color="text.secondary" sx={{ py: 4 }}>
//                     No placement companies found.
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             )}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       {/* Add/Edit Dialog */}
//       <Dialog
//         open={open}
//         onClose={handleClose}
//         fullWidth
//         maxWidth="md"
//       >
//         <DialogTitle>
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//             }}
//           >
//             <Typography variant="h6" fontWeight="bold">
//               {editId !== null ? "Edit Placement" : "Add New Placement"}
//             </Typography>

//             <IconButton onClick={handleClose}>
//               <Close />
//             </IconButton>
//           </Box>
//         </DialogTitle>

//         <DialogContent dividers>
//           <Grid container spacing={2} sx={{ mt: 0 }}>
//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Company Name *"
//                 name="companyName"
//                 value={formData.companyName}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Job Role *"
//                 name="role"
//                 value={formData.role}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Location *"
//                 name="location"
//                 value={formData.location}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Package (e.g. 7.5 LPA) *"
//                 name="package"
//                 value={formData.package}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="date"
//                 label="Drive Date *"
//                 name="driveDate"
//                 value={formData.driveDate}
//                 onChange={handleChange}
//                 InputLabelProps={{ shrink: true }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="date"
//                 label="Application Last Date *"
//                 name="lastDate"
//                 value={formData.lastDate}
//                 onChange={handleChange}
//                 InputLabelProps={{ shrink: true }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Eligibility"
//                 name="eligibility"
//                 placeholder="e.g. BCA, MCA, B.Tech"
//                 value={formData.eligibility}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Minimum CGPA"
//                 name="minCGPA"
//                 value={formData.minCGPA}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 10, step: 0.01 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Number of Vacancies"
//                 name="vacancies"
//                 value={formData.vacancies}
//                 onChange={handleChange}
//                 inputProps={{ min: 0 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Required Skills"
//                 name="skills"
//                 placeholder="React, JavaScript, Node.js"
//                 value={formData.skills}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Job Type"
//                 name="jobType"
//                 value={formData.jobType}
//                 onChange={handleChange}
//               >
//                 <MenuItem value="Full Time">Full Time</MenuItem>
//                 <MenuItem value="Internship">Internship</MenuItem>
//                 <MenuItem value="Part Time">Part Time</MenuItem>
//                 <MenuItem value="Contract">Contract</MenuItem>
//               </TextField>
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 select
//                 fullWidth
//                 label="Placement Status"
//                 name="status"
//                 value={formData.status}
//                 onChange={handleChange}
//               >
//                 <MenuItem value="Upcoming">Upcoming</MenuItem>
//                 <MenuItem value="Ongoing">Ongoing</MenuItem>
//                 <MenuItem value="Closed">Closed</MenuItem>
//               </TextField>
//             </Grid>

//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Company Website"
//                 name="website"
//                 placeholder="https://example.com"
//                 value={formData.website}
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
//                 value={formData.description}
//                 onChange={handleChange}
//               />
//             </Grid>
//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button onClick={handleClose} color="inherit">
//             Cancel
//           </Button>

//           <Button
//             variant="contained"
//             onClick={handleSave}
//           >
//             {editId !== null ? "Update Placement" : "Save Placement"}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default ManagePlacement;
// import React, { useEffect, useMemo, useState } from "react";
// import {
//   Box, Typography, Button, Paper, Table, TableBody, TableCell,
//   TableContainer, TableHead, TableRow, TextField, Dialog, DialogTitle,
//   DialogContent, DialogActions, MenuItem, IconButton, Chip, Grid,
//   InputAdornment, Stack,
// } from "@mui/material";
// import { Add, Edit, Delete, Search, Close } from "@mui/icons-material";
// import upcomingCompanies from "../../../public/CompanyData/upcommingCompany.js";

// const STORAGE_KEY = "placementHubCompanies";
// const APPLICATION_KEY = "placementHubApplications";

// const emptyForm = {
//   companyName: "", role: "", location: "", package: "",
//   jobType: "Full Time", status: "Upcoming", driveDate: "", lastDate: "",
//   eligibility: "", minCGPA: "", departments: "", qualifications: "",
//   maxBacklogs: "", maxTotalBacklogs: "", min10th: "", min12th: "",
//   minGraduationCGPA: "", minPostGraduationCGPA: "", requiredRole: "",
//   skills: "", vacancies: "", description: "", website: "",
// };

// const normalizeCompany = (company, index = 0) => ({
//   ...emptyForm,
//   ...company,
//   id: company.id ?? Date.now() + index,
//   companyName: company.companyName || company.company || "",
//   role: company.role || company.position || "",
//   package: company.package || company.salary || "",
//   jobType: company.jobType || company.type || "Full Time",
//   skills: Array.isArray(company.skills) ? company.skills.join(", ") : company.skills || "",
//   departments: Array.isArray(company.departments) ? company.departments.join(", ") : company.departments || "",
//   qualifications: Array.isArray(company.qualifications) ? company.qualifications.join(", ") : company.qualifications || company.eligibility || "",
// });

// const loadInitial = () => {
//   try {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     if (saved !== null) return JSON.parse(saved).map(normalizeCompany);
//     const initial = Array.isArray(upcomingCompanies) ? upcomingCompanies.map(normalizeCompany) : [];
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
//     return initial;
//   } catch (error) {
//     console.error("Could not load placement companies:", error);
//     return [];
//   }
// };

// const today = () => {
//   const d = new Date();
//   return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
// };

// export default function ManagePlacement() {
//   const [placements, setPlacements] = useState(loadInitial);
//   const [applications, setApplications] = useState(() => {
//     try { return JSON.parse(localStorage.getItem(APPLICATION_KEY) || "[]"); }
//     catch { return []; }
//   });
//   const [open, setOpen] = useState(false);
//   const [editId, setEditId] = useState(null);
//   const [search, setSearch] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [form, setForm] = useState(emptyForm);

//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(placements));
//     window.dispatchEvent(new Event("placementsUpdated"));
//   }, [placements]);

//   useEffect(() => {
//     const refresh = () => {
//       try { setApplications(JSON.parse(localStorage.getItem(APPLICATION_KEY) || "[]")); }
//       catch { setApplications([]); }
//     };
//     window.addEventListener("focus", refresh);
//     window.addEventListener("storage", refresh);
//     window.addEventListener("applicationsUpdated", refresh);
//     return () => {
//       window.removeEventListener("focus", refresh);
//       window.removeEventListener("storage", refresh);
//       window.removeEventListener("applicationsUpdated", refresh);
//     };
//   }, []);

//   const effectiveStatus = (company) => company.lastDate && company.lastDate < today() ? "Closed" : company.status || "Upcoming";

//   const applicantCount = (company) => applications.filter((app) => {
//     if (app.companyId != null) return String(app.companyId) === String(company.id);
//     if (app.jobId != null) return String(app.jobId) === String(company.id);
//     return String(app.companyName || app.company || "").toLowerCase() === String(company.companyName).toLowerCase();
//   }).length;

//   const filtered = useMemo(() => placements.filter((company) => {
//     const q = search.toLowerCase();
//     const matches = [company.companyName, company.role, company.location].some((v) => String(v || "").toLowerCase().includes(q));
//     return matches && (filterStatus === "All" || effectiveStatus(company) === filterStatus);
//   }), [placements, search, filterStatus]);

//   const openAdd = () => { setEditId(null); setForm({ ...emptyForm }); setOpen(true); };
//   const openEdit = (company) => { setEditId(company.id); setForm({ ...emptyForm, ...company, skills: Array.isArray(company.skills) ? company.skills.join(", ") : company.skills || "" }); setOpen(true); };
//   const close = () => { setOpen(false); setEditId(null); setForm({ ...emptyForm }); };
//   const change = (e) => setForm((old) => ({ ...old, [e.target.name]: e.target.value }));

//   const save = () => {
//     if (!form.companyName.trim() || !form.role.trim() || !form.location.trim() || !form.package.trim()) {
//       alert("Company, role, location and package are required.");
//       return;
//     }
//     if (form.driveDate && form.lastDate && form.lastDate < form.driveDate) {
//       alert("Application deadline cannot be before the drive date.");
//       return;
//     }
//     const numeric = ["minCGPA", "maxBacklogs", "maxTotalBacklogs", "min10th", "min12th", "minGraduationCGPA", "minPostGraduationCGPA", "vacancies"];
//     const company = {
//       ...form,
//       id: editId ?? Date.now(),
//       companyName: form.companyName.trim(),
//       role: form.role.trim(),
//       skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
//     };
//     numeric.forEach((key) => { company[key] = company[key] === "" ? "" : Number(company[key]); });
//     setPlacements((old) => editId === null ? [...old, company] : old.map((item) => item.id === editId ? company : item));
//     close();
//   };

//   const remove = (id) => {
//     if (!window.confirm("Delete this placement?")) return;
//     setPlacements((old) => old.filter((item) => item.id !== id));
//   };

//   const statusColor = (status) => status === "Ongoing" ? "success" : status === "Closed" ? "error" : "warning";

//   const field = (label, name, props = {}) => (
//     <Grid item xs={12} sm={6}>
//       <TextField fullWidth label={label} name={name} value={form[name] ?? ""} onChange={change} {...props} />
//     </Grid>
//   );

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>
//       <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} mb={3}>
//         <Box><Typography variant="h4" fontWeight={700}>Manage Placements</Typography><Typography color="text.secondary">Manage drives and their eligibility criteria.</Typography></Box>
//         <Button variant="contained" startIcon={<Add />} onClick={openAdd}>Add Placement</Button>
//       </Box>

//       <Grid container spacing={2} sx={{ mb: 3 }}>
//         {[
//           ["Total Companies", placements.length],
//           ["Upcoming", placements.filter((x) => effectiveStatus(x) === "Upcoming").length],
//           ["Ongoing", placements.filter((x) => effectiveStatus(x) === "Ongoing").length],
//           ["Closed", placements.filter((x) => effectiveStatus(x) === "Closed").length],
//           ["Applications", applications.length],
//         ].map(([label, value]) => <Grid item xs={12} sm={6} md={2.4} key={label}><Paper sx={{ p: 2 }}><Typography color="text.secondary" variant="body2">{label}</Typography><Typography variant="h4" fontWeight={700}>{value}</Typography></Paper></Grid>)}
//       </Grid>

//       <Paper sx={{ p: 2, mb: 3 }}>
//         <Grid container spacing={2}>
//           <Grid item xs={12} md={8}><TextField fullWidth placeholder="Search company, role or location" value={search} onChange={(e) => setSearch(e.target.value)} InputProps={{ startAdornment: <InputAdornment position="start"><Search /></InputAdornment> }} /></Grid>
//           <Grid item xs={12} md={4}><TextField select fullWidth label="Filter status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>{["All", "Upcoming", "Ongoing", "Closed"].map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}</TextField></Grid>
//         </Grid>
//       </Paper>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead><TableRow>
//             {["Company", "Role", "Location", "Package", "Min CGPA", "Departments", "Max Active Backlogs", "Applicants", "Status", "Actions"].map((h) => <TableCell key={h}><b>{h}</b></TableCell>)}
//           </TableRow></TableHead>
//           <TableBody>
//             {filtered.length ? filtered.map((company) => {
//               const status = effectiveStatus(company);
//               return <TableRow hover key={company.id}>
//                 <TableCell>{company.companyName}</TableCell>
//                 <TableCell>{company.role}</TableCell>
//                 <TableCell>{company.location}</TableCell>
//                 <TableCell>{company.package}</TableCell>
//                 <TableCell>{company.minCGPA || "-"}</TableCell>
//                 <TableCell>{company.departments || "-"}</TableCell>
//                 <TableCell>{company.maxBacklogs === "" ? "Not specified" : company.maxBacklogs}</TableCell>
//                 <TableCell><Chip label={applicantCount(company)} size="small" color="primary" /></TableCell>
//                 <TableCell><Chip label={status} color={statusColor(status)} size="small" /></TableCell>
//                 <TableCell><Stack direction="row"><IconButton color="primary" onClick={() => openEdit(company)}><Edit /></IconButton><IconButton color="error" onClick={() => remove(company.id)}><Delete /></IconButton></Stack></TableCell>
//               </TableRow>;
//             }) : <TableRow><TableCell colSpan={10} align="center">No placements found.</TableCell></TableRow>}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Dialog open={open} onClose={close} fullWidth maxWidth="md">
//         <DialogTitle><Box display="flex" justifyContent="space-between" alignItems="center">{editId === null ? "Add Placement" : "Edit Placement"}<IconButton onClick={close}><Close /></IconButton></Box></DialogTitle>
//         <DialogContent dividers>
//           <Grid container spacing={2} sx={{ pt: 1 }}>
//             {field("Company Name *", "companyName")}
//             {field("Job Role *", "role")}
//             {field("Location *", "location")}
//             {field("Package *", "package")}
//             {field("Drive Date", "driveDate", { type: "date", InputLabelProps: { shrink: true } })}
//             {field("Application Last Date", "lastDate", { type: "date", InputLabelProps: { shrink: true } })}
//             {field("Minimum CGPA (0–10)", "minCGPA", { type: "number", inputProps: { min: 0, max: 10, step: 0.01 } })}
//             {field("Eligible Departments (comma separated)", "departments", { placeholder: "MCA, CSE, IT" })}
//             {field("Eligible Qualifications (comma separated)", "qualifications", { placeholder: "MCA, BCA, B.Tech" })}
//             {field("Maximum Active Backlogs (blank = no rule)", "maxBacklogs", { type: "number", inputProps: { min: 0, step: 1 } })}
//             {field("Maximum Total Backlogs (blank = no rule)", "maxTotalBacklogs", { type: "number", inputProps: { min: 0, step: 1 } })}
//             {field("Minimum 10th Percentage", "min10th", { type: "number", inputProps: { min: 0, max: 100, step: 0.01 } })}
//             {field("Minimum 12th Percentage", "min12th", { type: "number", inputProps: { min: 0, max: 100, step: 0.01 } })}
//             {field("Minimum Graduation CGPA", "minGraduationCGPA", { type: "number", inputProps: { min: 0, max: 10, step: 0.01 } })}
//             {field("Minimum Post Graduation CGPA", "minPostGraduationCGPA", { type: "number", inputProps: { min: 0, max: 10, step: 0.01 } })}
//             {field("Required Preferred Role (optional)", "requiredRole")}
//             {field("Required Skills (comma separated)", "skills")}
//             {field("Vacancies", "vacancies", { type: "number", inputProps: { min: 0 } })}
//             {field("Website", "website")}
//             <Grid item xs={12} sm={6}><TextField select fullWidth label="Job Type" name="jobType" value={form.jobType} onChange={change}>{["Full Time", "Internship", "Part Time", "Contract"].map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}</TextField></Grid>
//             <Grid item xs={12} sm={6}><TextField select fullWidth label="Status" name="status" value={form.status} onChange={change}>{["Upcoming", "Ongoing", "Closed"].map((v) => <MenuItem key={v} value={v}>{v}</MenuItem>)}</TextField></Grid>
//             <Grid item xs={12}><TextField fullWidth multiline rows={3} label="Job Description" name="description" value={form.description} onChange={change} /></Grid>
//           </Grid>
//         </DialogContent>
//         <DialogActions sx={{ p: 2 }}><Button onClick={close}>Cancel</Button><Button variant="contained" onClick={save}>{editId === null ? "Save Placement" : "Update Placement"}</Button></DialogActions>
//       </Dialog>
//     </Box>
//   );
// }
// import React, { useEffect, useMemo, useState } from "react";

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
//   Grid,
//   InputAdornment,
//   Stack,
//   CircularProgress,
//   Alert,
// } from "@mui/material";

// import { Search, BusinessCenter } from "@mui/icons-material";

// const API_URL = "http://localhost:8080/api/jobs/";
// const APPLICATION_KEY = "placementHubApplications";

// // Convert backend Job document into frontend display format
// const normalizeJob = (job) => {
//   const company =
//     typeof job.company === "object" && job.company !== null
//       ? job.company
//       : {};

//   const eligibility = job.eligibility || {};

//   return {
//     id: job._id,
//     companyId: company._id || job.company,
//     companyName:
//       company.companyName ||
//       company.name ||
//       company.title ||
//       "Unknown Company",

//     role: job.title || "",
//     location: job.location || "",
//     package: job.package ?? "",
//     jobType: job.jobType || "",
//     minCGPA: eligibility.minCgpa ?? "",
//     departments: Array.isArray(eligibility.branches)
//       ? eligibility.branches.join(", ")
//       : eligibility.branches || "",

//     qualifications: Array.isArray(eligibility.degrees)
//       ? eligibility.degrees.join(", ")
//       : eligibility.degrees || "",

//     maxBacklogs: eligibility.maxBacklogs ?? "",
//     minPercentage: eligibility.minPercentage ?? "",
//     deadline: job.deadline
//       ? String(job.deadline).split("T")[0]
//       : "",

//     status: job.status || "Open",
//     description: job.description || "",
//   };
// };

// export default function ManagePlacement() {
//   const [placements, setPlacements] = useState([]);
//   const [applications, setApplications] = useState([]);

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");

//   // Fetch jobs from MongoDB through backend API
//   const fetchJobs = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(API_URL);

//       if (!response.ok) {
//         throw new Error(`Server error: ${response.status}`);
//       }

//       const result = await response.json();

//       // Supports common Express API response formats
//       const jobs = Array.isArray(result)
//         ? result
//         : Array.isArray(result.jobs)
//         ? result.jobs
//         : Array.isArray(result.data)
//         ? result.data
//         : Array.isArray(result.data?.jobs)
//         ? result.data.jobs
//         : [];

//       setPlacements(jobs.map(normalizeJob));
//     } catch (err) {
//       console.error("Jobs API Error:", err);
//       setError(
//         err.message || "Unable to fetch placement data from server."
//       );
//       setPlacements([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchJobs();

//     // Refresh jobs when admin returns to this page
//     const handleFocus = () => fetchJobs();

//     window.addEventListener("focus", handleFocus);

//     return () => {
//       window.removeEventListener("focus", handleFocus);
//     };
//   }, []);

//   // Applications are still read from localStorage
//   useEffect(() => {
//     const loadApplications = () => {
//       try {
//         setApplications(
//           JSON.parse(localStorage.getItem(APPLICATION_KEY) || "[]")
//         );
//       } catch {
//         setApplications([]);
//       }
//     };

//     loadApplications();

//     window.addEventListener("focus", loadApplications);
//     window.addEventListener("storage", loadApplications);
//     window.addEventListener("applicationsUpdated", loadApplications);

//     return () => {
//       window.removeEventListener("focus", loadApplications);
//       window.removeEventListener("storage", loadApplications);
//       window.removeEventListener("applicationsUpdated", loadApplications);
//     };
//   }, []);

//   // Count applicants for each job
//   const applicantCount = (job) => {
//     return applications.filter((app) => {
//       if (app.jobId != null) {
//         return String(app.jobId) === String(job.id);
//       }

//       if (app.companyId != null && job.companyId != null) {
//         return String(app.companyId) === String(job.companyId);
//       }

//       return (
//         String(app.companyName || app.company || "").toLowerCase() ===
//         String(job.companyName).toLowerCase()
//       );
//     }).length;
//   };

//   // Search and filter
//   const filtered = useMemo(() => {
//     return placements.filter((job) => {
//       const query = search.toLowerCase();

//       const matchesSearch = [
//         job.companyName,
//         job.role,
//         job.location,
//       ].some((value) =>
//         String(value || "").toLowerCase().includes(query)
//       );

//       const matchesStatus =
//         filterStatus === "All" || job.status === filterStatus;

//       return matchesSearch && matchesStatus;
//     });
//   }, [placements, search, filterStatus]);

//   const openCount = placements.filter(
//     (job) => job.status === "Open"
//   ).length;

//   const closedCount = placements.filter(
//     (job) => job.status === "Closed"
//   ).length;

//   const statusColor = (status) =>
//     status === "Open" ? "success" : "error";

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>

//       {/* Header */}
//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         flexWrap="wrap"
//         gap={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             Manage Placements
//           </Typography>

//           <Typography color="text.secondary">
//             View placement jobs retrieved from the database.
//           </Typography>
//         </Box>

//         <Chip
//           icon={<BusinessCenter />}
//           label="MongoDB API Connected"
//           color="primary"
//           variant="outlined"
//         />
//       </Box>

//       {/* Error */}
//       {error && (
//         <Alert
//           severity="error"
//           sx={{ mb: 3 }}
//           action={
//             <button onClick={fetchJobs}>
//               Retry
//             </button>
//           }
//         >
//           {error}
//         </Alert>
//       )}

//       {/* Statistics */}
//       <Grid container spacing={2} sx={{ mb: 3 }}>

//         {[
//           ["Total Jobs", placements.length],
//           ["Open Jobs", openCount],
//           ["Closed Jobs", closedCount],
//           ["Applications", applications.length],
//         ].map(([label, value]) => (
//           <Grid item xs={12} sm={6} md={3} key={label}>
//             <Paper sx={{ p: 2 }}>
//               <Typography color="text.secondary" variant="body2">
//                 {label}
//               </Typography>

//               <Typography variant="h4" fontWeight={700}>
//                 {value}
//               </Typography>
//             </Paper>
//           </Grid>
//         ))}

//       </Grid>

//       {/* Search and Filter */}
//       <Paper sx={{ p: 2, mb: 3 }}>
//         <Grid container spacing={2}>

//           <Grid item xs={12} md={8}>
//             <TextField
//               fullWidth
//               placeholder="Search company, role or location"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search />
//                   </InputAdornment>
//                 ),
//               }}
//             />
//           </Grid>

//           <Grid item xs={12} md={4}>
//             <TextField
//               select
//               fullWidth
//               label="Filter Status"
//               value={filterStatus}
//               onChange={(e) => setFilterStatus(e.target.value)}
//               SelectProps={{ native: true }}
//             >
//               <option value="All">All</option>
//               <option value="Open">Open</option>
//               <option value="Closed">Closed</option>
//             </TextField>
//           </Grid>

//         </Grid>
//       </Paper>

//       {/* Jobs Table */}
//       <TableContainer component={Paper}>

//         <Table>

//           <TableHead>
//             <TableRow>
//               {[
//                 "Company",
//                 "Job Role",
//                 "Location",
//                 "Package (LPA)",
//                 "Min CGPA",
//                 "Departments",
//                 "Max Backlogs",
//                 "Deadline",
//                 "Applicants",
//                 "Status",
//               ].map((heading) => (
//                 <TableCell key={heading}>
//                   <b>{heading}</b>
//                 </TableCell>
//               ))}
//             </TableRow>
//           </TableHead>

//           <TableBody>

//             {loading ? (
//               <TableRow>
//                 <TableCell colSpan={10} align="center" sx={{ py: 5 }}>
//                   <CircularProgress />
//                   <Typography sx={{ mt: 1 }}>
//                     Loading jobs from database...
//                   </Typography>
//                 </TableCell>
//               </TableRow>
//             ) : filtered.length > 0 ? (

//               filtered.map((job) => (
//                 <TableRow hover key={job.id}>

//                   <TableCell>
//                     <Typography fontWeight={600}>
//                       {job.companyName}
//                     </Typography>
//                   </TableCell>

//                   <TableCell>{job.role || "-"}</TableCell>

//                   <TableCell>{job.location || "-"}</TableCell>

//                   <TableCell>
//                     {job.package !== ""
//                       ? `${job.package} LPA`
//                       : "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.minCGPA !== "" ? job.minCGPA : "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.departments || "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.maxBacklogs !== ""
//                       ? job.maxBacklogs
//                       : "Not specified"}
//                   </TableCell>

//                   <TableCell>
//                     {job.deadline || "-"}
//                   </TableCell>

//                   <TableCell>
//                     <Chip
//                       label={applicantCount(job)}
//                       size="small"
//                       color="primary"
//                     />
//                   </TableCell>

//                   <TableCell>
//                     <Chip
//                       label={job.status}
//                       color={statusColor(job.status)}
//                       size="small"
//                     />
//                   </TableCell>

//                 </TableRow>
//               ))

//             ) : (

//               <TableRow>
//                 <TableCell colSpan={10} align="center" sx={{ py: 4 }}>
//                   No database jobs found.
//                 </TableCell>
//               </TableRow>

//             )}

//           </TableBody>

//         </Table>

//       </TableContainer>

//     </Box>
//   );
// }

// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useState,
// } from "react";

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
//   Grid,
//   InputAdornment,
//   Stack,
//   CircularProgress,
//   Alert,
//   Button,
//   MenuItem,
// } from "@mui/material";

// import {
//   Search,
//   BusinessCenter,
//   Refresh,
// } from "@mui/icons-material";

// // ========================================
// // BACKEND API
// // ========================================

// const API_URL = "http://localhost:8080/api/jobs/";

// // ========================================
// // GET AUTHENTICATION TOKEN
// // ========================================

// const getAuthToken = () => {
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

// // ========================================
// // NORMALIZE BACKEND JOB DATA
// // ========================================

// const normalizeJob = (job) => {
//   const company =
//     typeof job.company === "object" && job.company !== null
//       ? job.company
//       : {};

//   const eligibility = job.eligibility || {};

//   return {
//     id: job._id,

//     companyId: company._id || job.company || "",

//     companyName:
//       company.name ||
//       company.companyName ||
//       "Unknown Company",

//     role: job.title || "",

//     location: job.location || "",

//     package:
//       job.package ??
//       job.salary ??
//       job.ctc ??
//       "",

//     jobType: job.jobType || "",

//     minCGPA:
//       eligibility.minCgpa ??
//       eligibility.minCGPA ??
//       "",

//     departments: Array.isArray(eligibility.branches)
//       ? eligibility.branches.join(", ")
//       : eligibility.branches || "",

//     qualifications: Array.isArray(eligibility.degrees)
//       ? eligibility.degrees.join(", ")
//       : eligibility.degrees || "",

//     maxBacklogs:
//       eligibility.maxBacklogs ?? "",

//     minPercentage:
//       eligibility.minPercentage ?? "",

//     deadline: job.deadline
//       ? String(job.deadline).split("T")[0]
//       : "",

//     status: job.status || "Open",

//     description: job.description || "",

//     applicationCount: Number(job.applicationCount || 0),
//   };
// };

// // ========================================
// // MANAGE PLACEMENT COMPONENT
// // ========================================

// export default function ManagePlacement() {

//   const [placements, setPlacements] = useState([]);

//   const [loading, setLoading] = useState(true);

//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");

//   const [filterStatus, setFilterStatus] = useState("All");

//   // ========================================
//   // FETCH JOBS FROM BACKEND
//   // ========================================

//   const fetchJobs = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const token = getAuthToken();

//       if (!token) {
//         throw new Error(
//           "Authentication token not found. Please login again."
//         );
//       }

//       const response = await fetch(API_URL, {
//         method: "GET",

//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const result = await response.json();

//       if (!response.ok) {
//         throw new Error(
//           result.message || `Server Error: ${response.status}`
//         );
//       }

//       // Admin backend returns an array
//       if (!Array.isArray(result)) {
//         throw new Error("Invalid jobs API response.");
//       }

//       // Convert backend data
//       const formattedJobs = result.map(normalizeJob);

//       setPlacements(formattedJobs);

//     } catch (err) {
//       console.error("Fetch Jobs Error:", err);

//       setError(
//         err.message || "Unable to fetch jobs from MongoDB."
//       );

//       setPlacements([]);

//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   // ========================================
//   // LOAD JOBS WHEN PAGE OPENS
//   // ========================================

//   useEffect(() => {
//     fetchJobs();

//     const handleFocus = () => {
//       fetchJobs();
//     };

//     window.addEventListener("focus", handleFocus);

//     return () => {
//       window.removeEventListener("focus", handleFocus);
//     };

//   }, [fetchJobs]);

//   // ========================================
//   // SEARCH AND FILTER
//   // ========================================

//   const filtered = useMemo(() => {

//     return placements.filter((job) => {

//       const query = search.toLowerCase().trim();

//       const matchesSearch = [
//         job.companyName,
//         job.role,
//         job.location,
//         job.jobType,
//       ].some((value) =>
//         String(value || "").toLowerCase().includes(query)
//       );

//       const matchesStatus =
//         filterStatus === "All" ||
//         job.status === filterStatus;

//       return matchesSearch && matchesStatus;

//     });

//   }, [placements, search, filterStatus]);

//   // ========================================
//   // DASHBOARD STATISTICS
//   // ========================================

//   const totalJobs = placements.length;

//   const openCount = placements.filter(
//     (job) => job.status === "Open"
//   ).length;

//   const closedCount = placements.filter(
//     (job) => job.status === "Closed"
//   ).length;

//   const totalApplications = placements.reduce(
//     (total, job) => total + job.applicationCount,
//     0
//   );

//   // ========================================
//   // STATUS COLOR
//   // ========================================

//   const statusColor = (status) => {

//     switch (status) {

//       case "Open":
//         return "success";

//       case "Closed":
//         return "error";

//       default:
//         return "default";

//     }
//   };

//   // ========================================
//   // FRONTEND UI
//   // ========================================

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
//             Manage Placements
//           </Typography>

//           <Typography color="text.secondary">
//             View placement jobs retrieved from MongoDB database.
//           </Typography>

//         </Box>

//         <Stack direction="row" spacing={2}>

//           <Chip
//             icon={<BusinessCenter />}
//             label="Backend API"
//             color="primary"
//             variant="outlined"
//           />

//           <Button
//             variant="contained"
//             startIcon={<Refresh />}
//             onClick={fetchJobs}
//             disabled={loading}
//           >
//             Refresh
//           </Button>

//         </Stack>

//       </Stack>

//       {/* ERROR MESSAGE */}

//       {error && (

//         <Alert
//           severity="error"
//           sx={{ mb: 3 }}
//           action={
//             <Button
//               color="inherit"
//               size="small"
//               onClick={fetchJobs}
//             >
//               Retry
//             </Button>
//           }
//         >
//           {error}
//         </Alert>

//       )}

//       {/* STATISTICS */}

//       <Grid container spacing={2} sx={{ mb: 3 }}>

//         {[
//           ["Total Jobs", totalJobs],
//           ["Open Jobs", openCount],
//           ["Closed Jobs", closedCount],
//           ["Total Applications", totalApplications],
//         ].map(([label, value]) => (

//           <Grid item xs={12} sm={6} md={3} key={label}>

//             <Paper
//               elevation={2}
//               sx={{ p: 2, borderRadius: 2 }}
//             >

//               <Typography
//                 color="text.secondary"
//                 variant="body2"
//               >
//                 {label}
//               </Typography>

//               <Typography
//                 variant="h4"
//                 fontWeight={700}
//               >
//                 {value}
//               </Typography>

//             </Paper>

//           </Grid>

//         ))}

//       </Grid>

//       {/* SEARCH AND FILTER */}

//       <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>

//         <Grid container spacing={2}>

//           <Grid item xs={12} md={8}>

//             <TextField
//               fullWidth
//               placeholder="Search company, role or location"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               InputProps={{
//                 startAdornment: (
//                   <InputAdornment position="start">
//                     <Search />
//                   </InputAdornment>
//                 ),
//               }}
//             />

//           </Grid>

//           <Grid item xs={12} md={4}>

//             <TextField
//               select
//               fullWidth
//               label="Filter Status"
//               value={filterStatus}
//               onChange={(e) =>
//                 setFilterStatus(e.target.value)
//               }
//             >

//               <MenuItem value="All">All Jobs</MenuItem>

//               <MenuItem value="Open">Open</MenuItem>

//               <MenuItem value="Closed">Closed</MenuItem>

//             </TextField>

//           </Grid>

//         </Grid>

//       </Paper>

//       {/* JOBS TABLE */}

//       <TableContainer
//         component={Paper}
//         sx={{
//           borderRadius: 2,
//           overflowX: "auto",
//         }}
//       >

//         <Table sx={{ minWidth: 1100 }}>

//           <TableHead>

//             <TableRow>

//               {[
//                 "Company",
//                 "Job Role",
//                 "Location",
//                 "Package (LPA)",
//                 "Min CGPA",
//                 "Departments",
//                 "Max Backlogs",
//                 "Deadline",
//                 "Applicants",
//                 "Status",
//               ].map((heading) => (

//                 <TableCell key={heading}>

//                   <Typography fontWeight={700}>
//                     {heading}
//                   </Typography>

//                 </TableCell>

//               ))}

//             </TableRow>

//           </TableHead>

//           <TableBody>

//             {/* LOADING */}

//             {loading ? (

//               <TableRow>

//                 <TableCell
//                   colSpan={10}
//                   align="center"
//                   sx={{ py: 5 }}
//                 >

//                   <CircularProgress />

//                   <Typography sx={{ mt: 1 }}>
//                     Loading jobs from MongoDB...
//                   </Typography>

//                 </TableCell>

//               </TableRow>

//             ) : filtered.length > 0 ? (

//               /* JOB DATA */

//               filtered.map((job) => (

//                 <TableRow hover key={job.id}>

//                   <TableCell>

//                     <Typography fontWeight={600}>
//                       {job.companyName}
//                     </Typography>

//                   </TableCell>

//                   <TableCell>
//                     {job.role || "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.location || "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.package !== ""
//                       ? `${job.package} LPA`
//                       : "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.minCGPA !== ""
//                       ? job.minCGPA
//                       : "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.departments || "-"}
//                   </TableCell>

//                   <TableCell>
//                     {job.maxBacklogs !== ""
//                       ? job.maxBacklogs
//                       : "Not specified"}
//                   </TableCell>

//                   <TableCell>
//                     {job.deadline || "-"}
//                   </TableCell>

//                   {/* APPLICATION COUNT FROM MONGODB */}

//                   <TableCell>

//                     <Chip
//                       label={job.applicationCount}
//                       color="primary"
//                       size="small"
//                     />

//                   </TableCell>

//                   {/* JOB STATUS */}

//                   <TableCell>

//                     <Chip
//                       label={job.status}
//                       color={statusColor(job.status)}
//                       size="small"
//                     />

//                   </TableCell>

//                 </TableRow>

//               ))

//             ) : (

//               /* EMPTY DATA */

//               <TableRow>

//                 <TableCell
//                   colSpan={10}
//                   align="center"
//                   sx={{ py: 4 }}
//                 >

//                   <Typography color="text.secondary">
//                     {error
//                       ? "Unable to load jobs."
//                       : "No database jobs found."}
//                   </Typography>

//                 </TableCell>

//               </TableRow>

//             )}

//           </TableBody>

//         </Table>

//       </TableContainer>

//       {/* FOOTER */}

//       {!loading && (

//         <Typography
//           color="text.secondary"
//           variant="body2"
//           sx={{ mt: 2 }}
//         >
//           Showing {filtered.length} of {placements.length} jobs
//         </Typography>

//       )}

//     </Box>

//   );
// }

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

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
  Grid,
  InputAdornment,
  Stack,
  CircularProgress,
  Alert,
  Button,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Tooltip,
} from "@mui/material";

import {
  Search,
  BusinessCenter,
  Refresh,
  Add,
  Edit,
  Delete,
} from "@mui/icons-material";

const API_URL = "http://localhost:8080/api/jobs/";

const emptyForm = {
  company: "",
  title: "",
  description: "",
  jobType: "Full-time",
  location: "",
  package: "",
  minCgpa: 0,
  minPercentage: 0,
  maxBacklogs: 0,
  degrees: "",
  branches: "",
  passingYear: "",
  deadline: "",
  status: "Open",
};

const getAuthToken = () => {
  try {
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
  } catch {
    return "";
  }
};

const normalizeJob = (job) => {
  const company =
    typeof job.company === "object" && job.company !== null
      ? job.company
      : {};

  const eligibility = job.eligibility || {};

  return {
    id: job._id,
    company: company._id || job.company || "",
    companyName: company.name || company.companyName || "Unknown Company",
    title: job.title || "",
    description: job.description || "",
    jobType: job.jobType || "Full-time",
    location: job.location || "",
    package: job.package ?? "",
    minCgpa: eligibility.minCgpa ?? 0,
    minPercentage: eligibility.minPercentage ?? 0,
    maxBacklogs: eligibility.maxBacklogs ?? 0,
    degrees: Array.isArray(eligibility.degrees)
      ? eligibility.degrees.join(", ")
      : "",
    branches: Array.isArray(eligibility.branches)
      ? eligibility.branches.join(", ")
      : "",
    passingYear: eligibility.passingYear ?? "",
    deadline: job.deadline
      ? new Date(job.deadline).toISOString().split("T")[0]
      : "",
    status: job.status || "Open",
    applicationCount: Number(job.applicationCount || 0),
  };
};

export default function ManagePlacement() {
  const [placements, setPlacements] = useState([]);
  const [companies, setCompanies] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [openDialog, setOpenDialog] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const [deleteId, setDeleteId] = useState(null);

  // API headers
  const getHeaders = () => {
    const token = getAuthToken();

    if (!token) {
      throw new Error("Login token not found. Please login again.");
    }

    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  // GET ALL JOBS
  const fetchJobs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "GET",
        headers: getHeaders(),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch jobs.");
      }

      if (!Array.isArray(result)) {
        throw new Error("Invalid jobs API response.");
      }

      setPlacements(result.map(normalizeJob));
    } catch (err) {
      console.error(err);
      setError(err.message);
      setPlacements([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // GET COMPANIES FOR COMPANY DROPDOWN
  const fetchCompanies = useCallback(async () => {
    try {
      const token = getAuthToken();

      if (!token) return;

      // Change this URL if your backend uses a different company route.
      const response = await fetch(
        "http://localhost:8080/api/companies/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch companies.");
      }

      const result = await response.json();

      setCompanies(
        Array.isArray(result)
          ? result
          : result.companies || []
      );
    } catch (err) {
      console.error("Companies:", err);
    }
  }, []);

  useEffect(() => {
    fetchJobs();
    fetchCompanies();
  }, [fetchJobs, fetchCompanies]);

  // FORM INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // OPEN ADD FORM
  const handleAdd = () => {
    setEditId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setOpenDialog(true);
  };

  // OPEN EDIT FORM
  const handleEdit = (job) => {
    setEditId(job.id);

    setForm({
      company: job.company,
      title: job.title,
      description: job.description,
      jobType: job.jobType,
      location: job.location,
      package: job.package,
      minCgpa: job.minCgpa,
      minPercentage: job.minPercentage,
      maxBacklogs: job.maxBacklogs,
      degrees: job.degrees,
      branches: job.branches,
      passingYear: job.passingYear,
      deadline: job.deadline,
      status: job.status,
    });

    setError("");
    setSuccess("");
    setOpenDialog(true);
  };

  // CONVERT FORM DATA TO BACKEND SCHEMA
  const preparePayload = () => ({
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
      degrees: form.degrees
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      branches: form.branches
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      passingYear: Number(form.passingYear),
    },
    deadline: form.deadline,
    status: form.status,
  });

  // ADD OR UPDATE JOB
  const handleSubmit = async () => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      if (
        !form.company ||
        !form.title.trim() ||
        !form.deadline ||
        form.package === ""
      ) {
        throw new Error(
          "Please enter company, job title, package and deadline."
        );
      }

      const payload = preparePayload();

      const url = editId
        ? `${API_URL}${editId}`
        : API_URL;

      const response = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save job.");
      }

      setOpenDialog(false);
      setForm(emptyForm);
      setEditId(null);

      setSuccess(
        editId
          ? "Job updated successfully."
          : "Job added successfully."
      );

      await fetchJobs();
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // DELETE JOB
  const handleDelete = async () => {
    try {
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}${deleteId}`,
        {
          method: "DELETE",
          headers: getHeaders(),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete job.");
      }

      setDeleteId(null);
      setSuccess("Job deleted successfully.");

      await fetchJobs();
    } catch (err) {
      console.error(err);
      setError(err.message);
      setDeleteId(null);
    }
  };

  // SEARCH AND FILTER
  const filtered = useMemo(() => {
    return placements.filter((job) => {
      const query = search.toLowerCase().trim();

      const matchesSearch = [
        job.companyName,
        job.title,
        job.location,
        job.jobType,
      ].some((value) =>
        String(value || "").toLowerCase().includes(query)
      );

      const matchesStatus =
        filterStatus === "All" ||
        job.status === filterStatus;

      return matchesSearch && matchesStatus;
    });
  }, [placements, search, filterStatus]);

  // STATISTICS
  const totalJobs = placements.length;

  const openCount = placements.filter(
    (job) => job.status === "Open"
  ).length;

  const closedCount = placements.filter(
    (job) => job.status === "Closed"
  ).length;

  const totalApplications = placements.reduce(
    (total, job) => total + job.applicationCount,
    0
  );

  const statusColor = (status) => {
    if (status === "Open") return "success";
    if (status === "Closed") return "error";
    return "default";
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      {/* HEADER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Manage Placements
          </Typography>

          <Typography color="text.secondary">
            Add, update and manage placement jobs.
          </Typography>
        </Box>

        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchJobs}
            disabled={loading}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleAdd}
          >
            Add Job
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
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
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          ["Total Jobs", totalJobs],
          ["Open Jobs", openCount],
          ["Closed Jobs", closedCount],
          ["Total Applications", totalApplications],
        ].map(([label, value]) => (
          <Grid item xs={12} sm={6} md={3} key={label}>
            <Paper sx={{ p: 2, borderRadius: 2 }}>
              <Typography color="text.secondary" variant="body2">
                {label}
              </Typography>

              <Typography variant="h4" fontWeight={700}>
                {value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* SEARCH */}
      <Paper sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search company, role or location"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Filter Status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <MenuItem value="All">All Jobs</MenuItem>
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="Closed">Closed</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* JOB TABLE */}
      <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
        <Table sx={{ minWidth: 1250 }}>
          <TableHead>
            <TableRow>
              {[
                "Company",
                "Job Role",
                "Location",
                "Package (LPA)",
                "Min CGPA",
                "Departments",
                "Max Backlogs",
                "Deadline",
                "Applicants",
                "Status",
                "Actions",
              ].map((heading) => (
                <TableCell key={heading}>
                  <Typography fontWeight={700}>
                    {heading}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={11} align="center" sx={{ py: 5 }}>
                  <CircularProgress />
                  <Typography sx={{ mt: 1 }}>
                    Loading jobs...
                  </Typography>
                </TableCell>
              </TableRow>
            ) : filtered.length > 0 ? (
              filtered.map((job) => (
                <TableRow hover key={job.id}>
                  <TableCell>{job.companyName}</TableCell>
                  <TableCell>{job.title}</TableCell>
                  <TableCell>{job.location || "-"}</TableCell>
                  <TableCell>
                    {job.package !== ""
                      ? `${job.package} LPA`
                      : "-"}
                  </TableCell>
                  <TableCell>{job.minCgpa}</TableCell>
                  <TableCell>{job.branches || "-"}</TableCell>
                  <TableCell>{job.maxBacklogs}</TableCell>
                  <TableCell>{job.deadline || "-"}</TableCell>
                  <TableCell>
                    <Chip
                      label={job.applicationCount}
                      color="primary"
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={job.status}
                      color={statusColor(job.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={0.5}>
                      <Tooltip title="Edit Job">
                        <IconButton
                          color="primary"
                          onClick={() => handleEdit(job)}
                        >
                          <Edit />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete Job">
                        <IconButton
                          color="error"
                          onClick={() => setDeleteId(job.id)}
                        >
                          <Delete />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={11} align="center" sx={{ py: 4 }}>
                  No jobs found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* ADD / EDIT JOB DIALOG */}
      <Dialog
        open={openDialog}
        onClose={() => !saving && setOpenDialog(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>
          {editId ? "Edit Placement Job" : "Add New Placement Job"}
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2} sx={{ mt: 0 }}>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                required
                label="Company"
                name="company"
                value={form.company}
                onChange={handleChange}
              >
                {companies.map((company) => (
                  <MenuItem
                    key={company._id}
                    value={company._id}
                  >
                    {company.name || company.companyName}
                  </MenuItem>
                ))}
              </TextField>

              {companies.length === 0 && (
                <Typography variant="caption" color="error">
                  No companies loaded. Check your company API.
                </Typography>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                required
                label="Job Title"
                name="title"
                value={form.title}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={form.location}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                label="Job Type"
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
              >
                <MenuItem value="Full-time">Full-time</MenuItem>
                <MenuItem value="Internship">Internship</MenuItem>
                <MenuItem value="Internship + PPO">
                  Internship + PPO
                </MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                required
                type="number"
                label="Package (LPA)"
                name="package"
                value={form.package}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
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

            <Grid item xs={12}>
              <Typography fontWeight={700}>
                Eligibility Criteria
              </Typography>
            </Grid>

            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                type="number"
                label="Minimum CGPA"
                name="minCgpa"
                value={form.minCgpa}
                onChange={handleChange}
                inputProps={{ min: 0, max: 10, step: 0.01 }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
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

            <Grid item xs={12} md={4}>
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

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Eligible Degrees"
                placeholder="BCA, MCA, B.Tech"
                helperText="Separate multiple degrees with commas."
                name="degrees"
                value={form.degrees}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Eligible Branches"
                placeholder="CSE, IT, ECE"
                helperText="Separate multiple branches with commas."
                name="branches"
                value={form.branches}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type="number"
                label="Passing Year"
                name="passingYear"
                value={form.passingYear}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} md={6}>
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
            onClick={() => setOpenDialog(false)}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : editId
              ? "Update Job"
              : "Add Job"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* DELETE CONFIRMATION */}
      <Dialog
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
      >
        <DialogTitle>Delete Job?</DialogTitle>

        <DialogContent>
          <Typography>
            Are you sure you want to delete this placement job?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Jobs with existing applications cannot be deleted.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>
            Cancel
          </Button>

          <Button
            color="error"
            variant="contained"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

