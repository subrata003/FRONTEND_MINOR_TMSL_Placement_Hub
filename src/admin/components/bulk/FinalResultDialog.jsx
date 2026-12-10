import React, { useState } from "react";
import {
  Alert,
  Button,
  Checkbox,
  FormControlLabel,
  Stack,
  TextField,
} from "@mui/material";
import { bulkApi, errorMessage } from "./bulkApi";
import {
  BulkDialog,
  ErrorAlert,
  FilePicker,
  PeopleList,
  StatTiles,
} from "./shared";
import { buttonSx } from "./bulkHelpers";

// POST /bulk/preview-company-select  →  POST /bulk/confirm-company-select
export default function FinalResultDialog({
  jobId,
  jobLabel,
  onFailedEmails,
  onRetry,
  onSuccess,
  onClose,
}) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [pkg, setPkg] = useState("");
  const [instructions, setInstructions] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const run = async (task, fallback) => {
    try {
      setBusy(true);
      setError("");
      await task();
    } catch (err) {
      setError(errorMessage(err, fallback));
    } finally {
      setBusy(false);
    }
  };

  const loadPreview = () =>
    run(async () => {
      setPreview(await bulkApi.previewSelection(jobId, file));
    }, "Unable to read the file.");

  const confirm = () => {
    if (pkg !== "" && !(Number(pkg) >= 0)) {
      return setError("Enter a valid package.");
    }
    return run(async () => {
      const data = await bulkApi.confirmSelection({
        jobId,
        applicationIds: preview.details.eligible.map((e) => e.applicationId),
        instructions: instructions.trim(),
        ...(pkg !== "" ? { package: Number(pkg) } : {}),
      });
      setResult(data);
      onFailedEmails(data.failedEmails || [], instructions.trim());
      await onSuccess();
    }, "Unable to declare results.");
  };

  const s = preview?.summary;
  const d = preview?.details;
  const selecting = s?.eligibleToSelect || 0;

  return (
    <BulkDialog
      icon="🏆"
      title="Declare Final Results"
      subtitle={jobLabel}
      maxWidth="md"
      busy={busy}
      done={Boolean(result)}
      onClose={onClose}
      extraDoneAction={
        result?.failedEmails?.length > 0 && (
          <Button variant="outlined" color="warning" onClick={onRetry} sx={buttonSx}>
            Retry failed emails
          </Button>
        )
      }
      actionLabel={preview ? "Publish final results" : "Preview file"}
      actionColor={preview ? "success" : "primary"}
      actionDisabled={preview ? !selecting || !agreed : !file}
      onAction={preview ? confirm : loadPreview}
    >
      {result ? (
        <Stack spacing={2}>
          <Alert severity={result.emailsFailed ? "warning" : "success"}>
            {result.message}
          </Alert>
          <StatTiles
            items={[
              { label: "Selected", value: result.selected, color: "success.main" },
              { label: "Rejected", value: result.rejected, color: "error.main" },
              { label: "Emails sent", value: result.emailsSent },
              { label: "Emails failed", value: result.emailsFailed, color: "warning.main" },
            ]}
          />
          <PeopleList title="Failed emails" items={result.failedEmails} color="warning" defaultOpen />
        </Stack>
      ) : (
        <Stack spacing={2}>
          <FilePicker
            file={file}
            disabled={busy}
            onChange={(f) => {
              setFile(f);
              setPreview(null);
              setAgreed(false);
              setError("");
            }}
          />

          {preview && (
            <>
              <StatTiles
                items={[
                  { label: "Rows read", value: s.totalInFile },
                  { label: "Matched", value: s.matched },
                  { label: "Will be selected", value: selecting, color: "success.main" },
                  { label: "Will be rejected", value: s.willBeRejected, color: "error.main" },
                ]}
              />
              <PeopleList title="Will be selected" items={d.eligible} color="success" defaultOpen />
              <PeopleList title="Will be rejected" items={d.willBeRejected} color="error" defaultOpen />
              <PeopleList title="Roll numbers not found" items={d.notFound} color="warning" />
              <PeopleList title="Did not apply for this job" items={d.didNotApply} color="warning" />
              <PeopleList title="Already selected" items={d.alreadySelected} />
              <PeopleList title="Duplicate rows" items={d.duplicates} />

              {selecting < s.matched && (
                <Alert severity="warning">
                  {s.matched - selecting} matched student(s) will not be selected (did not apply, or already Selected / Rejected / Withdrawn).
                </Alert>
              )}

              <TextField
                size="small"
                type="number"
                label="Package in LPA (blank = job package)"
                value={pkg}
                disabled={busy}
                onChange={(e) => setPkg(e.target.value)}
                inputProps={{ min: 0, step: 0.1 }}
              />
              <TextField
                multiline
                minRows={3}
                label="Instructions for selected students"
                value={instructions}
                disabled={busy}
                onChange={(e) => setInstructions(e.target.value)}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={agreed}
                    disabled={busy || !selecting}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                }
                label="I checked both lists. This emails students and locks the job."
              />
            </>
          )}

          <ErrorAlert message={error} />
        </Stack>
      )}
    </BulkDialog>
  );
}
