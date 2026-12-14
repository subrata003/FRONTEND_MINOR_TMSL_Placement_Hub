import {
  Box,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  BarChart as BarChartIcon,
  TrendingDown,
  TrendingUp,
} from "@mui/icons-material";
import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PanelCard from "../../../components/common/PanelCard";
import EmptyState from "../../../components/common/EmptyState";
import PillChip from "./PillChip";
import { headCellSx, toNum } from "./reportHelpers";

export default function DepartmentComparisonSection({
  comparisonRows,
  trendChart,
  previousYear,
  currentYear,
}) {
  return (
    <Grid container spacing={2.5} mb={3}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <PanelCard
          title="Department-wise Year Comparison"
          icon={<BarChartIcon />}
        >
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell sx={headCellSx}>Department</TableCell>
                  <TableCell sx={headCellSx} align="center">
                    {previousYear}
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    {currentYear}
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Change
                  </TableCell>
                  <TableCell sx={headCellSx} align="center">
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {comparisonRows.length ? (
                  comparisonRows.map((r) => {
                    const diff = toNum(r.placedDifference);
                    const color =
                      diff > 0 ? "#16a34a" : diff < 0 ? "#dc2626" : "#64748b";
                    return (
                      <TableRow key={r.department} hover>
                        <TableCell sx={{ fontWeight: 800 }}>
                          {r.department}
                        </TableCell>
                        <TableCell align="center">
                          <Typography fontSize={13}>
                            {r.previousPlacedStudents} / {r.prevTotal}
                          </Typography>
                          <Typography fontSize={13} fontWeight={700}>
                            ({r.prevPct}%)
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography fontSize={13}>
                            {r.currentPlacedStudents} / {r.curTotal}
                          </Typography>
                          <Typography fontSize={13} fontWeight={700}>
                            ({r.curPct}%)
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography fontSize={13} fontWeight={700} color={color}>
                            {diff > 0 ? "+" : ""}
                            {diff}
                          </Typography>
                          <Typography fontSize={13} fontWeight={700} color={color}>
                            {r.placedGrowthPercentage === null ||
                            r.placedGrowthPercentage === undefined
                              ? "(N/A)"
                              : `(${r.placedGrowthPercentage > 0 ? "+" : ""}${r.placedGrowthPercentage}%)`}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <PillChip
                            label={r.status}
                            color={
                              r.status === "Improved"
                                ? "success"
                                : r.status === "Declined"
                                  ? "error"
                                  : "default"
                            }
                            icon={
                              r.status === "Improved" ? (
                                <TrendingUp />
                              ) : r.status === "Declined" ? (
                                <TrendingDown />
                              ) : undefined
                            }
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <EmptyState message="No comparison data" />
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
          title="Placement Trend by Department"
          icon={<BarChartIcon />}
        >
          <Box sx={{ px: 1.5, pb: 2, width: "100%", height: 340 }}>
            {trendChart.length ? (
              <ResponsiveContainer width="100%" height={315}>
                <BarChart
                  data={trendChart}
                  margin={{ top: 25, right: 15, left: 0, bottom: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Legend verticalAlign="top" align="right" iconType="square" />
                  <Bar
                    dataKey={String(previousYear)}
                    fill="#2f80ed"
                    radius={[3, 3, 0, 0]}
                  >
                    <LabelList
                      dataKey={String(previousYear)}
                      position="top"
                      formatter={(v) => `${v}%`}
                      style={{ fontSize: 11 }}
                    />
                  </Bar>
                  <Bar
                    dataKey={String(currentYear)}
                    fill="#8e44dd"
                    radius={[3, 3, 0, 0]}
                  >
                    <LabelList
                      dataKey={String(currentYear)}
                      position="top"
                      formatter={(v) => `${v}%`}
                      style={{ fontSize: 11 }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <EmptyState />
            )}
          </Box>
        </PanelCard>
      </Grid>
    </Grid>
  );
}
