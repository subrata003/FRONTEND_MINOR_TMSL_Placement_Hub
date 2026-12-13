import React, { useCallback, useEffect, useState } from "react";
import useAutoRefresh from "../../hooks/useAutoRefresh";

import {
  Box,
  Button,
  Card,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  Typography,
  MenuItem,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  IconButton,
  CircularProgress,
  Tooltip,
  Stack,
  TableContainer,
  Paper,
  Autocomplete,
  
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DownloadIcon from "@mui/icons-material/Download";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CloseIcon from "@mui/icons-material/Close";
import LockIcon from "@mui/icons-material/Lock";
import { Work } from "@mui/icons-material";      // ✅




import {
  getAllJobs,
  getAllCompanies,
  addJob,
  updateJob,
  deleteJob,
} from "../../api/api";

import { toast } from "react-toastify";
import { branches, departments } from "../../data/data";

// ================= INITIAL FORM =================

const initialForm = {
  company: "",
  title: "",
  description: "",
  jobType: "Full-time",
  location: "",
  package: "",
  minCgpa: 0,
  minPercentage: 0,
  maxBacklogs: 0,
  departments: [],
  branches: [],
  degrees: [],
  passingYear: "",
  deadline: "",
  status: "Open",
};


// ================= COMPONENT =================

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [companies, setCompanies] = useState([]);

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [now] = useState(() => Date.now());

  // Confirmation popup
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);

  // ================= FETCH DATA =================
  const templateBtnSx = {
  height: 38,
  px: 1.8,
  borderRadius: 2,
  textTransform: "none",
  fontWeight: 600,
  fontSize: 13,
  color: "#334155",
  borderColor: "#E2E8F0",
  bgcolor: "#FFFFFF",
  "&:hover": {
    bgcolor: "#F8FAFC",
    borderColor: "#CBD5E1",
  },
};

  const fetchData = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const [jobRes, companyRes] = await Promise.all([
        getAllJobs(),
        getAllCompanies(),
      ]);

      const jobData = Array.isArray(jobRes.data)
        ? jobRes.data
        : jobRes.data?.jobs || [];

      const companyData = Array.isArray(companyRes.data)
        ? companyRes.data
        : companyRes.data?.companies || [];

      setJobs(jobData);
      setCompanies(companyData);

    } catch (err) {
      if (!silent) {
        toast.error(
          err.response?.data?.message ||
          "Failed to load jobs and companies."
        );
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchData]);

  useAutoRefresh(fetchData, {
    intervalMs: 15000,
    enabled: !open && !confirmOpen,
  });
  // MAKAUT: Percentage = (CGPA − 0.75) × 10
  const cgpaToPercentage = (cgpa) => {
    const c = parseFloat(cgpa);
    if (isNaN(c) || c <= 0) return '';
    return Math.min(100, Math.max(0, (c - 0.75) * 10)).toFixed(2);
  };

  // ================= FORM INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'minCgpa' && { minPercentage: cgpaToPercentage(value) }),
    }));
  };

  // ================= ADD JOB =================

  const handleAdd = () => {
    setEditId(null);
    setForm({ ...initialForm });
    setOpen(true);
  };

  // ================= EDIT JOB =================

  const handleEdit = (job) => {
    setEditId(job._id);

    setForm({
      company: job.company?._id || job.company || "",
      title: job.title || "",
      description: job.description || "",
      jobType: job.jobType || "Full-time",
      location: job.location || "",
      package: job.package ?? "",
      minCgpa: job.eligibility?.minCgpa ?? 0,
      minPercentage: job.eligibility?.minPercentage ?? 0,
      maxBacklogs: job.eligibility?.maxBacklogs ?? 0,
      departments: job.eligibility?.departments || [],
      branches: job.eligibility?.branches || [],
      degrees: job.eligibility?.degrees || [],
      passingYear: job.eligibility?.passingYear ?? "",
      deadline: job.deadline
        ? new Date(job.deadline).toISOString().slice(0, 10)
        : "",
      status: job.status || "Open",
    });

    setOpen(true);
  };


  //////

  // 
  // ================= CLOSE FORM =================

  const handleCloseForm = () => {
    if (saving) return;

    setOpen(false);
    setEditId(null);
    setForm({ ...initialForm });
  };

  // ================= ADD / UPDATE JOB =================

  const handleSubmit = async () => {
    if (!form.company || !form.title.trim() || !form.deadline) {
      toast.warning("Please fill all required fields.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        company: form.company,
        title: form.title.trim(),
        description: form.description,
        jobType: form.jobType,
        location: form.location,
        package:
          form.package === "" ? 0 : Number(form.package),

        eligibility: {
          minCgpa: Number(form.minCgpa),
          minPercentage: Number(form.minPercentage),
          maxBacklogs: Number(form.maxBacklogs),
          departments: Array.isArray(form.departments) ? form.departments : [],
          branches: Array.isArray(form.branches) ? form.branches : [],
          degrees: Array.isArray(form.degrees) ? form.degrees : [],
          ...(form.passingYear ? { passingYear: Number(form.passingYear) } : {}),
        },

        deadline: form.deadline,
        status: form.status,
      };

      if (editId) {
        await updateJob(editId, payload);
        toast.success("Job updated successfully!");
      } else {
        await addJob(payload);
        toast.success("New job created successfully!");
      }

      setOpen(false);
      setEditId(null);
      setForm({ ...initialForm });

      await fetchData();

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Failed to save job."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= OPEN CONFIRMATION =================

  const openConfirmation = (action, job) => {
    setPendingAction(action);
    setSelectedJob(job);
    setConfirmOpen(true);
  };

  // ================= CONFIRM ACTION =================

  const handleConfirmAction = async () => {
    if (!selectedJob || !pendingAction) return;

    try {
      setSaving(true);

      if (pendingAction === "Close") {
        await updateJob(selectedJob._id, {
          status: "Closed",
        });

        toast.success("Job closed successfully!");
      }

      if (pendingAction === "Reopen") {
        await updateJob(selectedJob._id, {
          status: "Open",
        });

        toast.success("Job reopened successfully!");
      }

      if (pendingAction === "Delete") {
        await deleteJob(selectedJob._id);

        toast.success("Job deleted successfully!");
      }

      setConfirmOpen(false);
      setSelectedJob(null);
      setPendingAction("");

      await fetchData();

    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        (pendingAction === "Delete"
          ? "Unable to delete job. Jobs with applications may not be deleted."
          : "Operation failed.")
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= CLOSE CONFIRMATION =================

  const handleCloseConfirmation = () => {
    if (saving) return;

    setConfirmOpen(false);
    setSelectedJob(null);
    setPendingAction("");
  };


  //================dilog box for confirmation========================

  const dialogInputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: 2,
      backgroundColor: "#FFFFFF",
      "&:hover fieldset": {
        borderColor: "#4055C8",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#4055C8",
      },
    },
    "& .MuiInputLabel-root.Mui-focused": {
      color: "#4055C8",
    },
  };


  // ================= TEMPLATE DOWNLOAD =================

  const downloadTemplate = (type) => {
    try {
      const headers = ["Roll Number"];

      const csvContent =
        headers.map((value) => `"${value}"`).join(",") + "\n13071025119\n";

      const blob = new Blob(
        [csvContent],
        { type: "text/csv;charset=utf-8;" }
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `${type}_Template.csv`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);

      toast.success(`${type} template downloaded!`);

    } catch {
      toast.error("Unable to download template.");
    }
  };

  // ================= DATE FORMAT =================

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // ================= JOB STATUS =================

  const isResultDeclared = (job) =>
    job.resultDeclared === true ||
    job.resultsDeclared === true ||
    job.status === "Results Declared";

  const isExpired = (job) => {
    if (!job.deadline) return false;

    const deadline = new Date(job.deadline);
    deadline.setHours(23, 59, 59, 999);

    return deadline.getTime() < now;
  };

  const getStatus = (job) => {
    if (isResultDeclared(job)) return "Results Declared";

    if (isExpired(job)) return "Expired";

    return job.status || "Closed";
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Open":
        return {
          backgroundColor: "#E4F6EA",
          color: "#188344",
        };

      case "Expired":
        return {
          backgroundColor: "#FFF1D6",
          color: "#946200",
        };

      case "Results Declared":
        return {
          backgroundColor: "#EEEEEE",
          color: "#555555",
        };

      default:
        return {
          backgroundColor: "#FCE8E8",
          color: "#B42318",
        };
    }
  };

  // ================= UI =================

  return (
    <Container
      maxWidth="xl"
      sx={{
        py: { xs: 2, md: 3 },
        px: { xs: 1, sm: 2, md: 3 },
      }}
    >
      {/* ================= HEADER ================= */}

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
    direction={{ xs: "column", md: "row" }}
    justifyContent="space-between"
    alignItems={{ xs: "flex-start", md: "center" }}
    spacing={2}
  >
    {/* LEFT: ICON + TITLE */}
    <Stack direction="row" spacing={1.8} alignItems="center" sx={{ minWidth: 0 }}>
      <Box
        sx={{
          width: 48,
          height: 48,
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
      <Work sx={{ fontSize: 24 }} />
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: { xs: 20, md: 23 },
            fontWeight: 750,
            color: "#0F172A",
            letterSpacing: "-0.5px",
            lineHeight: 1.25,
          }}
        >
          Jobs & Eligibility
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#64748B", mt: 0.4 }}>
          Create drives, set eligibility rules and manage results.
        </Typography>
      </Box>
    </Stack>

    {/* RIGHT: ACTIONS */}
    <Stack
      direction="row"
      spacing={1}
      flexWrap="wrap"
      useFlexGap
      alignItems="center"
    >
      <Button
        variant="outlined"
        size="small"
        startIcon={<DownloadIcon sx={{ fontSize: 18 }} />}
        onClick={() => downloadTemplate("Shortlist")}
        sx={templateBtnSx}
      >
        Shortlist Template
      </Button>

      <Button
        variant="outlined"
        size="small"
        startIcon={<DownloadIcon sx={{ fontSize: 18 }} />}
        onClick={() => downloadTemplate("Selection")}
        sx={templateBtnSx}
      >
        Selection Template
      </Button>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={handleAdd}
        sx={{
          height: 38,
          px: 2.5,
          borderRadius: 2,
          bgcolor: "#4055C8",
          textTransform: "none",
          fontWeight: 650,
          fontSize: 13.5,
          boxShadow: "0 4px 12px rgba(64, 85, 200, 0.25)",
          "&:hover": {
            bgcolor: "#3045B5",
            boxShadow: "0 6px 16px rgba(64, 85, 200, 0.32)",
          },
        }}
      >
        Create Job
      </Button>
    </Stack>
  </Stack>
</Paper>

      {/* ================= JOB TABLE ================= */}

      <Card
        elevation={0}
        sx={{
          border: "1px solid #E8EAF0",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            width: "100%",
            overflowX: "auto",
          }}
        >
          <Table
            sx={{
              minWidth: 1150,

              "& .MuiTableCell-root": {
                borderBottom: "1px solid #EEEEEE",
                px: 1.5,
                py: 1.8,
              },
            }}
          >
            {/* TABLE HEADER */}

            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#F3F5F9",
                }}
              >
                {[
                  "Company",
                  "Role",
                  "Package",
                  "Eligibility",
                  "Deadline",
                  "Applicants",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <TableCell
                    key={heading}
                    sx={{
                      fontWeight: 700,
                      color: "#343A40",
                      fontSize: 13,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {heading}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>

            {/* TABLE BODY */}

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <CircularProgress size={28} />
                    <Typography mt={1} color="text.secondary">
                      Loading jobs...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : jobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography py={3} color="text.secondary">
                      No jobs available. Create your first job.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                jobs.map((job) => {
                  const status = getStatus(job);
                  const declared = isResultDeclared(job);

                  return (
                    <TableRow
                      key={job._id}
                      hover
                      sx={{
                        "&:hover": {
                          backgroundColor: "#F8FAFF",
                        },
                      }}
                    >
                      {/* COMPANY */}

                      <TableCell>
                        <Typography
                          fontSize={13}
                          fontWeight={600}
                          color="#30343B"
                        >
                          {job.company?.name || "Unknown"}
                        </Typography>
                      </TableCell>

                      {/* ROLE */}

                      <TableCell>
                        <Typography
                          fontSize={13}
                          fontWeight={600}
                        >
                          {job.title}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                        >
                          {job.jobType || "Full-time"}
                        </Typography>
                      </TableCell>

                      {/* PACKAGE */}

                      <TableCell>
                        <Typography
                          fontSize={13}
                          whiteSpace="nowrap"
                        >
                          {job.package != null && job.package !== ""
                            ? `${job.package} LPA`
                            : "—"}
                        </Typography>
                      </TableCell>

                      {/* ELIGIBILITY */}

                      <TableCell sx={{ minWidth: 210 }}>
                        <Typography fontSize={12}>
                          CGPA ≥ {job.eligibility?.minCgpa ?? 0}
                          {" · "}
                          {job.eligibility?.minPercentage ?? 0}%
                          {" · "}
                          Backlogs ≤ {job.eligibility?.maxBacklogs ?? 0}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                          sx={{
                            mt: 0.5,
                            maxWidth: 220,
                            whiteSpace: "normal",
                          }}
                        >
                          Dept:{" "}
                          {job.eligibility?.departments?.length
                            ? job.eligibility.departments.join(", ")
                            : "All"}
                          {" · "}
                          Branch:{" "}
                          {job.eligibility?.branches?.length
                            ? job.eligibility.branches.join(", ")
                            : "All"}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                          sx={{
                            maxWidth: 220,
                            whiteSpace: "normal",
                          }}
                        >
                          Degree:{" "}
                          {job.eligibility?.degrees?.length
                            ? job.eligibility.degrees.join(", ")
                            : "All"}
                        </Typography>

                        <Typography
                          fontSize={11}
                          color="text.secondary"
                        >
                          Batch {job.eligibility?.passingYear || "—"}
                        </Typography>
                      </TableCell>

                      {/* DEADLINE */}

                      <TableCell>
                        <Typography
                          fontSize={12}
                          whiteSpace="nowrap"
                        >
                          {formatDate(job.deadline)}
                        </Typography>

                        {isExpired(job) && !declared && (
                          <Typography
                            fontSize={11}
                            color="error.main"
                          >
                            Expired
                          </Typography>
                        )}
                      </TableCell>

                      {/* APPLICANTS */}

                      <TableCell>
                        <Typography fontSize={13}>
                          {job.applicationCount ?? 0}
                        </Typography>
                      </TableCell>

                      {/* STATUS */}

                      <TableCell>
                        <Chip
                          size="small"
                          icon={
                            declared ? (
                              <LockIcon
                                sx={{ fontSize: "14px !important" }}
                              />
                            ) : undefined
                          }
                          label={status}
                          sx={{
                            ...getStatusStyle(status),
                            fontWeight: 600,
                            fontSize: 11,
                            height: 25,
                            whiteSpace: "nowrap",
                          }}
                        />
                      </TableCell>

                      {/* ACTIONS */}

                      <TableCell>
                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          sx={{ minWidth: "max-content" }}
                        >
                          {/* EDIT */}

                          <Tooltip title="Edit Job">
                            <Button
                              size="small"
                              onClick={() => handleEdit(job)}
                              disabled={declared}
                              sx={{
                                color: "#444",
                                textTransform: "none",
                                minWidth: "auto",
                                fontSize: 12,
                              }}
                            >
                              Edit
                            </Button>
                          </Tooltip>

                          {/* CLOSE / REOPEN */}

                          {job.status === "Open" ? (
                            <Tooltip title="Close Job">
                              <Button
                                size="small"
                                onClick={() =>
                                  openConfirmation("Close", job)
                                }
                                disabled={declared}
                                sx={{
                                  color: "#777",
                                  textTransform: "none",
                                  minWidth: "auto",
                                  fontSize: 12,
                                }}
                              >
                                Close
                              </Button>
                            </Tooltip>
                          ) : (
                            <Tooltip title="Reopen Job">
                              <Button
                                size="small"
                                onClick={() =>
                                  openConfirmation("Reopen", job)
                                }
                                disabled={declared}
                                sx={{
                                  color: "#444",
                                  textTransform: "none",
                                  minWidth: "auto",
                                  fontSize: 12,
                                }}
                              >
                                Reopen
                              </Button>
                            </Tooltip>
                          )}

                          {/* DECLARE FINAL */}

                          {!declared && job.status !== "Open" && (
                            <Tooltip title="Final result declaration">
                              <Button
                                size="small"
                                variant="contained"
                                startIcon={<EmojiEventsIcon />}
                                onClick={() =>
                                  toast.info(
                                    "Use the Results page to declare applicant results."
                                  )
                                }
                                sx={{
                                  whiteSpace: "nowrap",
                                  textTransform: "none",
                                  fontSize: 11,
                                  backgroundColor: "#6254C7",
                                  boxShadow: "none",
                                  "&:hover": {
                                    backgroundColor: "#5043AD",
                                  },
                                }}
                              >
                                Declare Final
                              </Button>
                            </Tooltip>
                          )}

                          {/* RESULTS DECLARED */}

                          {declared && (
                            <Chip
                              size="small"
                              icon={<LockIcon />}
                              label="Locked"
                            />
                          )}

                          {/* DELETE */}

                          <Tooltip title="Delete Job">
                            <span>
                              <Button
                                size="small"
                                variant="contained"
                                color="error"
                                disabled={declared}
                                onClick={() =>
                                  openConfirmation("Delete", job)
                                }
                                sx={{
                                  textTransform: "none",
                                  minWidth: "auto",
                                  fontSize: 12,
                                  boxShadow: "none",
                                  "&:hover": {
                                    boxShadow: "none",
                                  },
                                }}
                              >
                                Delete
                              </Button>
                            </span>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* TABLE FOOTER */}

        {!loading && jobs.length > 0 && (
          <Box
            px={2}
            py={1.5}
            borderTop="1px solid #EEEEEE"
          >
            <Typography
              fontSize={12}
              color="text.secondary"
            >
              Total {jobs.length} placement jobs
            </Typography>
          </Box>
        )}
      </Card>

      {/* ================= ADD / EDIT JOB DIALOG ================= */}

      {/*  */}

      <Dialog
        open={open}
        onClose={handleCloseForm}
        fullWidth
        maxWidth="md"
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 15px 45px rgba(30,64,175,0.15)",
            display: "flex",

          },
        }}
      >
        {/* HEADER */}
        <DialogTitle
          sx={{

            color: "#fff",
            background: "linear-gradient(135deg, #1565C0, #3949AB)",

          }}
        >
          <Stack direction="row" sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box>
              <Stack direction="row" spacing={1} alignItems="center">
                <Work />
                <Typography variant="h6" fontWeight={700}>
                  {editId ? "Edit Job Details" : "Create New Job"}
                </Typography>
              </Stack>

              <Typography variant="body2" sx={{ color: "#E3F2FD", mt: 0.5 }}>
                {editId
                  ? "Update job information and eligibility criteria"
                  : "Create a new placement opportunity for students"}
              </Typography>
            </Box>

            <IconButton
              onClick={handleCloseForm}
              disabled={saving}
              sx={{
                color: "#fff",
                backgroundColor: "rgba(255,255,255,0.15)",
                "&:hover": {
                  backgroundColor: "rgba(255,255,255,0.3)",
                },
              }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>
        </DialogTitle>

        {/* FORM CONTENT */}
        <DialogContent
          sx={{
            p: { xs: 2, sm: 3, md: 2 },
            backgroundColor: "#F7F9FE",
            // padding:" 24px 32px",

          }}
        >
          <Grid container spacing={4} sx={{ mt: 2 }}>

            {/* COMPANY INFORMATION */}
            <Grid size={{ xs: 12 }}>
              <Stack direction="row" spacing={1} alignItems="center">

                <Typography fontWeight={700} color="#1E40AF">
                  Company Information
                </Typography>
              </Stack>

            </Grid>

            <Grid size={{ xs: 12 }} sx={{ spacing: 1, height: "100%", width: "200px " }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Select Company"
                name="company"
                value={form.company}
                onChange={handleChange}
                required
                sx={dialogInputStyle}
              >
                {companies.map((company) => (
                  <MenuItem key={company._id} value={company._id}>
                    {company.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* JOB DETAILS */}
            <Grid size={{ xs: 12 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography fontWeight={700} color="#1E40AF">
                  Job Details
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Job Title"
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                sx={dialogInputStyle}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                label="Location"
                name="location"
                value={form.location}
                onChange={handleChange}
                sx={dialogInputStyle}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                multiline
                rows={3}
                size="small"
                label="Job Description"
                name="description"
                value={form.description}
                onChange={handleChange}
                sx={dialogInputStyle}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Job Type"
                name="jobType"
                value={form.jobType}
                onChange={handleChange}
                sx={dialogInputStyle}
              >
                <MenuItem value="Full-time">Full-time</MenuItem>
                <MenuItem value="Internship">Internship</MenuItem>
                <MenuItem value="Internship + PPO">Internship + PPO</MenuItem>
              </TextField>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Package (LPA)"
                name="package"
                value={form.package}
                onChange={handleChange}
                inputProps={{ min: 0 }}
                sx={dialogInputStyle}
              />
            </Grid>

            {/* DEPARTMENT AND BRANCH */}
            <Grid size={{ xs: 12 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography fontWeight={700} color="#1E40AF">
                  Department & Branch Eligibility
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Autocomplete
                multiple
                options={departments}
                value={form.departments || []}
                onChange={(event, newValue) =>
                  handleChange({
                    target: {
                      name: "departments",
                      value: newValue,
                    },
                  })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="small"
                    label="Eligible Departments"
                    placeholder="Select departments"
                    sx={dialogInputStyle}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <Autocomplete
                multiple
                options={branches}
                value={form.branches || []}
                onChange={(event, newValue) =>
                  handleChange({
                    target: {
                      name: "branches",
                      value: newValue,
                    },
                  })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="small"
                    label="Eligible Branches"
                    placeholder="Select branches"
                    sx={dialogInputStyle}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Autocomplete
                multiple
                options={["B.Tech", "M.Tech", "BCA", "MCA", "BBA", "MBA", "BHM", "Other"]}
                value={form.degrees || []}
                onChange={(event, newValue) =>
                  handleChange({
                    target: {
                      name: "degrees",
                      value: newValue,
                    },
                  })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="small"
                    label="Eligible Degrees (Optional)"
                    placeholder="Leave empty for all degrees"
                    sx={dialogInputStyle}
                  />
                )}
              />
            </Grid>

            {/* ELIGIBILITY */}
            <Grid size={{ xs: 12 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Typography fontWeight={700} color="#1E40AF">
                  Academic Eligibility Criteria
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Minimum CGPA"
                name="minCgpa"
                value={form.minCgpa}
                onChange={handleChange}
                inputProps={{ min: 0, max: 10, step: 0.01 }}
                sx={dialogInputStyle}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Minimum Percentage"
                name="minPercentage"
                value={form.minPercentage}
                inputProps={{ min: 0, max: 100 }}
                sx={dialogInputStyle}
                disabled
                helperText="Auto: (CGPA − 0.75) × 10"
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Maximum Backlogs"
                name="maxBacklogs"
                value={form.maxBacklogs}
                onChange={handleChange}
                inputProps={{ min: 0 }}
                sx={dialogInputStyle}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }} >
              <TextField
                fullWidth
                size="small"
                type="number"
                label="Passing Year"
                name="passingYear"
                value={form.passingYear}
                onChange={handleChange}
                placeholder="2027"
                sx={dialogInputStyle}
              />
            </Grid>

            {/* APPLICATION SETTINGS */}
            <Grid size={{ xs: 12 }} alignItems="center" sx={{ mt: 2 }}>
              <Stack direction="row" spacing={5} alignItems="center">
                <Typography fontWeight={700} color="#1E40AF">
                  Application Settings
                </Typography>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 6 }}>
              Application Deadline
              <TextField
                fullWidth
                size="small"
                type="date"
                // label="Application Deadline"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                required
                sx={dialogInputStyle}
              />

            </Grid>

            <Grid size={{ xs: 12, sm: 6 }} alignItems="center" sx={{ mt: 2 }}>
              <TextField
                select
                fullWidth
                size="small"
                label="Job Status"
                name="status"
                value={form.status}
                onChange={handleChange}
                sx={dialogInputStyle}
              >
                <MenuItem value="Open">Open</MenuItem>
                <MenuItem value="Closed">Closed</MenuItem>
              </TextField>
            </Grid>

          </Grid>
        </DialogContent>

        {/* FOOTER */}
        <DialogActions
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid #E5EAF5",
            backgroundColor: "#fff",
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            color="inherit"
            onClick={handleCloseForm}
            disabled={saving}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              px: 3,
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={
              saving ||
              !form.company ||
              !form.title.trim() ||
              !form.deadline
            }
            sx={{
              // background: "linear-gradient(135deg, #1565C0, #3949AB)",
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                background: "#283593",
                boxShadow: "none",
                // color: "#fff",

              },
            }}
          >
            {saving
              ? "Saving..."
              : editId
                ? "Update Job"
                : "Create Job"}
          </Button>
        </DialogActions>
      </Dialog>



      {/* ================= CONFIRMATION DIALOG ================= */}

      <Dialog
        open={confirmOpen}
        onClose={handleCloseConfirmation}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle
          sx={{
            fontWeight: 700,
            color:
              pendingAction === "Delete"
                ? "#DC2626"
                : "#303F9F",
          }}
        >
          Confirm {pendingAction}
        </DialogTitle>

        <DialogContent>
          <Typography color="text.secondary">
            Are you sure you want to{" "}
            {pendingAction?.toLowerCase()} the job{" "}
            <b>{selectedJob?.title}</b>?
          </Typography>

          {pendingAction === "Delete" && (
            <Typography
              color="error"
              fontSize={13}
              mt={1}
            >
              This action cannot be undone. Jobs with applications
              may be protected by your backend.
            </Typography>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            color="inherit"
            onClick={handleCloseConfirmation}
            disabled={saving}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color={
              pendingAction === "Delete"
                ? "error"
                : "primary"
            }
            onClick={handleConfirmAction}
            disabled={saving}
          >
            {saving
              ? "Processing..."
              : `Yes, ${pendingAction}`}
          </Button>
        </DialogActions>
      </Dialog>

    </Container>
  );
};

export default ManageJobs;
