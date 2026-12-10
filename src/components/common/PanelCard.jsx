import { Avatar, Box, Card, Divider, Stack, Typography } from "@mui/material";

const BORDER = "#e3e9f4";

export default function PanelCard({
  title,
  subtitle,
  icon,
  iconColor = "#2563eb",
  action,
  children,
  sx,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        border: `1px solid ${BORDER}`,
        borderRadius: 3.5,
        height: "100%",
        overflow: "hidden",
        bgcolor: "#fff",
        boxShadow: "0 2px 14px rgba(15, 23, 42, 0.035)",
        ...sx,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ px: 2.5, py: 2 }}
      >
        <Stack direction="row" spacing={1.4} alignItems="center">
          {icon && (
            <Avatar
              variant="rounded"
              sx={{
                width: 34,
                height: 34,
                borderRadius: 2,
                bgcolor: `${iconColor}14`,
                color: iconColor,
              }}
            >
              {icon}
            </Avatar>
          )}
          <Box>
            <Typography
              fontWeight={800}
              fontSize={16}
              color="#0f172a"
              lineHeight={1.25}
            >
              {title}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Stack>
        {action}
      </Stack>
      <Divider sx={{ borderColor: BORDER }} />
      {children}
    </Card>
  );
}
