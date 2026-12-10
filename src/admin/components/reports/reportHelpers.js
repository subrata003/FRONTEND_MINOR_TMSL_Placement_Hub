export const BORDER = "#e3e9f4";

export const formatPackage = (value) => {
  if (value === null || value === undefined || Number.isNaN(Number(value))) {
    return "0 LPA";
  }
  return `${Number(value).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })} LPA`;
};

export const toNum = (v) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export const round2 = (v) => Math.round(v * 100) / 100;

export const statusColors = {
  Applied: "#2563eb",
  Shortlisted: "#f59e0b",
  Selected: "#16a34a",
  Rejected: "#dc2626",
  Pending: "#9333ea",
  "Under Review": "#9333ea",
};

export const headCellSx = {
  fontWeight: 800,
  color: "#0f172a",
  bgcolor: "#f1f5f9",
  whiteSpace: "nowrap",
  borderBottom: `1px solid ${BORDER}`,
  py: 1.4,
};
