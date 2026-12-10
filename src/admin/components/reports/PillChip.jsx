import { Chip } from "@mui/material";

export default function PillChip({ label, color, icon }) {
  const palette = {
    success: { bg: "#dcfce7", fg: "#15803d" },
    error: { bg: "#fee2e2", fg: "#b91c1c" },
    info: { bg: "#dbeafe", fg: "#1d4ed8" },
    default: { bg: "#e2e8f0", fg: "#475569" },
  }[color || "default"];

  return (
    <Chip
      size="small"
      icon={icon}
      label={label}
      sx={{
        bgcolor: palette.bg,
        color: palette.fg,
        fontWeight: 700,
        borderRadius: 1.5,
        "& .MuiChip-icon": { color: palette.fg, fontSize: 16 },
      }}
    />
  );
}
