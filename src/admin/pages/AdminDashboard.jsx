import React, { useCallback, useEffect, useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Avatar,
  Button,
  Alert,
} from "@mui/material";
import LoadingScreen from "../../components/common/LoadingScreen";

import {
  PeopleAlt,
  Business,
  Work,
  WorkOutlined,
  Assignment,
  School,
  Event,
  Refresh,
} from "@mui/icons-material";

import { fetchAdminDashboard } from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
        setError("");
      }

      const data = await fetchAdminDashboard();
      setDashboard(data);
    } catch (err) {
      if (!silent) {
        setError(
          err.response?.data?.message ||
            "Failed to load dashboard"
        );
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadDashboard(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [loadDashboard]);

  useAutoRefresh(loadDashboard, { intervalMs: 15000 });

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
      value: dashboard?.activeJobs ?? 0,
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
    return <LoadingScreen minHeight="60vh" />;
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
        bgcolor: "#F8FAFC",
        p: { xs: 2, md: 3 },
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography
            fontSize={22}
            fontWeight={700}
            color="#0F172A"
          >
            Admin Dashboard
          </Typography>

          <Typography
            color="#64748B"
            fontSize={13.5}
            mt={0.3}
          >
            Overview of your placement activities and statistics
          </Typography>
        </Box>

        <Button
          variant="outlined"
          size="small"
          startIcon={<Refresh fontSize="small" />}
          onClick={() => loadDashboard(false)}
          sx={{
            bgcolor: "#FFFFFF",
            color: "#1E293B",
            borderColor: "#CBD5E1",
            borderRadius: 2,
            px: 2,
            textTransform: "none",
            fontWeight: 600,
            flexShrink: 0,
            "&:hover": {
              bgcolor: "#F8FAFC",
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
        borderRadius: 3,
        bgcolor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        transition: "border-color 0.2s ease",

        "&:hover": {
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
