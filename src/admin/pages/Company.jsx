
import React, { useEffect, useState } from "react";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tooltip,
} from "@mui/material";

import {
  Add,
  Search,
  Close,
  Business,
} from "@mui/icons-material";

import { toast } from "react-toastify";

import api from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

const initialForm = {
  name: "",
  website: "",
  industry: "",
  location: "",
  contactEmail: "",
  description: "",
};

const Company = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  // FETCH COMPANIES
  const fetchCompanies = React.useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);

      const response = await api.get("/companies/");

      setCompanies(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (error) {
      if (!silent) {
        toast.error(
          error.response?.data?.message ||
          "Failed to load companies"
        );
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCompanies(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchCompanies]);

  useAutoRefresh(fetchCompanies, { intervalMs: 20000, enabled: !open });

  // ADD COMPANY
  const handleAdd = () => {
    setEditId(null);
    setForm(initialForm);
    setErrors({});
    setOpen(true);
  };

  // EDIT COMPANY
  const handleEdit = (company) => {
    setEditId(company._id);

    setForm({
      name: company.name || "",
      website: company.website || "",
      industry: company.industry || "",
      location: company.location || "",
      contactEmail: company.contactEmail || company.contact || "",
      description: company.description || "",
    });

    setErrors({});
    setOpen(true);
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // VALIDATION
  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Company name is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ADD / UPDATE COMPANY
  const handleSubmit = async () => {
    if (!validate() || saving) return;

    try {
      setSaving(true);
      if (editId) {
        await api.put(`/companies/${editId}`, form);

        toast.success("Company updated successfully");
      } else {
        await api.post("/companies/", form);

        toast.success("Company added successfully");
      }

      setOpen(false);
      setForm(initialForm);
      setEditId(null);

      fetchCompanies();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE COMPANY
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this company?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/companies/${id}`);

      toast.success("Company deleted successfully");

      fetchCompanies();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to delete company"
      );
    }
  };

  // CLOSE DIALOG
  const handleClose = () => {
    setOpen(false);
    setForm(initialForm);
    setEditId(null);
    setErrors({});
  };

  // SEARCH FILTER
  const filteredCompanies = companies.filter((company) => {
    const keyword = search.toLowerCase();

    return (
      (company.name || "").toLowerCase().includes(keyword) ||
      (company.industry || "").toLowerCase().includes(keyword) ||
      (company.location || "").toLowerCase().includes(keyword)
    );
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
       
        p: { xs: 2, sm: 3, md: 4 },
        backgroundColor: "#FFFFFF",
      }}
    >
      {/* PAGE HEADER */}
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
    justifyContent="space-between"
    alignItems={{ xs: "flex-start", sm: "center" }}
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
        <Business sx={{ fontSize: 24 }} />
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
          Companies
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#64748B", mt: 0.4 }}>
          Manage recruiting companies and their details.
        </Typography>
      </Box>
    </Stack>

    {/* RIGHT: ACTION */}
    <Button
      variant="contained"
      startIcon={<Add />}
      onClick={handleAdd}
      sx={{
        height: 38,
        px: 2.5,
        borderRadius: 2,
        bgcolor: "#4055C8",
        textTransform: "none",
        fontWeight: 650,
        fontSize: 13.5,
        flexShrink: 0,
        width: { xs: "100%", sm: "auto" },
        boxShadow: "0 4px 12px rgba(64, 85, 200, 0.25)",
        "&:hover": {
          bgcolor: "#3045B5",
          boxShadow: "0 6px 16px rgba(64, 85, 200, 0.32)",
        },
      }}
    >
      Add Company
    </Button>
  </Stack>
</Paper>

      {/* SEARCH */}
      <TextField
        size="small"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          width: { xs: "100%", sm: 300 },
          mb: 3,

          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            backgroundColor: "#FFFFFF",
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search color="action" />
            </InputAdornment>
          ),
        }}
      />

      {/* COMPANY TABLE */}
      {loading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          py={8}
        >
          <CircularProgress />
        </Box>
      ) : filteredCompanies.length === 0 ? (
        <Alert severity="info">
          No companies found. Add your first company.
        </Alert>
      ) : (
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            width: "100%",
            overflowX: "auto",
            border: "1px solid #E5E7EB",
            borderRadius: 2,
            backgroundColor: "#FFFFFF",
          }}
        >
          <Table
            sx={{
              minWidth: 750,

              "& .MuiTableCell-root": {
                borderBottom: "1px solid #EEEEEE",
                py: 2,
                px: 2,
              },
            }}
          >
            {/* TABLE HEADER */}
            <TableHead>
              <TableRow
                sx={{
                  backgroundColor: "#F5F6FA",
                }}
              >
                {[
                  "Name",
                  "Industry",
                  "Location",
                  "Website",
                  "Contact",
                  "Actions",
                ].map((heading) => (
                  <TableCell
                    key={heading}
                    sx={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: "#343A40",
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
              {filteredCompanies.map((company) => (
                <TableRow
                  key={company._id}
                  hover
                  sx={{
                    "&:hover": {
                      backgroundColor: "#F9FAFC",
                    },
                  }}
                >
                  {/* NAME */}
                  <TableCell>
                    <Typography
                      fontSize={14}
                      fontWeight={600}
                      color="#343A40"
                    >
                      {company.name || "—"}
                    </Typography>
                  </TableCell>

                  {/* INDUSTRY */}
                  <TableCell>
                    <Typography fontSize={14} color="#555555">
                      {company.industry || "—"}
                    </Typography>
                  </TableCell>

                  {/* LOCATION */}
                  <TableCell>
                    <Typography fontSize={14} color="#555555">
                      {company.location || "—"}
                    </Typography>
                  </TableCell>

                  {/* WEBSITE */}
                  <TableCell>
                    {company.website ? (
                      <Typography
                        component="a"
                        href={
                          /^https?:\/\//i.test(company.website)
                            ? company.website
                            : `https://${company.website}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          fontSize: 14,
                          color: "#4055C8",
                          textDecoration: "none",
                          "&:hover": {
                            textDecoration: "underline",
                          },
                        }}
                      >
                        Visit website
                      </Typography>
                    ) : (
                      <Typography fontSize={14} color="#777777">
                        —
                      </Typography>
                    )}
                  </TableCell>

                  {/* CONTACT */}
                  <TableCell>
                    <Typography fontSize={14} color="#555555">
                      {company.contactEmail || company.contact || "—"}
                    </Typography>
                  </TableCell>

                  {/* ACTIONS */}
                  <TableCell>
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                    >
                      <Tooltip title="Edit company">
                        <Button
                          size="small"
                          onClick={() => handleEdit(company)}
                          sx={{
                            color: "#555555",
                            textTransform: "none",
                            minWidth: "auto",
                            fontSize: 13,
                          }}
                        >
                          Edit
                        </Button>
                      </Tooltip>

                      <Tooltip title="Delete company">
                        <Button
                          size="small"
                          variant="contained"
                          color="error"
                          onClick={() => handleDelete(company._id)}
                          sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            px: 1.5,
                            minWidth: "auto",
                            fontSize: 12,
                            boxShadow: "none",
                          }}
                        >
                          Delete
                        </Button>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* TABLE FOOTER */}
      {!loading && filteredCompanies.length > 0 && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 2 }}
        >
          Showing {filteredCompanies.length} of {companies.length} companies
        </Typography>
      )}

      {/* ADD / EDIT DIALOG */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Typography variant="h6" fontWeight={700}>
              {editId ? "Update Company" : "Add New Company"}
            </Typography>

            <IconButton onClick={handleClose}>
              <Close />
            </IconButton>
          </Stack>
        </DialogTitle>

        <DialogContent dividers>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Company Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              required
              error={!!errors.name}
              helperText={errors.name}
            />

            <TextField
              label="Website"
              name="website"
              value={form.website}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Industry"
              name="industry"
              value={form.industry}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Location"
              name="location"
              value={form.location}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Contact Email"
              name="contactEmail"
              type="email"
              value={form.contactEmail}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saving}
            sx={{
              backgroundColor: "#4055C8",
              textTransform: "none",
            }}
          >
            {saving ? "Saving..." : editId ? "Update Company" : "Save Company"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Company;
