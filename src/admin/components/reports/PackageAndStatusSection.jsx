import { Box, Grid, Stack, Typography } from "@mui/material";
import { DonutLarge, Work } from "@mui/icons-material";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import PanelCard from "../../../components/common/PanelCard";
import EmptyState from "../../../components/common/EmptyState";
import { BORDER, formatPackage } from "./reportHelpers";

export default function PackageAndStatusSection({ packageStats, statusChart }) {
  return (
    <Grid container spacing={2.5} mb={2}>
      <Grid size={{ xs: 12, lg: 6 }}>
        <PanelCard
          title="Package Statistics (Selected Students)"
          icon={<Work />}
        >
          <Grid container sx={{ borderTop: `1px solid ${BORDER}` }}>
            {[
              {
                label: "Highest Package",
                value: packageStats.highest,
                color: "#1d4ed8",
              },
              {
                label: "Average Package",
                value: packageStats.average,
                color: "#0f766e",
              },
              {
                label: "Lowest Package",
                value: packageStats.lowest,
                color: "#6d28d9",
              },
            ].map((item, i) => (
              <Grid
                item
                xs={12}
                sm={4}
                key={item.label}
                sx={{
                  textAlign: "center",
                  py: 3,
                  borderLeft: { sm: i ? `1px solid ${BORDER}` : "none" },
                }}
              >
                <Typography fontSize={15} color="#0f172a">
                  {item.label}
                </Typography>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color={item.color}
                  mt={0.5}
                >
                  {formatPackage(item.value)}
                </Typography>
              </Grid>
            ))}
          </Grid>
        </PanelCard>
      </Grid>

      <Grid size={{ xs: 12, lg: 6 }}>
        <PanelCard title="Application Status Overview" icon={<DonutLarge />}>
          {statusChart.length ? (
            <Stack
              direction={{ xs: "column", sm: "row" }}
              alignItems="center"
              justifyContent="space-around"
              sx={{ px: 2, py: 2 }}
              spacing={2}
            >
              <Box width={150} height={150}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusChart}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={70}
                      stroke="#fff"
                      strokeWidth={2}
                    >
                      {statusChart.map((e) => (
                        <Cell key={e.name} fill={e.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>

              <Stack spacing={1.2}>
                {statusChart.map((e) => (
                  <Stack
                    key={e.name}
                    direction="row"
                    spacing={1.2}
                    alignItems="center"
                  >
                    <Box
                      width={11}
                      height={11}
                      borderRadius="50%"
                      bgcolor={e.color}
                    />
                    <Typography fontSize={14}>
                      {e.name} – {e.value} ({e.percent}%)
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          ) : (
            <EmptyState />
          )}
        </PanelCard>
      </Grid>
    </Grid>
  );
}
