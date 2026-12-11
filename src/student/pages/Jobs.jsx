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
  DialogTitle,
  Divider,
  Grid,
  IconButton,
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

import BusinessIcon from "@mui/icons-material/Business";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import WorkIcon from "@mui/icons-material/Work";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloseIcon from "@mui/icons-material/Close";
import SchoolIcon from "@mui/icons-material/School";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import SearchIcon from "@mui/icons-material/Search";
import DescriptionIcon from "@mui/icons-material/Description";

import { toast } from "react-toastify";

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

const OverviewItem = ({ icon, label, value }) => (
  <Grid size={{ xs: 12, sm: 6 }}>
    <Box
      sx={{
        p: 1.5,
        borderRadius: 2,
        bgcolor: "#F8FAFC",
        border: "1px solid #E2E8F0",
        height: "100%",
      }}
    >
      <Stack direction="row" spacing={1.2} alignItems="center">
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: 1.5,
            bgcolor: "#EFF6FF",
            color: "#1E40AF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            "& svg": { fontSize: 18 },
          }}
        >
          {icon}
        </Box>
        <Box minWidth={0}>
          <Typography fontSize={11.5} color="#64748B" fontWeight={500}>
            {label}
          </Typography>
          <Typography
            fontSize={13.5}
            fontWeight={600}
            color="#0F172A"
            sx={{ overflowWrap: "anywhere" }}
          >
            {value}
          </Typography>
        </Box>
      </Stack>
    </Box>
  </Grid>
);

const CriteriaRow = ({ label, value }) => (
  <Grid size={{ xs: 12, sm: 6 }}>
    <Box sx={{ py: 0.75 }}>
      <Typography fontSize={12} color="#64748B" fontWeight={500}>
        {label}
      </Typography>
      <Typography fontSize={13.5} fontWeight={600} color="#0F172A" mt={0.2}>
        {value}
      </Typography>
    </Box>
  </Grid>
);

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState("all");

  const [selectedJob, setSelectedJob] = useState(null);
  const [open, setOpen] = useState(false);

  const fetchJobs = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
        setError("");
      }

      const response = await API.get("/jobs/");
      setJobs(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      console.error("Jobs API Error:", err);
      if (!silent) {
        setError(err.response?.data?.message || "Failed to load jobs.");
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchJobs(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchJobs]);

  useAutoRefresh(fetchJobs, { intervalMs: 15000, enabled: !open });

  const getReasons = (job) => {
    if (!job) return [];
    if (Array.isArray(job.reasons) && job.reasons.length > 0) {
      return job.reasons;
    }
    if (typeof job.reasons === "string" && job.reasons.trim()) {
      return [job.reasons];
    }
    if (job.eligible === false) {
      return [
        "Your academic details do not satisfy the job eligibility criteria. Please check and update your student profile.",
      ];
    }
    return [];
  };

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((job) => {
      if (tab === "eligible" && job.eligible !== true) return false;
      if (tab === "applied" && !job.applicationStatus) return false;
      if (!q) return true;

      const text = [
        job.company?.name,
        job.title,
        job.location,
        job.jobType,
        ...(job.eligibility?.departments || []),
        ...(job.eligibility?.branches || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return text.includes(q);
    });
  }, [jobs, search, tab]);

  const eligibleCount = useMemo(
    () => jobs.filter((j) => j.eligible === true).length,
    [jobs]
  );
  const appliedCount = useMemo(
    () => jobs.filter((j) => Boolean(j.applicationStatus)).length,
    [jobs]
  );

  const handleJobClick = (job) => {
    setSelectedJob(job);
    setOpen(true);
  };

  const handleClose = () => {
    if (applying) return;
    setOpen(false);
    setSelectedJob(null);
  };

  const handleApply = async (job) => {
    if (!job) return;

    if (job.eligible !== true) {
      toast.error("You are not eligible for this job!");
      return;
    }

    if (job.deadlinePassed || job.isExpired) {
      toast.error("Application deadline has passed!");
      return;
    }

    if (job.applicationStatus) {
      toast.info("You have already applied!");
      return;
    }

    try {
      setApplying(job._id);
      const response = await API.post("/applications/", { jobId: job._id });

      toast.success(
        response.data?.message || "Application submitted successfully!"
      );

      setOpen(false);
      setSelectedJob(null);
      await fetchJobs();
    } catch (err) {
      console.error("Application Error:", err.response?.data || err);
      toast.error(
        err.response?.data?.message || "Application submission failed!"
      );
    } finally {
      setApplying(null);
    }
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
          Loading available jobs...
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
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        {/* HEADER */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          mb={2.5}
          spacing={2}
        >
          <Box>
            <Typography fontSize={22} fontWeight={700} color="#0F172A">
              Available Jobs
            </Typography>
            <Typography fontSize={13.5} color="#64748B" mt={0.3}>
              Explore open placement drives and apply to eligible roles.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            size="small"
            startIcon={<RefreshIcon fontSize="small" />}
            onClick={fetchJobs}
            disabled={Boolean(applying)}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
              borderColor: "#CBD5E1",
              color: "#1E293B",
              bgcolor: "#FFFFFF",
              "&:hover": { borderColor: "#2563EB", color: "#2563EB" },
            }}
          >
            Refresh
          </Button>
        </Stack>

        {/* FILTER BAR */}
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
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", md: "center" }}
            spacing={2}
          >
            <Tabs
              value={tab}
              onChange={(e, val) => setTab(val)}
              sx={{
                minHeight: 38,
                "& .MuiTabs-indicator": { display: "none" },
                "& .MuiTab-root": {
                  minHeight: 36,
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: 13,
                  borderRadius: 2,
                  color: "#475569",
                  px: 2,
                  mr: 1,
                },
                "& .Mui-selected": {
                  bgcolor: "#1E40AF",
                  color: "#FFFFFF !important",
                },
              }}
            >
              <Tab label={`All (${jobs.length})`} value="all" />
              <Tab label={`Eligible (${eligibleCount})`} value="eligible" />
              <Tab label={`Applied (${appliedCount})`} value="applied" />
            </Tabs>

            <TextField
              size="small"
              placeholder="Search company, role, branch..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                width: { xs: "100%", md: 300 },
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                  bgcolor: "#F8FAFC",
                },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 18, color: "#64748B" }} />
                  </InputAdornment>
                ),
              }}
            />
          </Stack>
        </Paper>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        {/* JOBS TABLE */}
        {filteredJobs.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 5,
              textAlign: "center",
              borderRadius: 3,
              border: "1px solid #E2E8F0",
              bgcolor: "#FFFFFF",
            }}
          >
            <Typography fontSize={16} fontWeight={600} color="#0F172A">
              No matching jobs found
            </Typography>
            <Typography fontSize={13.5} color="#64748B" mt={0.5}>
              {jobs.length === 0
                ? "There are no open placement drives right now."
                : "Try adjusting your search or filter tab."}
            </Typography>
          </Paper>
        ) : (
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
                      fontSize: 12.5,
                      textTransform: "uppercase",
                      letterSpacing: 0.4,
                      py: 1.75,
                      borderBottom: "1px solid #E2E8F0",
                      whiteSpace: "nowrap",
                    },
                  }}
                >
                  <TableCell>Eligibility</TableCell>
                  <TableCell>Company</TableCell>
                  <TableCell>Job Role</TableCell>
                  <TableCell>Package</TableCell>
                  <TableCell>Type</TableCell>
                  <TableCell>Deadline</TableCell>
                  <TableCell align="right">Action</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredJobs.map((job) => {
                  const eligible = job.eligible === true;
                  const applied = Boolean(job.applicationStatus);
                  const expired = Boolean(job.deadlinePassed || job.isExpired);

                  return (
                    <TableRow
                      key={job._id}
                      hover
                      onClick={() => handleJobClick(job)}
                      sx={{
                        cursor: "pointer",
                        "&:hover": { backgroundColor: "#F8FAFF" },
                        "& td": {
                          py: 2,
                          borderBottom: "1px solid #F1F5F9",
                        },
                      }}
                    >
                      <TableCell>
                        <Chip
                          icon={
                            eligible ? <CheckCircleIcon /> : <CancelIcon />
                          }
                          label={eligible ? "Eligible" : "Not Eligible"}
                          color={eligible ? "success" : "error"}
                          variant={eligible ? "filled" : "outlined"}
                          size="small"
                          sx={{ fontWeight: 600, fontSize: 12 }}
                        />
                      </TableCell>

                      <TableCell>
                        <Typography fontWeight={600} fontSize={14} color="#0F172A">
                          {job.company?.name || "Company"}
                        </Typography>
                        {job.location && (
                          <Typography fontSize={12} color="#64748B">
                            {job.location}
                          </Typography>
                        )}
                      </TableCell>

                      <TableCell>
                        <Typography fontWeight={600} fontSize={14} color="#1E40AF">
                          {job.title || "Job Role"}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Typography fontWeight={600} fontSize={13.5} color="#0F172A">
                          {job.package != null ? `₹${job.package} LPA` : "N/A"}
                        </Typography>
                      </TableCell>

                      <TableCell>
                        <Chip
                          label={job.jobType || "Full-time"}
                          variant="outlined"
                          size="small"
                          sx={{ fontSize: 12, borderColor: "#CBD5E1" }}
                        />
                      </TableCell>

                      <TableCell sx={{ whiteSpace: "nowrap" }}>
                        <Typography
                          fontSize={13}
                          color={expired ? "#DC2626" : "#475569"}
                          fontWeight={expired ? 600 : 500}
                        >
                          {formatDate(job.deadline)}
                        </Typography>
                      </TableCell>

                      <TableCell align="right">
                        <Button
                          variant={applied ? "outlined" : "contained"}
                          size="small"
                          color={applied ? "success" : "primary"}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleJobClick(job);
                          }}
                          sx={{
                            borderRadius: 2,
                            textTransform: "none",
                            fontWeight: 600,
                            px: 2,
                            boxShadow: "none",
                            bgcolor: applied ? "transparent" : "#1E40AF",
                            "&:hover": {
                              boxShadow: "none",
                              bgcolor: applied ? "#F0FDF4" : "#1D4ED8",
                            },
                          }}
                        >
                          {applied ? job.applicationStatus : "View / Apply"}
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* JOB DETAILS MODAL */}
        <Dialog
          open={open}
          onClose={handleClose}
          fullWidth
          maxWidth="md"
          PaperProps={{
            sx: {
              borderRadius: 3,
              border: "1px solid #E2E8F0",
            },
          }}
        >
          {selectedJob && (
            <>
              <DialogTitle
                sx={{
                  px: 3,
                  py: 2.2,
                  borderBottom: "1px solid #E2E8F0",
                  bgcolor: "#FFFFFF",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  spacing={2}
                >
                  <Box minWidth={0}>
                    <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap>
                      <Typography fontSize={20} fontWeight={700} color="#0F172A">
                        {selectedJob.title}
                      </Typography>
                      <Chip
                        size="small"
                        label={
                          selectedJob.eligible === true
                            ? "Eligible"
                            : "Not Eligible"
                        }
                        color={
                          selectedJob.eligible === true ? "success" : "error"
                        }
                        sx={{ fontWeight: 600, fontSize: 12 }}
                      />
                      {selectedJob.applicationStatus && (
                        <Chip
                          size="small"
                          color="info"
                          label={`Status: ${selectedJob.applicationStatus}`}
                          sx={{ fontWeight: 600, fontSize: 12 }}
                        />
                      )}
                    </Stack>

                    <Typography fontSize={14} fontWeight={600} color="#1E40AF" mt={0.5}>
                      {selectedJob.company?.name || "Company Name"}
                    </Typography>
                  </Box>

                  <IconButton
                    size="small"
                    onClick={handleClose}
                    disabled={Boolean(applying)}
                    sx={{ color: "#64748B" }}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Stack>
              </DialogTitle>

              <DialogContent sx={{ p: 3, bgcolor: "#FFFFFF" }}>
                {/* JOB OVERVIEW GRID */}
                <Typography
                  fontSize={12}
                  fontWeight={700}
                  color="#64748B"
                  letterSpacing={0.6}
                  mb={1.5}
                >
                  JOB OVERVIEW
                </Typography>

                <Grid container spacing={1.5}>
                  <OverviewItem
                    icon={<BusinessIcon />}
                    label="Industry"
                    value={selectedJob.company?.industry || "Not specified"}
                  />
                  <OverviewItem
                    icon={<LocationOnIcon />}
                    label="Location"
                    value={selectedJob.location || "Not specified"}
                  />
                  <OverviewItem
                    icon={<CurrencyRupeeIcon />}
                    label="Package"
                    value={
                      selectedJob.package != null
                        ? `${selectedJob.package} LPA`
                        : "As per company norms"
                    }
                  />
                  <OverviewItem
                    icon={<WorkIcon />}
                    label="Job Type"
                    value={selectedJob.jobType || "Full-time"}
                  />
                  <OverviewItem
                    icon={<CalendarMonthIcon />}
                    label="Application Deadline"
                    value={formatDate(selectedJob.deadline)}
                  />
                </Grid>

                {/* JOB DESCRIPTION */}
                {selectedJob.description && (
                  <>
                    <Divider sx={{ my: 2.5, borderColor: "#E2E8F0" }} />
                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                      <DescriptionIcon sx={{ fontSize: 18, color: "#1E40AF" }} />
                      <Typography fontSize={14} fontWeight={700} color="#0F172A">
                        Job Description
                      </Typography>
                    </Stack>
                    <Typography
                      fontSize={13.5}
                      color="#334155"
                      sx={{ whiteSpace: "pre-line", lineHeight: 1.65 }}
                    >
                      {selectedJob.description}
                    </Typography>
                  </>
                )}

                <Divider sx={{ my: 2.5, borderColor: "#E2E8F0" }} />

                {/* ELIGIBILITY CRITERIA */}
                <Stack direction="row" spacing={1} alignItems="center" mb={1.5}>
                  <SchoolIcon sx={{ fontSize: 18, color: "#1E40AF" }} />
                  <Typography fontSize={14} fontWeight={700} color="#0F172A">
                    Eligibility Criteria
                  </Typography>
                </Stack>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    borderRadius: 2.5,
                    bgcolor: "#F8FAFC",
                    borderColor: "#E2E8F0",
                  }}
                >
                  <Grid container spacing={1.5}>
                    <CriteriaRow
                      label="Minimum CGPA"
                      value={selectedJob.eligibility?.minCgpa ?? 0}
                    />
                    <CriteriaRow
                      label="Minimum Percentage"
                      value={
                        selectedJob.eligibility?.minPercentage != null
                          ? `${selectedJob.eligibility.minPercentage}%`
                          : "0%"
                      }
                    />
                    <CriteriaRow
                      label="Maximum Backlogs"
                      value={selectedJob.eligibility?.maxBacklogs ?? 0}
                    />
                    <CriteriaRow
                      label="Passing Year"
                      value={
                        selectedJob.eligibility?.passingYear || "All batches"
                      }
                    />
                    <CriteriaRow
                      label="Eligible Departments"
                      value={
                        selectedJob.eligibility?.departments?.length
                          ? selectedJob.eligibility.departments.join(", ")
                          : selectedJob.eligibility?.department
                            ? [].concat(selectedJob.eligibility.department).join(", ")
                            : "All departments"
                      }
                    />
                    <CriteriaRow
                      label="Eligible Branches"
                      value={
                        selectedJob.eligibility?.branches?.length
                          ? selectedJob.eligibility.branches.join(", ")
                          : "All branches"
                      }
                    />
                    {/* <CriteriaRow
                      label="Eligible Degrees"
                      value={
                        selectedJob.eligibility?.degrees?.length
                          ? selectedJob.eligibility.degrees.join(", ")
                          : "All degrees"
                      }
                    /> */}
                  </Grid>
                </Paper>

                {/* WHY NOT ELIGIBLE */}
                {selectedJob.eligible !== true && (
                  <Alert severity="error" sx={{ mt: 2.5, borderRadius: 2 }}>
                    <Typography fontWeight={700} fontSize={13.5} mb={0.5}>
                      Why are you not eligible?
                    </Typography>
                    <Stack spacing={0.5}>
                      {getReasons(selectedJob).map((reason, index) => (
                        <Typography key={index} fontSize={13}>
                          • {reason}
                        </Typography>
                      ))}
                    </Stack>
                    <Typography fontSize={12.5} mt={1} fontWeight={500}>
                      Please update your student profile if any academic details
                      are outdated.
                    </Typography>
                  </Alert>
                )}

                {/* ELIGIBLE MESSAGE */}
                {selectedJob.eligible === true &&
                  !selectedJob.applicationStatus &&
                  !(selectedJob.deadlinePassed || selectedJob.isExpired) && (
                    <Alert severity="success" sx={{ mt: 2.5, borderRadius: 2 }}>
                      Your academic profile meets all eligibility criteria for
                      this drive.
                    </Alert>
                  )}

                {/* DEADLINE WARNING */}
                {(selectedJob.deadlinePassed || selectedJob.isExpired) && (
                  <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                    Application deadline has passed. You cannot apply.
                  </Alert>
                )}

                {/* ALREADY APPLIED */}
                {selectedJob.applicationStatus && (
                  <Alert severity="info" sx={{ mt: 2, borderRadius: 2 }}>
                    You have already applied for this job. Current status:{" "}
                    <b>{selectedJob.applicationStatus}</b>
                  </Alert>
                )}
              </DialogContent>

              <DialogActions
                sx={{
                  px: 3,
                  py: 2,
                  borderTop: "1px solid #E2E8F0",
                  bgcolor: "#F8FAFC",
                  justifyContent: "space-between",
                }}
              >
                <Button
                  variant="outlined"
                  onClick={handleClose}
                  disabled={Boolean(applying)}
                  sx={{
                    textTransform: "none",
                    fontWeight: 600,
                    borderRadius: 2,
                    borderColor: "#CBD5E1",
                    color: "#334155",
                  }}
                >
                  Close
                </Button>

                <Button
                  variant="contained"
                  disabled={
                    selectedJob.eligible !== true ||
                    selectedJob.deadlinePassed ||
                    selectedJob.isExpired ||
                    Boolean(selectedJob.applicationStatus) ||
                    applying === selectedJob._id
                  }
                  onClick={() => handleApply(selectedJob)}
                  sx={{
                    px: 3,
                    borderRadius: 2,
                    textTransform: "none",
                    fontWeight: 600,
                    bgcolor: "#1E40AF",
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#1D4ED8", boxShadow: "none" },
                  }}
                >
                  {applying === selectedJob._id
                    ? "Applying..."
                    : selectedJob.applicationStatus
                      ? "Already Applied"
                      : selectedJob.deadlinePassed || selectedJob.isExpired
                        ? "Deadline Passed"
                        : selectedJob.eligible
                          ? "Apply Now"
                          : "Not Eligible"}
                </Button>
              </DialogActions>
            </>
          )}
        </Dialog>
      </Box>
    </Box>
  );
};

export default Jobs;
