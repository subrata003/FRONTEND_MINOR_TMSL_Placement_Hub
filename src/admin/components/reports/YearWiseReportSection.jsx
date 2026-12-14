import {
  Box,
  Button,
  Chip,
  Grid,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { BarChart as BarChartIcon, TrendingUp } from "@mui/icons-material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PanelCard from "../../../components/common/PanelCard";
import EmptyState from "../../../components/common/EmptyState";
import PillChip from "./PillChip";
import { headCellSx } from "./reportHelpers";

export default function YearWiseReportSection({
  allYearsSummary,
  allYearsChart,
  year,
  isAllYears,
  onSelectYear,
}) {
  return (
    <Grid container spacing={2.5} mb={3}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <PanelCard
          title="Batch-wise Placement Tracking (Every Batch)"
          subtitle="Click any batch year row to filter the dashboard"
          icon={<BarChartIcon />}
          action={
            !isAllYears && (
              <Button
                size="small"
                variant="text"
                onClick={() => onSelectYear("all")}
                sx={{ textTransform: "none", fontWeight: 700 }}
              >
                View All Batches
              </Button>
            )
          }
        >
          <TableContainer sx={{ maxHeight: 320 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={headCellSx}>Batch</TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Depts
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Total
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Placed
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Not Placed
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Apps
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Offers
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Best Pkg
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Placement Rate
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {allYearsSummary.length ? (
                  allYearsSummary.map((row) => {
                    const isSelected = !isAllYears && Number(year) === row.year;
                    return (
                      <TableRow
                        key={row.year}
                        hover
                        selected={isSelected}
                        onClick={() => onSelectYear(row.year)}
                        sx={{
                          cursor: "pointer",
                          "&.Mui-selected": { bgcolor: "#eff6ff" },
                        }}
                      >
                        <TableCell sx={{ fontWeight: 800 }}>
                          {row.year}
                          {isSelected && (
                            <Chip
                              size="small"
                              label="Active"
                              color="primary"
                              sx={{
                                ml: 1,
                                height: 20,
                                fontSize: 11,
                                fontWeight: 700,
                              }}
                            />
                          )}
                        </TableCell>
                        <TableCell align="center">
                          {row.departmentsCount ?? 0}
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 600 }}>
                          {row.totalStudents}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ fontWeight: 700, color: "#15803d" }}
                        >
                          {row.placedStudents}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{ color: "#c2410c", fontWeight: 600 }}
                        >
                          {row.notPlaced}
                        </TableCell>
                        <TableCell align="center">
                          {row.applications ?? 0}
                        </TableCell>
                        <TableCell align="center">
                          {row.selectedOffers ?? 0}
                        </TableCell>
                        <TableCell align="center" sx={{ whiteSpace: "nowrap" }}>
                          {row.highestPackage ? `${row.highestPackage} LPA` : "—"}
                        </TableCell>
                        <TableCell align="center" sx={{ minWidth: 145 }}>
                          <Stack
                            direction="row"
                            spacing={1}
                            alignItems="center"
                            justifyContent="center"
                          >
                            <LinearProgress
                              variant="determinate"
                              value={Math.min(100, row.placementPercentage)}
                              sx={{
                                width: 56,
                                height: 6,
                                borderRadius: 3,
                                bgcolor: "#e2e8f0",
                                "& .MuiLinearProgress-bar": {
                                  borderRadius: 3,
                                  bgcolor:
                                    row.placementPercentage >= 70
                                      ? "#16a34a"
                                      : row.placementPercentage >= 40
                                        ? "#2563eb"
                                        : "#f59e0b",
                                },
                              }}
                            />
                            <PillChip
                              label={`${row.placementPercentage}%`}
                              color={
                                row.placementPercentage >= 70
                                  ? "success"
                                  : row.placementPercentage >= 40
                                    ? "info"
                                    : "default"
                              }
                            />
                          </Stack>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={9}>
                      <EmptyState message="No batch placement data available" />
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </PanelCard>
      </Grid>

      <Grid size={{ xs: 12, lg: 6 }}>
        <PanelCard
          title="Year-over-Year Placement Trend"
          subtitle="Total vs Placed students across every batch"
          icon={<TrendingUp />}
          iconColor="#16a34a"
        >
          <Box sx={{ px: 2, pt: 1.5, pb: 2, width: "100%", height: 300 }}>
            {allYearsChart.length ? (
              <ResponsiveContainer width="100%" height={275}>
                <BarChart
                  data={allYearsChart}
                  margin={{ top: 20, right: 15, left: 0, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#e2e8f0"
                  />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 10,
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 10px 25px rgba(15,23,42,0.08)",
                    }}
                  />
                  <Legend verticalAlign="top" align="right" iconType="square" />
                  <Bar
                    dataKey="totalStudents"
                    name="Total Students"
                    fill="#94a3b8"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="placedStudents"
                    name="Placed Students"
                    fill="#16a34a"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState message="No yearly trend data available" />
            )}
          </Box>
        </PanelCard>
      </Grid>
    </Grid>
  );
}
