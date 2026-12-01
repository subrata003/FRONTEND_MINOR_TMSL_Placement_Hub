import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

// Same list as the backend
export const TERMINAL = ["Rejected", "Withdrawn", "Selected"];

export const buttonSx = {
  textTransform: "none",
  fontWeight: 700,
  borderRadius: 2,
  boxShadow: "none",
};

export const isActiveInRound = (app, round) =>
  Number(app.currentRound || 0) === Number(round) &&
  !TERMINAL.includes(app.status);

export function BulkDialog({
  icon,
  title,
  subtitle,
  busy,
  onClose,
  actionLabel,
  actionColor = "primary",
  actionDisabled,
  onAction,
  done,
  extraDoneAction,
  maxWidth = "sm",
  children,
}) {
  return (
    <Dialog
      open
      fullWidth
      maxWidth={maxWidth}
      onClose={() => !busy && onClose()}
      PaperProps={{ sx: { borderRadius: 3 } }}
    >
      <DialogTitle component="div">
        <Typography variant="h6" fontWeight={800}>
          {icon} {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </DialogTitle>

      <DialogContent dividers>{children}</DialogContent>

      <DialogActions sx={{ p: 2 }}>
        {done ? (
          <>
            {extraDoneAction}
            <Button variant="contained" onClick={onClose} sx={buttonSx}>
              Done
            </Button>
          </>
        ) : (
          <>
            <Button color="inherit" onClick={onClose} disabled={busy} sx={buttonSx}>
              Cancel
            </Button>
            {actionLabel && (
              <Button
                variant="contained"
                color={actionColor}
                onClick={onAction}
                disabled={busy || actionDisabled}
                startIcon={busy ? <CircularProgress size={16} color="inherit" /> : null}
                sx={buttonSx}
              >
                {busy ? "Please wait..." : actionLabel}
              </Button>
            )}
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}

export function StatTiles({ items }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(105px, 1fr))",
        gap: 1,
      }}
    >
      {items.map((item) => (
        <Paper
          key={item.label}
          variant="outlined"
          sx={{ p: 1.5, borderRadius: 2, textAlign: "center" }}
        >
          <Typography variant="h5" fontWeight={800} color={item.color || "text.primary"}>
            {item.value ?? 0}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {item.label}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}

// Collapsible list. Items can be strings (roll numbers) or student objects.
export function PeopleList({ title, items = [], color = "default", defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  if (!items.length) return null;

  return (
    <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
      <Button
        fullWidth
        color="inherit"
        onClick={() => setOpen((v) => !v)}
        sx={{ justifyContent: "space-between", textTransform: "none", px: 2, py: 1 }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <Chip size="small" color={color} label={items.length} />
          <Typography variant="body2" fontWeight={700}>
            {title}
          </Typography>
        </Stack>
        <Typography variant="caption">{open ? "Hide" : "Show"}</Typography>
      </Button>

      <Collapse in={open}>
        <Box sx={{ maxHeight: 220, overflowY: "auto", borderTop: "1px solid #edf0f4" }}>
          {items.map((item, index) => {
            const isText = typeof item !== "object";
            return (
              <Box
                key={`${isText ? item : item.applicationId || item.rollNumber}-${index}`}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                  px: 2,
                  py: 0.75,
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                <Typography variant="body2">
                  {isText ? item : item.name || "Student"}
                </Typography>
                {!isText && (
                  <Typography variant="caption" color="text.secondary" textAlign="right">
                    {[
                      item.rollNumber,
                      item.currentRound !== undefined ? `Rnd ${item.currentRound}` : null,
                      item.status,
                      item.email,
                      item.error,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </Typography>
                )}
              </Box>
            );
          })}
        </Box>
      </Collapse>
    </Paper>
  );
}

export function FilePicker({ file, onChange, disabled }) {
  return (
    <Button
      component="label"
      variant="outlined"
      disabled={disabled}
      sx={{
        ...buttonSx,
        width: "100%",
        py: 3,
        borderStyle: "dashed",
        borderWidth: 2,
        "&:hover": { borderStyle: "dashed", borderWidth: 2 },
      }}
    >
      {file ? `📄 ${file.name} (click to change)` : "📤 Choose Excel or CSV file"}
      <input
        hidden
        type="file"
        accept=".xlsx,.xls,.csv"
        onChange={(e) => {
          const picked = e.target.files?.[0];
          if (picked) onChange(picked);
          e.target.value = "";
        }}
      />
    </Button>
  );
}

export const ErrorAlert = ({ message }) =>
  message ? <Alert severity="error">{message}</Alert> : null;
