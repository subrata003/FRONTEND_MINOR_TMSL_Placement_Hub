import React, { useState } from "react";
import { Alert, FormControlLabel, Stack, Switch } from "@mui/material";
import { bulkApi, errorMessage } from "./bulkApi";
import { BulkDialog, ErrorAlert } from "./shared";
import InterviewFields from "./InterviewFields";
import {
  cleanInterview,
  emptyInterview,
  getMinInterviewConstraint,
  validateInterview,
} from "./bulkHelpers";

// POST /bulk/assign-round1
export default function AssignRoundOneDialog({
  jobId,
  jobLabel,
  jobDeadline,
  applications,
  onSuccess,
  onClose,
}) {
  const [withInterview, setWithInterview] = useState(false);
  const [form, setForm] = useState(emptyInterview);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const eligible = applications.filter(
    (app) =>
      !Number(app.currentRound || 0) &&
      ["Applied", "Under Review"].includes(app.status || "Applied")
  ).length;

  const { minDate, hint } = getMinInterviewConstraint({
    jobDeadline,
    roundNumber: 1,
  });

  const submit = async () => {
    const problem = withInterview ? validateInterview(form, minDate) : "";
    if (problem) return setError(problem);

    try {
      setBusy(true);
      setError("");
      const data = await bulkApi.assignRound1(
        jobId,
        withInterview ? cleanInterview(form) : null
      );
      setResult(data);
      await onSuccess();
    } catch (err) {
      setError(errorMessage(err, "Unable to assign students."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <BulkDialog
      icon="⚡"
      title="Assign All to Round 1"
      subtitle={jobLabel}
      busy={busy}
      done={Boolean(result)}
      onClose={onClose}
      actionLabel={`Assign ${eligible} student(s)`}
      actionDisabled={!eligible}
      onAction={submit}
    >
      {result ? (
        <Alert severity={result.emailsFailed ? "warning" : "success"}>
          {result.message}
        </Alert>
      ) : (
        <Stack spacing={2}>
          <Alert severity={eligible ? "info" : "warning"}>
            {eligible
              ? `${eligible} applicant(s) in Applied / Under Review will move to Round 1.`
              : "No Applied or Under Review applicants are waiting for Round 1."}
          </Alert>
          <FormControlLabel
            control={
              <Switch
                checked={withInterview}
                disabled={busy || !eligible}
                onChange={(e) => {
                  setWithInterview(e.target.checked);
                  setError("");
                }}
              />
            }
            label="Also schedule the Round 1 interview and email students"
          />
          {withInterview && (
            <InterviewFields
              value={form}
              onChange={setForm}
              disabled={busy}
              minDate={minDate}
              dateHint={hint}
            />
          )}
          <ErrorAlert message={error} />
        </Stack>
      )}
    </BulkDialog>
  );
}
