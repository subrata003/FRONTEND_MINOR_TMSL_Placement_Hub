import React, { useState } from "react";

import {
  Alert,
  Box,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  TextField,
} from "@mui/material";

import { bulkApi, errorMessage } from "./bulkApi";

import {
  BulkDialog,
  ErrorAlert,
} from "./shared";

import {
  cleanInterview,
  emptyInterview,
  getMinInterviewConstraint,
  isActiveInRound,
  validateInterview,
} from "./bulkHelpers";

import InterviewFields from "./InterviewFields";

export default function ScheduleInterviewsDialog({
  jobId,
  jobLabel,
  jobDeadline,
  roundDates = {},
  applications = [],
  maxRound = 1,
  initialRound,
  initialIds = [],
  onSuccess,
  onClose,
}) {
  const rounds = Array.from(
    {
      length: Math.max(
        Number(maxRound) || 1,
        Number(initialRound) || 1
      ),
    },
    (_, i) => i + 1
  );

  const idsIn = (roundNumber) =>
    applications
      .filter((app) => isActiveInRound(app, roundNumber))
      .map((app) => String(app._id));

  const [round, setRound] = useState(
    initialRound ||
      [...rounds].reverse().find((r) => idsIn(r).length) ||
      1
  );

  const [selected, setSelected] = useState(() =>
    (initialIds.length ? initialIds : idsIn(initialRound || 1))
      .map(String)
  );

  const [form, setForm] = useState({ ...emptyInterview });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  // Only active students can be scheduled.
  const candidates = applications.filter((app) =>
    isActiveInRound(app, round)
  );

  const candidateIds = candidates.map((app) =>
    String(app._id)
  );

  const chosen = candidateIds.filter((id) =>
    selected.includes(id)
  );

  const allChosen =
    candidates.length > 0 &&
    chosen.length === candidates.length;

  const toggle = (id) => {
    setSelected((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const { minDate, hint } = getMinInterviewConstraint({
    jobDeadline,
    roundNumber: round,
    roundDates,
  });

  const submit = async () => {
    const problem = validateInterview(form, minDate);

    if (problem) {
      setError(problem);
      return;
    }

    if (!chosen.length) {
      setError("Select at least one student.");
      return;
    }

    try {
      setBusy(true);
      setError("");

      const data = await bulkApi.scheduleInterviews({
        ...cleanInterview(form),
        jobId,
        roundNumber: round,
        applicationIds: chosen,
      });

      setResult(data);

      if (onSuccess) {
        await onSuccess();
      }
    } catch (err) {
      setError(
        errorMessage(err, "Unable to schedule interviews.")
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <BulkDialog
      icon="ðŸ—“ï¸"
      title="Bulk Schedule Interviews"
      subtitle={jobLabel}
      maxWidth="md"
      busy={busy}
      done={Boolean(result)}
      onClose={onClose}
      actionLabel={`Schedule for ${chosen.length} Student(s)`}
      actionDisabled={!chosen.length}
      onAction={submit}
    >
      {result ? (
        <Stack spacing={2}>
          <Alert severity="success">
            {result.message}
          </Alert>
        </Stack>
      ) : (
        <Stack spacing={2}>
          <TextField
            select
            fullWidth
            size="small"
            label="Interview Round"
            value={round}
            disabled={busy}
            onChange={(e) => {
              const next = Number(e.target.value);

              setRound(next);
              setSelected(idsIn(next));
              setError("");
            }}
          >
            {rounds.map((r) => (
              <MenuItem key={r} value={r}>
                Round {r} ({idsIn(r).length} active)
              </MenuItem>
            ))}
          </TextField>

          {candidates.length > 0 ? (
            <Paper
              variant="outlined"
              sx={{
                borderRadius: 2,
                px: 2,
                py: 1,
              }}
            >
              <FormControlLabel
                label={
                  <b>
                    Select All ({chosen.length}/{candidates.length})
                  </b>
                }
                control={
                  <Checkbox
                    checked={allChosen}
                    indeterminate={
                      !allChosen && chosen.length > 0
                    }
                    disabled={busy}
                    onChange={() =>
                      setSelected(allChosen ? [] : candidateIds)
                    }
                  />
                }
              />

              <Box
                sx={{
                  maxHeight: 200,
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {candidates.map((app) => (
                  <FormControlLabel
                    key={app._id}
                    label={`${
                      app.student?.name || "Student"
                    } · ${
                      app.student?.rollNumber || "-"
                    } · ${app.status}`}
                    control={
                      <Checkbox
                        size="small"
                        disabled={busy}
                        checked={selected.includes(
                          String(app._id)
                        )}
                        onChange={() =>
                          toggle(String(app._id))
                        }
                      />
                    }
                  />
                ))}
              </Box>
            </Paper>
          ) : (
            <Alert severity="warning">
              No active students in Round {round}.
            </Alert>
          )}

          <InterviewFields
            value={form}
            onChange={setForm}
            disabled={busy}
            minDate={minDate}
            dateHint={hint}
          />

          <ErrorAlert message={error} />
        </Stack>
      )}
    </BulkDialog>
  );
}
