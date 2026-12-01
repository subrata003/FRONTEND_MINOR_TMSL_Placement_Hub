// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   Button,
// } from "@mui/material";

// import { useNavigate } from "react-router-dom";
// import { admin, students } from "../../../public/data/User";

// const AdminDashboard = () => {
//   const navigate = useNavigate();

//   const loggedUser = JSON.parse(
//     localStorage.getItem("loggedUser")
//   );

//   const logout = () => {
//     localStorage.removeItem("loggedUser");
//     navigate("/");
//   };

//   return (
//     <Box sx={{ minHeight: "100vh", background: "#f5f7fb" }}>
//       <Box
//         sx={{
//           background: "#2563eb",
//           color: "white",
//           p: 3,
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <Typography variant="h5" fontWeight="700">
//           Placement Hub - Admin
//         </Typography>

//         <Button
//           variant="contained"
//           onClick={logout}
//           sx={{
//             background: "white",
//             color: "#2563eb",
//             "&:hover": {
//               background: "#f1f5f9",
//             },
//           }}
//         >
//           Logout
//         </Button>
//       </Box>

//       <Box sx={{ p: 4 }}>
//         <Typography variant="h4" fontWeight="700">
//           Welcome, {loggedUser?.name}
//         </Typography>

//         <Typography color="text.secondary" sx={{ mt: 1 }}>
//           Admin Dashboard
//         </Typography>

//         <Box
//           sx={{
//             display: "grid",
//             gridTemplateColumns:
//               "repeat(auto-fit, minmax(220px, 1fr))",
//             gap: 3,
//             mt: 4,
//           }}
//         >
//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Total Students
//               </Typography>

//               <Typography variant="h3" fontWeight="700">
//                 {students.length}
//               </Typography>
//             </CardContent>
//           </Card>

//           <Card>
//             <CardContent>
//               <Typography color="text.secondary">
//                 Admin
//               </Typography>

//               <Typography variant="h5" fontWeight="700">
//                 {admin.name}
//               </Typography>
//             </CardContent>
//           </Card>
//         </Box>

//         <Card sx={{ mt: 4 }}>
//           <CardContent>
//             <Typography variant="h6" fontWeight="700" mb={2}>
//               Registered Students
//             </Typography>

//             {students.map((student) => (
//               <Box
//                 key={student.id}
//                 sx={{
//                   p: 2,
//                   mb: 1,
//                   borderRadius: 2,
//                   background: "#f8fafc",
//                 }}
//               >
//                 <Typography fontWeight="600">
//                   {student.name}
//                 </Typography>

//                 <Typography color="text.secondary">
//                   {student.email}
//                 </Typography>

//                 <Typography
//                   sx={{
//                     color: "#2563eb",
//                     fontSize: 14,
//                     textTransform: "capitalize",
//                   }}
//                 >
//                   {student.role}
//                 </Typography>
//               </Box>
//             ))}
//           </CardContent>
//         </Card>
//       </Box>
//     </Box>
//   );
// };

// export default AdminDashboard;

// import ManagePlacement from './ManagePlacement'



import React, { useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Avatar,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

import {
  PeopleAlt,
  Business,
  Work,
  WorkOutlined,
  Assignment,
  School,
  Event,
  Refresh,
  Dashboard,

} from "@mui/icons-material";

import { fetchAdminDashboard } from "../../api/api";

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await fetchAdminDashboard();
      setDashboard(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = [
    {
      title: "Total Students",
      value: dashboard?.students ?? 0,
      icon: <PeopleAlt />,
      color: "#2563EB",
      bg: "#DBEAFE",
    },
    {
      title: "Total Companies",
      value: dashboard?.companies ?? 0,
      icon: <Business />,
      color: "#7C3AED",
      bg: "#EDE9FE",
    },
    {
      title: "Total Jobs",
      value: dashboard?.jobs ?? 0,
      icon: <Work />,
      color: "#0891B2",
      bg: "#CFFAFE",
    },
    {
      title: "Open Jobs",
      value: dashboard?.openJobs ?? 0,
      icon: <WorkOutlined />,
      color: "#059669",
      bg: "#D1FAE5",
    },
    {
      title: "Applications",
      value: dashboard?.applications ?? 0,
      icon: <Assignment />,
      color: "#D97706",
      bg: "#FEF3C7",
    },
    {
      title: "Placed Students",
      value: dashboard?.placed ?? 0,
      icon: <School />,
      color: "#16A34A",
      bg: "#DCFCE7",
    },
    {
      title: "Upcoming Interviews",
      value: dashboard?.upcomingInterviews ?? 0,
      icon: <Event />,
      color: "#DB2777",
      bg: "#FCE7F3",
    },
  ];

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Alert
          severity="error"
          action={
            <Button onClick={loadDashboard}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100%",
        bgcolor: "#F1F5F9",
        p: { xs: 2, md: 3 },
      }}
    >
      {/* Welcome Header */}

      <Box
        sx={{
          background:
            "linear-gradient(120deg, #172554 0%, #1E40AF 100%)",
          borderRadius: 3,
          p: { xs: 3, md: 4 },
          mb: 4,
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            fontWeight={700}
            sx={{ fontSize: { xs: 24, md: 30 } }}
          >
            Welcome, Admin!
          </Typography>

          <Typography
            sx={{
              color: "#CBD5E1",
              mt: 1,
              fontSize: 14,
            }}
          >
            Here's what's happening with your placement portal.
          </Typography>
        </Box>

        <Avatar
          sx={{
            width: 58,
            height: 58,
            bgcolor: "rgba(255,255,255,0.15)",
            color: "#fff",
          }}
        >
          <Dashboard fontSize="large" />
        </Avatar>
      </Box>


      
{/* Statistics Heading */}

<Stack
  direction={{ xs: "column", sm: "row" }}
  justifyContent="space-between"
  alignItems={{ xs: "flex-start", sm: "center" }}
  spacing={2}
  sx={{ mb: 3 }}
>
  <Box>
    <Typography
      variant="h5"
      fontWeight={700}
      color="#1E293B"
    >
      Platform Statistics
    </Typography>

    <Typography
      color="#64748B"
      fontSize={14}
      mt={0.5}
    >
      Overview of your placement activities
    </Typography>
  </Box>

  <Button
    variant="outlined"
    startIcon={<Refresh />}
    onClick={loadDashboard}
    sx={{
      bgcolor: "#FFFFFF",
      color: "#334155",
      borderColor: "#E2E8F0",
      borderRadius: 2,
      px: 2.5,
      py: 1,
      textTransform: "none",
      fontWeight: 600,
      flexShrink: 0,
      "&:hover": {
        bgcolor: "#EFF6FF",
        borderColor: "#2563EB",
      },
    }}
  >
    Refresh
  </Button>
</Stack>

{/* Statistics Cards */}

<Box
  sx={{
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, minmax(0, 1fr))",
      md: "repeat(3, minmax(0, 1fr))",
      lg: "repeat(4, minmax(0, 1fr))",
    },
    gap: 3,
  }}
>
  {stats.map((item) => (
    <Card
      key={item.title}
      elevation={0}
      sx={{
        minWidth: 0,
        minHeight: 155,
        borderRadius: 3,
        bgcolor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        transition: "all 0.25s ease",

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 8px 22px rgba(15,23,42,0.06)",
          borderColor: "#CBD5E1",
        },
      }}
    >
      <CardContent
        sx={{
          p: 3,
          "&:last-child": { pb: 3 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={2.5}
        >
          <Typography
            fontSize={14}
            fontWeight={500}
            color="#64748B"
          >
            {item.title}
          </Typography>

          <Avatar
            sx={{
              width: 46,
              height: 46,
              bgcolor: item.bg,
              color: item.color,
            }}
          >
            {item.icon}
          </Avatar>
        </Stack>

        <Typography
          sx={{
            fontSize: 32,
            fontWeight: 700,
            color: "#1E293B",
            lineHeight: 1.2,
          }}
        >
          {item.value}
        </Typography>
      </CardContent>
    </Card>
  ))}
</Box>

    </Box>
  );
};

export default AdminDashboard;
