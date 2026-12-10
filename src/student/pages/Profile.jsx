import React, { useCallback, useEffect, useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Stack,
  Avatar,
  LinearProgress,
  CircularProgress,
  Divider,
  Card,
  CardContent,
  MenuItem,
} from "@mui/material";

import {
  Person,
  School,
  Save,
  AssignmentInd,
  Edit,
  Email,
  Phone,
  Badge,
  CalendarMonth,
  Percent,
  Business,
  Close,
  Description,
  CloudUpload,
  Visibility,
  Download,
} from "@mui/icons-material";

import { toast } from "react-toastify";

import API, { openResume } from "../../api/api.js";
import { departments, branches } from "../../data/data.js";

// ================= EMPTY PROFILE =================

const initialProfile = {
  name: "",
  rollNumber: "",
  phone: "",
  department: "",
  branch: "",
  passingYear: "",
  cgpa: "",
  percentage: "",
  tenthPercentage: "",
  twelfthPercentage: "",
  backlogs: 0,
 
  resume: "",
  profileCompletion: 0,
};

// ================= RESPONSE HELPER =================

const getProfileData = (data) => {
  return data?.profile || data?.student || data;
};

// ================= PROFILE FIELD =================

const ProfileField = ({
  icon,
  label,
  name,
  value,
  type = "text",
  inputProps = {},
  editing,
  onChange,
  disabled = false,
}) => (
  <Grid item xs={12} sm={6} md={4}>
    <Box
      sx={{
        minHeight: 96,
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        borderRadius: 3,
        background: disabled
          ? "#F1F5FC"
          : editing
          ? "#FFFFFF"
          : "#F3F6FD",
        border: "1px solid #E5EAF5",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "#2563EB",
          boxShadow: "0 4px 12px rgba(37,99,235,0.08)",
        },
      }}
    >
      <Box
        sx={{
          color: "#475B91",
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
          "& svg": { fontSize: 39 },
        }}
      >
        {icon}
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          fontSize={14}
          color="#475B91"
          mb={0.4}
        >
          {label}
        </Typography>

        {editing ? (
          <TextField
            fullWidth
            size="small"
            variant="standard"
            type={type}
            name={name}
            value={value ?? ""}
            onChange={onChange}
            disabled={disabled}
            inputProps={inputProps}
            sx={{
              "& .MuiInputBase-input": {
                fontWeight: 700,
                color: "#101828",
                fontSize: 15,
              },
            }}
          />
        ) : (
          <Typography
            fontWeight={700}
            fontSize={15}
            color="#101828"
            sx={{ overflowWrap: "anywhere" }}
          >
            {value !== "" && value !== null && value !== undefined
              ? value
              : "Not added"}
          </Typography>
        )}

        
      </Box>
    </Box>
  </Grid>
);

// ================= PROFILE DROPDOWN =================

const ProfileSelect = ({
  icon,
  label,
  name,
  value,
  options,
  editing,
  onChange,
}) => (
  <Grid item xs={12} sm={6} md={4}>
    <Box
      sx={{
        minHeight: 96,
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        borderRadius: 3,
        background: editing ? "#FFFFFF" : "#F3F6FD",
        border: "1px solid #E5EAF5",
        transition: "all 0.2s ease",
        minWidth: 0,
        "&:hover": {
          borderColor: "#2563EB",
          boxShadow: "0 4px 12px rgba(37,99,235,0.08)",
        },
      }}
    >
      <Box
        sx={{
          color: "#475B91",
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
          "& svg": { fontSize: 39 },
        }}
      >
        {icon}
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography fontSize={14} color="#475B91" mb={0.4}>
          {label}
        </Typography>

        {editing ? (
          <TextField
            select
            fullWidth
            size="small"
            variant="standard"
            name={name}
            value={value ?? ""}
            onChange={onChange}
            SelectProps={{
              displayEmpty: true,
              MenuProps: {
                PaperProps: {
                  sx: {
                    maxHeight: 260,
                    maxWidth: 320,
                  },
                },
              },
            }}
            sx={{
              minWidth: 0,
              "& .MuiInputBase-root": {
                fontWeight: 700,
                color: "#101828",
                fontSize: 15,
              },
              "& .MuiSelect-select": {
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              },
            }}
          >
            <MenuItem value="" disabled>
              Select {label}
            </MenuItem>
            {options.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        ) : (
          <Typography
            fontWeight={700}
            fontSize={15}
            color="#101828"
            sx={{ overflowWrap: "anywhere" }}
          >
            {value || "Not added"}
          </Typography>
        )}
      </Box>
    </Box>
  </Grid>
);

// ================= PROFILE COMPONENT =================

const Profile = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [originalProfile, setOriginalProfile] = useState(initialProfile);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);

  // ================= GET PROFILE =================

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);

      const response = await API.get("/students/me");
      const data = getProfileData(response.data);

      // Roll number is created/stored during registration.
      // Prefer the student profile API, then use the registered login data as fallback.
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
        passingYear: data.passingYear ?? "",
        cgpa: data.cgpa ?? "",
        percentage: data.percentage ?? "",
        tenthPercentage: data.tenthPercentage ?? "",
        twelfthPercentage: data.twelfthPercentage ?? "",
        backlogs: data.backlogs ?? 0,
        // placedPackage: data.placedPackage ?? "",
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to load student profile."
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

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= EDIT / CANCEL =================

  const handleEdit = () => {
    setOriginalProfile({ ...profile });
    setEditing(true);
  };

  const handleCancel = () => {
    setProfile({ ...originalProfile });
    setEditing(false);
  };

  // ================= UPDATE PROFILE =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        name: profile.name.trim(),
        phone: profile.phone,
        department: profile.department,
        branch: profile.branch,
       
        // Passing year is not editable.
        cgpa: profile.cgpa,
        percentage: profile.percentage,
        tenthPercentage: profile.tenthPercentage,
        twelfthPercentage: profile.twelfthPercentage,
        backlogs: profile.backlogs,
      };

      const response = await API.put("/students/me", payload);
      const data = getProfileData(response.data);

      const updatedProfile = {
        ...profile,
        ...data,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
      setEditing(false);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= RESUME UPLOAD =================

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

      const response = await API.post(
        "/students/me/resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const uploadedResume = response.data?.resume;

      if (!uploadedResume) {
        throw new Error("Resume was not returned by server.");
      }

      const newCompletion = response.data?.profileCompletion;

      setProfile((prev) => ({
        ...prev,
        resume: uploadedResume,
        profileCompletion:
          newCompletion ?? prev.profileCompletion,
      }));

      setOriginalProfile((prev) => ({
        ...prev,
        resume: uploadedResume,
        profileCompletion:
          newCompletion ?? prev.profileCompletion,
      }));

      toast.success("Resume uploaded successfully!");
    } catch (error) {
      console.error("Resume upload error:", error);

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

  // ================= EMAIL =================

  const getEmail = () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("loggedUser") || "{}"
      );

      return user.email || "Student Account";
    } catch {
      return "Student Account";
    }
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <CircularProgress />
        <Typography color="text.secondary">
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

  // ================= MAIN UI =================

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: { xs: 1.5, sm: 2, md: 3 },
        background: "#F1F5FD",
      }}
    >
      <Box sx={{ maxWidth: 1500, mx: "auto" }}>

        {/* BREADCRUMB */}

        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          mb={3}
          sx={{ color: "#475B91" }}
        >
          <Person sx={{ color: "#2563EB", fontSize: 25 }} />



          <Typography
            fontSize={16}
            fontWeight={700}
            color="#14234C"
          >
            Profile
          </Typography>
        </Stack>

        {/* ================= PROFILE HEADER ================= */}

        <Paper
          elevation={2}
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            mb: 3,
            borderRadius: 4,
            background: "#FFFFFF",
            border: "1px solid #E3EAF7",
            boxShadow: "0 5px 18px rgba(37,99,235,0.08)",
          }}
        >
          <Grid container spacing={3} alignItems="center">

            {/* STUDENT DETAILS */}

            <Grid item xs={12} md={7}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                alignItems="center"
              >
                <Avatar
                  sx={{
                    width: 145,
                    height: 145,
                    bgcolor: "#2563EB",
                    border: "6px solid #FFFFFF",
                    boxShadow: "0 3px 12px rgba(37,99,235,0.25)",
                  }}
                >
                  <Person sx={{ fontSize: 105 }} />
                </Avatar>

                <Box sx={{ minWidth: 0, textAlign: { xs: "center", sm: "left" } }}>

                  <Typography
                    fontSize={{ xs: 25, sm: 32 }}
                    fontWeight={800}
                    color="#10183B"
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {profile.name || "Student Name"}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent={{ xs: "center", sm: "flex-start" }}
                    spacing={1}
                    mt={1}
                  >
                    <Email sx={{ color: "#475B91" }} />

                    <Typography color="#475B91">
                      {getEmail()}
                    </Typography>
                  </Stack>

                  

                </Box>
              </Stack>
            </Grid>

            {/* PROFILE COMPLETION */}

            <Grid item xs={12} md={5}>
              <Divider
                orientation="vertical"
                sx={{ display: { xs: "none", md: "block" }, float: "left", height: 155, mr: 4 }}
              />

              <Box sx={{ px: { xs: 0, md: 1 } }}>

                <Typography
                  fontSize={21}
                  fontWeight={600}
                  color="#10183B"
                  mb={0.5}
                >
                  Profile Completion
                </Typography>

                <Typography
                  fontSize={{ xs: 43, sm: 55 }}
                  fontWeight={800}
                  color="#10183B"
                  lineHeight={1.2}
                >
                  {completion}%
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={completion}
                  sx={{
                    height: 15,
                    
                    borderRadius: 10,
                    bgcolor: "#E5EAF5",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 10,
                      background:
                        "linear-gradient(90deg,#2563EB,#1D4ED8)",
                    },
                  }}
                />

                <Typography
                  mt={1.5}
                  color="#475B91"
                  fontSize={16}
                >
                  {completion >= 80
                    ? "Almost there!"
                    : "Complete your profile for better opportunities"}
                </Typography>

              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= PERSONAL INFORMATION ================= */}

        <Paper
          elevation={2}
          sx={{
            p: { xs: 2, sm: 3 },
            mb: 3,
            borderRadius: 4,
            background: "#FFFFFF",
            border: "1px solid #E3EAF7",
            boxShadow: "0 5px 18px rgba(37,99,235,0.07)",
          }}
        >
          {/* SECTION HEADER */}

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            spacing={2}
            mb={3}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Person sx={{ fontSize: 38, color: "#2563EB" }} />

              <Typography
                fontSize={{ xs: 21, sm: 27 }}
                fontWeight={800}
                color="#10183B"
              >
                Personal Information
              </Typography>
            </Stack>

            {!editing ? (
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={handleEdit}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  py: 1.2,
                  border: "1.5px solid #2563EB",
                  color: "#2563EB",
                  fontSize: 15,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    background: "#EFF6FF",
                    border: "1.5px solid #1D4ED8",
                  },
                }}
              >
                Edit Details
              </Button>
            ) : (
              <Stack direction="row" spacing={1}>
                <Button
                  startIcon={<Close />}
                  onClick={handleCancel}
                  disabled={saving}
                  sx={{
                    color: "#64748B",
                    textTransform: "none",
                  }}
                >
                  Cancel
                </Button>
              </Stack>
            )}
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {/* PROFILE FORM */}

          <Box component="form" onSubmit={handleSubmit}>

            <Grid container spacing={1.5}>

              <ProfileField
                icon={<Person />}
                label="Full Name"
                name="name"
                value={profile.name}
                editing={editing}
                onChange={handleChange}
              />

              {/* ROLL NUMBER - READ ONLY, FETCHED FROM REGISTRATION */}
              <ProfileField
                icon={<Badge />}
                label="Roll Number"
                name="rollNumber"
                value={profile.rollNumber}
                editing={editing}
                onChange={handleChange}
                disabled={true}
              />
              <ProfileField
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


              {/* DEPARTMENT DROPDOWN */}
              <ProfileSelect
                icon={<Business />}
                label="Department"
                name="department"
                value={profile.department}
                options={departments}
                editing={editing}
                onChange={handleChange}
              />

              {/* BRANCH DROPDOWN */}
              <ProfileSelect
                icon={<School />}
                label="Branch"
                name="branch"
                value={profile.branch}
                options={branches}
                editing={editing}
                onChange={handleChange}
              />

              

              {/* PASSING YEAR - DISABLED */}

              <ProfileField
                icon={<CalendarMonth />}
                label="Passing Year"
                name="passingYear"
                value={profile.passingYear}
                type="number"
                editing={editing}
                onChange={handleChange}
                disabled={true}
              />

              <ProfileField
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

              <ProfileField
                icon={<Percent />}
                label="Overall Percentage"
                name="percentage"
                value={profile.percentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 100,
                  step: 0.01,
                }}
              />

              <ProfileField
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

              <ProfileField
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

              <ProfileField
                icon={<AssignmentInd />}
                label="Backlogs"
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

            {/* UPDATE BUTTON */}

            {editing && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="flex-end"
                spacing={2}
                mt={3}
              >
                <Button
                  type="submit"
                  variant="contained"
                  disabled={saving}
                  startIcon={
                    saving ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <Save />
                    )
                  }
                  sx={{
                    px: 4,
                    py: 1.3,
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontWeight: 700,
                    bgcolor: "#2563EB",
                    "&:hover": {
                      bgcolor: "#1D4ED8",
                    },
                  }}
                >
                  {saving ? "Updating..." : "Update Details"}
                </Button>

                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  disabled={saving}
                  startIcon={<Close />}
                  sx={{
                    borderRadius: 2.5,
                    px: 3,
                    textTransform: "none",
                    color: "#64748B",
                  }}
                >
                  Cancel
                </Button>
              </Stack>
            )}

          </Box>
        </Paper>

        {/* ================= RESUME MANAGEMENT ================= */}

        <Card
          elevation={2}
          sx={{
            borderRadius: 4,
            background: "#FFFFFF",
            border: "1px solid #E3EAF7",
            boxShadow: "0 5px 18px rgba(37,99,235,0.07)",
            
            
          }}
        >
          <CardContent
            sx={{
              p: { xs: 2, sm: 3 },
              "&:last-child": { pb: 3 },
              }}
          >
            <Grid container spacing={3} alignItems="center">

              {/* LEFT SIDE */}

              <Grid item xs={12} md={7}>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  mb={0.5}
                >
                  <Description
                    sx={{
                      fontSize: 43,
                      color: "#2563EB",
                    }}
                  />

                  <Typography
                    fontSize={{ xs: 21, sm: 27 }}
                    fontWeight={800}
                    color="#10183B"
                  >
                    Resume Management
                  </Typography>
                </Stack>

                <Typography
                  color="#475B91"
                  fontSize={15}
                  mb={2}
                  sx={{ ml: { xs: 0, sm: 7 } }}
                >
                  Upload, view and download your resume (PDF format).
                  Max size: 2 MB.
                </Typography>

                {hasResume ? (
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    sx={{ ml: { xs: 0, sm: 7 } }}
                  >
                    <Button
                      variant="outlined"
                      startIcon={<Visibility />}
                      onClick={() =>
                        openResume("me").catch((err) =>
                          toast.error(
                            err.message || "Unable to view resume."
                          )
                        )
                      }
                      sx={{
                        px: 3,
                        py: 1.2,
                        borderRadius: 2.5,
                        borderColor: "#2563EB",
                        color: "#2563EB",
                        fontWeight: 700,
                        textTransform: "none",
                        "&:hover": {
                          bgcolor: "#EFF6FF",
                        },
                      }}
                    >
                      View Resume
                    </Button>

                    <Button
                      variant="contained"
                      startIcon={<Download />}
                      onClick={() =>
                        openResume("me", {
                          download: true,
                          fileName: `${profile.name || "resume"}_${
                            profile.rollNumber || ""
                          }.pdf`,
                        }).catch((err) =>
                          toast.error(
                            err.message || "Unable to download resume."
                          )
                        )
                      }
                      sx={{
                        px: 3,
                        py: 1.2,
                        borderRadius: 2.5,
                        bgcolor: "#2563EB",
                        fontWeight: 700,
                        textTransform: "none",
                        "&:hover": {
                          bgcolor: "#1D4ED8",
                        },
                      }}
                    >
                      Download Resume
                    </Button>
                  </Stack>
                ) : (
                  <Typography
                    color="text.secondary"
                    sx={{ ml: { xs: 0, sm: 7 }, mb: 2 }}
                  >
                    No resume uploaded yet.
                  </Typography>
                )}

              </Grid>

              {/* RIGHT SIDE - UPLOAD */}

              <Grid item xs={12} md={5}>
                <Divider
                  orientation="vertical"
                  sx={{ 
                    display:{ xs: "none", md: "block" },
                   
                    float: "left",
                    height: 140,
                    mr: 3,
                  }}
                />

                <Button
                  component="label"
                  disabled={uploading}
                  fullWidth
                  sx={{
                    minHeight: 140,
                    // p: 2,
                    borderRadius: 4,
                    background: "#EAF0FF",
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                    color: "#2563EB",
                    textTransform: "none",
                    "&:hover": {
                      background: "#DBEAFE",
                    },
                  }}
                >
                  {uploading ? (
                    <CircularProgress
                      size={35}
                      sx={{ color: "#2563EB" }}
                    />
                  ) : (
                    <CloudUpload sx={{ fontSize: 48 }} />
                  )}

                  <Typography
                    fontSize={19}
                    fontWeight={800}
                  >
                    {uploading
                      ? "Uploading..."
                      : hasResume
                      ? "Update Resume"
                      : "Upload Resume"}
                  </Typography>

                  <Typography
                    fontSize={14}
                    color="#475B91"
                  >
                    Click to upload PDF file ( 2 MB)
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
          </CardContent>
        </Card>

      </Box>
    </Box>
  );
};

export default Profile;
