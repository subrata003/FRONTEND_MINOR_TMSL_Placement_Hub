
import { useCallback, useEffect, useMemo, useState } from "react";

import API from "../../api/api.js";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  FormControl,
  Grid,
  LinearProgress,
  MenuItem,
  Select,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import {
  ArrowDownward,
  ArrowUpward,
  BarChart as BarChartIcon,
  Business,
  CheckCircle,
  Email,
  Groups,
  Percent,
  Refresh,
} from "@mui/icons-material";

import LoadingScreen from "../../components/common/LoadingScreen";
import StatCard from "../../components/common/StatCard";
import YearWiseReportSection from "../components/reports/YearWiseReportSection";
import DepartmentComparisonSection from "../components/reports/DepartmentComparisonSection";
import CompanyTrackingSection from "../components/reports/CompanyTrackingSection";
import PackageAndStatusSection from "../components/reports/PackageAndStatusSection";
import {
  formatPackage,
  round2,
  statusColors,
  toNum,
} from "../components/reports/reportHelpers";

const Reports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [year, setYear] = useState(new Date().getFullYear());
  const [pieDepartment, setPieDepartment] = useState("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    severity: "success",
    message: "",
  });

  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const params = year === "all" ? {} : { year };
      const response = await API.get("/dashboard/reports", { params });
      const data = response.data;

      if (!data.success) {
        throw new Error(data.message || "Unable to load reports");
      }

      setReport(data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load report data"
      );
    } finally {
      setLoading(false);
    }
  }, [year]);

  useEffect(() => {
    let active = true;
    const params = year === "all" ? {} : { year };
    API.get("/dashboard/reports", { params })
      .then((response) => {
        if (!active) return;
        const data = response.data;
        if (!data.success) {
          throw new Error(data.message || "Unable to load reports");
        }
        setReport(data);
        setError("");
      })
      .catch((err) => {
        if (!active) return;
        setError(
          err.response?.data?.message ||
            err.message ||
            "Failed to load report data"
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [year]);

  /* ------------------------------ derived data ------------------------------ */

  const isAllYears = year === "all";
  const departments = useMemo(() => report?.departmentReport || [], [report]);
  const comparison = useMemo(() => report?.yearComparison || [], [report]);
  const statuses = useMemo(() => report?.byStatus || [], [report]);
  const tracking = useMemo(() => report?.companyTracking || {}, [report]);
  const packageStats = report?.packageStats || {};

  const allYearsSummary = useMemo(() => {
    const byYear = new Map();
    departments.forEach((d) => {
      const y = Number(d.year);
      if (!Number.isFinite(y) || y <= 1900) return;
      const existing = byYear.get(y) || {
        year: y,
        totalStudents: 0,
        placedStudents: 0,
        notPlaced: 0,
        departmentsCount: 0,
      };
      const totalStudents = toNum(d.totalStudents);
      const placedStudents = toNum(d.placedStudents);
      const notPlaced =
        d.notPlaced !== undefined
          ? toNum(d.notPlaced)
          : Math.max(0, totalStudents - placedStudents);
      existing.totalStudents += totalStudents;
      existing.placedStudents += placedStudents;
      existing.notPlaced += notPlaced;
      existing.departmentsCount += 1;
      byYear.set(y, existing);
    });

    return Array.from(byYear.values())
      .map((item) => ({
        ...item,
        placementPercentage: item.totalStudents
          ? round2((item.placedStudents / item.totalStudents) * 100)
          : 0,
      }))
      .sort((a, b) => b.year - a.year);
  }, [departments]);

  const allYearsChart = useMemo(
    () => [...allYearsSummary].sort((a, b) => a.year - b.year),
    [allYearsSummary]
  );

  const currentYear = isAllYears
    ? report?.currentYear || allYearsSummary[0]?.year || new Date().getFullYear()
    : Number(report?.currentYear || year);
  const previousYear = Number(report?.previousYear || currentYear - 1);
  const scopeLabel = isAllYears ? "All Years" : String(currentYear);

  const deptLookup = useMemo(() => {
    const map = {};
    departments.forEach((d) => {
      map[`${d.department}__${d.year}`] = d;
    });
    return map;
  }, [departments]);

  const currentDepartments = useMemo(() => {
    if (!isAllYears) {
      return departments.filter((d) => Number(d.year) === Number(currentYear));
    }

    const byDept = new Map();
    departments.forEach((d) => {
      const name = d.department || "Other";
      const existing = byDept.get(name) || {
        department: name,
        totalStudents: 0,
        placedStudents: 0,
        notPlaced: 0,
      };
      const totalStudents = toNum(d.totalStudents);
      const placedStudents = toNum(d.placedStudents);
      const notPlaced =
        d.notPlaced !== undefined
          ? toNum(d.notPlaced)
          : Math.max(0, totalStudents - placedStudents);
      existing.totalStudents += totalStudents;
      existing.placedStudents += placedStudents;
      existing.notPlaced += notPlaced;
      byDept.set(name, existing);
    });

    return Array.from(byDept.values()).map((item) => ({
      ...item,
      placementPercentage: item.totalStudents
        ? round2((item.placedStudents / item.totalStudents) * 100)
        : 0,
    }));
  }, [departments, currentYear, isAllYears]);

  const totals = useMemo(() => {
    const sum = (list) =>
      list.reduce(
        (acc, d) => ({
          total: acc.total + toNum(d.totalStudents),
          placed: acc.placed + toNum(d.placedStudents),
        }),
        { total: 0, placed: 0 }
      );

    const cur = sum(currentDepartments);
    const prev = isAllYears
      ? { total: 0, placed: 0 }
      : sum(departments.filter((d) => Number(d.year) === Number(previousYear)));

    const curPct = cur.total ? round2((cur.placed / cur.total) * 100) : 0;
    const prevPct = prev.total ? round2((prev.placed / prev.total) * 100) : 0;

    return {
      total: cur.total,
      placed: cur.placed,
      percentage: curPct,
      change: round2(curPct - prevPct),
      hasPrevious: !isAllYears && prev.total > 0,
    };
  }, [currentDepartments, departments, previousYear, isAllYears]);

  const pieDept =
    currentDepartments.find((d) => d.department === pieDepartment) ||
    currentDepartments[0];

  const pieData = pieDept
    ? [
        {
          name: "Placed",
          value: toNum(pieDept.placedStudents),
          color: "#16a085",
        },
        {
          name: "Not Placed",
          value: toNum(pieDept.notPlaced),
          color: "#f97316",
        },
      ]
    : [];

  const pieTotal = pieData.reduce((a, b) => a + b.value, 0);

  const comparisonRows = useMemo(
    () =>
      comparison.map((row) => {
        const cur = deptLookup[`${row.department}__${currentYear}`] || {};
        const prev = deptLookup[`${row.department}__${previousYear}`] || {};
        return {
          ...row,
          prevTotal: toNum(prev.totalStudents),
          curTotal: toNum(cur.totalStudents),
          prevPct: prev.placementPercentage ?? 0,
          curPct: cur.placementPercentage ?? 0,
        };
      }),
    [comparison, deptLookup, currentYear, previousYear]
  );

  const trendChart = comparisonRows.map((r) => ({
    department: r.department,
    [previousYear]: toNum(r.prevPct),
    [currentYear]: toNum(r.curPct),
  }));

  const statusTotal = statuses.reduce((a, b) => a + toNum(b.count), 0);
  const statusChart = statuses.map((item) => ({
    name: item._id || "Other",
    value: toNum(item.count),
    color: statusColors[item._id] || "#64748b",
    percent: statusTotal
      ? Math.round((toNum(item.count) / statusTotal) * 100)
      : 0,
  }));

  const trackingRows = useMemo(
    () => [
      ...(tracking.missingCompanies || []).map((c) => ({
        company: c.companyName,
        previous: c.previousYear ?? previousYear,
        current: null,
        status: "Missing",
      })),
      ...(tracking.returnedCompanies || []).map((c) => ({
        company: c.companyName,
        previous: c.previousYear ?? previousYear,
        current: c.year ?? currentYear,
        status: "Returned",
      })),
      ...(tracking.newCompanies || []).map((c) => ({
        company: c.companyName,
        previous: null,
        current: c.year ?? currentYear,
        status: "New",
      })),
    ],
    [tracking, previousYear, currentYear]
  );

  const missingCompanies = tracking.missingCompanies || [];

  const yearOptions = useMemo(() => {
    const thisYear = new Date().getFullYear();
    const set = new Set(
      Array.from({ length: 10 }, (_, index) => thisYear + 1 - index)
    );
    (report?.availableYears || []).forEach((y) => {
      if (Number.isFinite(Number(y))) set.add(Number(y));
    });
    departments.forEach((d) => {
      if (Number.isFinite(Number(d.year))) set.add(Number(d.year));
    });
    if (Number.isFinite(Number(year))) set.add(Number(year));
    return Array.from(set)
      .filter((y) => y > 1900)
      .sort((a, b) => b - a);
  }, [report?.availableYears, departments, year]);

  /* -------------------------------- actions --------------------------------- */

  const handleSendAlert = async () => {
    try {
      setSending(true);
      const res = await API.post("/admin/check-company-alerts");
      setToast({
        open: true,
        severity: "success",
        message: res.data?.message || "Company alert email sent successfully",
      });
    } catch (err) {
      setToast({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message ||
          err.message ||
          "Failed to send alert email",
      });
    } finally {
      setSending(false);
    }
  };

  /* ------------------------------ early returns ----------------------------- */

  if (loading && !report) {
    return <LoadingScreen message="Loading placement reports..." />;
  }

  if (error && !report) {
    return (
      <Box p={3}>
        <Alert
          severity="error"
          action={
            <Button color="inherit" onClick={fetchReports}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Box>
    );
  }

  if (!report) return null;

  /* --------------------------------- render --------------------------------- */

    return (
    <Box sx={{ p: { xs: 2, md: 4 }, bgcolor: "#f4f6fb", minHeight: "100vh" }}>
      <Box sx={{ maxWidth: 1440, mx: "auto" }}>
        {/* ================= HEADER ================= */}
        <Card
          elevation={0}
          sx={{
            mb: 3,
            p: { xs: 2.5, md: 3.5 },
            borderRadius: 4,
            position: "relative",
            overflow: "hidden",
            color: "#fff",
            background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)",
            boxShadow: "0 16px 40px rgba(30,58,138,0.22)",
          }}
        >
          {/* decorative circles */}
          <Box sx={{ position: "absolute", width: 260, height: 260, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.06)", top: -120, right: -60 }} />
          <Box sx={{ position: "absolute", width: 160, height: 160, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.05)", bottom: -80, right: 220 }} />

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2.5}
            sx={{
              position: "relative",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "center" },
            }}
          >
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Avatar
                variant="rounded"
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  bgcolor: "rgba(255,255,255,0.14)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <BarChartIcon sx={{ fontSize: 30 }} />
              </Avatar>
              <Box>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                  <Typography sx={{ fontWeight: 800, fontSize: { xs: 22, md: 30 }, lineHeight: 1.2 }}>
                    Placement Reports
                  </Typography>
                  <Chip
                    size="small"
                    label={scopeLabel}
                    sx={{
                      bgcolor: "rgba(255,255,255,0.16)",
                      color: "#fff",
                      fontWeight: 700,
                      border: "1px solid rgba(255,255,255,0.25)",
                    }}
                  />
                </Stack>
                <Typography sx={{ color: "rgba(255,255,255,0.75)", fontSize: 14, mt: 0.5 }}>
                  Year-wise placement performance, company hiring and student outcomes
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" spacing={1.2} useFlexGap sx={{ flexWrap: "wrap", alignItems: "center" }}>
              <FormControl size="small" sx={{ minWidth: 140 }}>
                <Select
                  value={year}
                  onChange={(e) => {
                    const val = e.target.value;
                    setLoading(true);
                    setYear(val === "all" ? "all" : Number(val));
                  }}
                  sx={{ bgcolor: "#fff", borderRadius: 2, fontWeight: 700, color: "#0f172a" }}
                >
                  <MenuItem value="all">All Years</MenuItem>
                  {yearOptions.map((y) => (
                    <MenuItem key={y} value={y}>
                      {y}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="outlined"
                startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <Refresh />}
                onClick={fetchReports}
                disabled={loading}
                sx={{
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 700,
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.35)",
                  bgcolor: "rgba(255,255,255,0.08)",
                  "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.16)" },
                  "&.Mui-disabled": { color: "rgba(255,255,255,0.6)" },
                }}
              >
                Refresh
              </Button>

              <Button
                variant="contained"
                startIcon={sending ? <CircularProgress size={16} color="inherit" /> : <Email />}
                onClick={handleSendAlert}
                disabled={sending || !missingCompanies.length}
                sx={{
                  bgcolor: "#fff",
                  color: "#1e3a8a",
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 700,
                  px: 2.2,
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#eff6ff", boxShadow: "none" },
                  "&.Mui-disabled": { bgcolor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.7)" },
                }}
              >
                {sending ? "Sending..." : "Send Company Alert"}
              </Button>
            </Stack>
          </Stack>
        </Card>

        {/* ================= LOADING / ERROR ================= */}
        {loading && <LinearProgress sx={{ mb: 2, borderRadius: 2, height: 4 }} />}

        {error && (
          <Alert
            severity="warning"
            variant="outlined"
            sx={{ mb: 2.5, borderRadius: 2.5, bgcolor: "#fff" }}
            action={
              <Button size="small" color="inherit" onClick={fetchReports} sx={{ fontWeight: 700 }}>
                Retry
              </Button>
            }
          >
            {error}
          </Alert>
        )}

        {/* ================= OVERVIEW ================= */}
        <Box sx={{ mb: 1.5 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 4, height: 18, borderRadius: 2, bgcolor: "#2563eb" }} />
            <Typography sx={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>Overview</Typography>
          </Stack>
          <Typography sx={{ fontSize: 13, color: "#64748b", ml: 1.6, mt: 0.2 }}>
            Key numbers for {scopeLabel}
          </Typography>
        </Box>

        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Total Students"
              subtitle={`(${scopeLabel})`}
              value={totals.total.toLocaleString("en-IN")}
              icon={<Groups sx={{ fontSize: 30 }} />}
              color="#2563eb"
              bg="#eef4ff"
              border="#cfe0ff"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Placed Students"
              subtitle={`(${scopeLabel})`}
              value={totals.placed.toLocaleString("en-IN")}
              icon={<CheckCircle sx={{ fontSize: 30 }} />}
              color="#0f766e"
              bg="#e8faf5"
              border="#bdeedd"
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Placement %"
              subtitle={`(${scopeLabel})`}
              value={`${totals.percentage}%`}
              icon={<Percent sx={{ fontSize: 30 }} />}
              color="#6d28d9"
              bg="#f3eeff"
              border="#ddd0ff"
              badge={
                totals.hasPrevious && (
                  <Chip
                    size="small"
                    icon={
                      totals.change >= 0 ? (
                        <ArrowUpward sx={{ fontSize: "14px !important" }} />
                      ) : (
                        <ArrowDownward sx={{ fontSize: "14px !important" }} />
                      )
                    }
                    label={`${totals.change > 0 ? "+" : ""}${totals.change}%`}
                    sx={{
                      bgcolor: totals.change >= 0 ? "#dcfce7" : "#fee2e2",
                      color: totals.change >= 0 ? "#15803d" : "#b91c1c",
                      fontWeight: 700,
                      "& .MuiChip-icon": { color: "inherit" },
                    }}
                  />
                )
              }
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
            <StatCard
              title="Highest Package"
              subtitle={`(${scopeLabel})`}
              value={formatPackage(packageStats.highest)}
              icon={<Business sx={{ fontSize: 30 }} />}
              color="#c2410c"
              bg="#fff6e8"
              border="#fde0b5"
            />
          </Grid>
        </Grid>

        {/* ================= SECTIONS ================= */}
        <Stack spacing={4}>
          <YearWiseReportSection
            allYearsSummary={allYearsSummary}
            allYearsChart={allYearsChart}
            year={year}
            isAllYears={isAllYears}
            onSelectYear={(val) => {
              setLoading(true);
              setYear(val);
            }}
          />

          <DepartmentComparisonSection
            comparisonRows={comparisonRows}
            trendChart={trendChart}
            previousYear={previousYear}
            currentYear={currentYear}
          />

          <CompanyTrackingSection
            pieDept={pieDept}
            scopeLabel={scopeLabel}
            currentDepartments={currentDepartments}
            onChangePieDepartment={setPieDepartment}
            pieTotal={pieTotal}
            pieData={pieData}
            trackingRows={trackingRows}
            missingCompanies={missingCompanies}
            previousYear={previousYear}
            currentYear={currentYear}
            sending={sending}
            onSendAlert={handleSendAlert}
          />

          <PackageAndStatusSection packageStats={packageStats} statusChart={statusChart} />
        </Stack>

        <Typography sx={{ textAlign: "center", color: "#94a3b8", fontSize: 12, py: 3 }}>
          Placement Management System · Reports Dashboard · {scopeLabel}
        </Typography>
      </Box>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          sx={{ borderRadius: 2 }}
          onClose={() => setToast((t) => ({ ...t, open: false }))}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Reports;
