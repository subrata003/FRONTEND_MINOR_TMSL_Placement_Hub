import React, { useCallback, useEffect, useMemo, useState } from "react";
import { getMyInterviews } from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import {
  AccessTime,
  Business,
  Close,
  Event,
  LocationOn,
  Refresh,
  VideoCall,
  Visibility,
} from "@mui/icons-material";

const Interviews = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openDetails, setOpenDetails] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);

  const fetchInterviews = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
        setError("");
      }

      const res = await getMyInterviews();
      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.interviews || [];

      setInterviews(data);
    } catch (err) {
      if (!silent) {
        setError(
          err.response?.data?.message || "Failed to load interviews."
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

  useAutoRefresh(fetchInterviews, { intervalMs: 15000, enabled: !openDetails });

  const formatDate = (date) => {
    if (!date) return "Not available";
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return "Not available";
    return parsed.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "Not available";
    if (!time.includes(":")) return time;
    const [hours, minutes] = time.split(":");
    const hourNum = Number(hours);
    if (Number.isNaN(hourNum)) return time;
    const period = hourNum >= 12 ? "PM" : "AM";
    const formattedHour = hourNum % 12 || 12;
    return `${formattedHour}:${minutes} ${period}`;
  };

  // Group interviews by job, with rounds sorted ascending
  const jobGroups = useMemo(() => {
    const map = new Map();

    interviews.forEach((iv) => {
      const companyName = iv.job?.company?.name || iv.company?.name || "Company";
      const jobTitle = iv.job?.title || "Job Role";
      const key = iv.job?._id ? String(iv.job._id) : `${companyName}::${jobTitle}`;

      if (!map.has(key)) {
        map.set(key, {
          key,
          companyName,
          jobTitle,
          rounds: [],
        });
      }
      map.get(key).rounds.push(iv);
    });

    return Array.from(map.values()).map((group) => ({
      ...group,
      rounds: [...group.rounds].sort(
        (a, b) => (Number(a.roundNumber) || 1) - (Number(b.roundNumber) || 1)
      ),
    }));
  }, [interviews]);

  const handleShowDetails = (interview) => {
    setSelectedInterview(interview);
    setOpenDetails(true);
  };

  const handleCloseDetails = () => {
    setOpenDetails(false);
    setSelectedInterview(null);
  };

  if (loading) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        minHeight="65vh"
        gap={1.5}
      >
        <CircularProgress size={32} />
        <Typography fontSize={14} color="text.secondary">
          Loading your interviews...
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
      }}
    >
      <Box sx={{ maxWidth: 1100, mx: "auto" }}>
        {/* HEADER */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          spacing={2}
          mb={3}
        >
          <Box>
            <Typography fontSize={22} fontWeight={700} color="#0F172A">
              My Interviews
            </Typography>
            <Typography fontSize={13.5} color="#64748B" mt={0.4}>
              View your interview rounds organized by company and job role.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            size="small"
            startIcon={<Refresh fontSize="small" />}
            onClick={fetchInterviews}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
              borderColor: "#CBD5E1",
              color: "#1E293B",
              bgcolor: "#FFFFFF",
            }}
          >
            Refresh
          </Button>
        </Stack>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2.5, borderRadius: 2 }}
            onClose={() => setError("")}
          >
            {error}
          </Alert>
        )}

        {jobGroups.length === 0 ? (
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
            <Event sx={{ fontSize: 44, color: "#CBD5E1", mb: 1 }} />
            <Typography fontSize={16} fontWeight={600} color="#334155">
              No Interviews Scheduled Yet
            </Typography>
            <Typography fontSize={13.5} color="#64748B" mt={0.5}>
              Once you are shortlisted for a job round, your interview schedule will appear here.
            </Typography>
          </Paper>
        ) : (
          <Stack spacing={3}>
            {jobGroups.map((group) => {
              const activeCount = group.rounds.filter(
                (r) => (r.status || "Scheduled") === "Scheduled"
              ).length;

              return (
                <Paper
                  key={group.key}
                  elevation={0}
                  sx={{
                    borderRadius: 3,
                    border: "1px solid #E2E8F0",
                    bgcolor: "#FFFFFF",
                    overflow: "hidden",
                  }}
                >
                  {/* JOB HEADER */}
                  <Box
                    sx={{
                      px: { xs: 2, md: 3 },
                      py: 2,
                      bgcolor: "#F8FAFC",
                      borderBottom: "1px solid #E2E8F0",
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      justifyContent: "space-between",
                      alignItems: { xs: "flex-start", sm: "center" },
                      gap: 1.5,
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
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
                      <Box>
                        <Typography fontSize={16.5} fontWeight={700} color="#0F172A">
                          {group.companyName}
                        </Typography>
                        <Typography fontSize={13.5} fontWeight={600} color="#1E40AF">
                          {group.jobTitle}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                      <Chip
                        size="small"
                        label={`${group.rounds.length} Round${group.rounds.length === 1 ? "" : "s"}`}
                        sx={{
                          bgcolor: "#EFF6FF",
                          color: "#1E40AF",
                          fontWeight: 600,
                          fontSize: 12,
                        }}
                      />
                      <Chip
                        size="small"
                        label={`${activeCount} Active`}
                        sx={{
                          bgcolor: activeCount > 0 ? "#DCFCE7" : "#F1F5F9",
                          color: activeCount > 0 ? "#15803D" : "#475569",
                          fontWeight: 600,
                          fontSize: 12,
                        }}
                      />
                    </Stack>
                  </Box>

                  {/* ROUNDS LIST */}
                  <Stack divider={<Divider sx={{ borderColor: "#F1F5F9" }} />}>
                    {group.rounds.map((interview) => {
                      const isCancelled =
                        (interview.status || "").toLowerCase() === "cancelled";
                      const isOnline =
                        (interview.mode || "").toLowerCase() === "online";
                      const location = isOnline
                        ? interview.meetingLink || interview.venue
                        : interview.venue;

                      return (
                        <Box
                          key={interview._id}
                          sx={{
                            px: { xs: 2, md: 3 },
                            py: 2.2,
                            opacity: isCancelled ? 0.72 : 1,
                            "&:hover": { bgcolor: "#FAFBFD" },
                          }}
                        >
                          <Grid container spacing={2} alignItems="center">
                            {/* ROUND */}
                            <Grid size={{ xs: 12, md: 3.5 }}>
                              <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                                <Chip
                                  size="small"
                                  label={`Round ${interview.roundNumber || 1}`}
                                  sx={{
                                    bgcolor: "#1E40AF",
                                    color: "#FFFFFF",
                                    fontWeight: 700,
                                    fontSize: 11.5,
                                  }}
                                />
                                <Chip
                                  size="small"
                                  label={isCancelled ? "Cancelled" : "Scheduled"}
                                  sx={{
                                    fontWeight: 600,
                                    fontSize: 11.5,
                                    bgcolor: isCancelled ? "#FEE2E2" : "#EEF2FF",
                                    color: isCancelled ? "#DC2626" : "#3730A3",
                                  }}
                                />
                              </Stack>
                              <Typography fontSize={14.5} fontWeight={700} color="#0F172A">
                                {interview.roundName || "Interview"}
                              </Typography>
                            </Grid>

                            {/* DATE & TIME */}
                            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                              <Stack spacing={0.5}>
                                <Stack direction="row" spacing={0.8} alignItems="center">
                                  <Event sx={{ fontSize: 16, color: "#1E40AF" }} />
                                  <Typography fontSize={13.5} fontWeight={600} color="#0F172A">
                                    {formatDate(interview.date)}
                                  </Typography>
                                </Stack>
                                <Stack direction="row" spacing={0.8} alignItems="center">
                                  <AccessTime sx={{ fontSize: 16, color: "#64748B" }} />
                                  <Typography fontSize={13} color="#475569">
                                    {formatTime(interview.time)}
                                    {interview.endTime ? ` – ${formatTime(interview.endTime)}` : ""}
                                  </Typography>
                                </Stack>
                              </Stack>
                            </Grid>

                            {/* MODE & VENUE */}
                            <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
                              <Stack spacing={0.5}>
                                <Stack direction="row" spacing={0.8} alignItems="center">
                                  {isOnline ? (
                                    <VideoCall sx={{ fontSize: 17, color: "#16A34A" }} />
                                  ) : (
                                    <LocationOn sx={{ fontSize: 17, color: "#D97706" }} />
                                  )}
                                  <Typography fontSize={13} fontWeight={600} color="#334155">
                                    {interview.mode || "Online"}
                                    {isOnline && interview.meetingPlatform
                                      ? ` (${interview.meetingPlatform})`
                                      : ""}
                                  </Typography>
                                </Stack>

                                {location && /^https?:\/\//i.test(location) ? (
                                  <Typography
                                    component="a"
                                    href={location}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    fontSize={12.5}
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
                                    fontSize={12.5}
                                    color="#475569"
                                    sx={{ wordBreak: "break-word" }}
                                  >
                                    {location || "Details in view modal"}
                                  </Typography>
                                )}

                                {isCancelled && interview.cancellationReason && (
                                  <Typography fontSize={12} color="#DC2626">
                                    Reason: {interview.cancellationReason}
                                  </Typography>
                                )}
                              </Stack>
                            </Grid>

                            {/* ACTION */}
                            <Grid size={{ xs: 12, md: 2 }} sx={{ textAlign: { md: "right" } }}>
                              <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Visibility fontSize="small" />}
                                onClick={() => handleShowDetails(interview)}
                                sx={{
                                  textTransform: "none",
                                  fontWeight: 600,
                                  borderRadius: 2,
                                  borderColor: "#CBD5E1",
                                  color: "#1E293B",
                                }}
                              >
                                Details
                              </Button>
                            </Grid>
                          </Grid>
                        </Box>
                      );
                    })}
                  </Stack>
                </Paper>
              );
            })}
          </Stack>
        )}

        {/* INTERVIEW DETAILS MODAL */}
        <Dialog
          open={openDetails}
          onClose={handleCloseDetails}
          fullWidth
          maxWidth="sm"
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          {selectedInterview && (
            <>
              <DialogTitle
                sx={{
                  px: 3,
                  py: 2,
                  borderBottom: "1px solid #E2E8F0",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Box>
                  <Typography fontSize={18} fontWeight={700} color="#0F172A">
                    Round {selectedInterview.roundNumber || 1}:{" "}
                    {selectedInterview.roundName || "Interview"}
                  </Typography>
                  <Typography fontSize={13} color="#1E40AF" fontWeight={600}>
                    {selectedInterview.job?.company?.name || "Company"} —{" "}
                    {selectedInterview.job?.title || "Job Role"}
                  </Typography>
                </Box>
                <IconButton size="small" onClick={handleCloseDetails}>
                  <Close fontSize="small" />
                </IconButton>
              </DialogTitle>

              <DialogContent sx={{ p: 3 }}>
                <Stack spacing={1.5}>
                  <Typography fontSize={13.5}>
                    <b>Date:</b> {formatDate(selectedInterview.date)}
                  </Typography>
                  <Typography fontSize={13.5}>
                    <b>Time:</b> {formatTime(selectedInterview.time)}
                    {selectedInterview.endTime
                      ? ` – ${formatTime(selectedInterview.endTime)}`
                      : ""}
                  </Typography>
                  <Typography fontSize={13.5}>
                    <b>Mode:</b> {selectedInterview.mode || "Online"}
                  </Typography>

                  {selectedInterview.mode === "Online" ? (
                    <>
                      {selectedInterview.meetingPlatform && (
                        <Typography fontSize={13.5}>
                          <b>Platform:</b> {selectedInterview.meetingPlatform}
                        </Typography>
                      )}
                      {(selectedInterview.meetingLink || selectedInterview.venue) && (
                        <Typography fontSize={13.5} sx={{ wordBreak: "break-word" }}>
                          <b>Meeting Link:</b>{" "}
                          <a
                            href={selectedInterview.meetingLink || selectedInterview.venue}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {selectedInterview.meetingLink || selectedInterview.venue}
                          </a>
                        </Typography>
                      )}
                      {selectedInterview.meetingInstructions && (
                        <Typography fontSize={13.5}>
                          <b>Meeting Instructions:</b>{" "}
                          {selectedInterview.meetingInstructions}
                        </Typography>
                      )}
                    </>
                  ) : (
                    <>
                      <Typography fontSize={13.5}>
                        <b>Venue:</b> {selectedInterview.venue || "Not specified"}
                      </Typography>
                      {selectedInterview.buildingRoom && (
                        <Typography fontSize={13.5}>
                          <b>Building / Room:</b> {selectedInterview.buildingRoom}
                        </Typography>
                      )}
                      {selectedInterview.completeAddress && (
                        <Typography fontSize={13.5}>
                          <b>Address:</b> {selectedInterview.completeAddress}
                        </Typography>
                      )}
                      {selectedInterview.reportingTime && (
                        <Typography fontSize={13.5}>
                          <b>Reporting Time:</b> {selectedInterview.reportingTime}
                        </Typography>
                      )}
                      {selectedInterview.venueInstructions && (
                        <Typography fontSize={13.5}>
                          <b>Venue Instructions:</b> {selectedInterview.venueInstructions}
                        </Typography>
                      )}
                    </>
                  )}

                  {selectedInterview.whatWillHappen && (
                    <>
                      <Divider sx={{ my: 1 }} />
                      <Typography fontSize={13.5}>
                        <b>What Will Happen:</b> {selectedInterview.whatWillHappen}
                      </Typography>
                    </>
                  )}

                  {selectedInterview.topics && (
                    <Typography fontSize={13.5}>
                      <b>Topics / Skills:</b> {selectedInterview.topics}
                    </Typography>
                  )}

                  {selectedInterview.description && (
                    <Typography fontSize={13.5}>
                      <b>Description:</b> {selectedInterview.description}
                    </Typography>
                  )}

                  {selectedInterview.additionalInstructions && (
                    <Typography fontSize={13.5}>
                      <b>Additional Instructions:</b>{" "}
                      {selectedInterview.additionalInstructions}
                    </Typography>
                  )}

                  {selectedInterview.status === "Cancelled" && (
                    <Alert severity="error" sx={{ mt: 1 }}>
                      This interview was cancelled.{" "}
                      {selectedInterview.cancellationReason
                        ? `Reason: ${selectedInterview.cancellationReason}`
                        : ""}
                    </Alert>
                  )}
                </Stack>
              </DialogContent>

              <DialogActions sx={{ px: 3, py: 2, borderTop: "1px solid #E2E8F0" }}>
                <Button
                  variant="outlined"
                  onClick={handleCloseDetails}
                  sx={{ textTransform: "none", fontWeight: 600, borderRadius: 2 }}
                >
                  Close
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Box>
    </Box>
  );
};

export default Interviews;
