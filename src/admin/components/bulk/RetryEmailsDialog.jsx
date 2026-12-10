import React, { useState } from "react";

import {
  Alert,
  Stack,
} from "@mui/material";

import { bulkApi, errorMessage } from "./bulkApi";

import {
  BulkDialog,
  ErrorAlert,
  PeopleList,
} from "./shared";

export default function RetryEmailsDialog({
  jobId,
  jobLabel,
  failedEmails = [],
  instructions,
  onFailedEmails,
  onClose,
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const retry = async () => {
    try {
      setBusy(true);
      setError("");

      const data = await bulkApi.retryEmails({
        jobId,
        failedEmails,
        instructions,
      });

      const remaining = data.failedEmails || [];

      setMessage(data.message || "Email retry completed.");

      onFailedEmails?.(remaining, instructions);
    } catch (err) {
      setError(
        errorMessage(err, "Unable to retry emails.")
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <BulkDialog
      icon="âœ‰ï¸"
      title="Retry Result Emails"
      subtitle={jobLabel}
      busy={busy}
      done={Boolean(message) && failedEmails.length === 0}
      onClose={onClose}
      actionLabel={`Retry ${failedEmails.length} Email(s)`}
      actionDisabled={!failedEmails.length}
      onAction={retry}
    >
      <Stack spacing={2}>
        {message && (
          <Alert
            severity={
              failedEmails.length ? "warning" : "success"
            }
          >
            {message}
          </Alert>
        )}

        <PeopleList
          title="Waiting to Be Sent"
          items={failedEmails}
          color="warning"
          defaultOpen
        />

        <ErrorAlert message={error} />
      </Stack>
    </BulkDialog>
  );
}
