import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  Business,
  CheckCircle,
  NotificationsActive,
  PieChart as PieChartIcon,
  Star,
  Warning,
} from "@mui/icons-material";
import { Cell, Pie, PieChart } from "recharts";
import PanelCard from "../../../components/common/PanelCard";
import EmptyState from "../../../components/common/EmptyState";
import PillChip from "./PillChip";
import { headCellSx } from "./reportHelpers";

export default function CompanyTrackingSection({
  pieDept,
  scopeLabel,
  currentDepartments,
  onChangePieDepartment,
  pieTotal,
  pieData,
  trackingRows,
  missingCompanies,
  previousYear,
  currentYear,
  sending,
  onSendAlert,
}) {
  return (
    <Grid container spacing={2.5} mb={3}>
      <Grid size={{ xs: 12, md: 6, lg: 4 }}>
        <PanelCard
          title={`${pieDept?.department || "Department"} Placement Distribution (${scopeLabel})`}
          icon={<PieChartIcon />}
          action={
            currentDepartments.length > 1 && (
              <Select
                size="small"
                value={pieDept?.department || ""}
                onChange={(e) => onChangePieDepartment(e.target.value)}
                sx={{ fontSize: 13, minWidth: 90 }}
              >
                {currentDepartments.map((d) => (
                  <MenuItem key={d.department} value={d.department}>
                    {d.department}
                  </MenuItem>
                ))}
              </Select>
            )
          }
        >
          {pieTotal ? (
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-around"
              sx={{ px: 2, py: 2 }}
            >
              <Box sx={{ position: "relative", width: 170, height: 170, flexShrink: 0 }}>
                <PieChart width={170} height={170}>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={80}
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    {pieData.map((e) => (
                      <Cell key={e.name} fill={e.color} />
                    ))}
                  </Pie>
                </PieChart>
                <Box
                  sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                  }}
                >
                  <Typography variant="h4" fontWeight={800} lineHeight={1}>
                    {pieData[0].value}
                  </Typography>
                  <Typography fontSize={13}>Placed</Typography>
                </Box>
              </Box>

              <Stack spacing={1.5}>
                {pieData.map((e) => (
                  <Stack
                    key={e.name}
                    direction="row"
                    spacing={1}
                    alignItems="flex-start"
                  >
                    <Box
                      mt={0.6}
                      width={11}
                      height={11}
                      borderRadius="50%"
                      bgcolor={e.color}
                    />
                    <Box>
                      <Typography fontSize={14}>{e.name}</Typography>
                      <Typography fontSize={14} fontWeight={700}>
                        ({Math.round((e.value / pieTotal) * 100)}%)
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          ) : (
            <EmptyState />
          )}
        </PanelCard>
      </Grid>

      <Grid size={{ xs: 12, md: 6, lg: 5 }}>
        <PanelCard title="Company Tracking" icon={<Business />}>
          <TableContainer sx={{ maxHeight: 260 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={headCellSx}>Company</TableCell>
                  <TableCell sx={headCellSx}>Previous Year</TableCell>
                  <TableCell sx={headCellSx}>Current Year</TableCell>
                  <TableCell sx={headCellSx}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {trackingRows.length ? (
                  trackingRows.map((r, i) => (
                    <TableRow key={`${r.company}-${i}`} hover>
                      <TableCell sx={{ fontWeight: 800 }}>
                        {r.company}
                      </TableCell>
                      <TableCell>{r.previous ?? "—"}</TableCell>
                      <TableCell>{r.current ?? "—"}</TableCell>
                      <TableCell>
                        {r.status === "Missing" && (
                          <PillChip
                            label="Missing"
                            color="error"
                            icon={<Warning />}
                          />
                        )}
                        {r.status === "Returned" && (
                          <PillChip
                            label="Returned"
                            color="success"
                            icon={<CheckCircle />}
                          />
                        )}
                        {r.status === "Existing" && (
                          <PillChip
                            label="Existing"
                            color="success"
                            icon={<CheckCircle />}
                          />
                        )}
                        {r.status === "New" && (
                          <PillChip
                            label="New"
                            color="info"
                            icon={<Star />}
                          />
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4}>
                      <Typography
                        textAlign="center"
                        color="text.secondary"
                        py={3}
                      >
                        No company tracking data
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </PanelCard>
      </Grid>

      <Grid size={{ xs: 12, lg: 3 }}>
        <Card
          elevation={0}
          sx={{
            height: "100%",
            borderRadius: 3.5,
            p: 2.5,
            bgcolor: "#fff7e6",
            border: "1px solid #fde2a8",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Stack direction="row" spacing={1.2} alignItems="center" mb={1.5}>
            <NotificationsActive sx={{ color: "#f59e0b", fontSize: 30 }} />
            <Typography variant="h6" fontWeight={800} color="#c2410c">
              Admin Alert
            </Typography>
          </Stack>

          <Box flexGrow={1}>
            {missingCompanies.length ? (
              missingCompanies.slice(0, 3).map((c) => (
                <Typography key={c.companyName} fontSize={14} mb={0.8}>
                  <b>{c.companyName}</b> visited in{" "}
                  {c.previousYear ?? previousYear} but has not visited in{" "}
                  {currentYear}.
                </Typography>
              ))
            ) : (
              <Typography fontSize={14} color="text.secondary">
                All companies from {previousYear} have visited in {currentYear}.
                No alerts right now.
              </Typography>
            )}
            {missingCompanies.length > 3 && (
              <Typography fontSize={13} color="text.secondary">
                +{missingCompanies.length - 3} more missing companies
              </Typography>
            )}
          </Box>

          <Button
            fullWidth
            variant="contained"
            disabled={sending || !missingCompanies.length}
            onClick={onSendAlert}
            sx={{
              mt: 2,
              bgcolor: "#fbb12b",
              color: "#3b2300",
              fontWeight: 800,
              textTransform: "none",
              borderRadius: 1.5,
              boxShadow: "none",
              "&:hover": { bgcolor: "#f59e0b", boxShadow: "none" },
            }}
          >
            Send Email Alert
          </Button>
        </Card>
      </Grid>
    </Grid>
  );
}
