// import React, { useEffect, useState, useCallback } from "react";
// import API from "../../api/api.js";

// import {
//   Alert,
//   Avatar,
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Chip,
//   CircularProgress,
//   Divider,
//   FormControl,
//   Grid,
//   MenuItem,
//   Paper,
//   Select,
//   Stack,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Typography,
// } from "@mui/material";

// import {
//   TrendingUp,
//   TrendingDown,
//   AccountBalanceWallet,
//   Refresh,
//   Assessment,
//   CheckCircle,
//   Cancel,
//   Autorenew,
// } from "@mui/icons-material";

// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   PieChart,
//   Pie,
//   Cell,
//   LineChart,
//   Line,
// } from "recharts";

// const COLORS = [
//   "#2563eb",
//   "#16a34a",
//   "#f59e0b",
//   "#dc2626",
//   "#9333ea",
//   "#0891b2",
// ];

// const formatPackage = (value) => {
//   if (value === null || value === undefined) return "₹0";

//   return `₹${Number(value).toLocaleString("en-IN", {
//     maximumFractionDigits: 2,
//   })} LPA`;
// };

// const StatCard = ({ title, value, subtitle, icon, color }) => (
//   <Card
//     elevation={0}
//     sx={{
//       height: "100%",
//       border: "1px solid #e5eaf2",
//       borderRadius: 3,
//       transition: "0.25s",
//       "&:hover": {
//         transform: "translateY(-4px)",
//         boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
//       },
//     }}
//   >
//     <CardContent sx={{ p: 2.5 }}>
//       <Stack direction="row" justifyContent="space-between" alignItems="center">
//         <Box>
//           <Typography color="text.secondary" fontSize={13} fontWeight={600}>
//             {title}
//           </Typography>

//           <Typography variant="h4" fontWeight={800} sx={{ mt: 1 }}>
//             {value ?? 0}
//           </Typography>

//           <Typography fontSize={12} color="text.secondary" sx={{ mt: 1 }}>
//             {subtitle}
//           </Typography>
//         </Box>

//         <Avatar
//           sx={{
//             width: 52,
//             height: 52,
//             bgcolor: `${color}18`,
//             color,
//           }}
//         >
//           {icon}
//         </Avatar>
//       </Stack>
//     </CardContent>
//   </Card>
// );

// const SectionCard = ({ title, subtitle, children, action }) => (
//   <Card
//     elevation={0}
//     sx={{
//       border: "1px solid #e5eaf2",
//       borderRadius: 3,
//       height: "100%",
//     }}
//   >
//     <CardContent sx={{ p: 2.5 }}>
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={1}
//         mb={2.5}
//       >
//         <Box>
//           <Typography fontWeight={800} fontSize={17}>
//             {title}
//           </Typography>
//           {subtitle && (
//             <Typography fontSize={12} color="text.secondary" mt={0.5}>
//               {subtitle}
//             </Typography>
//           )}
//         </Box>
//         {action}
//       </Stack>

//       {children}
//     </CardContent>
//   </Card>
// );

// const EmptyData = () => (
//   <Box textAlign="center" py={5}>
//     <Assessment sx={{ fontSize: 42, color: "#94a3b8" }} />
//     <Typography color="text.secondary" mt={1}>
//       No report data available
//     </Typography>
//   </Box>
// );

// const DataTable = ({ columns, rows, emptyMessage }) => (
//   <TableContainer>
//     <Table size="small">
//       <TableHead>
//         <TableRow sx={{ bgcolor: "#f1f5f9" }}>
//           {columns.map((column) => (
//             <TableCell
//               key={column.label}
//               align={column.align || "left"}
//               sx={{
//                 fontWeight: 800,
//                 color: "#334155",
//                 whiteSpace: "nowrap",
//               }}
//             >
//               {column.label}
//             </TableCell>
//           ))}
//         </TableRow>
//       </TableHead>

//       <TableBody>
//         {rows.length ? (
//           rows.map((row, index) => (
//             <TableRow key={row._id || row.companyId || index} hover>
//               {columns.map((column) => (
//                 <TableCell
//                   key={column.label}
//                   align={column.align || "left"}
//                   sx={{ py: 1.5 }}
//                 >
//                   {column.render
//                     ? column.render(row)
//                     : (row[column.field] ?? "-")}
//                 </TableCell>
//               ))}
//             </TableRow>
//           ))
//         ) : (
//           <TableRow>
//             <TableCell colSpan={columns.length}>
//               <Typography textAlign="center" color="text.secondary" py={3}>
//                 {emptyMessage || "No records found"}
//               </Typography>
//             </TableCell>
//           </TableRow>
//         )}
//       </TableBody>
//     </Table>
//   </TableContainer>
// );

// const Reports = () => {
//   const [report, setReport] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [year, setYear] = useState(new Date().getFullYear());

//   const fetchReports = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await API.get("/dashboard/reports", {
//         params: { year },
//       });

//       const data = response.data;

//       if (!data.success) {
//         throw new Error(data.message || "Unable to load reports");
//       }

//       setReport(data);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           err.message ||
//           "Failed to load report data",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [year]);

//   useEffect(() => {
//     fetchReports();
//   }, [fetchReports]);

//   if (loading && !report) {
//     return (
//       <Box
//         minHeight="70vh"
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//       >
//         <CircularProgress />
//       </Box>
//     );
//   }

//   if (error && !report) {
//     return (
//       <Box p={3}>
//         <Alert
//           severity="error"
//           action={
//             <Button color="inherit" onClick={fetchReports}>
//               Retry
//             </Button>
//           }
//         >
//           {error}
//         </Alert>
//       </Box>
//     );
//   }

//   if (!report) return null;

//   const departments = report.departmentReport || [];
//   const comparison = report.yearComparison || [];
//   const companies = report.byCompany || [];
//   const statuses = report.byStatus || [];
//   const tracking = report.companyTracking || {};

//   const packageStats = report.packageStats || {};

//   const currentDepartmentData = departments.filter(
//     (item) => Number(item.year) === Number(report.currentYear),
//   );

//   const departmentChart = currentDepartmentData.map((item) => ({
//     department: item.department,
//     Placed: item.placedStudents,
//     "Not Placed": item.notPlaced,
//   }));

//   const statusColors = {
//     Selected: "#16a34a",
//     Rejected: "#dc2626",
//     Pending: "#f59e0b",
//     Applied: "#2563eb",
//     Shortlisted: "#9333ea",
//   };

//   const statusChart = statuses.map((item) => ({
//     name: item._id || "Other",
//     value: item.count,
//     color: statusColors[item._id] || "#64748b",
//   }));

//   const companyHistory = (tracking.companyHistory || []).map((item) => ({
//     company: item._id.companyName,
//     year: item._id.year,
//     jobs: item.totalJobs,
//   }));

//   const yearOptions = Array.from(
//     { length: 7 },
//     (_, index) => new Date().getFullYear() - index,
//   );

//   return (
//     <Box
//       sx={{
//         p: { xs: 2, md: 3 },
//         bgcolor: "#f8fafc",
//         minHeight: "100vh",
//       }}
//     >
//       {/* HEADER */}

//       <Stack
//         direction={{ xs: "column", md: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", md: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={800} color="#172554">
//             Placement Reports
//           </Typography>

//           <Typography color="text.secondary" mt={0.5}>
//             Analyze placement performance, companies and student statistics
//           </Typography>
//         </Box>

//         <Stack direction="row" spacing={1}>
//           <FormControl size="small" sx={{ minWidth: 120 }}>
//             <Select
//               value={year}
//               onChange={(e) => setYear(Number(e.target.value))}
//               sx={{ bgcolor: "#fff", borderRadius: 2 }}
//             >
//               {yearOptions.map((y) => (
//                 <MenuItem key={y} value={y}>
//                   {y}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>

//           <Button
//             variant="contained"
//             startIcon={<Refresh />}
//             onClick={fetchReports}
//             sx={{
//               bgcolor: "#2563eb",
//               borderRadius: 2,
//               textTransform: "none",
//               px: 2,
//             }}
//           >
//             Refresh
//           </Button>
//         </Stack>
//       </Stack>

//       {error && (
//         <Alert severity="warning" sx={{ mb: 2 }}>
//           {error}
//         </Alert>
//       )}

//       {loading && (
//         <Box mb={2}>
//           <CircularProgress size={22} />
//         </Box>
//       )}

//       {/* PACKAGE STATISTICS */}

//       <Grid container spacing={2.5} mb={3}>
//         <Grid item xs={12} sm={6} md={4}>
//           <StatCard
//             title="Highest Package"
//             value={formatPackage(packageStats.highest)}
//             subtitle="Top selected student package"
//             icon={<TrendingUp />}
//             color="#16a34a"
//           />
//         </Grid>

//         <Grid item xs={12} sm={6} md={4}>
//           <StatCard
//             title="Average Package"
//             value={formatPackage(packageStats.average)}
//             subtitle="Average selected package"
//             icon={<AccountBalanceWallet />}
//             color="#2563eb"
//           />
//         </Grid>

//         <Grid item xs={12} sm={6} md={4}>
//           <StatCard
//             title="Lowest Package"
//             value={formatPackage(packageStats.lowest)}
//             subtitle="Lowest selected student package"
//             icon={<TrendingDown />}
//             color="#d97706"
//           />
//         </Grid>
//       </Grid>

//       {/* DEPARTMENT PLACEMENT CHART */}

//       <Grid container spacing={2.5} mb={3}>
//         <Grid item xs={12} lg={8}>
//           <SectionCard
//             title="Department-wise Placement"
//             subtitle={`Placed and unplaced students in ${report.currentYear}`}
//           >
//             {departmentChart.length ? (
//               <Box height={330}>
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart
//                     data={departmentChart}
//                     margin={{ top: 10, right: 15, left: 0, bottom: 40 }}
//                   >
//                     <CartesianGrid strokeDasharray="3 3" vertical={false} />
//                     <XAxis
//                       dataKey="department"
//                       angle={-20}
//                       textAnchor="end"
//                       interval={0}
//                       tick={{ fontSize: 11 }}
//                     />
//                     <YAxis allowDecimals={false} />
//                     <Tooltip />
//                     <Legend />
//                     <Bar
//                       dataKey="Placed"
//                       fill="#16a34a"
//                       radius={[5, 5, 0, 0]}
//                     />
//                     <Bar
//                       dataKey="Not Placed"
//                       fill="#f59e0b"
//                       radius={[5, 5, 0, 0]}
//                     />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </Box>
//             ) : (
//               <EmptyData />
//             )}
//           </SectionCard>
//         </Grid>

//         <Grid item xs={12} lg={4}>
//           <SectionCard
//             title="Application Status"
//             subtitle="Distribution of student applications"
//           >
//             {statusChart.length ? (
//               <>
//                 <Box height={250}>
//                   <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                       <Pie
//                         data={statusChart}
//                         dataKey="value"
//                         nameKey="name"
//                         cx="50%"
//                         cy="50%"
//                         outerRadius={85}
//                         innerRadius={48}
//                         paddingAngle={3}
//                         label
//                       >
//                         {statusChart.map((entry, index) => (
//                           <Cell key={index} fill={entry.color} />
//                         ))}
//                       </Pie>
//                       <Tooltip />
//                     </PieChart>
//                   </ResponsiveContainer>

//                   <Stack spacing={1}>
//                     {statusChart.map((item) => (
//                       <Stack
//                         key={item.name}
//                         direction="row"
//                         justifyContent="space-between"
//                       >
//                         <Stack direction="row" alignItems="center" spacing={1}>
//                           <Box
//                             width={10}
//                             height={10}
//                             borderRadius="50%"
//                             bgcolor={item.color}
//                           />
//                           <Typography fontSize={13}>{item.name}</Typography>
//                         </Stack>
//                         <Typography fontWeight={700} fontSize={13}>
//                           {item.value}
//                         </Typography>
//                       </Stack>
//                     ))}
//                   </Stack>
//                 </Box>
//               </>
//             ) : (
//               <EmptyData />
//             )}
//           </SectionCard>
//         </Grid>
//       </Grid>

//       {/* DEPARTMENT TABLE */}

//       <Box mb={3}>
//         <SectionCard
//           title="Department Placement Details"
//           subtitle="Detailed student placement statistics"
//         >
//           <DataTable
//             columns={[
//               { label: "Department", field: "department" },
//               { label: "Year", field: "year" },
//               { label: "Total Students", field: "totalStudents" },
//               {
//                 label: "Placed",
//                 render: (r) => (
//                   <Chip size="small" color="success" label={r.placedStudents} />
//                 ),
//               },
//               {
//                 label: "Not Placed",
//                 render: (r) => (
//                   <Chip size="small" color="warning" label={r.notPlaced} />
//                 ),
//               },
//               {
//                 label: "Placement %",
//                 render: (r) => (
//                   <Typography color="success.main" fontWeight={800}>
//                     {r.placementPercentage}%
//                   </Typography>
//                 ),
//               },
//               {
//                 label: "Unplaced %",
//                 render: (r) => `${r.unplacedPercentage}%`,
//               },
//             ]}
//             rows={departments}
//           />
//         </SectionCard>
//       </Box>

//       {/* YEAR COMPARISON */}

//       <Box mb={3}>
//         <SectionCard
//           title={`${report.previousYear} vs ${report.currentYear} Comparison`}
//           subtitle="Department-wise placement growth"
//         >
//           <DataTable
//             columns={[
//               { label: "Department", field: "department" },
//               { label: "Previous Placed", field: "previousPlacedStudents" },
//               { label: "Current Placed", field: "currentPlacedStudents" },
//               {
//                 label: "Difference",
//                 render: (r) => (
//                   <Typography
//                     fontWeight={700}
//                     color={
//                       r.placedDifference > 0
//                         ? "success.main"
//                         : r.placedDifference < 0
//                           ? "error.main"
//                           : "text.secondary"
//                     }
//                   >
//                     {r.placedDifference > 0 ? "+" : ""}
//                     {r.placedDifference}
//                   </Typography>
//                 ),
//               },
//               {
//                 label: "Growth",
//                 render: (r) =>
//                   r.placedGrowthPercentage === null
//                     ? "N/A"
//                     : `${r.placedGrowthPercentage}%`,
//               },
//               {
//                 label: "Percentage Point Change",
//                 render: (r) =>
//                   `${r.percentagePointChange > 0 ? "+" : ""}${r.percentagePointChange} pp`,
//               },
//               {
//                 label: "Performance",
//                 render: (r) => (
//                   <Chip
//                     size="small"
//                     label={r.status}
//                     color={
//                       r.status === "Improved"
//                         ? "success"
//                         : r.status === "Declined"
//                           ? "error"
//                           : "default"
//                     }
//                   />
//                 ),
//               },
//             ]}
//             rows={comparison}
//           />
//         </SectionCard>
//       </Box>

//       {/* COMPANY REPORT */}

//       <Box mb={3}>
//         <SectionCard
//           title="Company-wise Selected Students"
//           subtitle="Companies ranked by number of selected students"
//         >
//           <DataTable
//             columns={[
//               {
//                 label: "Company",
//                 field: "_id",
//                 render: (r) => (
//                   <Typography fontWeight={700}>{r._id}</Typography>
//                 ),
//               },
//               {
//                 label: "Selected Students",
//                 render: (r) => (
//                   <Chip color="success" size="small" label={r.selected} />
//                 ),
//               },
//               {
//                 label: "Average Package",
//                 render: (r) => formatPackage(r.avgPackage),
//               },
//             ]}
//             rows={companies}
//           />
//         </SectionCard>
//       </Box>

//       {/* COMPANY TRACKING */}

//       <Box mb={3}>
//         <SectionCard
//           title="Company Tracking"
//           subtitle={`Company participation status: ${report.previousYear} to ${report.currentYear}`}
//         >
//           <Grid container spacing={2} mb={3}>
//             {[
//               {
//                 title: "Missing Companies",
//                 count: (tracking.missingCompanies || []).length,
//                 color: "#dc2626",
//                 icon: <Cancel />,
//               },
//               {
//                 title: "New Companies",
//                 count: (tracking.newCompanies || []).length,
//                 color: "#16a34a",
//                 icon: <CheckCircle />,
//               },
//               {
//                 title: "Returned Companies",
//                 count: (tracking.returnedCompanies || []).length,
//                 color: "#2563eb",
//                 icon: <Autorenew />,
//               },
//             ].map((item) => (
//               <Grid item xs={12} md={4} key={item.title}>
//                 <Paper
//                   elevation={0}
//                   sx={{
//                     p: 2,
//                     border: "1px solid #e5eaf2",
//                     borderRadius: 2,
//                   }}
//                 >
//                   <Stack direction="row" spacing={1.5} alignItems="center">
//                     <Avatar
//                       sx={{
//                         bgcolor: `${item.color}18`,
//                         color: item.color,
//                       }}
//                     >
//                       {item.icon}
//                     </Avatar>
//                     <Box>
//                       <Typography fontSize={13} color="text.secondary">
//                         {item.title}
//                       </Typography>
//                       <Typography variant="h5" fontWeight={800}>
//                         {item.count}
//                       </Typography>
//                     </Box>
//                   </Stack>
//                 </Paper>
//               </Grid>
//             ))}
//           </Grid>

//           <Divider sx={{ mb: 2 }} />

//           <Typography fontWeight={700} mb={1.5}>
//             Missing Companies
//           </Typography>

//           <DataTable
//             columns={[
//               { label: "Company", field: "companyName" },
//               { label: "Previous Year", field: "previousYear" },
//               { label: "Current Year", field: "currentYear" },
//               { label: "Previous Jobs", field: "previousJobs" },
//               {
//                 label: "Status",
//                 render: () => (
//                   <Chip size="small" label="Missing" color="error" />
//                 ),
//               },
//             ]}
//             rows={tracking.missingCompanies || []}
//           />

//           <Divider sx={{ my: 3 }} />

//           <Typography fontWeight={700} mb={1.5}>
//             New Companies
//           </Typography>

//           <DataTable
//             columns={[
//               { label: "Company", field: "companyName" },
//               { label: "Year", field: "year" },
//               {
//                 label: "Status",
//                 render: () => <Chip size="small" label="New" color="success" />,
//               },
//             ]}
//             rows={tracking.newCompanies || []}
//           />

//           <Divider sx={{ my: 3 }} />

//           <Typography fontWeight={700} mb={1.5}>
//             Returned Companies
//           </Typography>

//           <DataTable
//             columns={[
//               { label: "Company", field: "companyName" },
//               { label: "Year", field: "year" },
//               {
//                 label: "Status",
//                 render: () => (
//                   <Chip size="small" label="Returned" color="info" />
//                 ),
//               },
//             ]}
//             rows={tracking.returnedCompanies || []}
//           />
//         </SectionCard>
//       </Box>

//       {/* COMPANY JOB HISTORY */}

//       <Box mb={3}>
//         <SectionCard
//           title="Company Job Posting History"
//           subtitle="Year-wise job posting activity"
//         >
//           {companyHistory.length ? (
//             <Box height={330}>
//               <ResponsiveContainer width="100%" height="100%">
//                 <LineChart data={companyHistory}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="year" />
//                   <YAxis allowDecimals={false} />
//                   <Tooltip />
//                   <Legend />
//                   <Line
//                     type="monotone"
//                     dataKey="jobs"
//                     stroke="#2563eb"
//                     strokeWidth={3}
//                     dot={{ r: 5 }}
//                     activeDot={{ r: 7 }}
//                   />
//                 </LineChart>
//               </ResponsiveContainer>
//             </Box>
//           ) : (
//             <EmptyData />
//           )}

//           <Divider sx={{ my: 2 }} />

//           <DataTable
//             columns={[
//               { label: "Company", field: "company" },
//               { label: "Year", field: "year" },
//               { label: "Total Jobs", field: "jobs" },
//             ]}
//             rows={companyHistory}
//           />
//         </SectionCard>
//       </Box>

//       {/* FOOTER */}

//       <Typography
//         textAlign="center"
//         color="text.secondary"
//         fontSize={12}
//         py={2}
//       >
//         Placement Management System · Reports Dashboard · {report.currentYear}
//       </Typography>
//     </Box>
//   );
// };

// export default Reports;
import React, { useEffect, useState, useCallback, useMemo } from "react";
import API from "../../api/api.js";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  FormControl,
  Grid,
  MenuItem,
  Select,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import {
  Assessment,
  BarChart as BarChartIcon,
  Business,
  CheckCircle,
  Email,
  Groups,
  NotificationsActive,
  PieChart as PieChartIcon,
  Percent,
  Refresh,
  Star,
  TrendingDown,
  TrendingUp,
  Warning,
  Work,
  ArrowUpward,
  ArrowDownward,
  DonutLarge,
} from "@mui/icons-material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LabelList,
} from "recharts";

/* ---------------------------------- helpers --------------------------------- */

const BORDER = "#e3e9f4";

const formatPackage = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value)))
    return "0 LPA";
  return `${Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })} LPA`;
};

const toNum = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);
const round2 = (v) => Math.round(v * 100) / 100;

const statusColors = {
  Applied: "#2563eb",
  Shortlisted: "#f59e0b",
  Selected: "#16a34a",
  Rejected: "#dc2626",
  Pending: "#9333ea",
  "Under Review": "#9333ea",
};

/* ------------------------------ small components ---------------------------- */

const PanelCard = ({ title, icon, iconColor = "#2563eb", action, children, sx }) => (
  <Card
    elevation={0}
    sx={{
      border: `1px solid ${BORDER}`,
      borderRadius: 3,
      height: "100%",
      overflow: "hidden",
      bgcolor: "#fff",
      ...sx,
    }}
  >
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{ px: 2.5, pt: 2, pb: 1.5 }}
    >
      <Stack direction="row" spacing={1.2} alignItems="center">
        <Box sx={{ color: iconColor, display: "flex" }}>{icon}</Box>
        <Typography fontWeight={800} fontSize={17} color="#0f172a">
          {title}
        </Typography>
      </Stack>
      {action}
    </Stack>
    {children}
  </Card>
);

const TopStatCard = ({ title, subtitle, value, icon, color, bg, border, badge }) => (
  <Card
    elevation={0}
    sx={{
      height: "100%",
      borderRadius: 3,
      bgcolor: bg,
      border: `1px solid ${border}`,
      p: 2.5,
      transition: "0.25s",
      "&:hover": {
        transform: "translateY(-3px)",
        boxShadow: "0 8px 22px rgba(15,23,42,0.08)",
      },
    }}
  >
    <Stack direction="row" spacing={2} alignItems="center">
      <Avatar
        sx={{
          width: 62,
          height: 62,
          bgcolor: `${color}26`,
          color,
        }}
      >
        {icon}
      </Avatar>
      <Box>
        <Typography fontWeight={700} fontSize={15} color={color} lineHeight={1.25}>
          {title}
        </Typography>
        {subtitle && (
          <Typography fontWeight={700} fontSize={14} color={color}>
            {subtitle}
          </Typography>
        )}
        <Stack direction="row" alignItems="center" spacing={1.2} mt={0.3}>
          <Typography variant="h4" fontWeight={800} color={color}>
            {value}
          </Typography>
          {badge}
        </Stack>
      </Box>
    </Stack>
  </Card>
);

const headCellSx = {
  fontWeight: 800,
  color: "#0f172a",
  bgcolor: "#f1f5f9",
  whiteSpace: "nowrap",
  borderBottom: `1px solid ${BORDER}`,
  py: 1.4,
};

const EmptyData = ({ message = "No report data available" }) => (
  <Box textAlign="center" py={5}>
    <Assessment sx={{ fontSize: 42, color: "#94a3b8" }} />
    <Typography color="text.secondary" mt={1}>
      {message}
    </Typography>
  </Box>
);

const PillChip = ({ label, color, icon }) => {
  const palette = {
    success: { bg: "#dcfce7", fg: "#15803d" },
    error: { bg: "#fee2e2", fg: "#b91c1c" },
    info: { bg: "#dbeafe", fg: "#1d4ed8" },
    default: { bg: "#e2e8f0", fg: "#475569" },
  }[color || "default"];

  return (
    <Chip
      size="small"
      icon={icon}
      label={label}
      sx={{
        bgcolor: palette.bg,
        color: palette.fg,
        fontWeight: 700,
        borderRadius: 1.5,
        "& .MuiChip-icon": { color: palette.fg, fontSize: 16 },
      }}
    />
  );
};

/* ---------------------------------- page ------------------------------------ */

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [pieDepartment, setPieDepartment] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState({ open: false, severity: "success", message: "" });

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/dashboard/reports", { params: { year } });
      const data = response.data;

      if (!data.success) {
        throw new Error(data.message || "Unable to load reports");
      }

      setReport(data);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Failed to load report data",
      );
    } finally {
      setLoading(false);
    }
  }, [year]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  /* ------------------------------ derived data ------------------------------ */

  const departments = useMemo(() => report?.departmentReport || [], [report]);
  const comparison = useMemo(() => report?.yearComparison || [], [report]);
  const statuses = useMemo(() => report?.byStatus || [], [report]);
  const tracking = useMemo(() => report?.companyTracking || {}, [report]);
  const packageStats = report?.packageStats || {};

  const currentYear = report?.currentYear;
  const previousYear = report?.previousYear;

  const deptLookup = useMemo(() => {
    const map = {};
    departments.forEach((d) => {
      map[`${d.department}__${d.year}`] = d;
    });
    return map;
  }, [departments]);

  const currentDepartments = useMemo(
    () => departments.filter((d) => Number(d.year) === Number(currentYear)),
    [departments, currentYear],
  );

  const totals = useMemo(() => {
    const sum = (list) =>
      list.reduce(
        (acc, d) => ({
          total: acc.total + toNum(d.totalStudents),
          placed: acc.placed + toNum(d.placedStudents),
        }),
        { total: 0, placed: 0 },
      );

    const cur = sum(currentDepartments);
    const prev = sum(
      departments.filter((d) => Number(d.year) === Number(previousYear)),
    );

    const curPct = cur.total ? round2((cur.placed / cur.total) * 100) : 0;
    const prevPct = prev.total ? round2((prev.placed / prev.total) * 100) : 0;

    return {
      total: cur.total,
      placed: cur.placed,
      percentage: curPct,
      change: round2(curPct - prevPct),
      hasPrevious: prev.total > 0,
    };
  }, [currentDepartments, departments, previousYear]);

  // default department for the donut chart
  useEffect(() => {
    if (!pieDepartment && currentDepartments.length) {
      setPieDepartment(currentDepartments[0].department);
    }
  }, [currentDepartments, pieDepartment]);

  const pieDept =
    currentDepartments.find((d) => d.department === pieDepartment) ||
    currentDepartments[0];

  const pieData = pieDept
    ? [
        { name: "Placed", value: toNum(pieDept.placedStudents), color: "#16a085" },
        { name: "Not Placed", value: toNum(pieDept.notPlaced), color: "#f97316" },
      ]
    : [];

  const pieTotal = pieData.reduce((a, b) => a + b.value, 0);

  const comparisonRows = useMemo(
    () =>
      comparison.map((row) => {
        const cur = deptLookup[`${row.department}__${currentYear}`] || {};
        const prev = deptLookup[`${row.department}__${previousYear}`] || {};
        return {
          ...row,
          prevTotal: toNum(prev.totalStudents),
          curTotal: toNum(cur.totalStudents),
          prevPct: prev.placementPercentage ?? 0,
          curPct: cur.placementPercentage ?? 0,
        };
      }),
    [comparison, deptLookup, currentYear, previousYear],
  );

  const trendChart = comparisonRows.map((r) => ({
    department: r.department,
    [previousYear]: toNum(r.prevPct),
    [currentYear]: toNum(r.curPct),
  }));

  const statusTotal = statuses.reduce((a, b) => a + toNum(b.count), 0);
  const statusChart = statuses.map((item) => ({
    name: item._id || "Other",
    value: toNum(item.count),
    color: statusColors[item._id] || "#64748b",
    percent: statusTotal ? Math.round((toNum(item.count) / statusTotal) * 100) : 0,
  }));

  const trackingRows = useMemo(
    () => [
      ...(tracking.missingCompanies || []).map((c) => ({
        company: c.companyName,
        previous: c.previousYear ?? previousYear,
        current: null,
        status: "Missing",
      })),
      ...(tracking.returnedCompanies || []).map((c) => ({
        company: c.companyName,
        previous: c.previousYear ?? previousYear,
        current: c.year ?? currentYear,
        status: "Returned",
      })),
      ...(tracking.newCompanies || []).map((c) => ({
        company: c.companyName,
        previous: null,
        current: c.year ?? currentYear,
        status: "New",
      })),
    ],
    [tracking, previousYear, currentYear],
  );

  const missingCompanies = tracking.missingCompanies || [];

  const yearOptions = Array.from(
    { length: 7 },
    (_, index) => new Date().getFullYear() - index,
  );

  /* -------------------------------- actions --------------------------------- */

  const handleSendAlert = async () => {
    try {
      setSending(true);
      // NOTE: adjust this endpoint to match your backend route
      const res = await API.post("/dashboard/send-company-alert", {
        year: currentYear,
        companies: missingCompanies.map((c) => c.companyName),
      });
      setToast({
        open: true,
        severity: "success",
        message: res.data?.message || "Company alert email sent successfully",
      });
    } catch (err) {
      setToast({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message || err.message || "Failed to send alert email",
      });
    } finally {
      setSending(false);
    }
  };

  /* ------------------------------ early returns ----------------------------- */

  if (loading && !report) {
    return (
      <Box minHeight="70vh" display="flex" justifyContent="center" alignItems="center">
        <CircularProgress />
      </Box>
    );
  }

  if (error && !report) {
    return (
      <Box p={3}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" onClick={fetchReports}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  if (!report) return null;

  /* --------------------------------- render --------------------------------- */

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, bgcolor: "#f4f7fc", minHeight: "100vh" }}>
      {/* HEADER */}
      <Stack
        direction={{ xs: "column", md: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", md: "center" }}
        spacing={2}
        mb={3}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <BarChartIcon sx={{ fontSize: 40, color: "#2563eb" }} />
          <Box>
            <Typography variant="h4" fontWeight={800} color="#0f172a">
              Placement Reports
            </Typography>
            <Typography color="text.secondary" fontSize={14}>
              Analyze placement performance, companies and student statistics
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1.5}>
          <FormControl size="small" sx={{ minWidth: 110 }}>
            <Select
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              sx={{ bgcolor: "#fff", borderRadius: 2, fontWeight: 600 }}
            >
              {yearOptions.map((y) => (
                <MenuItem key={y} value={y}>
                  {y}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={fetchReports}
            sx={{ borderRadius: 2, textTransform: "none", bgcolor: "#fff" }}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={sending ? <CircularProgress size={16} color="inherit" /> : <Email />}
            onClick={handleSendAlert}
            disabled={sending}
            sx={{
              bgcolor: "#0b63f6",
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 700,
              px: 2.5,
              boxShadow: "0 6px 16px rgba(11,99,246,0.3)",
              "&:hover": { bgcolor: "#0a54d1" },
            }}
          >
            Send Company Alert Email
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading && (
        <Box mb={2}>
          <CircularProgress size={22} />
        </Box>
      )}

      {/* TOP STAT CARDS */}
      <Grid container spacing={2.5} mb={3}>
        <Grid item xs={12} sm={6} lg={3}>
          <TopStatCard
            title="Total Students"
            subtitle={`(${currentYear})`}
            value={totals.total.toLocaleString("en-IN")}
            icon={<Groups sx={{ fontSize: 32 }} />}
            color="#2563eb"
            bg="#eef4ff"
            border="#cfe0ff"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <TopStatCard
            title="Placed Students"
            subtitle={`(${currentYear})`}
            value={totals.placed.toLocaleString("en-IN")}
            icon={<CheckCircle sx={{ fontSize: 32 }} />}
            color="#0f766e"
            bg="#e8faf5"
            border="#bdeedd"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <TopStatCard
            title="Placement %"
            subtitle={`(${currentYear})`}
            value={`${totals.percentage}%`}
            icon={<Percent sx={{ fontSize: 32 }} />}
            color="#6d28d9"
            bg="#f3eeff"
            border="#ddd0ff"
            badge={
              totals.hasPrevious && (
                <Chip
                  size="small"
                  icon={
                    totals.change >= 0 ? (
                      <ArrowUpward sx={{ fontSize: "14px !important" }} />
                    ) : (
                      <ArrowDownward sx={{ fontSize: "14px !important" }} />
                    )
                  }
                  label={`${totals.change > 0 ? "+" : ""}${totals.change}%`}
                  sx={{
                    bgcolor: totals.change >= 0 ? "#dcfce7" : "#fee2e2",
                    color: totals.change >= 0 ? "#15803d" : "#b91c1c",
                    fontWeight: 700,
                    "& .MuiChip-icon": { color: "inherit" },
                  }}
                />
              )
            }
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <TopStatCard
            title="Highest Package"
            subtitle={`(${currentYear})`}
            value={formatPackage(packageStats.highest)}
            icon={<Business sx={{ fontSize: 32 }} />}
            color="#c2410c"
            bg="#fff6e8"
            border="#fde0b5"
          />
        </Grid>
      </Grid>

      {/* COMPARISON TABLE + TREND CHART */}
      <Grid container spacing={2.5} mb={3}>
        <Grid item xs={12} lg={6}>
          <PanelCard title="Department-wise Year Comparison" icon={<BarChartIcon />}>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell sx={headCellSx}>Department</TableCell>
                    <TableCell sx={headCellSx} align="center">
                      {previousYear}
                    </TableCell>
                    <TableCell sx={headCellSx} align="center">
                      {currentYear}
                    </TableCell>
                    <TableCell sx={headCellSx} align="center">
                      Change
                    </TableCell>
                    <TableCell sx={headCellSx} align="center">
                      Status
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {comparisonRows.length ? (
                    comparisonRows.map((r) => {
                      const diff = toNum(r.placedDifference);
                      const color =
                        diff > 0 ? "#16a34a" : diff < 0 ? "#dc2626" : "#64748b";
                      return (
                        <TableRow key={r.department} hover>
                          <TableCell sx={{ fontWeight: 800 }}>{r.department}</TableCell>
                          <TableCell align="center">
                            <Typography fontSize={13}>
                              {r.previousPlacedStudents} / {r.prevTotal}
                            </Typography>
                            <Typography fontSize={13} fontWeight={700}>
                              ({r.prevPct}%)
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography fontSize={13}>
                              {r.currentPlacedStudents} / {r.curTotal}
                            </Typography>
                            <Typography fontSize={13} fontWeight={700}>
                              ({r.curPct}%)
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Typography fontSize={13} fontWeight={700} color={color}>
                              {diff > 0 ? "+" : ""}
                              {diff}
                            </Typography>
                            <Typography fontSize={13} fontWeight={700} color={color}>
                              {r.placedGrowthPercentage === null ||
                              r.placedGrowthPercentage === undefined
                                ? "(N/A)"
                                : `(${r.placedGrowthPercentage > 0 ? "+" : ""}${r.placedGrowthPercentage}%)`}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <PillChip
                              label={r.status}
                              color={
                                r.status === "Improved"
                                  ? "success"
                                  : r.status === "Declined"
                                    ? "error"
                                    : "default"
                              }
                              icon={
                                r.status === "Improved" ? (
                                  <TrendingUp />
                                ) : r.status === "Declined" ? (
                                  <TrendingDown />
                                ) : undefined
                              }
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={5}>
                        <EmptyData message="No comparison data" />
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </PanelCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <PanelCard title="Placement Trend by Department" icon={<BarChartIcon />}>
            <Box sx={{ px: 1.5, pb: 2 }} height={340}>
              {trendChart.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={trendChart}
                    margin={{ top: 25, right: 15, left: 0, bottom: 10 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v) => `${v}%`} />
                    <Legend verticalAlign="top" align="right" iconType="square" />
                    <Bar dataKey={String(previousYear)} fill="#2f80ed" radius={[3, 3, 0, 0]}>
                      <LabelList
                        dataKey={String(previousYear)}
                        position="top"
                        formatter={(v) => `${v}%`}
                        style={{ fontSize: 11 }}
                      />
                    </Bar>
                    <Bar dataKey={String(currentYear)} fill="#8e44dd" radius={[3, 3, 0, 0]}>
                      <LabelList
                        dataKey={String(currentYear)}
                        position="top"
                        formatter={(v) => `${v}%`}
                        style={{ fontSize: 11 }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <EmptyData />
              )}
            </Box>
          </PanelCard>
        </Grid>
      </Grid>

      {/* DONUT + COMPANY TRACKING + ADMIN ALERT */}
      <Grid container spacing={2.5} mb={3}>
        <Grid item xs={12} md={6} lg={4}>
          <PanelCard
            title={`${pieDept?.department || "Department"} Placement Distribution (${currentYear})`}
            icon={<PieChartIcon />}
            action={
              currentDepartments.length > 1 && (
                <Select
                  size="small"
                  value={pieDept?.department || ""}
                  onChange={(e) => setPieDepartment(e.target.value)}
                  sx={{ fontSize: 13, minWidth: 90 }}
                >
                  {currentDepartments.map((d) => (
                    <MenuItem key={d.department} value={d.department}>
                      {d.department}
                    </MenuItem>
                  ))}
                </Select>
              )
            }
          >
            {pieTotal ? (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-around"
                sx={{ px: 2, pb: 2 }}
              >
                <Box position="relative" width={170} height={170}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={52}
                        outerRadius={80}
                        startAngle={90}
                        endAngle={-270}
                        stroke="none"
                      >
                        {pieData.map((e) => (
                          <Cell key={e.name} fill={e.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <Box
                    sx={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      pointerEvents: "none",
                    }}
                  >
                    <Typography variant="h4" fontWeight={800} lineHeight={1}>
                      {pieData[0].value}
                    </Typography>
                    <Typography fontSize={13}>Placed</Typography>
                  </Box>
                </Box>

                <Stack spacing={1.5}>
                  {pieData.map((e) => (
                    <Stack key={e.name} direction="row" spacing={1} alignItems="flex-start">
                      <Box
                        mt={0.6}
                        width={11}
                        height={11}
                        borderRadius="50%"
                        bgcolor={e.color}
                      />
                      <Box>
                        <Typography fontSize={14}>{e.name}</Typography>
                        <Typography fontSize={14} fontWeight={700}>
                          ({Math.round((e.value / pieTotal) * 100)}%)
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            ) : (
              <EmptyData />
            )}
          </PanelCard>
        </Grid>

        <Grid item xs={12} md={6} lg={5}>
          <PanelCard title="Company Tracking" icon={<Business />}>
            <TableContainer sx={{ maxHeight: 260 }}>
              <Table size="small" stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell sx={headCellSx}>Company</TableCell>
                    <TableCell sx={headCellSx}>Previous Year</TableCell>
                    <TableCell sx={headCellSx}>Current Year</TableCell>
                    <TableCell sx={headCellSx}>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {trackingRows.length ? (
                    trackingRows.map((r, i) => (
                      <TableRow key={`${r.company}-${i}`} hover>
                        <TableCell sx={{ fontWeight: 800 }}>{r.company}</TableCell>
                        <TableCell>{r.previous ?? "—"}</TableCell>
                        <TableCell>{r.current ?? "—"}</TableCell>
                        <TableCell>
                          {r.status === "Missing" && (
                            <PillChip label="Missing" color="error" icon={<Warning />} />
                          )}
                          {r.status === "Returned" && (
                            <PillChip label="Returned" color="success" icon={<CheckCircle />} />
                          )}
                          {r.status === "New" && (
                            <PillChip label="New" color="info" icon={<Star />} />
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={4}>
                        <Typography textAlign="center" color="text.secondary" py={3}>
                          No company tracking data
                        </Typography>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </PanelCard>
        </Grid>

        <Grid item xs={12} lg={3}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 3,
              p: 2.5,
              bgcolor: "#fff7e6",
              border: "1px solid #fde2a8",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Stack direction="row" spacing={1.2} alignItems="center" mb={1.5}>
              <NotificationsActive sx={{ color: "#f59e0b", fontSize: 30 }} />
              <Typography variant="h6" fontWeight={800} color="#c2410c">
                Admin Alert
              </Typography>
            </Stack>

            <Box flexGrow={1}>
              {missingCompanies.length ? (
                missingCompanies.slice(0, 3).map((c) => (
                  <Typography key={c.companyName} fontSize={14} mb={0.8}>
                    <b>{c.companyName}</b> visited in {c.previousYear ?? previousYear} but
                    has not visited in {currentYear}.
                  </Typography>
                ))
              ) : (
                <Typography fontSize={14} color="text.secondary">
                  All companies from {previousYear} have visited in {currentYear}. No
                  alerts right now.
                </Typography>
              )}
              {missingCompanies.length > 3 && (
                <Typography fontSize={13} color="text.secondary">
                  +{missingCompanies.length - 3} more missing companies
                </Typography>
              )}
            </Box>

            <Button
              fullWidth
              variant="contained"
              disabled={sending || !missingCompanies.length}
              onClick={handleSendAlert}
              sx={{
                mt: 2,
                bgcolor: "#fbb12b",
                color: "#3b2300",
                fontWeight: 800,
                textTransform: "none",
                borderRadius: 1.5,
                boxShadow: "none",
                "&:hover": { bgcolor: "#f59e0b", boxShadow: "none" },
              }}
            >
              Send Email Alert
            </Button>
          </Card>
        </Grid>
      </Grid>

      {/* PACKAGE STATS + APPLICATION STATUS */}
      <Grid container spacing={2.5} mb={2}>
        <Grid item xs={12} lg={6}>
          <PanelCard
            title="Package Statistics (Selected Students)"
            icon={<Work />}
          >
            <Grid container sx={{ borderTop: `1px solid ${BORDER}` }}>
              {[
                { label: "Highest Package", value: packageStats.highest, color: "#1d4ed8" },
                { label: "Average Package", value: packageStats.average, color: "#0f766e" },
                { label: "Lowest Package", value: packageStats.lowest, color: "#6d28d9" },
              ].map((item, i) => (
                <Grid
                  item
                  xs={12}
                  sm={4}
                  key={item.label}
                  sx={{
                    textAlign: "center",
                    py: 3,
                    borderLeft: { sm: i ? `1px solid ${BORDER}` : "none" },
                  }}
                >
                  <Typography fontSize={15} color="#0f172a">
                    {item.label}
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color={item.color} mt={0.5}>
                    {formatPackage(item.value)}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </PanelCard>
        </Grid>

        <Grid item xs={12} lg={6}>
          <PanelCard
            title="Application Status Overview"
            icon={<DonutLarge />}
          >
            {statusChart.length ? (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems="center"
                justifyContent="space-around"
                sx={{ px: 2, pb: 2 }}
                spacing={2}
              >
                <Box width={150} height={150}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={statusChart}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={70}
                        stroke="#fff"
                        strokeWidth={2}
                      >
                        {statusChart.map((e) => (
                          <Cell key={e.name} fill={e.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>

                <Stack spacing={1.2}>
                  {statusChart.map((e) => (
                    <Stack key={e.name} direction="row" spacing={1.2} alignItems="center">
                      <Box width={11} height={11} borderRadius="50%" bgcolor={e.color} />
                      <Typography fontSize={14}>
                        {e.name} – {e.value} ({e.percent}%)
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Stack>
            ) : (
              <EmptyData />
            )}
          </PanelCard>
        </Grid>
      </Grid>

      <Typography textAlign="center" color="text.secondary" fontSize={12} py={2}>
        Placement Management System · Reports Dashboard · {currentYear}
      </Typography>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast((t) => ({ ...t, open: false }))}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Reports;
