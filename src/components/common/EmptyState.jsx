import { Box, Typography } from "@mui/material";
import { Assessment } from "@mui/icons-material";

export default function EmptyState({
  message = "No data available",
  icon = <Assessment sx={{ fontSize: 42, color: "#94a3b8" }} />,
  py = 5,
}) {
  return (
    <Box textAlign="center" py={py}>
      {icon}
      <Typography color="text.secondary" mt={1}>
        {message}
      </Typography>
    </Box>
  );
}
