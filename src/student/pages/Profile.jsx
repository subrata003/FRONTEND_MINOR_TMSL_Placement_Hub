import React, { useCallback, useEffect, useState } from "react";
import {
  Avatar,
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
  LinearProgress,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  AssignmentInd,
  Badge,
  BadgeOutlined,
  Business,
  CalendarMonth,
  CalendarMonthOutlined,
  CheckCircleRounded,
  Close,
  CloudUpload,
  Description,
  Download,
  Edit,
  EditOutlined,
  Email,
  Percent,
  Person,
  PersonOutlineRounded,
  Phone,
  Save,
  School,
  Visibility,
} from "@mui/icons-material";
import { toast } from "react-toastify";

import API, { getResumeBlobUrl, openResume } from "../../api/api.js";
import { branches, departments } from "../../data/data.js";

const DEGREES = ["B.Tech", "M.Tech", "BCA", "MCA", "BBA", "MBA", "BHM", "Other"];

const initialProfile = {
  name: "",
  rollNumber: "",
  phone: "",
  department: "",
  branch: "",
  degree: "",
  passingYear: "",
  cgpa: "",
  percentage: "",
  tenthPercentage: "",
  twelfthPercentage: "",
  backlogs: 0,
  resume: "",
  profileCompletion: 0,
};

const getProfileData = (data) => data?.profile || data?.student || data;

const getInitials = (name) => {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "ST";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const cardSx = {
  p: { xs: 2.5, sm: 3 },
  borderRadius: 3,
  border: "1px solid #E2E8F0",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.04)",
  backgroundColor: "#FFFFFF",
};

const FieldItem = ({
  icon,
  label,
  name,
  value,
  type = "text",
  inputProps = {},
  editing,
  onChange,
  disabled = false,
  options = null,
}) => (
  <Grid size={{ xs: 12, sm: 6, md: 4 }}>
    {editing ? (
      <TextField
        select={Boolean(options)}
        fullWidth
        size="small"
        label={label}
        name={name}
        type={options ? undefined : type}
        value={value ?? ""}
        onChange={onChange}
        disabled={disabled}
        inputProps={options ? undefined : inputProps}
        SelectProps={
          options
            ? {
              displayEmpty: true,
              MenuProps: { PaperProps: { sx: { maxHeight: 260 } } },
            }
            : undefined
        }
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            backgroundColor: disabled ? "#F8FAFC" : "#FFFFFF",
          },
        }}
      >
        {options && (
          <MenuItem value="" disabled>
            Select {label}
          </MenuItem>
        )}
        {options &&
          options.map((opt) => (
            <MenuItem key={opt} value={opt}>
              {opt}
            </MenuItem>
          ))}
      </TextField>
    ) : (
      <Box
        sx={{
          py: 1,
          px: 1.5,
          borderRadius: 2,
          backgroundColor: "#F8FAFC",
          border: "1px solid #F1F5F9",
          height: "100%",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={0.75} mb={0.4}>
          <Box sx={{ color: "#64748B", display: "flex", "& svg": { fontSize: 16 } }}>
            {icon}
          </Box>
          <Typography fontSize={12} fontWeight={500} color="#64748B">
            {label}
          </Typography>
        </Stack>
        <Typography
          fontSize={14.5}
          fontWeight={600}
          color={
            value !== "" && value !== null && value !== undefined
              ? "#0F172A"
              : "#94A3B8"
          }
          sx={{ overflowWrap: "anywhere" }}
        >
          {value !== "" && value !== null && value !== undefined
            ? value
            : "Not provided"}
        </Typography>
      </Box>
    )}
  </Grid>
);
const sectionTitleSx = {
  fontSize: 17,
  fontWeight: 700,
  color: "#172033",
  letterSpacing: "-0.3px",
};
const primaryButtonSx = {
  px: 2.5,
  py: 1,
  borderRadius: "8px",
  bgcolor: "#1E40AF",
  fontWeight: 600,
  fontSize: 13,
  textTransform: "none",
  boxShadow: "none",
  "&:hover": {
    bgcolor: "#1D4ED8",
    boxShadow: "none",
  },
};



const Profile = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [originalProfile, setOriginalProfile] = useState(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);
  const [resumePreviewUrl, setResumePreviewUrl] = useState("");
  const [resumeLoading, setResumeLoading] = useState(false);

  useEffect(() => {
    return () => {
      if (resumePreviewUrl) {
        window.URL.revokeObjectURL(resumePreviewUrl);
      }
    };
  }, [resumePreviewUrl]);

  const handleViewResume = async () => {
    try {
      setResumeLoading(true);
      const url = await getResumeBlobUrl("me");
      if (resumePreviewUrl) {
        window.URL.revokeObjectURL(resumePreviewUrl);
      }
      setResumePreviewUrl(url);
    } catch (err) {
      toast.error(err.message || "Unable to view resume.");
    } finally {
      setResumeLoading(false);
    }
  };
  const cgpaToPercentage = (cgpa) => {
    const c = parseFloat(cgpa);
    if (isNaN(c) || c <= 0) return '';
    return Math.min(100, Math.max(0, (c - 0.75) * 10)).toFixed(2);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'cgpa' && { percentage: cgpaToPercentage(value) }),
    }));
  };

  const handleCloseResumePreview = () => {
    if (resumePreviewUrl) {
      window.URL.revokeObjectURL(resumePreviewUrl);
    }
    setResumePreviewUrl("");
  };

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      const response = await API.get("/students/me");
      const data = getProfileData(response.data);

      let registeredUser = {};
      try {
        registeredUser = JSON.parse(localStorage.getItem("loggedUser") || "{}");
      } catch {
        registeredUser = {};
      }

      const updatedProfile = {
        ...initialProfile,
        ...data,
        rollNumber: data.rollNumber || registeredUser.rollNumber || "",
        phone: data.phone ?? data.phoneNumber ?? "",
        department: data.department ?? "",
        branch: data.branch ?? "",
        degree: data.degree ?? "",
        passingYear: data.passingYear ?? "",
        cgpa: data.cgpa ?? "",
        percentage: data.percentage ?? "",
        tenthPercentage: data.tenthPercentage ?? "",
        twelfthPercentage: data.twelfthPercentage ?? "",
        backlogs: data.backlogs ?? 0,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load student profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProfile();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchProfile]);

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setProfile((prev) => ({ ...prev, [name]: value }));
  // };

  const handleEdit = () => {
    setOriginalProfile({ ...profile });
    setEditing(true);
  };

  const handleCancel = () => {
    setProfile({ ...originalProfile });
    setEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      const payload = {
        name: profile.name.trim(),
        phone: profile.phone,
        department: profile.department,
        branch: profile.branch,
        degree: profile.degree,
        cgpa: profile.cgpa,
        percentage: profile.percentage,
        tenthPercentage: profile.tenthPercentage,
        twelfthPercentage: profile.twelfthPercentage,
        backlogs: profile.backlogs,
      };

      const response = await API.put("/students/me", payload);
      const data = getProfileData(response.data);
      const updatedProfile = { ...profile, ...data };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
      setEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      toast.error("Please select a valid PDF file.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Resume size must not exceed 2 MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append("resume", file);

      const response = await API.post("/students/me/resume", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const uploadedResume = response.data?.resume;
      if (!uploadedResume) {
        throw new Error("Resume was not returned by server.");
      }

      const newCompletion = response.data?.profileCompletion;

      setProfile((prev) => ({
        ...prev,
        resume: uploadedResume,
        profileCompletion: newCompletion ?? prev.profileCompletion,
      }));
      setOriginalProfile((prev) => ({
        ...prev,
        resume: uploadedResume,
        profileCompletion: newCompletion ?? prev.profileCompletion,
      }));

      toast.success("Resume uploaded successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Resume upload failed."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const getEmail = () => {
    if (profile.user?.email) return profile.user.email;
    try {
      const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
      return user.email || "Student Account";
    } catch {
      return "Student Account";
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1.5,
        }}
      >
        <CircularProgress size={32} />
        <Typography fontSize={14} color="text.secondary">
          Loading your profile...
        </Typography>
      </Box>
    );
  }

  const completion = Math.min(
    100,
    Math.max(0, Number(profile.profileCompletion) || 0)
  );

  const hasResume = Boolean(
    profile.resume &&
    (typeof profile.resume === "string"
      ? profile.resume
      : profile.resume?.url)
  );

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F5F7FB",
        p: { xs: 1.5, sm: 2.5, md: 3 },
      }}
    >
      <Box sx={{ maxWidth: 1150, mx: "auto" }}>

        {/* PAGE TITLE */}



        {/* ================= PROFILE OVERVIEW ================= */}


        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3.5 },
            borderRadius: 3,
            border: "1px solid #E2E8F0",
            background: "#FFFFFF",
            boxShadow: "0 2px 12px rgba(15, 23, 42, 0.04)",
          }}
        >
          <Grid container spacing={3} alignItems="center">

            {/* STUDENT PROFILE */}
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2.5}
                alignItems="center"
                textAlign={{ xs: "center", sm: "left" }}
              >
                <Avatar
                  sx={{
                    width: 82,
                    height: 82,
                    bgcolor: "#EFF6FF",
                    color: "#1D4ED8",
                    fontSize: 27,
                    fontWeight: 700,
                    border: "1px solid #DBEAFE",
                  }}
                >
                  {getInitials(profile.name)}
                </Avatar>

                <Box minWidth={0} flex={1}>
                  <Typography
                    sx={{
                      fontSize: { xs: 21, sm: 24 },
                      fontWeight: 750,
                      color: "#0F172A",
                      letterSpacing: "-0.6px",
                      lineHeight: 1.3,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {profile.name || "Student Name"}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={0.8}
                    alignItems="center"
                    justifyContent={{
                      xs: "center",
                      sm: "flex-start",
                    }}
                    mt={0.8}
                  >
                    <Email sx={{ fontSize: 16, color: "#94A3B8" }} />

                    <Typography
                      sx={{
                        fontSize: 13,
                        color: "#64748B",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {getEmail()}
                    </Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    spacing={1}
                    mt={1.8}
                    flexWrap="wrap"
                    useFlexGap
                    justifyContent={{
                      xs: "center",
                      sm: "flex-start",
                    }}
                  >
                    {profile.rollNumber && (
                      <Chip
                        icon={<BadgeOutlined sx={{ fontSize: 15 }} />}
                        label={`Roll No. ${profile.rollNumber}`}
                        size="small"
                        sx={{
                          bgcolor: "#F1F5F9",
                          color: "#334155",
                          fontWeight: 600,
                          borderRadius: 1.5,
                          fontSize: 11,
                          height: 27,
                          "& .MuiChip-icon": { color: "#64748B" },
                        }}
                      />
                    )}

                    {profile.passingYear && (
                      <Chip
                        icon={<CalendarMonthOutlined sx={{ fontSize: 15 }} />}
                        label={`Batch ${profile.passingYear}`}
                        size="small"
                        sx={{
                          bgcolor: "#EFF6FF",
                          color: "#1D4ED8",
                          fontWeight: 600,
                          borderRadius: 1.5,
                          fontSize: 11,
                          height: 27,
                          "& .MuiChip-icon": { color: "#2563EB" },
                        }}
                      />
                    )}
                  </Stack>
                </Box>
              </Stack>
            </Grid>

            {/* PROFILE COMPLETION */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  pl: { xs: 0, md: 3 },
                  pt: { xs: 2.5, md: 0 },
                  borderTop: {
                    xs: "1px solid #E2E8F0",
                    md: "none",
                  },
                  borderLeft: {
                    xs: "none",
                    md: "1px solid #E2E8F0",
                  },
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mb={1.5}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: "#334155",
                      }}
                    >
                      Profile Completion
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: 11,
                        color: "#94A3B8",
                        mt: 0.4,
                      }}
                    >
                      Keep your profile updated
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      fontSize: 23,
                      fontWeight: 750,
                      color: completion >= 80 ? "#15803D" : "#2563EB",
                      letterSpacing: "-0.8px",
                    }}
                  >
                    {completion}%
                  </Typography>
                </Stack>

                <LinearProgress
                  variant="determinate"
                  value={Math.min(100, Math.max(0, completion || 0))}
                  sx={{
                    height: 9,
                    borderRadius: 10,
                    bgcolor: "#F1F5F9",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 10,
                      bgcolor: completion >= 80 ? "#16A34A" : "#2563EB",
                      transition: "transform 0.5s ease",
                    },
                  }}
                />

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  mt={1.5}
                >
                  <Typography
                    sx={{
                      fontSize: 11,
                      color: "#64748B",
                      lineHeight: 1.5,
                    }}
                  >
                    {completion >= 80
                      ? "Your profile is almost ready for placements."
                      : "Complete your details and upload your resume."}
                  </Typography>

                  {completion >= 80 && (
                    <CheckCircleRounded
                      sx={{ fontSize: 18, color: "#16A34A", ml: 1 }}
                    />
                  )}
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Paper>


        {/* ================= PERSONAL & ACADEMIC DETAILS ================= */}


        <Paper
          elevation={0}
          sx={{
            mt: 2.5,
            p: { xs: 2, sm: 3 },
            borderRadius: 3,
            bgcolor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            boxShadow: "0 2px 12px rgba(15,23,42,0.035)",
          }}
        >
          {/* HEADER */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            spacing={2}
            mb={3}
          >

            <Box sx={{ padding: "10px" }}>
              <Stack direction="row" alignItems="center" spacing={1.9}>
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: "12px",
                    bgcolor: "#EFF6FF",
                    border: "1px solid #DBEAFE",
                    color: "#2563EB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PersonOutlineRounded sx={{ fontSize: 22 }} />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      fontSize: { xs: 16, sm: 18 },
                      fontWeight: 750,
                      color: "#0F172A",
                      letterSpacing: "-0.45px",
                      lineHeight: 1.4,
                    }}
                  >
                    Personal & Academic Details
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 12,
                      color: "#64748B",
                      mt: 0.3,
                      lineHeight: 1.5,
                    }}
                  >
                    Your personal profile and academic information
                  </Typography>
                </Box>
              </Stack>
            </Box>


            {!editing ? (
              <Button
                variant="outlined"
                size="medium"
                startIcon={<EditOutlined fontSize="small" />}
                onClick={handleEdit}
                sx={{
                  borderRadius: 2,
                  borderColor: "#CBD5E1",
                  color: "#334155",
                  fontSize: 12.5,
                  fontWeight: 650,
                  textTransform: "none",
                  "&:hover": {
                    borderColor: "#2563EB",
                    color: "#2563EB",
                    bgcolor: "#EFF6FF",
                  },
                }}
              >
                Edit Profile
              </Button>
            ) : (
              <Chip
                icon={<EditOutlined sx={{ fontSize: 15 }} />}
                label="Editing Mode"
                size="small"
                sx={{
                  bgcolor: "#FFF7ED",
                  color: "#C2410C",
                  fontWeight: 650,
                  borderRadius: 1.5,
                  height: 29,
                  "& .MuiChip-icon": { color: "#C2410C" },
                }}
              />
            )}
          </Stack>

          <Divider sx={{ borderColor: "#E8EDF4", mb: 3 }} />

          <Box component="form" onSubmit={handleSubmit}>

            {/* PERSONAL INFORMATION */}
            <Box mb={2.5}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 4,
                    height: 19,
                    borderRadius: 2,
                    bgcolor: "#2563EB",
                  }}
                />
                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 750,
                    color: "#334155",
                    letterSpacing: 0.7,
                  }}
                >
                  PERSONAL INFORMATION
                </Typography>
              </Stack>

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#94A3B8",
                  mt: 0.7,
                  ml: 1.5,
                }}
              >
                Basic details used for your student account.
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              <FieldItem
                icon={<Person />}
                label="Full Name"
                name="name"
                value={profile.name}
                editing={editing}
                onChange={handleChange}
              />

              <FieldItem
                icon={<Badge />}
                label="Roll Number"
                name="rollNumber"
                value={profile.rollNumber}
                editing={editing}
                onChange={handleChange}
                disabled
              />

              <FieldItem
                icon={<Phone />}
                label="Phone Number"
                name="phone"
                value={profile.phone}
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  maxLength: 10,
                  inputMode: "numeric",
                }}
              />

              <FieldItem
                icon={<Business />}
                label="Department"
                name="department"
                value={profile.department}
                options={departments}
                editing={editing}
                onChange={handleChange}
              />
            </Grid>

            {/* ACADEMIC INFORMATION */}
            <Box mt={4} mb={2.5}>
              <Divider sx={{ borderColor: "#E8EDF4", mb: 3 }} />

              <Stack direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 4,
                    height: 19,
                    borderRadius: 2,
                    bgcolor: "#2563EB",
                  }}
                />

                <Typography
                  sx={{
                    fontSize: 12,
                    fontWeight: 750,
                    color: "#334155",
                    letterSpacing: 0.7,
                  }}
                >
                  ACADEMIC INFORMATION
                </Typography>
              </Stack>

              <Typography
                sx={{
                  fontSize: 12,
                  color: "#94A3B8",
                  mt: 0.7,
                  ml: 1.5,
                }}
              >
                Your qualification, academic performance and eligibility details.
              </Typography>
            </Box>

            <Grid container spacing={2.5}>
              <FieldItem
                icon={<School />}
                label="Degree"
                name="degree"
                value={profile.degree}
                options={DEGREES}
                editing={editing}
                onChange={handleChange}
              />

              <FieldItem
                icon={<School />}
                label="Branch"
                name="branch"
                value={profile.branch}
                options={branches}
                editing={editing}
                onChange={handleChange}
              />

              <FieldItem
                icon={<CalendarMonth />}
                label="Passing Year"
                name="passingYear"
                value={profile.passingYear}
                type="number"
                editing={editing}
                onChange={handleChange}
                disabled
              />

              <FieldItem
                icon={<Percent />}
                label="Current CGPA"
                name="cgpa"
                value={profile.cgpa}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 10,
                  step: 0.01,
                }}
              />

              <FieldItem
                icon={<Percent />}
                label="Overall Percentage"
                name="percentage"
                value={profile.percentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{ min: 0, max: 100, step: 0.01 }}
                disabled
              />

              <FieldItem
                icon={<School />}
                label="10th Percentage"
                name="tenthPercentage"
                value={profile.tenthPercentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 100,
                  step: 0.01,
                }}
              />

              <FieldItem
                icon={<School />}
                label="12th Percentage"
                name="twelfthPercentage"
                value={profile.twelfthPercentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 100,
                  step: 0.01,
                }}
              />

              <FieldItem
                icon={<AssignmentInd />}
                label="Active Backlogs"
                name="backlogs"
                value={profile.backlogs}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  step: 1,
                }}
              />
            </Grid>

            {/* FORM ACTIONS */}
            {editing && (
              <Stack
                direction={{ xs: "column-reverse", sm: "row" }}
                justifyContent="flex-end"
                spacing={1.5}
                mt={4}
                pt={2.5}
                sx={{
                  borderTop: "1px solid #E8EDF4",
                }}
              >
                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  disabled={saving}
                  sx={{
                    minWidth: 115,
                    borderRadius: 2,
                    py: 1,
                    borderColor: "#CBD5E1",
                    color: "#475569",
                    fontSize: 13,
                    fontWeight: 650,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "#F8FAFC",
                      borderColor: "#94A3B8",
                    },
                  }}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  variant="contained"
                  disabled={saving}
                  startIcon={
                    saving ? (
                      <CircularProgress size={16} color="inherit" />
                    ) : (
                      <Save fontSize="small" />
                    )
                  }
                  sx={{
                    minWidth: 155,
                    borderRadius: 2,
                    py: 1,
                    bgcolor: "#1D4ED8",
                    boxShadow: "none",
                    fontSize: 13,
                    fontWeight: 650,
                    textTransform: "none",
                    "&:hover": {
                      bgcolor: "#1E40AF",
                      boxShadow: "0 3px 10px rgba(37,99,235,0.18)",
                    },
                    "&:disabled": {
                      bgcolor: "#94A3B8",
                      color: "#FFFFFF",
                    },
                  }}
                >
                  {saving ? "Saving Changes..." : "Save Changes"}
                </Button>
              </Stack>
            )}
          </Box>
        </Paper>


        {/* ================= RESUME MANAGEMENT ================= */}

        <Paper elevation={0} sx={{ ...cardSx, mt: 2.5 }}>

          <Box mb={2.5}>
            <Typography sx={sectionTitleSx}>
              Resume Management
            </Typography>

            <Typography fontSize={12.5} color="#64748B" mt={0.5}>

            </Typography>
          </Box>

          <Divider sx={{ mb: 2.5, borderColor: "#E5EAF2" }} />

          <Grid container spacing={2.5} alignItems="stretch">

            {/* RESUME INFORMATION */}

            <Grid size={{ xs: 12, md: 7 }}>
              <Box
                sx={{
                  height: "100%",
                  p: 2,
                  borderRadius: "10px",
                  border: "1px solid #E5EAF2",
                  bgcolor: "#FAFBFD",
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      flexShrink: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: "10px",
                      bgcolor: hasResume ? "#DCFCE7" : "#EFF4FF",
                      color: hasResume ? "#15803D" : "#1E40AF",
                    }}
                  >
                    <Description />
                  </Box>

                  <Box flex={1} minWidth={0}>
                    <Typography
                      fontSize={14}
                      fontWeight={700}
                      color="#172033"
                    >
                      {hasResume ? "Resume Uploaded" : "No Resume Uploaded"}
                    </Typography>

                    <Typography fontSize={12} color="#64748B" mt={0.3}>
                      {hasResume
                        ? "Your resume is available for placement applications."
                        : "Upload your resume to get started with placement applications."}
                    </Typography>
                  </Box>

                  <Chip
                    size="small"
                    label={hasResume ? "Available" : "Required"}
                    sx={{
                      bgcolor: hasResume ? "#DCFCE7" : "#FFF7ED",
                      color: hasResume ? "#15803D" : "#C2410C",
                      fontSize: 10.5,
                      fontWeight: 700,
                      borderRadius: "6px",
                    }}
                  />
                </Stack>

                {hasResume && (
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1}
                    mt={2.5}
                  >
                    <Button
                      fullWidth
                      size="small"
                      variant="outlined"
                      disabled={resumeLoading}
                      startIcon={
                        resumeLoading ? (
                          <CircularProgress size={14} color="inherit" />
                        ) : (
                          <Visibility fontSize="small" />
                        )
                      }
                      onClick={handleViewResume}
                      sx={{
                        borderRadius: "8px",
                        textTransform: "none",
                        fontWeight: 600,
                        borderColor: "#CBD5E1",
                        color: "#334155",
                      }}
                    >
                      {resumeLoading ? "Loading..." : "View Resume"}
                    </Button>

                    <Button
                      fullWidth
                      size="small"
                      variant="contained"
                      startIcon={<Download fontSize="small" />}
                      onClick={() =>
                        openResume("me", {
                          download: true,
                          fileName: `${profile.name || "resume"}_${profile.rollNumber || ""
                            }.pdf`,
                        }).catch((err) =>
                          toast.error(
                            err.message || "Unable to download resume."
                          )
                        )
                      }
                      sx={primaryButtonSx}
                    >
                      Download Resume
                    </Button>
                  </Stack>
                )}
              </Box>
            </Grid>

            {/* UPLOAD AREA */}

            <Grid size={{ xs: 12, md: 5 }}>
              <Button
                component="label"
                fullWidth
                disabled={uploading}
                sx={{
                  height: "100%",
                  minHeight: 125,
                  p: 2,
                  border: "1.5px dashed #A5BDEB",
                  borderRadius: "10px",
                  bgcolor: "#F8FAFF",
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.8,
                  color: "#1E40AF",
                  textTransform: "none",
                  "&:hover": {
                    bgcolor: "#EFF4FF",
                    borderColor: "#1E40AF",
                  },
                }}
              >
                {uploading ? (
                  <CircularProgress size={25} color="inherit" />
                ) : (
                  <CloudUpload sx={{ fontSize: 30 }} />
                )}

                <Typography fontSize={13.5} fontWeight={700}>
                  {uploading
                    ? "Uploading Resume..."
                    : hasResume
                      ? "Replace Resume"
                      : "Upload Your Resume"}
                </Typography>

                <Typography fontSize={11.5} color="#64748B">
                  PDF format · Maximum 2 MB
                </Typography>

                <input
                  hidden
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={handleResumeUpload}
                />
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {/* FOOTER */}

        <Box textAlign="center" mt={3} mb={1}>
          <Typography fontSize={11.5} color="#94A3B8">
            Placement Hub · Student Profile Management
          </Typography>
        </Box>

        {/* RESUME PREVIEW MODAL */}
        <Dialog
          open={Boolean(resumePreviewUrl)}
          onClose={handleCloseResumePreview}
          fullWidth
          maxWidth="md"
          PaperProps={{ sx: { borderRadius: 3 } }}
        >
          <DialogTitle
            sx={{
              px: 3,
              py: 2,
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography fontSize={17} fontWeight={700} color="#0F172A">
              Resume Preview
            </Typography>
            <IconButton size="small" onClick={handleCloseResumePreview}>
              <Close fontSize="small" />
            </IconButton>
          </DialogTitle>

          <DialogContent sx={{ p: 0, height: { xs: "65vh", md: "75vh" } }}>
            {resumePreviewUrl && (
              <Box
                component="iframe"
                src={resumePreviewUrl}
                title="Student Resume Preview"
                sx={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  display: "block",
                }}
              />
            )}
          </DialogContent>

          <DialogActions
            sx={{
              px: 3,
              py: 1.5,
              borderTop: "1px solid #E2E8F0",
              justifyContent: "space-between",
            }}
          >
            <Button
              variant="outlined"
              size="small"
              onClick={handleCloseResumePreview}
              sx={{ textTransform: "none", fontWeight: 600, borderRadius: 2 }}
            >
              Close
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<Download fontSize="small" />}
              onClick={() =>
                openResume("me", {
                  download: true,
                  fileName: `${profile.name || "resume"}_${profile.rollNumber || ""
                    }.pdf`,
                }).catch((err) =>
                  toast.error(err.message || "Unable to download resume.")
                )
              }
              sx={primaryButtonSx}
            >
              Download PDF
            </Button>
          </DialogActions>
        </Dialog>

      </Box>
    </Box>
  );
};

export default Profile;
