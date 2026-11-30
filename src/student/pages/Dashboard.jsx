// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   Chip,
//   Avatar,
// } from "@mui/material";

// import {
//   BusinessCenter,
//   Assignment,
//   Event,
//   EmojiEvents,
//   ArrowForward,
//   CalendarMonth,
//   LocationOn,
// } from "@mui/icons-material";

// import { useNavigate } from "react-router-dom";

// import upcomingCompanies from '../../../public/CompanyData/upcommingCompany.js'


// // =====================================
// // Dashboard Statistics
// // =====================================

// const stats = [
//   {
//     title: "Upcoming Drives",
//     value: upcomingCompanies.length,
//     icon: <BusinessCenter />,
//     color: "#2563eb",
//     path: "/student/jobs",
//   },
//   {
//     title: "Applications",
//     value: "05",
//     icon: <Assignment />,
//     color: "#7c3aed",
//     path: "/student/applications",
//   },
//   {
//     title: "Interviews",
//     value: "02",
//     icon: <Event />,
//     color: "#ea580c",
//     path: "/student/interviews",
//   },
//   {
//     title: "Results",
//     value: "01",
//     icon: <EmojiEvents />,
//     color: "#059669",
//     path: "/student/results",
//   },
// ];


// // =====================================
// // Recent Applications
// // =====================================

// const applications = [
//   {
//     id: 1,
//     company: "TCS",
//     role: "Software Developer",
//     status: "Shortlisted",
//     date: "20 Sep 2026",
//   },
//   {
//     id: 2,
//     company: "Infosys",
//     role: "System Engineer",
//     status: "In Review",
//     date: "18 Sep 2026",
//   },
//   {
//     id: 3,
//     company: "Wipro",
//     role: "Graduate Engineer",
//     status: "Applied",
//     date: "15 Sep 2026",
//   },
// ];


// // =====================================
// // Status Color
// // =====================================

// const getStatusColor = (status) => {
//   if (status === "Shortlisted") {
//     return "success";
//   }

//   if (status === "In Review") {
//     return "warning";
//   }

//   if (status === "Rejected") {
//     return "error";
//   }

//   return "default";
// };


// // =====================================
// // Dashboard
// // =====================================

// function Dashboard() {
//   const navigate = useNavigate();

//   // Only first 4 companies will be shown
//   const dashboardCompanies = upcomingCompanies.slice(0, 4);

//   return (
//     <Box>

//       {/* =====================================
//           Welcome Section
//       ===================================== */}

//       <Box mb={4}>
//         <Typography
//           variant="h4"
//           fontWeight="bold"
//           color="#111827"
//         >
//           Welcome back, Sourav! 👋
//         </Typography>

//         <Typography
//           color="text.secondary"
//           mt={0.5}
//         >
//           Here is what's happening with your placement journey.
//         </Typography>
//       </Box>


//       {/* =====================================
//           Statistics Cards
//       ===================================== */}

//       <Grid container spacing={3} mb={4}>

//         {stats.map((item) => (
//           <Grid
//             item
//             xs={12}
//             sm={6}
//             md={3}
//             key={item.title}
//           >
//             <Card
//               onClick={() => navigate(item.path)}
//               sx={{
//                 borderRadius: 3,
//                 cursor: "pointer",
//                 boxShadow:
//                   "0 2px 12px rgba(0,0,0,0.06)",

//                 transition: "0.2s",

//                 "&:hover": {
//                   transform: "translateY(-3px)",
//                   boxShadow:
//                     "0 6px 20px rgba(0,0,0,0.10)",
//                 },
//               }}
//             >
//               <CardContent>

//                 <Box
//                   display="flex"
//                   justifyContent="space-between"
//                   alignItems="center"
//                 >

//                   <Avatar
//                     sx={{
//                       bgcolor: `${item.color}15`,
//                       color: item.color,
//                     }}
//                   >
//                     {item.icon}
//                   </Avatar>

//                   <Typography
//                     variant="h4"
//                     fontWeight="bold"
//                   >
//                     {item.value}
//                   </Typography>

//                 </Box>

//                 <Typography
//                   color="text.secondary"
//                   mt={2}
//                 >
//                   {item.title}
//                 </Typography>

//               </CardContent>
//             </Card>
//           </Grid>
//         ))}

//       </Grid>


//       {/* =====================================
//           Main Dashboard Content
//       ===================================== */}

//       <Grid container spacing={3}>


//         {/* =================================
//             Upcoming Companies
//         ================================= */}

//         <Grid item xs={12} md={8}>

//           <Card
//             sx={{
//               borderRadius: 3,
//               height: "100%",
//               boxShadow:
//                 "0 2px 12px rgba(0,0,0,0.05)",
//             }}
//           >

//             <CardContent>

//               {/* Heading */}

//               <Box
//                 display="flex"
//                 justifyContent="space-between"
//                 alignItems="center"
//                 mb={3}
//               >

//                 <Box>

//                   <Typography
//                     variant="h6"
//                     fontWeight="bold"
//                   >
//                     Upcoming Placement Drives
//                   </Typography>

//                   <Typography
//                     variant="body2"
//                     color="text.secondary"
//                   >
//                     Companies visiting your campus
//                   </Typography>

//                 </Box>

//                 <Button
//                   endIcon={<ArrowForward />}
//                   onClick={() =>
//                     navigate("/student/jobs")
//                   }
//                 >
//                   View All
//                 </Button>

//               </Box>


//               {/* =================================
//                   Company List

//                   Only 4 companies shown
//               ================================= */}

//               <Grid container spacing={2}>

//                 {dashboardCompanies.map((company) => (

//                   <Grid
//                     item
//                     xs={12}
//                     sm={6}
//                     key={company.id}
//                   >

//                     <Card
//                       variant="outlined"
//                       sx={{
//                         borderRadius: 2,
//                         height: "100%",

//                         "&:hover": {
//                           borderColor: "#2563eb",
//                           boxShadow:
//                             "0 4px 12px rgba(37,99,235,0.10)",
//                         },
//                       }}
//                     >

//                       <CardContent>

//                         {/* Company Header */}

//                         <Box
//                           display="flex"
//                           alignItems="center"
//                           gap={1.5}
//                           mb={2}
//                         >

//                           <Avatar
//                             sx={{
//                               width: 45,
//                               height: 45,
//                               bgcolor: "#eff6ff",
//                               color: "#2563eb",
//                               fontWeight: "bold",
//                             }}
//                           >
//                             {company.logo}
//                           </Avatar>

//                           <Box>

//                             <Typography
//                               fontWeight="bold"
//                             >
//                               {company.company}
//                             </Typography>

//                             <Typography
//                               variant="body2"
//                               color="text.secondary"
//                             >
//                               {company.role}
//                             </Typography>

//                           </Box>

//                         </Box>


//                         {/* Package */}

//                         <Typography
//                           color="success.main"
//                           fontWeight="bold"
//                           mb={1.5}
//                         >
//                           💰 {company.package}
//                         </Typography>


//                         {/* Location */}

//                         <Box
//                           display="flex"
//                           alignItems="center"
//                           gap={0.5}
//                           mb={1}
//                         >

//                           <LocationOn
//                             sx={{
//                               fontSize: 18,
//                               color: "#6b7280",
//                             }}
//                           />

//                           <Typography
//                             variant="body2"
//                             color="text.secondary"
//                           >
//                             {company.location}
//                           </Typography>

//                         </Box>


//                         {/* Drive Date */}

//                         <Box
//                           display="flex"
//                           alignItems="center"
//                           gap={0.5}
//                           mb={2}
//                         >

//                           <CalendarMonth
//                             sx={{
//                               fontSize: 18,
//                               color: "#6b7280",
//                             }}
//                           />

//                           <Typography
//                             variant="body2"
//                             color="text.secondary"
//                           >
//                             {company.driveDate}
//                           </Typography>

//                         </Box>


//                         {/* Status + Details */}

//                         <Box
//                           display="flex"
//                           justifyContent="space-between"
//                           alignItems="center"
//                         >

//                           <Chip
//                             label={company.status}
//                             color="success"
//                             size="small"
//                           />

//                           <Button
//                             size="small"
//                             variant="outlined"
//                             onClick={() =>
//                               navigate(
//                                 `/student/jobs/${company.id}`
//                               )
//                             }
//                           >
//                             View Details
//                           </Button>

//                         </Box>

//                       </CardContent>

//                     </Card>

//                   </Grid>

//                 ))}

//               </Grid>

//             </CardContent>

//           </Card>

//         </Grid>


//         {/* =================================
//             Recent Applications
//         ================================= */}

//         <Grid item xs={12} md={4}>

//           <Card
//             sx={{
//               borderRadius: 3,
//               height: "100%",
//               boxShadow:
//                 "0 2px 12px rgba(0,0,0,0.05)",
//             }}
//           >

//             <CardContent>

//               <Box
//                 display="flex"
//                 justifyContent="space-between"
//                 alignItems="center"
//                 mb={2}
//               >

//                 <Box>

//                   <Typography
//                     variant="h6"
//                     fontWeight="bold"
//                   >
//                     Recent Applications
//                   </Typography>

//                   <Typography
//                     variant="body2"
//                     color="text.secondary"
//                   >
//                     Track your applications
//                   </Typography>

//                 </Box>

//                 <Button
//                   size="small"
//                   onClick={() =>
//                     navigate("/student/applications")
//                   }
//                 >
//                   View
//                 </Button>

//               </Box>


//               {/* Applications */}

//               {applications.map((application) => (

//                 <Box
//                   key={application.id}
//                   sx={{
//                     py: 2,
//                     borderBottom:
//                       "1px solid #e5e7eb",
//                   }}
//                 >

//                   <Box
//                     display="flex"
//                     justifyContent="space-between"
//                     alignItems="center"
//                     gap={1}
//                   >

//                     <Box>

//                       <Typography
//                         fontWeight="bold"
//                       >
//                         {application.company}
//                       </Typography>

//                       <Typography
//                         variant="body2"
//                         color="text.secondary"
//                       >
//                         {application.role}
//                       </Typography>

//                       <Typography
//                         variant="caption"
//                         color="text.secondary"
//                       >
//                         {application.date}
//                       </Typography>

//                     </Box>

//                     <Chip
//                       label={application.status}
//                       size="small"
//                       color={getStatusColor(
//                         application.status
//                       )}
//                     />

//                   </Box>

//                 </Box>

//               ))}

//             </CardContent>

//           </Card>

//         </Grid>

//       </Grid>


//       {/* =====================================
//           Quick Actions
//       ===================================== */}

//       <Box mt={4}>

//         <Typography
//           variant="h6"
//           fontWeight="bold"
//           mb={2}
//         >
//           Quick Actions
//         </Typography>

//         <Grid container spacing={2}>

//           <Grid item>

//             <Button
//               variant="contained"
//               onClick={() =>
//                 navigate("/student/profile")
//               }
//             >
//               Complete Profile
//             </Button>

//           </Grid>

//           <Grid item>

//             <Button
//               variant="outlined"
//               onClick={() =>
//                 navigate("/student/jobs")
//               }
//             >
//               Find Jobs
//             </Button>

//           </Grid>

//           <Grid item>

//             <Button
//               variant="outlined"
//               onClick={() =>
//                 navigate("/student/interviews")
//               }
//             >
//               View Interviews
//             </Button>

//           </Grid>

//         </Grid>

//       </Box>

//     </Box>
//   );
// }

// export default Dashboard;



import React, { useEffect, useMemo, useState } from "react";

import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Stack,
  Avatar,
  Chip,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  CircularProgress,
} from "@mui/material";

import WorkOutlinedIcon from "@mui/icons-material/WorkOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import {
  fetchStudentDashboard,
  fetchStudentJobs,
} from "../../api/api.js";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openPopup, setOpenPopup] = useState(false);
  const [currentTime, setCurrentTime] = useState(Date.now());

  // FETCH DASHBOARD DATA
  useEffect(() => {
    const loadDashboard = async () => {
  try {
    setLoading(true);
    setError("");

    const [dashboardData, jobsData] = await Promise.all([
      fetchStudentDashboard(),
      fetchStudentJobs(),
    ]);

    console.log("Dashboard API:", dashboardData);
    console.log("Jobs API:", jobsData);

    const jobList = Array.isArray(jobsData)
      ? jobsData
      : Array.isArray(jobsData?.jobs)
      ? jobsData.jobs
      : Array.isArray(jobsData?.data)
      ? jobsData.data
      : [];

    console.log("Extracted jobs:", jobList);

    setDashboard(dashboardData);
    setJobs(jobList);

  } catch (err) {
    console.error("Dashboard error:", err);

    setError(
      err.response?.data?.message ||
      err.message ||
      "Failed to load dashboard"
    );
  } finally {
    setLoading(false);
  }
};

loadDashboard();
}, []);

  // UPDATE CURRENT TIME EVERY MINUTE
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  
// FILTER ELIGIBLE JOBS
const eligibleJobs = useMemo(() => {
  return jobs
    .filter((job) => {
      return (
        job.eligible === true &&
        job.deadlinePassed !== true
      );
    })
    .sort((a, b) => {
      const dateA = a.deadline
        ? new Date(a.deadline).getTime()
        : Infinity;

      const dateB = b.deadline
        ? new Date(b.deadline).getTime()
        : Infinity;

      return dateA - dateB;
    });
}, [jobs]);


  const getHoursLeft = (deadline) =>
    (new Date(deadline).getTime() - currentTime) /
    (1000 * 60 * 60);

  // JOBS EXPIRING WITHIN 3 DAYS
  const urgentJobs = eligibleJobs.filter((job) => {
    const hoursLeft = getHoursLeft(job.deadline);
    return hoursLeft > 0 && hoursLeft <= 72;
  });

  const nearestDeadline = eligibleJobs[0];

  const nearestDeadlineHours = nearestDeadline
    ? getHoursLeft(nearestDeadline.deadline)
    : null;

  // SHOW POPUP ONCE PER JOB WHEN 24 HOURS OR LESS REMAIN
  useEffect(() => {
    if (
      !nearestDeadline ||
      nearestDeadlineHours === null ||
      nearestDeadlineHours <= 0 ||
      nearestDeadlineHours > 24
    ) {
      return;
    }

    const popupKey = `deadlinePopup_${nearestDeadline._id}`;

    if (!sessionStorage.getItem(popupKey)) {
      setOpenPopup(true);
      sessionStorage.setItem(popupKey, "true");
    }
  }, [nearestDeadline, nearestDeadlineHours]);

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // COUNTDOWN
  const getCountdown = (deadline) => {
    const hours = getHoursLeft(deadline);

    if (hours <= 0) return "Deadline expired";

    const days = Math.floor(hours / 24);
    const remainingHours = Math.floor(hours % 24);

    if (days > 0) {
      return `${days} day${days === 1 ? "" : "s"} ${remainingHours} hour${
        remainingHours === 1 ? "" : "s"
      } left`;
    }

    return `${Math.max(1, Math.ceil(hours))} hour${
      Math.ceil(hours) === 1 ? "" : "s"
    } left`;
  };

  // ALERT COLOR
  const getDeadlineSeverity = (deadline) => {
    const hours = getHoursLeft(deadline);

    if (hours <= 24) return "error";
    if (hours <= 48) return "warning";

    return "info";
  };

  // APPLICATION STATUS COUNTS
  const getStatusCount = (status) => {
    const entries = Object.entries(dashboard?.byStatus || {});

    return entries.reduce((total, [key, value]) => {
      const normalized = key.toLowerCase();

      if (status === "selected") {
        return (
          total +
          (/selected|accepted|shortlisted/.test(normalized)
            ? Number(value)
            : 0)
        );
      }

      if (status === "pending") {
        return total + (
          normalized.includes("pending") ? Number(value) : 0
        );
      }

      if (status === "rejected") {
        return total + (
          normalized.includes("rejected") ? Number(value) : 0
        );
      }

      return total;
    }, 0);
  };

  // REUSABLE STAT CARD
  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        border: "1px solid #E8EDF3",
        borderRadius: 3,
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.06)",
        },
      }}
    >
      <CardContent>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography color="text.secondary" fontSize={13}>
              {title}
            </Typography>

            <Typography variant="h4" fontWeight={700} mt={1}>
              {value ?? 0}
            </Typography>

            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          </Box>

          <Avatar
            sx={{
              bgcolor: `${color}18`,
              color,
              width: 48,
              height: 48,
            }}
          >
            {icon}
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  );

  // LOADING
  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // ERROR
  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!dashboard) return null;

  const totalApplications = Number(dashboard.applications || 0);

  // CHART DATA
  const statusData = [
    {
      name: "Selected",
      count: getStatusCount("selected"),
      color: "#16A34A",
    },
    {
      name: "Pending",
      count: getStatusCount("pending"),
      color: "#F59E0B",
    },
    {
      name: "Rejected",
      count: getStatusCount("rejected"),
      color: "#EF4444",
    },
  ];

  const chartTotal = statusData.reduce(
    (sum, item) => sum + item.count,
    0
  );

  let accumulated = 0;

  const chartStops = statusData.map((item) => {
    const start = chartTotal
      ? (accumulated / chartTotal) * 100
      : 0;

    accumulated += item.count;

    const end = chartTotal
      ? (accumulated / chartTotal) * 100
      : 0;

    return `${item.color} ${start}% ${end}%`;
  });

  const donutBackground =
    chartTotal > 0
      ? `conic-gradient(${chartStops.join(", ")})`
      : "#E5E7EB";

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        bgcolor: "#F8FAFC",
        minHeight: "100vh",
      }}
    >
      {/* PAGE HEADING */}
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} color="#172554">
          Dashboard
        </Typography>

        <Typography color="text.secondary" mt={0.5}>
          Welcome back! Here's your placement overview.
        </Typography>
      </Box>

      {/* DEADLINE ALERTS */}
      {urgentJobs.length > 0 && (
        <Stack spacing={1.2} mb={3}>
          {urgentJobs.map((job) => {
            const hoursLeft = getHoursLeft(job.deadline);
            const daysLeft = Math.ceil(hoursLeft / 24);

            return (
              <Alert
                key={job._id}
                severity={getDeadlineSeverity(job.deadline)}
                icon={<NotificationsActiveIcon />}
                sx={{
                  borderRadius: 2,
                  alignItems: "center",
                }}
              >
                <strong>
                  {daysLeft === 1
                    ? "Urgent: application deadline is within 1 day!"
                    : `Application deadline approaching: ${daysLeft} days left.`}
                </strong>{" "}
                Apply for <strong>{job.title}</strong> (
                {job.company?.name || "Company"}) by{" "}
                {formatDate(job.deadline)}.{" "}
                <strong>{getCountdown(job.deadline)}</strong>
              </Alert>
            );
          })}
        </Stack>
      )}

      {/* 24-HOUR DEADLINE POPUP */}
      <Dialog
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ color: "#DC2626", fontWeight: 700 }}>
          <NotificationsActiveIcon
            sx={{ mr: 1, verticalAlign: "middle" }}
          />
          Urgent Deadline Alert!
        </DialogTitle>

        <DialogContent>
          <Typography>
            24 hours or less remain to apply for this eligible job:
          </Typography>

          <Typography fontWeight={700} mt={2}>
            {nearestDeadline?.title}
          </Typography>

          <Typography
            color="text.secondary"
            variant="body2"
            mt={1}
          >
            Last Date:{" "}
            {nearestDeadline && formatDate(nearestDeadline.deadline)}
          </Typography>

          {nearestDeadline && (
            <Chip
              color="error"
              label={getCountdown(nearestDeadline.deadline)}
              sx={{ mt: 2 }}
            />
          )}
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenPopup(false)}>
            Close
          </Button>

          <Button
            variant="contained"
            color="error"
            href="/student/jobs"
            onClick={() => setOpenPopup(false)}
          >
            View Jobs
          </Button>
        </DialogActions>
      </Dialog>

      {/* PLACEMENT OVERVIEW */}
      <Typography variant="h6" fontWeight={700} mb={2}>
        Placement Overview
      </Typography>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Open Jobs"
            value={dashboard.openJobs}
            icon={<WorkOutlinedIcon />}
            color="#2563EB"
            subtitle="Available opportunities"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Eligible Jobs"
            value={eligibleJobs.length}
            icon={<CheckCircleOutlinedIcon />}
            color="#16A34A"
            subtitle="You can apply"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Not Yet Applied"
            value={dashboard.notAppliedEligible ?? eligibleJobs.length}
            icon={<PendingActionsIcon />}
            color="#EA580C"
            subtitle="Applications remaining"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Applications"
            value={totalApplications}
            icon={<DescriptionOutlinedIcon />}
            color="#7C3AED"
            subtitle="Applications submitted"
          />
        </Grid>
      </Grid>

      {/* APPLICATION STATUS DOUGHNUT + UPCOMING INTERVIEWS */}
      <Grid container spacing={3} mb={3}>
        {/* APPLICATION STATUS DOUGHNUT */}
        <Grid item xs={12} md={6}>
          <Card
            elevation={0}
            sx={{ borderRadius: 3, height: "100%" }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Application Status
              </Typography>

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                alignItems="center"
                justifyContent="center"
                sx={{ py: 1 }}
              >
                <Box
                  sx={{
                    width: 190,
                    height: 190,
                    borderRadius: "50%",
                    background: donutBackground,
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <Box
                    sx={{
                      width: 125,
                      height: 125,
                      borderRadius: "50%",
                      bgcolor: "white",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Typography variant="h4" fontWeight={700}>
                      {chartTotal}
                    </Typography>

                    <Typography
                      variant="caption"
                      color="text.secondary"
                    >
                      Tracked
                    </Typography>
                  </Box>
                </Box>

                <Stack spacing={2} sx={{ minWidth: 145 }}>
                  {statusData.map((item) => (
                    <Stack
                      key={item.name}
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={2}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                      >
                        <Box
                          sx={{
                            width: 11,
                            height: 11,
                            borderRadius: "50%",
                            bgcolor: item.color,
                          }}
                        />

                        <Typography variant="body2">
                          {item.name}
                        </Typography>
                      </Stack>

                      <Typography fontWeight={700}>
                        {item.count}
                      </Typography>
                    </Stack>
                  ))}

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Total applications: {totalApplications}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* UPCOMING INTERVIEWS */}
        <Grid item xs={12} md={6}>
          <Card
            elevation={0}
            sx={{ borderRadius: 3, height: "100%" }}
          >
            <CardContent>
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                mb={2}
              >
                <EventAvailableIcon color="primary" />

                <Typography variant="h6" fontWeight={700}>
                  Upcoming Interviews
                </Typography>
              </Stack>

              <Typography
                variant="h3"
                color="primary"
                fontWeight={700}
              >
                {dashboard.upcomingInterviews ?? 0}
              </Typography>

              <Typography
                color="text.secondary"
                variant="body2"
              >
                Upcoming scheduled interviews
              </Typography>

              <Button
                href="/student/interviews"
                endIcon={<ArrowForwardIcon />}
                sx={{ mt: 2 }}
              >
                View Interviews
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      
{/* ELIGIBLE JOBS */}
<Card elevation={0} sx={{ borderRadius: 3 }}>
  <CardContent>
    <Typography variant="h6" fontWeight={700} mb={2}>
      Eligible Jobs
    </Typography>

    {eligibleJobs.length > 0 ? (
      <Grid container spacing={2}>
        {eligibleJobs.map((job) => {
          const hoursLeft = getHoursLeft(job.deadline);

          return (
            <Grid item xs={12} md={6} key={job._id}>
              <Card
                variant="outlined"
                sx={{
                  height: "100%",
                  borderRadius: 3,
                  borderColor: "#E2E8F0",
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: "0 5px 18px rgba(0,0,0,0.07)",
                    transform: "translateY(-3px)",
                  },
                }}
              >
                <CardContent>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    mb={2}
                  >
                    <Box>
                      <Typography fontWeight={700} variant="h6">
                        <Chip
                          label={
                            job.applicationStatus
                              ? "Applied"
                              : "Eligible"
                          }
                          color={
                            job.applicationStatus
                              ? "info"
                              : "success"
                          }
                          size="small"
                        />
                      </Typography>
                    </Box>

                    <Chip
                      label="Eligible"
                      color="success"
                      size="small"
                    />
                  </Stack>

                  <Divider sx={{ mb: 2 }} />

                  <Stack spacing={1}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <CalendarMonthIcon
                        fontSize="small"
                        color="action"
                      />
                      <Typography variant="body2">
                        Last Date: {formatDate(job.deadline)}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} alignItems="center">
                      <NotificationsActiveIcon
                        fontSize="small"
                        color="action"
                      />
                      <Typography
                        variant="body2"
                        color={
                          hoursLeft <= 24
                            ? "error"
                            : hoursLeft <= 72
                            ? "warning.main"
                            : "text.secondary"
                        }
                        fontWeight={600}
                      >
                        {getCountdown(job.deadline)}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Button
                    fullWidth
                    variant="contained"
                    href="/student/jobs"
                    sx={{ mt: 2, borderRadius: 2 }}
                  >
                    Apply Now
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    ) : (
      <Box
        sx={{
          textAlign: "center",
          py: 5,
          bgcolor: "#F8FAFC",
          borderRadius: 2,
        }}
      >
        <WorkOutlinedIcon
          sx={{ fontSize: 45, color: "#94A3B8", mb: 1 }}
        />

        <Typography fontWeight={600}>
          No Eligible Jobs Available
        </Typography>

        <Typography variant="body2" color="text.secondary" mt={0.5}>
          Eligible job opportunities will appear here when available.
        </Typography>
      </Box>
    )}
  </CardContent>
</Card>

    </Box>
  );
};

export default Dashboard;
