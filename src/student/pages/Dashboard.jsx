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
import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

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

        const [dashboardData, jobsResponse] = await Promise.all([
        fetchStudentDashboard(),
        fetchStudentJobs(),
      ]);

      // Handle different API response structures
      const payload = jobsResponse?.data ?? jobsResponse;

      const jobList = Array.isArray(payload)
        ? payload
        : Array.isArray(payload?.jobs)
        ? payload.jobs
        : Array.isArray(payload?.data)
        ? payload.data
        : [];

      console.log("Jobs response:", jobsResponse);
      console.log("Final jobs list:", jobList);

      setDashboard(dashboardData);
      setJobs(jobList);

        console.log("Dashboard API:", dashboardData);
        console.log("Jobs API:", jobList);
      } catch (err) {
        console.error("Dashboard error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Failed to load dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // UPDATE CURRENT TIME
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(Date.now());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // ELIGIBLE JOBS
  const eligibleJobs = useMemo(() => {
  return jobs
    .filter((job) => {
      return (
        job.eligible === true &&
        job.deadlinePassed !== true
      );
    })
    .sort((a, b) => {
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;

      return (
        new Date(a.deadline).getTime() -
        new Date(b.deadline).getTime()
      );
    });
}, [jobs]);

// ELIGIBLE JOBS WHERE STUDENT HAS NOT APPLIED
const unappliedEligibleJobs = useMemo(() => {
  return eligibleJobs.filter((job) => {
    const status = String(job.applicationStatus || "")
      .trim()
      .toLowerCase();

    const alreadyApplied =
      job.applied === true ||
      job.hasApplied === true ||
      (status !== "" &&
        !["not applied", "not_applied", "not-applied"].includes(status));

    return !alreadyApplied;
  });
}, [eligibleJobs]);

  // HOURS LEFT
  const getHoursLeft = (deadline) => {
    return (
      (new Date(deadline).getTime() - currentTime) /
      (1000 * 60 * 60)
    );
  };

  // SHOW ALERT ONLY FOR UNAPPLIED ELIGIBLE JOBS
const urgentJobs = unappliedEligibleJobs.filter((job) => {
  if (!job.deadline) return false;

  const hoursLeft = getHoursLeft(job.deadline);

  return hoursLeft > 0 && hoursLeft <= 72;
});

  // NEAREST DEADLINE AMONG UNAPPLIED ELIGIBLE JOBS
const nearestDeadline = unappliedEligibleJobs
  .filter((job) => {
    if (!job.deadline) return false;

    return getHoursLeft(job.deadline) > 0;
  })
  .sort(
    (a, b) =>
      new Date(a.deadline).getTime() -
      new Date(b.deadline).getTime()
  )[0];

const nearestDeadlineHours = nearestDeadline
  ? getHoursLeft(nearestDeadline.deadline)
  : null;

  // POPUP FOR 24-HOUR DEADLINE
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

  // STAT CARD
  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <Card
        elevation={0}
        sx={{
          height: "100%",
          width: "100%",
          border: "1px solid #E5EAF2",
          borderRadius: 3,
          bgcolor: "#FFFFFF",
          transition: "0.25s",
          "&:hover": {
            transform: "translateY(-3px)",
            boxShadow: "0 8px 22px rgba(15,23,42,0.06)",
          },
        }}
      >
      <CardContent sx={{ p: 2.5 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Box>
            <Typography
              color="text.secondary"
              fontSize={13}
              fontWeight={500}
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              fontWeight={700}
              color="#172554"
              mt={1}
            >
              {value ?? 0}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
            >
              {subtitle}
            </Typography>
          </Box>

          <Avatar
            sx={{
              bgcolor: `${color}18`,
              color: color,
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

  // APPLICATION CHART DATA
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
        background: "linear-gradient(135deg, #EFF6FF 0%, #F8FAFC 100%)",
        minHeight: "100vh",
      }}
    >
      {/* PAGE HEADING */}
      <Box mb={3}>
      <Typography
        variant="h4"
        fontWeight={700}
        color="#172554"
        sx={{ fontSize: { xs: 25, md: 30 } }}
      >
        Dashboard
      </Typography>

      <Typography color="text.secondary" mt={0.5} fontSize={14}>
        Welcome back! Here's your placement overview.
      </Typography>
    </Box>

      {/* DEADLINE ALERTS - ALWAYS RED */}
      {urgentJobs.length > 0 && (
        <Stack spacing={1.5} mb={3}>
          {urgentJobs.map((job) => {
            const hoursLeft = getHoursLeft(job.deadline);
            const daysLeft = Math.ceil(hoursLeft / 24);

            return (
              <Alert
                key={job._id}
                severity="error"
                icon={<NotificationsActiveIcon />}
                sx={{
                  borderRadius: 2,
                  bgcolor: "#FFF1F2",
                  color: "#991B1B",
                  border: "1px solid #FECDD3",
                  alignItems: "center",
                  "& .MuiAlert-icon": {
                    color: "#DC2626",
                  },
                  "& .MuiAlert-message": {
                    fontSize: 13,
                  },
                }}
              >
                <strong>
                  Application deadline approaching: {daysLeft} day
                  {daysLeft === 1 ? "" : "s"} left.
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

      {/* DEADLINE POPUP */}
      <Dialog
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: { borderRadius: 3 },
        }}
      >
        <DialogTitle
          sx={{
            color: "#DC2626",
            fontWeight: 700,
          }}
        >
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

        <DialogActions sx={{ p: 2 }}>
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
    <Typography
      variant="h6"
      fontWeight={700}
      color="#172554"
      mb={2}
    >
      Placement Overview
    </Typography>

    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)",
          lg: "repeat(4, 1fr)",
        },
        gap: 2,
        width: "100%",
        mb: 3,
      }}
    >
      <StatCard
        title="Total Open Jobs"
        value={dashboard.openJobs}
        icon={<WorkOutlinedIcon />}
        color="#2563EB"
        subtitle="Available opportunities"
      />

      <StatCard
        title="Eligible Jobs"
        value={eligibleJobs.length}
        icon={<CheckCircleOutlinedIcon />}
        color="#16A34A"
        subtitle="You can apply"
      />

      <StatCard
        title="Not Yet Applied"
        value={dashboard.notAppliedEligible ?? eligibleJobs.length}
        icon={<PendingActionsIcon />}
        color="#EA580C"
        subtitle="Applications remaining"
      />

      <StatCard
        title="Total Applications"
        value={totalApplications}
        icon={<DescriptionOutlinedIcon />}
        color="#7C3AED"
        subtitle="Applications submitted"
      />
    </Box>

      
{/* APPLICATION STATUS + UPCOMING INTERVIEWS */}
<Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      md: "1.4fr 1fr",
    },
    gap: 2,
    width: "100%",
    mb: 3,
    alignItems: "stretch",
  }}
>
  

{/* APPLICATION STATUS */}
<Card
  elevation={0}
  sx={{
    border: "1px solid #E8EDF5",
    borderRadius: 3,
    bgcolor: "#FFFFFF",
    minHeight: 300,
    height: "100%",
  }}
>
  <CardContent sx={{ p: 3 }}>
    <Typography
      variant="h6"
      fontWeight={700}
      color="#172554"
      mb={3}
    >
      Application Status
    </Typography>

    <Stack
      direction={{ xs: "column", sm: "row" }}
      alignItems="center"
      justifyContent="center"
      spacing={{ xs: 3, sm: 5 }}
      sx={{ py: 1 }}
    >
      {/* DONUT CHART */}
      <Box
        sx={{
          width: 155,
          height: 155,
          minWidth: 155,
          borderRadius: "50%",
          background: donutBackground,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: 105,
            height: 105,
            borderRadius: "50%",
            bgcolor: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h4"
            fontWeight={700}
            color="#172554"
          >
            {chartTotal}
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Applications
          </Typography>
        </Box>
      </Box>

      {/* STATUS LEGEND */}
      <Box
        sx={{
          width: { xs: "100%", sm: 210 },
          maxWidth: 230,
        }}
      >
        <Stack spacing={2}>
          {statusData.map((item) => (
            <Stack
              key={item.name}
              direction="row"
              alignItems="center"
              justifyContent="space-between"
              sx={{ width: "100%" }}
            >
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
              >
                <Box
                  sx={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    bgcolor: item.color,
                    flexShrink: 0,
                  }}
                />

                <Typography
                  fontSize={14}
                  color="#475569"
                  fontWeight={500}
                >
                  {item.name}
                </Typography>
              </Stack>

              <Box
                sx={{
                  minWidth: 34,
                  height: 28,
                  px: 1,
                  borderRadius: 2,
                  bgcolor: `${item.color}15`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  fontSize={13}
                  fontWeight={700}
                  color={item.color}
                >
                  {item.count}
                </Typography>
              </Box>
            </Stack>
          ))}
        </Stack>

        <Divider sx={{ my: 2.5 }} />

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography fontSize={13} color="text.secondary">
            Total Applications
          </Typography>

          <Typography
            fontWeight={700}
            fontSize={15}
            color="#172554"
          >
            {totalApplications}
          </Typography>
        </Box>
      </Box>
    </Stack>
  </CardContent>
</Card>



   

  {/* UPCOMING INTERVIEWS */}
  <Card
    elevation={0}
    sx={{
      border: "1px solid #E5EAF2",
      borderRadius: 3,
      height: "100%",
      bgcolor: "#FFFFFF",
    }}
  >
    <CardContent sx={{ p: 3 }}>
      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        mb={2}
      >
        <Avatar
          sx={{
            bgcolor: "#DBEAFE",
            color: "#2563EB",
            width: 42,
            height: 42,
          }}
        >
          <EventAvailableIcon />
        </Avatar>

        <Typography variant="h6" fontWeight={700}>
          Upcoming Interviews
        </Typography>
      </Stack>

      <Typography
        variant="h3"
        fontWeight={700}
        color="#2563EB"
      >
        {dashboard.upcomingInterviews ?? 0}
      </Typography>

      <Typography color="text.secondary" mt={0.5}>
        Upcoming scheduled interviews
      </Typography>

      <Button
        href="/student/interviews"
        endIcon={<ArrowForwardIcon />}
        sx={{ mt: 2, fontWeight: 600 }}
      >
        View Interviews
      </Button>
    </CardContent>
  </Card>
</Box>


      
{/* ELIGIBLE JOBS SECTION */}
<Card
  elevation={0}
  sx={{
    border: "1px solid #E5EAF2",
    borderRadius: 3,
    bgcolor: "#FFFFFF",
    mb: 3,
  }}
>
  <CardContent sx={{ p: { xs: 2, md: 3 } }}>

   {/* SECTION HEADER */}
<Box
  sx={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    mb: 3,
    flexWrap: "wrap",
    gap: 2,
  }}
>
  <Box sx={{ flex: 1 }}>
    <Typography
      variant="h6"
      fontWeight={700}
      color="#172554"
    >
      Eligible Jobs
    </Typography>

    <Typography variant="body2" color="text.secondary">
      Exciting opportunities based on your profile
    </Typography>
  </Box>

  <Chip
    label={`${eligibleJobs.length} Available`}
    sx={{
      bgcolor: "#DCFCE7",
      color: "#15803D",
      fontWeight: 700,
      borderRadius: 2,
    }}
  />
</Box>

    {/* JOB CARDS */}
    {eligibleJobs.length > 0 ? (
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(auto-fit, minmax(260px, 1fr))",
          },
          gap: 2.5,
        }}
      >
        {eligibleJobs.map((job) => {
          const hoursLeft = getHoursLeft(job.deadline);

          return (
            <Card
              key={job._id}
              elevation={0}
              sx={{
                border: "1px solid #E2E8F0",
                borderRadius: 3,
                transition: "all 0.25s ease",
                display: "flex",
                flexDirection: "column",
                "&:hover": {
                  borderColor: "#93B4F5",
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 22px rgba(30,64,175,0.09)",
                },
              }}
            >
              <CardContent
                sx={{
                  p: 2.5,
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                }}
              >
                {/* COMPANY AND ELIGIBILITY */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={1}
                  mb={1}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      fontSize={17}
                      fontWeight={700}
                      color="#172554"
                      sx={{
                        textTransform: "capitalize",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {job.company?.name || "Company"}
                    </Typography>

                    <Typography
                      color="text.secondary"
                      fontSize={13}
                    >
                      {job.title || "Job Role"}
                    </Typography>
                  </Box>

                  <Chip
                    label="Eligible"
                    size="small"
                    sx={{
                      bgcolor: "#DCFCE7",
                      color: "#15803D",
                      fontWeight: 700,
                    }}
                  />
                </Stack>

                <Divider sx={{ my: 1.5 }} />

                {/* JOB INFORMATION */}
                <Stack spacing={2} sx={{ mb: 2.5 }}>

                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <CurrencyRupeeIcon
                      sx={{ color: "#2563EB", fontSize: 20 }}
                    />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Package
                      </Typography>
                      <Typography fontWeight={600} fontSize={14}>
                        {job.package ?? "N/A"} LPA
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <LocationOnIcon
                      sx={{ color: "#2563EB", fontSize: 20 }}
                    />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Location
                      </Typography>
                      <Typography fontWeight={600} fontSize={14}>
                        {job.location || "Not specified"}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <WorkOutlinedIcon
                      sx={{ color: "#2563EB", fontSize: 20 }}
                    />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Job Type
                      </Typography>
                      <Typography fontWeight={600} fontSize={14}>
                        {job.jobType || "Full-time"}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <CalendarMonthIcon
                      sx={{ color: "#2563EB", fontSize: 20 }}
                    />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Application Deadline
                      </Typography>
                      <Typography fontWeight={600} fontSize={14}>
                        {formatDate(job.deadline)}
                      </Typography>
                    </Box>
                  </Stack>
                </Stack>

                {/* DEADLINE COUNTDOWN */}
                <Box
                  sx={{
                    bgcolor:
                      hoursLeft <= 24 ? "#FEF2F2" :
                      hoursLeft <= 72 ? "#FFF7ED" : "#EFF6FF",
                    borderRadius: 2,
                    p: 1.5,
                    mb: 2.5,
                  }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <NotificationsActiveIcon
                      fontSize="small"
                      sx={{
                        color:
                          hoursLeft <= 24 ? "#DC2626" :
                          hoursLeft <= 72 ? "#EA580C" : "#2563EB",
                      }}
                    />

                    <Typography
                      fontSize={13}
                      fontWeight={700}
                      color={
                        hoursLeft <= 24 ? "#DC2626" :
                        hoursLeft <= 72 ? "#C2410C" : "#1D4ED8"
                      }
                    >
                      {getCountdown(job.deadline)}
                    </Typography>
                  </Stack>
                </Box>

                {/* APPLY BUTTON */}
                <Button
                  fullWidth
                  variant="contained"
                  href="/student/jobs"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    mt: "auto",
                    py: 1.2,
                    borderRadius: 2,
                    bgcolor: "#172F73",
                    fontWeight: 700,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "#1E40AF",
                    },
                  }}
                >
                  Apply Now
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    ) : (
      <Alert severity="info">
        No eligible jobs available at the moment.
      </Alert>
    )}
  </CardContent>
</Card>
</Box>

  );
};

export default Dashboard;
