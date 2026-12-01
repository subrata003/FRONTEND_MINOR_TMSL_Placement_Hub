import React, { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  LinearProgress,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { bulkApi, errorMessage } from "./bulkApi";
import { buttonSx, isActiveInRound, StatTiles } from "./shared";
import AssignRoundOneDialog from "./AssignRoundOneDialog";
import ShortlistImportDialog from "./ShortlistImportDialog";
import ScheduleInterviewsDialog from "./ScheduleInterviewsDialog";
import FinalResultDialog from "./FinalResultDialog";
import RetryEmailsDialog from "./RetryEmailsDialog";
import ReopenResultsDialog from "./ReopenResultsDialog";

const NO_FAILURES = { list: [], instructions: "" };

// Failed emails are kept for this browser tab, so a page refresh does not lose them
const readFailures = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key)) || NO_FAILURES;
  } catch {
    return NO_FAILURES;
  }
};

function Section({ icon, title, tint, children }) {
  return (
    <Paper
      variant="outlined"
      sx={{ p: 2.5, borderRadius: 3, display: "flex", flexDirection: "column", gap: 2 }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
            backgroundColor: tint,
            fontSize: 20,
          }}
        >
          {icon}
        </Box>
        <Typography fontWeight={800} color="#1e293b">
          {title}
        </Typography>
      </Stack>
      {children}
    </Paper>
  );
}

export default function BulkOperationsPanel({ jobId, applications, onChanged }) {
  const storageKey = `bulk-failed-emails-${jobId}`;

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [dialog, setDialog] = useState(null); // { type, round?, ids? }
  const [failures, setFailures] = useState(() => readFailures(storageKey));

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setStats(await bulkApi.stats(jobId));
      setError("");
    } catch (err) {
      setError(errorMessage(err, "Unable to load job statistics."));
    } finally {
      setLoading(false);
    }
  }, [jobId]);

  // Reload stats whenever a status or round changes in the table
  const signature = applications
    .map((a) => `${a._id}:${a.status}:${a.currentRound}`)
    .join("|");

  useEffect(() => {
    loadStats();
  }, [loadStats, signature]);

  const refresh = async () => {
    await onChanged?.();
    await loadStats();
  };

  const saveFailures = (list, instructions) => {
    const next = { list, instructions };
    setFailures(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* storage unavailable: keep in memory only */
    }
  };

  const download = async (type) => {
    try {
      await bulkApi.downloadTemplate(type);
    } catch (err) {
      setError(errorMessage(err, "Unable to download the template."));
    }
  };

  const job = stats?.job;
  const company = job?.company?.name;
  const jobLabel = job ? [company, job.title].filter(Boolean).join(" — ") : "";
  const locked = Boolean(job?.resultDeclared);
  const disabled = !stats || locked;
  const maxRound = stats?.maxRound || 0;
  const close = () => setDialog(null);

  const common = { jobId, jobLabel, applications, maxRound, onSuccess: refresh, onClose: close };

  const pipeline = Array.from({ length: maxRound + 1 }, (_, r) => ({
    label: r === 0 ? "Not assigned" : `Round ${r}`,
    count: applications.filter((a) => isActiveInRound(a, r)).length,
  }));

  const primary = { ...buttonSx, "&:hover": { boxShadow: "none" } };

  return (
    <Paper
      elevation={0}
      sx={{
        mb: 3,
        borderRadius: 3,
        border: "1px solid #e5e7eb",
        borderLeft: "4px solid #3448a5",
        overflow: "hidden",
      }}
    >
      {loading && <LinearProgress />}

      <Box sx={{ p: { xs: 2, md: 2.5 } }}>
        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap mb={2}>
          <Typography variant="h6" fontWeight={800} color="#172033">
            ⚡ Bulk Operations
          </Typography>
          <Typography color="text.secondary">{jobLabel && `— ${jobLabel}`}</Typography>
          {locked && (
            <Chip
              size="small"
              color="warning"
              label={`🔒 Results declared${
                job.resultDeclaredAt
                  ? ` on ${new Date(job.resultDeclaredAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}`
                  : ""
              }`}
            />
          )}
        </Stack>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
            action={<Button color="inherit" onClick={loadStats}>Retry</Button>}
          >
            {error}
          </Alert>
        )}

        <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" } }}>
          <Section icon="🗓️" title="1. Round-wise Interview Scheduling" tint="#eef2ff">
            {/* <StatTiles
              items={[
                { label: "Applied", value: stats?.totalApplicants },
                { label: "In Round 1+", value: stats?.assignedToRound1, color: "primary.main" },
                { label: "Max round", value: maxRound },
              ]}
            /> */}
            {/* <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1}>
              {pipeline.map((p) => (
                <Chip key={p.label} size="small" variant="outlined" label={`${p.label}: ${p.count} active`} />
              ))}
            </Stack> */}
            <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1} mt="auto">
              <Button variant="contained" disabled={disabled} sx={{primary , height: "50px",width: "100%" , fontSize: "15px "}} onClick={() => setDialog({ type: "assign" })}>
                ⚡ Assign All to Round 1
              </Button>
              <Button variant="outlined" disabled={disabled || !maxRound} sx={{buttonSx , height: "50px" ,width: "100%", fontSize: "15px "}} onClick={() => setDialog({ type: "shortlist" })}>
                📥Import Shortlisted Students
              </Button>
              <Button variant="outlined" disabled={disabled || !maxRound} sx={{buttonSx, height: "40px",width: "100%"}} onClick={() => setDialog({ type: "schedule" })}>
                🗓️ Bulk Schedule
              </Button>
              <Button sx={buttonSx} onClick={() => download("shortlist")}>
                📄 Shortlist Template
              </Button>
            </Stack>
          </Section>

          <Section icon="🏆" title="2. Declare Final Results" tint="#f3e8ff">
            <StatTiles
              items={[
                { label: "Selected", value: stats?.totalSelected, color: "success.main" },
                { label: "Rejected", value: stats?.totalRejected, color: "error.main" },
              ]}
            />
            <Stack direction="row" flexWrap="wrap" useFlexGap spacing={1} mt="auto">
              <Button
                variant="contained"
                color="secondary"
                disabled={disabled}
                sx={primary}
                onClick={() => setDialog({ type: "final" })}
              >
                📤 Upload Final Selected Excel
              </Button>
              {failures.list.length > 0 && (
                <Button variant="outlined" color="warning" disabled={!stats} sx={buttonSx} onClick={() => setDialog({ type: "retry" })}>
                  ✉️ Retry Failed Emails ({failures.list.length})
                </Button>
              )}
              {locked && (
                <Button variant="outlined" color="warning" sx={buttonSx} onClick={() => setDialog({ type: "reopen" })}>
                  🔓 Reopen Results
                </Button>
              )}
              <Button sx={buttonSx} onClick={() => download("selection")}>
                📄 Selection Template
              </Button>
            </Stack>
          </Section>
        </Box>
      </Box>

      {dialog?.type === "assign" && <AssignRoundOneDialog {...common} />}

      {dialog?.type === "shortlist" && (
        <ShortlistImportDialog
          {...common}
          onSchedule={(round, ids) => setDialog({ type: "schedule", round, ids })}
        />
      )}

      {dialog?.type === "schedule" && (
        <ScheduleInterviewsDialog {...common} initialRound={dialog.round} initialIds={dialog.ids} />
      )}

      {dialog?.type === "final" && (
        <FinalResultDialog
          {...common}
          onFailedEmails={saveFailures}
          onRetry={() => setDialog({ type: "retry" })}
        />
      )}

      {dialog?.type === "retry" && (
        <RetryEmailsDialog
          {...common}
          failedEmails={failures.list}
          instructions={failures.instructions}
          onFailedEmails={saveFailures}
        />
      )}

      {dialog?.type === "reopen" && <ReopenResultsDialog {...common} />}
    </Paper>
  );
}
