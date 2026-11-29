
import React, { useCallback, useEffect, useState } from "react";
import API from "../../api/api.js";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import RefreshIcon from "@mui/icons-material/Refresh";

const formatPackage = (value) =>
  value !== null && value !== undefined && value !== ""
    ? `${Number(value).toFixed(2)} LPA`
    : "—";

const Reports = () => {
  const [report, setReport] = useState(null);
  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [resultError, setResultError] = useState("");

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      setResultError("");

      // Fetch reports and declared results separately
      const reportRequest = API.get("/dashboard/reports");
      const resultsRequest = API.get("/results");

      const [reportResponse, resultResponse] =
        await Promise.allSettled([
          reportRequest,
          resultsRequest,
        ]);

      if (reportResponse.status === "fulfilled") {
        setReport(reportResponse.value.data);
      } else {
        setError(
          reportResponse.reason?.response?.data?.message ||
          "Unable to load placement reports."
        );
      }

      if (resultResponse.status === "fulfilled") {
        const data = resultResponse.value.data;

        setResults(
          Array.isArray(data)
            ? data
            : data.results || data.data || []
        );
      } else {
        setResults([]);
        setResultError(
          resultResponse.reason?.response?.data?.message ||
          "Unable to load declared results. Check your results API."
        );
      }
    } catch (err) {
      setError("Something went wrong while loading data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <Box
        minHeight="60vh"
        display="flex"
        alignItems="center"
        justifyContent="center"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error && !report) {
    return (
      <Box p={3}>
        <Alert severity="error">{error}</Alert>
        <Button onClick={fetchData}>Retry</Button>
      </Box>
    );
  }

  const departments = report?.byDepartment || [];
  const companies = report?.byCompany || [];
  const packageStats = report?.packageStats || {};

  // Result field helpers
  const getStudent = (item) => {
    const student = item.student;

    return (
      student?.name ||
      student?.user?.name ||
      student?.fullName ||
      item.studentName ||
      "Unknown"
    );
  };

  const getDepartment = (item) =>
    item.student?.department ||
    item.department ||
    item.dept ||
    "Unspecified";

  const getCompany = (item) =>
    item.job?.company?.name ||
    item.company?.name ||
    item.companyName ||
    "N/A";

  const getRole = (item) =>
    item.job?.title ||
    item.position ||
    item.role ||
    "N/A";

  const getStatus = (item) => item.status || "Pending";

  const getPackage = (item) =>
    item.package ?? item.salary ?? null;

  const getRemarks = (item) =>
    item.remarks || item.remark || "—";

  const getStatusColor = (status) => {
    switch (status) {
      case "Selected":
        return "success";
      case "Rejected":
        return "error";
      case "Pending":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        bgcolor: "#ffffff",
        minHeight: "100vh",
      }}
    >
      {/* PAGE HEADER */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
      >
        <Box>
          <Typography
            variant="h5"
            fontWeight={800}
            color="#263238"
          >
            Reports & Results
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Placement analytics and declared student results
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={fetchData}
          sx={{ textTransform: "none" }}
        >
          Refresh
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* PACKAGE STATISTICS */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} sm={4}>
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              color="#263238"
            >
              {formatPackage(packageStats.highest)}
            </Typography>

            <Typography color="text.secondary">
              Highest package
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              color="#263238"
            >
              {formatPackage(packageStats.average)}
            </Typography>

            <Typography color="text.secondary">
              Average package
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Box>
            <Typography
              variant="h4"
              fontWeight={800}
              color="#263238"
            >
              {formatPackage(packageStats.lowest)}
            </Typography>

            <Typography color="text.secondary">
              Lowest package
            </Typography>
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 3 }} />

      {/* DEPARTMENT AND COMPANY REPORTS */}
      <Grid container spacing={3} mb={4}>

        {/* DEPARTMENT REPORT */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Department-wise placement
          </Typography>

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Department</TableCell>
                  <TableCell align="center">Students</TableCell>
                  <TableCell align="center">Placed</TableCell>
                  <TableCell align="center">%</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {departments.length > 0 ? (
                  departments.map((item, index) => {
                    const percentage = item.total
                      ? Math.round(
                          (item.placed / item.total) * 100
                        )
                      : 0;

                    return (
                      <TableRow key={item._id || index}>
                        <TableCell>{item._id}</TableCell>

                        <TableCell align="center">
                          {item.total}
                        </TableCell>

                        <TableCell align="center">
                          {item.placed}
                        </TableCell>

                        <TableCell align="center">
                          <Typography
                            fontWeight={600}
                            color={
                              percentage === 100
                                ? "success.main"
                                : "text.primary"
                            }
                          >
                            {percentage}%
                          </Typography>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align="center">
                      No department data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        {/* COMPANY REPORT */}
        <Grid item xs={12} md={6}>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Company-wise selections
          </Typography>

          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Company</TableCell>
                  <TableCell align="center">Selected</TableCell>
                  <TableCell align="center">Avg package</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {companies.length > 0 ? (
                  companies.map((item, index) => (
                    <TableRow key={item._id || index}>
                      <TableCell>{item._id}</TableCell>

                      <TableCell align="center">
                        {item.selected}
                      </TableCell>

                      <TableCell align="center">
                        {formatPackage(item.avgPackage)}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No company data available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>

      {/* DECLARED RESULTS */}
      <Divider sx={{ mb: 3 }} />

      <Box mb={2}>
        <Typography variant="h6" fontWeight={700}>
          Declared results
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Student-wise company selection and rejection details
        </Typography>
      </Box>

      {resultError && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {resultError}
        </Alert>
      )}

      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          border: "1px solid #e5e7eb",
          borderRadius: 2,
          overflowX: "auto",
        }}
      >
        <Table size="small" sx={{ minWidth: 850 }}>
          <TableHead>
            <TableRow sx={{ bgcolor: "#f8fafc" }}>
              <TableCell><b>Student</b></TableCell>
              <TableCell><b>Dept</b></TableCell>
              <TableCell><b>Company</b></TableCell>
              <TableCell><b>Role</b></TableCell>
              <TableCell align="center"><b>Result</b></TableCell>
              <TableCell align="center"><b>Package</b></TableCell>
              <TableCell><b>Remarks</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {results.length > 0 ? (
              results.map((item, index) => {
                const status = getStatus(item);

                return (
                  <TableRow
                    key={item._id || index}
                    hover
                  >
                    <TableCell>
                      <Typography fontWeight={500}>
                        {getStudent(item)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      {getDepartment(item)}
                    </TableCell>

                    <TableCell>
                      {getCompany(item)}
                    </TableCell>

                    <TableCell>
                      {getRole(item)}
                    </TableCell>

                    <TableCell align="center">
                      <Chip
                        label={status}
                        size="small"
                        color={getStatusColor(status)}
                        sx={{
                          fontWeight: 600,
                          borderRadius: 1,
                        }}
                      />
                    </TableCell>

                    <TableCell align="center">
                      {formatPackage(getPackage(item))}
                    </TableCell>

                    <TableCell>
                      {getRemarks(item)}
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                  sx={{ py: 4 }}
                >
                  No declared results found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography
        variant="caption"
        color="text.secondary"
        display="block"
        mt={2}
      >
        Total declared results: {results.length}
      </Typography>
    </Box>
  );
};

export default Reports;


