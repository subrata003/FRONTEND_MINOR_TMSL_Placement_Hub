import React, { useCallback, useEffect, useMemo, useState } from "react";
import API from "../../api/api.js";
import useAutoRefresh from "../../hooks/useAutoRefresh.js";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

import {
  ArrowBack,
  Business,
  CancelOutlined,
  ChevronRight,
  Event,
  EventNote,
  LocationOn,
  Search,
  Videocam,
  Work,
} from "@mui/icons-material";

const Interview = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedJobKey, setSelectedJobKey] = useState(null);
  const [jobSearch, setJobSearch] = useState("");

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchInterviews = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      const response = await API.get("/interviews");
      setInterviews(
        Array.isArray(response.data)
          ? response.data
          : response.data?.interviews || []
      );
      setError("");
    } catch (err) {
      if (!silent) {
        setError(
          err.response?.data?.message ||
          "Failed to fetch interviews. Please try again."
        );
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchInterviews(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchInterviews]);

  useAutoRefresh(fetchInterviews, {
    intervalMs: 15000,
    enabled: !deleteDialog,
  });

  const getStatus = (interview) =>
    (interview.status || interview.interviewStatus || "Scheduled").toLowerCase();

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

  // Group interviews by job
  const jobGroups = useMemo(() => {
    const map = new Map();

    interviews.forEach((iv) => {
      const companyName = iv.job?.company?.name || iv.company?.name || "Company";
      const jobTitle = iv.job?.title || iv.role || "Job Role";
      const key = iv.job?._id ? String(iv.job._id) : `${companyName}::${jobTitle}`;

      if (!map.has(key)) {
        map.set(key, {
          key,
          jobId: iv.job?._id || null,
          companyName,
          jobTitle,
          items: [],
          scheduledCount: 0,
          cancelledCount: 0,
          rounds: new Set(),
          nextDate: null,
        });
      }

      const group = map.get(key);
      group.items.push(iv);

      const st = getStatus(iv);
      if (st === "scheduled") {
        group.scheduledCount += 1;
        if (iv.date && (!group.nextDate || new Date(iv.date) < new Date(group.nextDate))) {
          group.nextDate = iv.date;
        }
      } else if (st === "cancelled" || st === "canceled") {
        group.cancelledCount += 1;
      }

      if (iv.roundNumber) group.rounds.add(Number(iv.roundNumber));
    });

    return Array.from(map.values()).map((g) => ({
      ...g,
      roundList: Array.from(g.rounds).sort((a, b) => a - b),
    }));
  }, [interviews]);

  const filteredJobGroups = useMemo(() => {
    const q = jobSearch.trim().toLowerCase();
    if (!q) return jobGroups;
    return jobGroups.filter((g) => {
      const text = [
        g.companyName,
        g.jobTitle,
        ...g.items.map((i) => i.roundName),
        ...g.items.map((i) => i.student?.name),
        ...g.items.map((i) => i.student?.rollNumber),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return text.includes(q);
    });
  }, [jobGroups, jobSearch]);

  const activeGroup = useMemo(
    () => jobGroups.find((g) => g.key === selectedJobKey) || null,
    [jobGroups, selectedJobKey]
  );

  const jobInterviews = useMemo(
    () => activeGroup?.items || [],
    [activeGroup]
  );

  const filteredInterviews = useMemo(() => {
    return jobInterviews.filter((interview) => {
      const status = getStatus(interview);

      if (activeTab === "Scheduled" && status !== "scheduled") return false;
      if (
        activeTab === "Cancelled" &&
        status !== "cancelled" &&
        status !== "canceled"
      ) {
        return false;
      }

      const searchText = [
        interview.student?.name,
        interview.student?.rollNumber,
        interview.student?.rollNo,
        interview.roundName,
        interview.roundNumber,
        interview.mode,
        interview.venue,
        interview.meetingLink,
        interview.time,
        interview.date,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchText.includes(search.trim().toLowerCase());
    });
  }, [jobInterviews, activeTab, search]);

  const getMode = (mode) => {
    const online = mode?.toLowerCase() === "online";
    return (
      <Stack direction="row" spacing={0.8} alignItems="center">
        {online ? (
          <Videocam sx={{ fontSize: 17, color: "#1E40AF" }} />
        ) : (
          <LocationOn sx={{ fontSize: 17, color: "#64748B" }} />
        )}
        <Typography fontSize={13} color="#334155" fontWeight={500}>
          {mode || "Offline"}
        </Typography>
      </Stack>
    );
  };

  const handleOpenJob = (key) => {
    setSelectedJobKey(key);
    setActiveTab("All");
    setSearch("");
  };

  const handleDeleteClick = (interview) => {
    setSelectedInterview(interview);
    setDeleteDialog(true);
  };

  const handleDelete = async () => {
    if (!selectedInterview?._id) return;

    try {
      setDeleting(true);
      setError("");

      await API.patch(`/interviews/${selectedInterview._id}/cancel`);

      setInterviews((prev) =>
        prev.map((item) =>
          item._id === selectedInterview._id
            ? { ...item, status: "Cancelled", interviewStatus: "Cancelled" }
            : item
        )
      );

      setDeleteDialog(false);
      setSelectedInterview(null);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to cancel interview."
      );
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        p: { xs: 2, md: 3 },
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* HEADER */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            p: { xs: 2, sm: 2.5 },
            borderRadius: 3,
            border: "1px solid #E2E8F0",
            bgcolor: "#FFFFFF",
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
          >
            {/* ICON */}
            <Box
              sx={{
                width: 48,
                height: 48,
                flexShrink: 0,
                borderRadius: "12px",
                bgcolor: "#EFF6FF",
                border: "1px solid #DBEAFE",
                color: "#2563EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <EventNote sx={{ fontSize: 24 }} />
            </Box>

            {/* TEXT */}
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontSize: { xs: 20, md: 23 },
                  fontWeight: 750,
                  color: "#0F172A",
                  letterSpacing: "-0.5px",
                  lineHeight: 1.25,
                }}
              >
                Interview Schedule
              </Typography>

              <Typography sx={{ fontSize: 13, color: "#64748B", mt: 0.4 }}>
                {activeGroup
                  ? "All scheduled and cancelled rounds for this drive."
                  : "Select a job to view interview rounds and candidates."}
              </Typography>

              {/* SELECTED COMPANY + JOB */}
              {activeGroup && (
                <Stack direction="row" spacing={1} mt={1.3} flexWrap="wrap" useFlexGap>
                  <Chip
                    icon={<Business sx={{ fontSize: 15 }} />}
                    label={activeGroup.companyName}
                    size="small"
                    sx={{
                      height: 26,
                      fontSize: 12,
                      fontWeight: 650,
                      bgcolor: "#F1F5F9",
                      color: "#334155",
                      borderRadius: 1.5,
                      "& .MuiChip-icon": { color: "#64748B" },
                    }}
                  />
                  <Chip
                    icon={<Work sx={{ fontSize: 15 }} />}
                    label={activeGroup.jobTitle}
                    size="small"
                    sx={{
                      height: 26,
                      fontSize: 12,
                      fontWeight: 650,
                      bgcolor: "#EFF6FF",
                      color: "#1D4ED8",
                      borderRadius: 1.5,
                      "& .MuiChip-icon": { color: "#2563EB" },
                    }}
                  />
                </Stack>
              )}
            </Box>
          </Stack>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }} onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        {loading ? (
          <Box display="flex" justifyContent="center" py={10}>
            <CircularProgress size={32} />
          </Box>
        ) : !activeGroup ? (
          /* ================= VIEW 1: JOBS LIST ================= */
          <>
            <Paper
              elevation={0}
              sx={{
                p: 2,
                mb: 2.5,
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", sm: "center" }}
                spacing={2}
              >
                <Typography fontSize={14} fontWeight={600} color="#334155">
                  {filteredJobGroups.length} Job{filteredJobGroups.length === 1 ? "" : "s"} with Interviews
                </Typography>

                <TextField
                  size="small"
                  placeholder="Search company, job role, student..."
                  value={jobSearch}
                  onChange={(e) => setJobSearch(e.target.value)}
                  sx={{
                    width: { xs: "100%", sm: 320 },
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      bgcolor: "#F8FAFC",
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "#64748B", fontSize: 18 }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Stack>
            </Paper>

            {filteredJobGroups.length === 0 ? (
              <Paper
                elevation={0}
                sx={{
                  p: 6,
                  textAlign: "center",
                  borderRadius: 3,
                  border: "1px solid #E2E8F0",
                  bgcolor: "#FFFFFF",
                }}
              >
                <Event sx={{ fontSize: 42, color: "#CBD5E1", mb: 1 }} />
                <Typography fontWeight={600} color="#334155">
                  No interviews found
                </Typography>
                <Typography fontSize={13} color="#64748B" mt={0.5}>
                  {jobSearch
                    ? "Try a different company or role search."
                    : "Schedule interviews from the Applications page."}
                </Typography>
              </Paper>
            ) : (
              <Grid container spacing={2}>
                {filteredJobGroups.map((group) => (
                  <Grid size={{ xs: 12, md: 6 }} key={group.key}>
                    <Paper
                      elevation={0}
                      onClick={() => handleOpenJob(group.key)}
                      sx={{
                        p: 2.5,
                        borderRadius: 3,
                        border: "1px solid #E2E8F0",
                        bgcolor: "#FFFFFF",
                        cursor: "pointer",
                        transition: "all 0.15s ease",
                        "&:hover": {
                          borderColor: "#2563EB",
                          boxShadow: "0 4px 14px rgba(37, 99, 235, 0.08)",
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        spacing={2}
                      >
                        <Stack direction="row" spacing={1.5} alignItems="center" minWidth={0}>
                          <Box
                            sx={{
                              width: 42,
                              height: 42,
                              borderRadius: 2,
                              bgcolor: "#EFF6FF",
                              color: "#1E40AF",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <Business fontSize="small" />
                          </Box>
                          <Box minWidth={0}>
                            <Typography
                              fontSize={16}
                              fontWeight={700}
                              color="#0F172A"
                              noWrap
                            >
                              {group.companyName}
                            </Typography>
                            <Typography
                              fontSize={13.5}
                              fontWeight={600}
                              color="#1E40AF"
                              noWrap
                            >
                              {group.jobTitle}
                            </Typography>
                          </Box>
                        </Stack>

                        <Button
                          size="small"
                          endIcon={<ChevronRight fontSize="small" />}
                          sx={{
                            textTransform: "none",
                            fontWeight: 600,
                            color: "#1E40AF",
                            flexShrink: 0,
                          }}
                        >
                          View Details
                        </Button>
                      </Stack>

                      <Stack
                        direction="row"
                        spacing={1}
                        mt={2}
                        flexWrap="wrap"
                        useFlexGap
                        alignItems="center"
                      >
                        <Chip
                          size="small"
                          label={`${group.scheduledCount} Scheduled`}
                          sx={{
                            bgcolor: "#EEF2FF",
                            color: "#3730A3",
                            fontWeight: 600,
                            fontSize: 12,
                          }}
                        />
                        {group.cancelledCount > 0 && (
                          <Chip
                            size="small"
                            label={`${group.cancelledCount} Cancelled`}
                            sx={{
                              bgcolor: "#FEF2F2",
                              color: "#DC2626",
                              fontWeight: 600,
                              fontSize: 12,
                            }}
                          />
                        )}
                        {group.roundList.length > 0 && (
                          <Chip
                            size="small"
                            label={`Rounds: ${group.roundList.join(", ")}`}
                            sx={{
                              bgcolor: "#F1F5F9",
                              color: "#334155",
                              fontWeight: 600,
                              fontSize: 12,
                            }}
                          />
                        )}
                        {group.nextDate && (
                          <Typography fontSize={12} color="#64748B" ml="auto !important">
                            Earliest: {formatDate(group.nextDate)}
                          </Typography>
                        )}
                      </Stack>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        ) : (
          /* ================= VIEW 2: SELECTED JOB INTERVIEWS ================= */
          <>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                mb: 2.5,
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                mb={2}
              >
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Button
                    variant="outlined"
                    size="small"
                    startIcon={<ArrowBack fontSize="small" />}
                    onClick={() => setSelectedJobKey(null)}
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      borderRadius: 2,
                      borderColor: "#CBD5E1",
                      color: "#1E293B",
                    }}
                  >
                    Back to Jobs
                  </Button>

                  <Box>
                    <Typography fontSize={17} fontWeight={700} color="#0F172A">
                      {activeGroup.companyName} — {activeGroup.jobTitle}
                    </Typography>
                    <Typography fontSize={12.5} color="#64748B">
                      {activeGroup.scheduledCount} scheduled · {activeGroup.cancelledCount} cancelled
                    </Typography>
                  </Box>
                </Stack>
              </Stack>

              <Stack
                direction={{ xs: "column", md: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "stretch", md: "center" }}
                spacing={2}
              >
                <Tabs
                  value={activeTab}
                  onChange={(e, value) => setActiveTab(value)}
                  sx={{
                    minHeight: 38,
                    "& .MuiTabs-indicator": { display: "none" },
                    "& .MuiTab-root": {
                      minHeight: 36,
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: 13,
                      color: "#475569",
                      borderRadius: 2,
                      px: 2,
                      mr: 1,
                    },
                    "& .Mui-selected": {
                      backgroundColor: "#1E40AF",
                      color: "#FFFFFF !important",
                    },
                  }}
                >
                  <Tab label={`All (${jobInterviews.length})`} value="All" />
                  <Tab label={`Scheduled (${activeGroup.scheduledCount})`} value="Scheduled" />
                  <Tab label={`Cancelled (${activeGroup.cancelledCount})`} value="Cancelled" />
                </Tabs>

                <TextField
                  size="small"
                  placeholder="Search student, round, venue..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  sx={{
                    width: { xs: "100%", md: 280 },
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 2,
                      bgcolor: "#F8FAFC",
                    },
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ color: "#64748B", fontSize: 18 }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Stack>
            </Paper>

            <TableContainer
              component={Paper}
              elevation={0}
              sx={{
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
                overflowX: "auto",
              }}
            >
              <Table sx={{ minWidth: 850 }}>
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: "#F8FAFC",
                      "& th": {
                        fontWeight: 700,
                        color: "#475569",
                        fontSize: 12,
                        textTransform: "uppercase",
                        letterSpacing: 0.4,
                        py: 1.75,
                        borderBottom: "1px solid #E2E8F0",
                        whiteSpace: "nowrap",
                      },
                    }}
                  >
                    <TableCell>Round</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell>Student</TableCell>
                    <TableCell>Mode</TableCell>
                    <TableCell>Venue / Link</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell align="right">Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredInterviews.length > 0 ? (
                    filteredInterviews.map((interview) => {
                      const status = getStatus(interview);
                      const isCancelled =
                        status === "cancelled" || status === "canceled";
                      const location =
                        interview.mode === "Online"
                          ? interview.meetingLink || interview.venue
                          : interview.venue;

                      return (
                        <TableRow
                          key={interview._id}
                          hover
                          sx={{
                            opacity: isCancelled ? 0.72 : 1,
                            "& td": {
                              py: 1.8,
                              borderBottom: "1px solid #F1F5F9",
                            },
                          }}
                        >
                          <TableCell>
                            <Chip
                              size="small"
                              label={`Rnd ${interview.roundNumber || 1}`}
                              sx={{
                                bgcolor: "#EFF6FF",
                                color: "#1E40AF",
                                fontWeight: 700,
                                fontSize: 11.5,
                                mr: 1,
                              }}
                            />
                            <Typography
                              component="span"
                              fontSize={13}
                              fontWeight={600}
                              color="#0F172A"
                            >
                              {interview.roundName || "Interview"}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ whiteSpace: "nowrap" }}>
                            <Typography fontSize={13} color="#334155" fontWeight={500}>
                              {formatDate(interview.date)}
                            </Typography>
                          </TableCell>

                          <TableCell sx={{ whiteSpace: "nowrap" }}>
                            <Typography fontSize={13} color="#475569">
                              {interview.time || "N/A"}
                            </Typography>
                          </TableCell>

                          <TableCell>
                            <Typography fontSize={13.5} fontWeight={600} color="#0F172A">
                              {interview.student?.name || "N/A"}
                            </Typography>
                            <Typography fontSize={12} color="#64748B">
                              {interview.student?.rollNumber ||
                                interview.student?.rollNo ||
                                ""}
                            </Typography>
                          </TableCell>

                          <TableCell>{getMode(interview.mode)}</TableCell>

                          <TableCell sx={{ maxWidth: 220 }}>
                            {location && /^https?:\/\//i.test(location) ? (
                              <Typography
                                component="a"
                                href={location}
                                target="_blank"
                                rel="noopener noreferrer"
                                fontSize={13}
                                color="#1E40AF"
                                sx={{
                                  wordBreak: "break-word",
                                  textDecoration: "underline",
                                }}
                              >
                                {location}
                              </Typography>
                            ) : (
                              <Typography
                                fontSize={13}
                                color="#475569"
                                sx={{ wordBreak: "break-word" }}
                              >
                                {location || "Not specified"}
                              </Typography>
                            )}
                          </TableCell>

                          <TableCell>
                            <Chip
                              size="small"
                              label={isCancelled ? "Cancelled" : "Scheduled"}
                              sx={{
                                fontWeight: 600,
                                fontSize: 12,
                                bgcolor: isCancelled ? "#FEF2F2" : "#EEF2FF",
                                color: isCancelled ? "#DC2626" : "#3730A3",
                              }}
                            />
                          </TableCell>

                          <TableCell align="right">
                            {!isCancelled ? (
                              <Button
                                size="small"
                                variant="outlined"
                                color="error"
                                startIcon={<CancelOutlined fontSize="small" />}
                                onClick={() => handleDeleteClick(interview)}
                                sx={{
                                  textTransform: "none",
                                  fontWeight: 600,
                                  borderRadius: 2,
                                }}
                              >
                                Cancel
                              </Button>
                            ) : (
                              <Typography fontSize={12} color="#94A3B8">
                                —
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })
                  ) : (
                    <TableRow>
                      <TableCell colSpan={8} align="center">
                        <Box py={6}>
                          <Event sx={{ fontSize: 38, color: "#CBD5E1", mb: 1 }} />
                          <Typography fontWeight={600} color="#475569">
                            No interviews found
                          </Typography>
                          <Typography fontSize={13} color="text.secondary" mt={0.5}>
                            {search
                              ? "No matching interviews found."
                              : `No ${activeTab.toLowerCase()} interviews for this job.`}
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </>
        )}

        {/* Cancel Confirmation Dialog */}
        <Dialog
          open={deleteDialog}
          onClose={() => !deleting && setDeleteDialog(false)}
          fullWidth
          maxWidth="xs"
          PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
        >
          <DialogTitle sx={{ fontWeight: 700, color: "#0F172A" }}>
            Cancel Interview?
          </DialogTitle>

          <DialogContent>
            <DialogContentText>
              Are you sure you want to cancel the interview scheduled for{" "}
              <b>{selectedInterview?.student?.name || "this student"}</b>?
            </DialogContentText>
          </DialogContent>

          <DialogActions sx={{ px: 2, pb: 2 }}>
            <Button
              onClick={() => setDeleteDialog(false)}
              disabled={deleting}
              sx={{
                color: "#64748B",
                textTransform: "none",
                fontWeight: 600,
              }}
            >
              Keep Interview
            </Button>

            <Button
              variant="contained"
              color="error"
              onClick={handleDelete}
              disabled={deleting}
              sx={{
                textTransform: "none",
                borderRadius: 2,
                boxShadow: "none",
              }}
            >
              {deleting ? "Cancelling..." : "Yes, Cancel"}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Box>
  );
};

export default Interview;
