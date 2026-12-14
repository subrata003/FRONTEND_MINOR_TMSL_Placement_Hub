import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import LoadingScreen from "../../components/common/LoadingScreen";

import {
  Assignment,
  Business,
  Cancel,
  CheckCircle,
  ChevronRight,
  Event,
  PeopleAlt,
  School,
  TrendingUp,
  Work,
  WorkOutlined,
} from "@mui/icons-material";

import { fetchAdminDashboard } from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

const StatCard = ({ title, value, icon, color, bg, subtitle, onClick }) => (
  <Paper
    elevation={0}
    onClick={onClick}
    sx={{
      p: 2.25,
      borderRadius: 3,
      border: "1px solid #E2E8F0",
      bgcolor: "#FFFFFF",
      cursor: onClick ? "pointer" : "default",
      transition: "border-color 0.15s ease",
      "&:hover": onClick
        ? { borderColor: "#93C5FD", bgcolor: "#FAFBFD" }
        : { borderColor: "#CBD5E1" },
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
            fontSize: 26,
            fontWeight: 700,
            color: "#0F172A",
            lineHeight: 1.2,
            mt: 0.75,
          }}
        >
          {(value ?? 0).toLocaleString("en-IN")}
        </Typography>
        <Typography noWrap sx={{ fontSize: 12, color: "#94A3B8", mt: 0.4 }}>
          {subtitle}
        </Typography>
      </Box>

      <Box
        sx={{
          width: 40,
          height: 40,
          flexShrink: 0,
          borderRadius: 2,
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

const formatDate = (date) => {
  if (!date) return "N/A";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "N/A";
  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusChipSx = (status) => {
  switch (status) {
    case "Selected":
      return { bgcolor: "#DCFCE7", color: "#15803D" };
    case "Rejected":
      return { bgcolor: "#FEE2E2", color: "#DC2626" };
    case "Interview Scheduled":
      return { bgcolor: "#EEF2FF", color: "#3730A3" };
    case "Shortlisted":
      return { bgcolor: "#FEF3C7", color: "#B45309" };
    default:
      return { bgcolor: "#F1F5F9", color: "#334155" };
  }
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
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
    let active = true;
    (async () => {
      setLoading(true);
      await loadDashboard(false);
      if (active) setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, [loadDashboard]);

  useAutoRefresh(loadDashboard, { intervalMs: 15000 });

  const students = dashboard?.students ?? 0;
  const placed = dashboard?.placed ?? 0;
  const placementRate = Math.min(100, Math.max(0, dashboard?.placementRate ?? (students ? Math.round((placed / students) * 100) : 0)));

  const stats = [
    {
      title: "Total Students",
      value: students,
      icon: <PeopleAlt fontSize="small" />,
      color: "#1E40AF",
      bg: "#EFF6FF",
      subtitle: `${Math.max(0, students - placed)} yet to be placed`,
      to: "/admin/students",
    },
    {
      title: "Companies",
      value: dashboard?.companies ?? 0,
      icon: <Business fontSize="small" />,
      color: "#6D28D9",
      bg: "#F5F3FF",
      subtitle: "Recruiting partners",
      to: "/admin/companies",
    },
    {
      title: "Total Jobs",
      value: dashboard?.jobs ?? 0,
      icon: <Work fontSize="small" />,
      color: "#0E7490",
      bg: "#ECFEFF",
      subtitle: `${dashboard?.expiredJobs ?? 0} expired · ${dashboard?.closedJobs ?? 0} closed`,
      to: "/admin/jobs",
    },
    {
      title: "Open Jobs",
      value: dashboard?.activeJobs ?? 0,
      icon: <WorkOutlined fontSize="small" />,
      color: "#059669",
      bg: "#ECFDF5",
      subtitle: "Accepting applications",
      to: "/admin/jobs",
    },
    {
      title: "Applications",
      value: dashboard?.applications ?? 0,
      icon: <Assignment fontSize="small" />,
      color: "#D97706",
      bg: "#FFFBEB",
      subtitle: "Total submissions",
      to: "/admin/applications",
    },
    {
      title: "Placed Students",
      value: placed,
      icon: <School fontSize="small" />,
      color: "#16A34A",
      bg: "#F0FDF4",
      subtitle: `${placementRate}% placement rate`,
      to: "/admin/reports",
    },
    {
      title: "Upcoming Interviews",
      value: dashboard?.upcomingInterviews ?? 0,
      icon: <Event fontSize="small" />,
      color: "#BE185D",
      bg: "#FDF2F8",
      subtitle: "Scheduled rounds",
      to: "/admin/interviews",
    },
    {
      title: "Rejected Applications",
      value: dashboard?.totalRejected ?? 0,
      icon: <Cancel fontSize="small" />,
      color: "#DC2626",
      bg: "#FEF2F2",
      subtitle: "Across all drives",
      to: "/admin/applications",
    },
  ];

  const upcomingSchedule = dashboard?.upcomingSchedule || [];
  const recentApplications = dashboard?.recentApplications || [];
  const activeDrives = dashboard?.activeDrives || [];

  if (loading) return <LoadingScreen minHeight="60vh" />;

  if (error && !dashboard) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert
          severity="error"
          sx={{ borderRadius: 2 }}
          action={
            <Button color="inherit" size="small" onClick={() => loadDashboard(false)}>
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
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
      }}
    >
      <Box sx={{ maxWidth: 1240, mx: "auto" }}>
        {/* HEADER */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={1.5}
          mb={3}
        >
          <Box>
            <Typography fontSize={22} fontWeight={700} color="#0F172A">
              Admin Dashboard
            </Typography>
            <Typography fontSize={13.5} color="#64748B" mt={0.3}>
              {today}
            </Typography>
          </Box>

          {lastUpdated && (
            <Stack direction="row" alignItems="center" spacing={0.8}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  bgcolor: "#22C55E",
                }}
              />
              <Typography fontSize={12} color="#64748B">
                Live · Updated{" "}
                {lastUpdated.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Typography>
            </Stack>
          )}
        </Stack>

        {error && dashboard && (
          <Alert severity="warning" sx={{ mb: 2.5, borderRadius: 2 }}>
            {error}. Showing last loaded data.
          </Alert>
        )}

        {/* PLACEMENT RATE SUMMARY */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            p: { xs: 2.25, sm: 2.75 },
            borderRadius: 3,
            border: "1px solid #E2E8F0",
            bgcolor: "#FFFFFF",
          }}
        >
          <Stack
            direction={{ xs: "column", md: "row" }}
            alignItems={{ xs: "stretch", md: "center" }}
            spacing={{ xs: 2.5, md: 4 }}
          >
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Stack direction="row" alignItems="center" spacing={0.8}>
                <TrendingUp sx={{ fontSize: 18, color: "#1E40AF" }} />
                <Typography fontSize={13} fontWeight={600} color="#475569">
                  Overall Placement Rate
                </Typography>
              </Stack>

              <Stack direction="row" alignItems="baseline" spacing={1.2} mt={1}>
                <Typography fontSize={32} fontWeight={700} color="#0F172A" lineHeight={1}>
                  {placementRate}%
                </Typography>
                <Typography fontSize={13} color="#64748B">
                  {placed} of {students} students placed
                </Typography>
              </Stack>

              <LinearProgress
                variant="determinate"
                value={placementRate}
                sx={{
                  mt: 1.8,
                  height: 7,
                  borderRadius: 4,
                  bgcolor: "#E2E8F0",
                  "& .MuiLinearProgress-bar": {
                    borderRadius: 4,
                    bgcolor: "#1E40AF",
                  },
                }}
              />
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(4, minmax(0, 1fr))" },
                gap: 1.5,
                flexShrink: 0,
              }}
            >
              {[
                { label: "Round 1", value: dashboard?.round1Shortlisted ?? 0 },
                { label: "Round 2+", value: dashboard?.round2Shortlisted ?? 0 },
                { label: "Selected Offers", value: dashboard?.totalSelected ?? 0 },
                { label: "Results Declared", value: dashboard?.resultsDeclared ?? 0 },
              ].map((q) => (
                <Box
                  key={q.label}
                  sx={{
                    px: 2,
                    py: 1.4,
                    minWidth: 100,
                    borderRadius: 2,
                    bgcolor: "#F8FAFC",
                    border: "1px solid #E2E8F0",
                    textAlign: "center",
                  }}
                >
                  <Typography fontSize={20} fontWeight={700} color="#0F172A" lineHeight={1.1}>
                    {q.value}
                  </Typography>
                  <Typography fontSize={11.5} color="#64748B" mt={0.4} noWrap>
                    {q.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Stack>
        </Paper>

        {/* STAT CARDS */}
        <Typography fontSize={14.5} fontWeight={700} color="#0F172A" mb={1.5}>
          Overview
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
            mb: 3,
          }}
        >
          {stats.map((item) => (
            <StatCard
              key={item.title}
              {...item}
              onClick={() => navigate(item.to)}
            />
          ))}
        </Box>

        {/* RECENT DATA PANELS */}
        <Grid container spacing={2.5}>
          {/* UPCOMING INTERVIEWS */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
                overflow: "hidden",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ px: 2.5, py: 2, borderBottom: "1px solid #E2E8F0" }}
              >
                <Typography fontSize={15} fontWeight={700} color="#0F172A">
                  Upcoming Interviews
                </Typography>
                <Button
                  size="small"
                  endIcon={<ChevronRight fontSize="small" />}
                  onClick={() => navigate("/admin/interviews")}
                  sx={{ textTransform: "none", fontWeight: 600, color: "#1E40AF" }}
                >
                  View All
                </Button>
              </Stack>

              {upcomingSchedule.length === 0 ? (
                <Box sx={{ p: 4, textAlign: "center", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Typography fontSize={13.5} color="#64748B">
                    No upcoming interviews scheduled.
                  </Typography>
                </Box>
              ) : (
                <Stack divider={<Divider sx={{ borderColor: "#F1F5F9" }} />}>
                  {upcomingSchedule.map((iv) => (
                    <Box key={iv._id} sx={{ px: 2.5, py: 1.6 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1.5}>
                        <Box minWidth={0}>
                          <Typography fontSize={13.5} fontWeight={600} color="#0F172A" noWrap>
                            {iv.student?.name || "Student"}{" "}
                            <Typography component="span" fontSize={12} color="#64748B">
                              ({iv.student?.rollNumber || "—"})
                            </Typography>
                          </Typography>
                          <Typography fontSize={12.5} color="#475569" noWrap>
                            {iv.job?.company?.name || "Company"} — {iv.job?.title || "Role"} · Rnd{" "}
                            {iv.roundNumber || 1} ({iv.roundName || "Interview"})
                          </Typography>
                        </Box>

                        <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                          <Typography fontSize={12.5} fontWeight={600} color="#1E40AF">
                            {formatDate(iv.date)}
                          </Typography>
                          <Typography fontSize={11.5} color="#64748B">
                            {iv.time ? `${iv.time} · ` : ""}{iv.mode || "Online"}
                          </Typography>
                        </Box>
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              )}
            </Paper>
          </Grid>

          {/* RECENT APPLICATIONS */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
                overflow: "hidden",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ px: 2.5, py: 2, borderBottom: "1px solid #E2E8F0" }}
              >
                <Typography fontSize={15} fontWeight={700} color="#0F172A">
                  Recent Applications
                </Typography>
                <Button
                  size="small"
                  endIcon={<ChevronRight fontSize="small" />}
                  onClick={() => navigate("/admin/applications")}
                  sx={{ textTransform: "none", fontWeight: 600, color: "#1E40AF" }}
                >
                  View All
                </Button>
              </Stack>

              {recentApplications.length === 0 ? (
                <Box sx={{ p: 4, textAlign: "center", flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Typography fontSize={13.5} color="#64748B">
                    No applications submitted yet.
                  </Typography>
                </Box>
              ) : (
                <Stack divider={<Divider sx={{ borderColor: "#F1F5F9" }} />}>
                  {recentApplications.map((app) => (
                    <Box key={app._id} sx={{ px: 2.5, py: 1.6 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1.5}>
                        <Box minWidth={0}>
                          <Typography fontSize={13.5} fontWeight={600} color="#0F172A" noWrap>
                            {app.student?.name || "Student"}{" "}
                            <Typography component="span" fontSize={12} color="#64748B">
                              ({app.student?.department || app.student?.rollNumber || "—"})
                            </Typography>
                          </Typography>
                          <Typography fontSize={12.5} color="#475569" noWrap>
                            {app.job?.company?.name || "Company"} — {app.job?.title || "Role"}
                          </Typography>
                        </Box>

                        <Chip
                          size="small"
                          label={app.status || "Applied"}
                          sx={{
                            fontWeight: 600,
                            fontSize: 11.5,
                            flexShrink: 0,
                            ...statusChipSx(app.status),
                          }}
                        />
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              )}
            </Paper>
          </Grid>

          {/* ACTIVE PLACEMENT DRIVES */}
          <Grid size={{ xs: 12 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
                overflow: "hidden",
              }}
            >
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                sx={{ px: 2.5, py: 2, borderBottom: "1px solid #E2E8F0" }}
              >
                <Typography fontSize={15} fontWeight={700} color="#0F172A">
                  Active Placement Drives
                </Typography>
                <Button
                  size="small"
                  endIcon={<ChevronRight fontSize="small" />}
                  onClick={() => navigate("/admin/jobs")}
                  sx={{ textTransform: "none", fontWeight: 600, color: "#1E40AF" }}
                >
                  Manage Jobs
                </Button>
              </Stack>

              {activeDrives.length === 0 ? (
                <Box sx={{ p: 4, textAlign: "center" }}>
                  <Typography fontSize={13.5} color="#64748B">
                    No active placement drives right now.
                  </Typography>
                </Box>
              ) : (
                <Stack divider={<Divider sx={{ borderColor: "#F1F5F9" }} />}>
                  {activeDrives.map((job) => (
                    <Box key={job._id} sx={{ px: 2.5, py: 1.6 }}>
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        justifyContent="space-between"
                        alignItems={{ xs: "flex-start", sm: "center" }}
                        spacing={1}
                      >
                        <Box minWidth={0}>
                          <Typography fontSize={14} fontWeight={600} color="#0F172A">
                            {job.company?.name || "Company"} — {job.title}
                          </Typography>
                          <Typography fontSize={12.5} color="#64748B">
                            {job.jobType || "Full-time"} ·{" "}
                            {job.package != null ? `${job.package} LPA` : "Package N/A"} ·{" "}
                            {job.location || "Location N/A"}
                          </Typography>
                        </Box>

                        <Chip
                          size="small"
                          icon={<CheckCircle sx={{ fontSize: "14px !important" }} />}
                          label={`Deadline: ${formatDate(job.deadline)}`}
                          sx={{
                            bgcolor: "#ECFDF5",
                            color: "#059669",
                            fontWeight: 600,
                            fontSize: 12,
                            "& .MuiChip-icon": { color: "#059669" },
                          }}
                        />
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
