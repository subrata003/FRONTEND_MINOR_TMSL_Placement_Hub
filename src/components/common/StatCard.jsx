import { Avatar, Box, Card, Chip, Stack, Typography } from "@mui/material";

export default function StatCard({
  title,
  subtitle,
  value,
  icon,
  color = "#2563eb",
  bg = "#eef4ff",
  border = "#cfe0ff",
  badge,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 3.5,
        bgcolor: "#ffffff",
        border: `1px solid ${border}`,
        borderTop: `4px solid ${color}`,
        p: 2.5,
        boxShadow: "0 4px 18px rgba(15, 23, 42, 0.04)",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 10px 26px rgba(15, 23, 42, 0.08)",
        },
      }}
    >
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar
          sx={{
            width: 56,
            height: 56,
            bgcolor: bg,
            color,
          }}
        >
          {icon}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Stack direction="row" spacing={0.8} alignItems="center" flexWrap="wrap">
            <Typography fontWeight={700} fontSize={13.5} color="text.secondary">
              {title}
            </Typography>
            {subtitle && (
              <Chip
                size="small"
                label={subtitle.replace(/[()]/g, "")}
                sx={{
                  height: 20,
                  fontSize: 11,
                  fontWeight: 700,
                  bgcolor: bg,
                  color,
                }}
              />
            )}
          </Stack>
          <Stack direction="row" alignItems="center" spacing={1.2} mt={0.6}>
            <Typography
              variant="h4"
              fontWeight={800}
              color="#0f172a"
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {value}
            </Typography>
            {badge}
          </Stack>
        </Box>
      </Stack>
    </Card>
  );
}
