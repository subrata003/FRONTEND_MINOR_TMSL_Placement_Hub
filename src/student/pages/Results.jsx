import React, { useCallback, useEffect, useMemo, useState } from "react";
import API from "../../api/api";
import useAutoRefresh from "../../hooks/useAutoRefresh";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Grid,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

import {
  Assignment,
  Business,
  Cancel,
  CheckCircle,
  EmojiEvents,
  Refresh,
} from "@mui/icons-material";

const Results = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("all");

  const fetchResults = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoading(true);
        setError("");
      }

      const res = await API.get("/results/my");
      const data = Array.isArray(res.data)
        ? res.data
        : res.data?.results || [];
      setResults(data);
    } catch (err) {
      if (!silent) {
        setError(err.response?.data?.message || "Failed to load results.");
      }
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchResults(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchResults]);

  useAutoRefresh(fetchResults, { intervalMs: 15000 });

  const selectedCount = useMemo(
    () => results.filter((r) => r.status === "Selected").length,
    [results]
  );

  const rejectedCount = useMemo(
    () => results.filter((r) => r.status === "Rejected").length,
    [results]
  );

  const filteredResults = useMemo(() => {
    if (tab === "selected") return results.filter((r) => r.status === "Selected");
    if (tab === "rejected") return results.filter((r) => r.status === "Rejected");
    return results;
  }, [results, tab]);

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

  return (
    <Box
      sx={{
        p: { xs: 2, md: 3 },
        minHeight: "100vh",
        bgcolor: "#F8FAFC",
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
            <Stack direction="row" spacing={1} alignItems="center">
              <EmojiEvents sx={{ color: "#1E40AF", fontSize: 24 }} />
              <Typography fontSize={22} fontWeight={700} color="#0F172A">
                Placement Results
              </Typography>
            </Stack>
            <Typography fontSize={13.5} color="#64748B" mt={0.4}>
              View your final selection and round rejection outcomes.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            size="small"
            startIcon={<Refresh fontSize="small" />}
            onClick={fetchResults}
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

        {/* STATS */}
        <Grid container spacing={2} mb={2.5}>
          <Grid size={{ xs: 12, sm: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 2.2,
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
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
                  }}
                >
                  <Assignment fontSize="small" />
                </Box>
                <Box>
                  <Typography fontSize={22} fontWeight={700} color="#0F172A">
                    {results.length}
                  </Typography>
                  <Typography fontSize={12.5} color="#64748B">
                    Total Results
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 2.2,
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    bgcolor: "#DCFCE7",
                    color: "#16A34A",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckCircle fontSize="small" />
                </Box>
                <Box>
                  <Typography fontSize={22} fontWeight={700} color="#0F172A">
                    {selectedCount}
                  </Typography>
                  <Typography fontSize={12.5} color="#64748B">
                    Selected
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 2.2,
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2,
                    bgcolor: "#FEE2E2",
                    color: "#DC2626",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Cancel fontSize="small" />
                </Box>
                <Box>
                  <Typography fontSize={22} fontWeight={700} color="#0F172A">
                    {rejectedCount}
                  </Typography>
                  <Typography fontSize={12.5} color="#64748B">
                    Rejected
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        {/* FILTER TABS */}
        <Paper
          elevation={0}
          sx={{
            p: 1.5,
            mb: 2.5,
            borderRadius: 3,
            border: "1px solid #E2E8F0",
            bgcolor: "#FFFFFF",
          }}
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
                color: "#475569",
                borderRadius: 2,
                px: 2,
                mr: 1,
              },
              "& .Mui-selected": {
                bgcolor: "#1E40AF",
                color: "#FFFFFF !important",
              },
            }}
          >
            <Tab label={`All (${results.length})`} value="all" />
            <Tab label={`Selected (${selectedCount})`} value="selected" />
            <Tab label={`Rejected (${rejectedCount})`} value="rejected" />
          </Tabs>
        </Paper>

        {/* RESULT CARDS */}
        {loading ? (
          <Box display="flex" justifyContent="center" py={8}>
            <CircularProgress size={32} />
          </Box>
        ) : filteredResults.length === 0 ? (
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
            <EmojiEvents sx={{ fontSize: 44, color: "#CBD5E1", mb: 1 }} />
            <Typography fontSize={16} fontWeight={600} color="#334155">
              No Results Yet
            </Typography>
            <Typography fontSize={13.5} color="#64748B" mt={0.5}>
              Your placement outcomes will appear here once declared.
            </Typography>
          </Paper>
        ) : (
          <Stack spacing={2}>
            {filteredResults.map((result) => {
              const selected = result.status === "Selected";
              const companyName = result.job?.company?.name || "Company";
              const jobTitle = result.job?.title || "Job Position";
              const packageValue =
                result.package !== undefined && result.package !== null
                  ? result.package
                  : result.job?.package;

              return (
                <Paper
                  key={result._id}
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3,
                    border: "1px solid #E2E8F0",
                    borderLeft: `4px solid ${selected ? "#16A34A" : "#DC2626"}`,
                    bgcolor: "#FFFFFF",
                  }}
                >
                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "flex-start", md: "center" }}
                    spacing={2}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: 2,
                          bgcolor: selected ? "#DCFCE7" : "#FEE2E2",
                          color: selected ? "#16A34A" : "#DC2626",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Business fontSize="small" />
                      </Box>

                      <Box>
                        <Typography fontSize={16} fontWeight={700} color="#0F172A">
                          {companyName}
                        </Typography>
                        <Typography fontSize={13.5} fontWeight={600} color="#1E40AF">
                          {jobTitle}
                        </Typography>
                      </Box>
                    </Stack>

                    <Stack
                      direction="row"
                      spacing={1.5}
                      alignItems="center"
                      flexWrap="wrap"
                      useFlexGap
                    >
                      {selected && packageValue != null && (
                        <Chip
                          size="small"
                          label={`Package: ${packageValue} LPA`}
                          sx={{
                            bgcolor: "#EFF6FF",
                            color: "#1E40AF",
                            fontWeight: 600,
                            fontSize: 12,
                          }}
                        />
                      )}

                      <Chip
                        size="small"
                        icon={
                          selected ? (
                            <CheckCircle fontSize="small" />
                          ) : (
                            <Cancel fontSize="small" />
                          )
                        }
                        label={result.status || "Rejected"}
                        sx={{
                          fontWeight: 700,
                          fontSize: 12.5,
                          bgcolor: selected ? "#DCFCE7" : "#FEE2E2",
                          color: selected ? "#15803D" : "#DC2626",
                          "& .MuiChip-icon": {
                            color: selected ? "#15803D" : "#DC2626",
                          },
                        }}
                      />
                    </Stack>
                  </Stack>

                  <Box
                    sx={{
                      mt: 2,
                      pt: 1.5,
                      borderTop: "1px solid #F1F5F9",
                      display: "flex",
                      flexDirection: { xs: "column", sm: "row" },
                      justifyContent: "space-between",
                      gap: 1,
                    }}
                  >
                    <Typography fontSize={13} color="#475569">
                      <b>Remarks:</b>{" "}
                      {result.remarks || "No remarks provided."}
                    </Typography>
                    <Typography fontSize={12} color="#64748B" whiteSpace="nowrap">
                      Updated: {formatDate(result.createdAt)}
                    </Typography>
                  </Box>
                </Paper>
              );
            })}
          </Stack>
        )}
      </Box>
    </Box>
  );
};

export default Results;
