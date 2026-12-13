import React, { useCallback, useEffect, useState } from "react";

import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  Alert,
  LinearProgress,
  CircularProgress,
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
  Dashboard as DashboardIcon,
  AccessTimeRounded,
  TrendingUp,
} from "@mui/icons-material";

import { fetchAdminDashboard } from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

// ===== Stat card =====
const StatCard = ({ title, value, icon, color, bg, subtitle }) => (
  <Paper
    elevation={0}
    sx={{
      position: "relative",
      overflow: "hidden",
      p: 2.2,
      borderRadius: 3,
      border: "1px solid #E2E8F0",
      bgcolor: "#FFFFFF",
      transition: "all 0.2s ease",
      "&:hover": {
        borderColor: "#CBD5E1",
        boxShadow: "0 6px 18px rgba(15, 23, 42, 0.06)",
      },
      "&::before": {
        content: '""',
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        bgcolor: color,
      },
    }}
  >
    <Stack
      direction="row"
      sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: 1.5 }}
    >
      <Box sx={{ minWidth: 0 }}>
        <Typography noWrap sx={{ fontSize: 12.5, fontWeight: 600, color: "#64748B" }}>
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: 28,
            fontWeight: 800,
            color: "#0F172A",
            lineHeight: 1.15,
            mt: 0.8,
          }}
        >
          {value.toLocaleString("en-IN")}
        </Typography>
        <Typography noWrap sx={{ fontSize: 11.5, color: "#94A3B8", mt: 0.5 }}>
          {subtitle}
        </Typography>
      </Box>

      <Box
        sx={{
          width: 42,
          height: 42,
          flexShrink: 0,
          borderRadius: "12px",
          bgcolor: bg,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </Box>
    </Stack>
  </Paper>
);

const AdminDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadDashboard = useCallback(async (silent = false) => {
    try {
      if (!silent) setError("");
      const data = await fetchAdminDashboard();
      setDashboard(data);
      setLastUpdated(new Date());
    } catch (err) {
      if (!silent) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      }
    }
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      await loadDashboard(false);
      setLoading(false);
    })();
  }, [loadDashboard]);

  useAutoRefresh(
    useCallback(() => loadDashboard(true), [loadDashboard]),
    { intervalMs: 15000 }
  );

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadDashboard(false);
    setRefreshing(false);
  };

  const students = dashboard?.students ?? 0;
  const placed = dashboard?.placed ?? 0;
  const placementRate = students ? Math.round((placed / students) * 100) : 0;

  const stats = [
    { title: "Total Students", value: students, icon: <PeopleAlt />, color: "#2563EB", bg: "#EFF6FF", subtitle: "Registered on portal" },
    { title: "Companies", value: dashboard?.companies ?? 0, icon: <Business />, color: "#7C3AED", bg: "#F5F3FF", subtitle: "Recruiting partners" },
    { title: "Total Jobs", value: dashboard?.jobs ?? 0, icon: <Work />, color: "#0891B2", bg: "#ECFEFF", subtitle: "All placement drives" },
    { title: "Open Jobs", value: dashboard?.activeJobs ?? 0, icon: <WorkOutlined />, color: "#059669", bg: "#ECFDF5", subtitle: "Accepting applications" },
    { title: "Applications", value: dashboard?.applications ?? 0, icon: <Assignment />, color: "#D97706", bg: "#FFFBEB", subtitle: "Submitted by students" },
    { title: "Placed Students", value: placed, icon: <School />, color: "#16A34A", bg: "#F0FDF4", subtitle: "Offers received" },
    { title: "Upcoming Interviews", value: dashboard?.upcomingInterviews ?? 0, icon: <Event />, color: "#DB2777", bg: "#FDF2F8", subtitle: "Scheduled rounds" },
  ];

  if (loading) return <LoadingScreen minHeight="60vh" />;

  if (error && !dashboard) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert
          severity="error"
          sx={{ borderRadius: 2 }}
          action={
            <Button color="inherit" size="small" onClick={handleRefresh}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        width: "100%",
        maxWidth: "100%",
        boxSizing: "border-box",
        overflowX: "hidden",
      }}
    >
      {/* ===== HEADER ===== */}
      <Paper
        elevation={0}
        sx={{
          mb: 2.5,
          p: { xs: 2, sm: 2.2 },
          borderRadius: 3,
          border: "1px solid #E2E8F0",
          bgcolor: "#FFFFFF",
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
          }}
        >
          <Stack direction="row" sx={{ alignItems: "center", gap: 1.8, minWidth: 0 }}>
            <Box
              sx={{
                width: 46,
                height: 46,
                flexShrink: 0,
                borderRadius: "12px",
                bgcolor: "#EEF2FF",
                border: "1px solid #E0E7FF",
                color: "#4055C8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <DashboardIcon />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: { xs: 20, md: 22 },
                  fontWeight: 750,
                  color: "#0F172A",
                  letterSpacing: "-0.5px",
                  lineHeight: 1.25,
                }}
              >
                Admin Dashboard
              </Typography>
              <Typography sx={{ fontSize: 13, color: "#64748B", mt: 0.3 }}>
                {today}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" sx={{ alignItems: "center", gap: 1.5 }}>
            {lastUpdated && (
              <Stack
                direction="row"
                sx={{ alignItems: "center", gap: 0.8, display: { xs: "none", md: "flex" } }}
              >
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    bgcolor: "#22C55E",
                    boxShadow: "0 0 0 3px rgba(34,197,94,0.18)",
                  }}
                />
                <Typography sx={{ fontSize: 11.5, color: "#94A3B8" }}>
                  Updated{" "}
                  {lastUpdated.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                </Typography>
              </Stack>
            )}

            <Button
              variant="outlined"
              onClick={handleRefresh}
              disabled={refreshing}
              startIcon={
                refreshing ? <CircularProgress size={14} color="inherit" /> : <Refresh sx={{ fontSize: 18 }} />
              }
              sx={{
                height: 38,
                px: 2,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: 600,
                fontSize: 13,
                color: "#334155",
                borderColor: "#E2E8F0",
                bgcolor: "#FFFFFF",
                flexShrink: 0,
                "&:hover": { bgcolor: "#F8FAFC", borderColor: "#CBD5E1" },
              }}
            >
              {refreshing ? "Refreshing" : "Refresh"}
            </Button>
          </Stack>
        </Stack>
      </Paper>

      {error && dashboard && (
        <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
          {error}. Showing last loaded data.
        </Alert>
      )}

      {/* ===== PLACEMENT RATE BANNER ===== */}
      <Paper
        elevation={0}
        sx={{
          mb: 2.5,
          p: { xs: 2.2, sm: 2.5 },
          borderRadius: 3,
          color: "#FFFFFF",
          background: "linear-gradient(135deg, #4055C8 0%, #2F3FA8 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            right: -60,
            top: -60,
            width: 200,
            height: 200,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.07)",
          }}
        />

        <Stack
          direction={{ xs: "column", md: "row" }}
          sx={{
            position: "relative",
            alignItems: { xs: "stretch", md: "center" },
            gap: { xs: 2.5, md: 5 },
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
              <TrendingUp sx={{ fontSize: 20, opacity: 0.9 }} />
              <Typography sx={{ fontSize: 13, fontWeight: 600, opacity: 0.9 }}>
                Placement Rate
              </Typography>
            </Stack>

            <Stack direction="row" sx={{ alignItems: "baseline", gap: 1.2, mt: 1 }}>
              <Typography sx={{ fontSize: 36, fontWeight: 800, lineHeight: 1 }}>
                {placementRate}%
              </Typography>
              <Typography sx={{ fontSize: 13, opacity: 0.85 }}>
                {placed} of {students} students placed
              </Typography>
            </Stack>

            <LinearProgress
              variant="determinate"
              value={placementRate}
              sx={{
                mt: 2,
                height: 8,
                borderRadius: 5,
                bgcolor: "rgba(255,255,255,0.2)",
                "& .MuiLinearProgress-bar": { borderRadius: 5, bgcolor: "#FFFFFF" },
              }}
            />
          </Box>

          <Stack direction="row" sx={{ gap: 1.5, flexShrink: 0 }}>
            {[
              { label: "Open Jobs", value: dashboard?.activeJobs ?? 0 },
              { label: "Total Jobs", value: dashboard?.jobs ?? 0 },
              { label: "Interviews", value: dashboard?.upcomingInterviews ?? 0 },
            ].map((q) => (
              <Box
                key={q.label}
                sx={{
                  flex: { xs: 1, md: "none" },
                  px: 2,
                  py: 1.3,
                  minWidth: 86,
                  borderRadius: 2,
                  bgcolor: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ fontSize: 22, fontWeight: 800, lineHeight: 1.1 }}>
                  {q.value}
                </Typography>
                <Typography sx={{ fontSize: 11, opacity: 0.85, mt: 0.3 }}>
                  {q.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Paper>

      {/* ===== SECTION TITLE ===== */}
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 1.5 }}
      >
        <Typography sx={{ fontSize: 15, fontWeight: 700, color: "#1E293B" }}>
          Overview
        </Typography>
        <Stack direction="row" sx={{ alignItems: "center", gap: 0.6 }}>
          <AccessTimeRounded sx={{ fontSize: 13, color: "#94A3B8" }} />
          <Typography sx={{ fontSize: 11.5, color: "#94A3B8" }}>
            Auto-refresh every 15s
          </Typography>
        </Stack>
      </Stack>

      {/* ===== STAT CARDS ===== */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
          gap: 2,
        }}
      >
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </Box>
    </Box>
  );
};

export default AdminDashboard;