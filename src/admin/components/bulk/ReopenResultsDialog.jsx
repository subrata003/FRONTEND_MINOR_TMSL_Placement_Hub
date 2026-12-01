import React, { useState } from "react";
import { Alert, Stack, TextField } from "@mui/material";
import { bulkApi, errorMessage } from "./bulkApi";
import { BulkDialog, ErrorAlert } from "./shared";

// POST /bulk/reopen-results
export default function ReopenResultsDialog({ jobId, jobLabel, onSuccess, onClose }) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const submit = async () => {
    try {
      setBusy(true);
      setError("");
      const data = await bulkApi.reopenResults(jobId, reason.trim());
      setMessage(data.message);
      await onSuccess();
    } catch (err) {
      setError(errorMessage(err, "Unable to reopen results."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <BulkDialog
      icon="🔓"
      title="Reopen Results"
      subtitle={jobLabel}
      busy={busy}
      done={Boolean(message)}
      onClose={onClose}
      actionLabel="Reopen results"
      actionColor="warning"
      actionDisabled={!reason.trim()}
      onAction={submit}
    >
      {message ? (
        <Alert severity="success">{message}</Alert>
      ) : (
        <Stack spacing={2}>
          <Alert severity="warning">
            This unlocks the job. Students already marked Selected or Rejected keep that status.
          </Alert>
          <TextField
            autoFocus
            required
            multiline
            minRows={3}
            label="Reason (saved in audit history)"
            value={reason}
            disabled={busy}
            onChange={(e) => setReason(e.target.value)}
          />
          <ErrorAlert message={error} />
        </Stack>
      )}
    </BulkDialog>
  );
}
