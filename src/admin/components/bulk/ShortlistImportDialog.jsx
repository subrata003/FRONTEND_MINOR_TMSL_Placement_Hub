// import React, { useState } from "react";
// import {
//   Alert,
//   Button,
//   Checkbox,
//   FormControlLabel,
//   MenuItem,
//   Stack,
//   TextField,
// } from "@mui/material";
// import { bulkApi, errorMessage } from "./bulkApi";
// import {
//   BulkDialog,
//   buttonSx,
//   ErrorAlert,
//   FilePicker,
//   isActiveInRound,
//   PeopleList,
//   StatTiles,
// } from "./shared";

// // POST /bulk/preview-shortlist  →  POST /bulk/confirm-shortlist
// export default function ShortlistImportDialog({
//   jobId,
//   jobLabel,
//   applications,
//   maxRound,
//   onSuccess,
//   onSchedule,
//   onClose,
// }) {
//   const rounds = Array.from({ length: Math.max(maxRound, 1) }, (_, i) => i + 1);
//   const countIn = (r) => applications.filter((a) => isActiveInRound(a, r)).length;

//   const [round, setRound] = useState(
//     () => [...rounds].reverse().find((r) => countIn(r) > 0) || 1
//   );
//   const [file, setFile] = useState(null);
//   const [preview, setPreview] = useState(null);
//   const [autoReject, setAutoReject] = useState(true);
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);

//   const run = async (task, fallback) => {
//     try {
//       setBusy(true);
//       setError("");
//       await task();
//     } catch (err) {
//       setError(errorMessage(err, fallback));
//     } finally {
//       setBusy(false);
//     }
//   };

//   const loadPreview = () =>
//     run(async () => {
//       setPreview(await bulkApi.previewShortlist(jobId, round, file));
//     }, "Unable to read the file.");

//   const confirm = () =>
//     run(async () => {
//       const data = await bulkApi.confirmShortlist({
//         jobId,
//         currentRound: preview.meta.currentRound,
//         applicationIds: preview.details.eligible.map((e) => e.applicationId),
//         autoRejectOthers: autoReject,
//       });
//       setResult(data);
//       await onSuccess();
//     }, "Unable to advance students.");

//   const s = preview?.summary;
//   const d = preview?.details;
//   const advancing = s?.eligibleToAdvance || 0;
//   const rejecting = autoReject ? s?.willBeRejected || 0 : 0;

//   return (
//     <BulkDialog
//       icon="📥"
//       title="Import Shortlisted Students"
//       subtitle={jobLabel}
//       maxWidth="md"
//       busy={busy}
//       done={Boolean(result)}
//       onClose={onClose}
//       extraDoneAction={
//         result && (
//           <Button
//             variant="outlined"
//             sx={buttonSx}
//             onClick={() => onSchedule(result.nextRound, result.advancedApplicationIds)}
//           >
//             Schedule Round {result.nextRound} interview
//           </Button>
//         )
//       }
//       actionLabel={
//         preview
//           ? `Advance ${advancing}${rejecting ? ` & reject ${rejecting}` : ""}`
//           : "Preview file"
//       }
//       actionColor={rejecting ? "error" : "primary"}
//       actionDisabled={preview ? !advancing : !file}
//       onAction={preview ? confirm : loadPreview}
//     >
//       {result ? (
//         <Stack spacing={2}>
//           <Alert severity={result.rejectEmailsFailed ? "warning" : "success"}>
//             {result.message}
//           </Alert>
//           <StatTiles
//             items={[
//               { label: "Advanced", value: result.advanced, color: "success.main" },
//               { label: "Rejected", value: result.rejected, color: "error.main" },
//               { label: "Emails sent", value: result.rejectEmailsSent },
//               { label: "Emails failed", value: result.rejectEmailsFailed },
//             ]}
//           />
//         </Stack>
//       ) : (
//         <Stack spacing={2}>
//           <TextField
//             select
//             size="small"
//             label="Shortlist is for students currently in"
//             value={round}
//             disabled={busy}
//             onChange={(e) => {
//               setRound(Number(e.target.value));
//               setPreview(null);
//             }}
//           >
//             {rounds.map((r) => (
//               <MenuItem key={r} value={r}>
//                 Round {r} ({countIn(r)} active) → Round {r + 1}
//               </MenuItem>
//             ))}
//           </TextField>

//           <FilePicker
//             file={file}
//             disabled={busy}
//             onChange={(f) => {
//               setFile(f);
//               setPreview(null);
//               setError("");
//             }}
//           />

//           <ErrorAlert message={error} />

//           {preview && (
//             <>
//               <StatTiles
//                 items={[
//                   { label: "Rows read", value: s.totalInFile },
//                   { label: "Matched", value: s.matched },
//                   { label: "Will advance", value: advancing, color: "success.main" },
//                   { label: "Not in list", value: s.willBeRejected, color: "error.main" },
//                 ]}
//               />
//               <PeopleList title={`Advance to Round ${preview.meta.nextRound}`} items={d.eligible} color="success" defaultOpen />
//               <PeopleList title="Not in the list" items={d.willBeRejected} color="error" defaultOpen />
//               <PeopleList title="Roll numbers not found" items={d.notFound} color="warning" />
//               <PeopleList title="Did not apply for this job" items={d.didNotApply} color="warning" />
//               <PeopleList title="In a different round" items={d.wrongRound} color="warning" />
//               <PeopleList title="Already processed" items={d.alreadyProcessed} />
//               <PeopleList title="Duplicate rows" items={d.duplicates} />

//               {!advancing && (
//                 <Alert severity="warning">
//                   Nobody in this file can be advanced from Round {round}. Check the round and the roll numbers.
//                 </Alert>
//               )}

//               <FormControlLabel
//                 control={
//                   <Checkbox
//                     checked={autoReject}
//                     disabled={busy}
//                     onChange={(e) => setAutoReject(e.target.checked)}
//                   />
//                 }
//                 label={`Reject and email the other Round ${round} students`}
//               />
//             </>
//           )}
//         </Stack>
//       )}
//     </BulkDialog>
//   );
// }

import React, { useState } from "react";
import {
  Alert,
  Button,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Stack,
  TextField,
} from "@mui/material";

import { bulkApi, errorMessage } from "./bulkApi";

import {
  BulkDialog,
  buttonSx,
  ErrorAlert,
  FilePicker,
  PeopleList,
  StatTiles,
  isActiveInRound,
} from "./shared";

export default function ShortlistImportDialog({
  jobId,
  jobLabel,
  applications = [],
  maxRound = 1,
  onSuccess,
  onSchedule,
  onClose,
}) {
  const rounds = Array.from(
    { length: Math.max(Number(maxRound) || 1, 1) },
    (_, i) => i + 1
  );

  const countIn = (roundNumber) =>
    applications.filter((app) =>
      isActiveInRound(app, roundNumber)
    ).length;

  const [round, setRound] = useState(
    () =>
      [...rounds].reverse().find((r) => countIn(r) > 0) || 1
  );

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [autoReject, setAutoReject] = useState(true);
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

  // ─── Preview Excel ──────────────────────────────────

  const loadPreview = () =>
    run(async () => {
      if (!file) {
        setError("Please select an Excel or CSV file.");
        return;
      }

      const data = await bulkApi.previewShortlist(
        jobId,
        round,
        file
      );

      if (!data?.summary || !data?.details) {
        throw new Error("Invalid preview response from server.");
      }

      setPreview(data);
    }, "Unable to read the shortlist file.");

  // ─── Confirm Shortlist ──────────────────────────────

  const confirm = () =>
    run(async () => {
      if (!preview) return;

      const eligible = preview.details.eligible || [];

      const applicationIds = [
        ...new Set(
          eligible
            .map((item) => item.applicationId)
            .filter(Boolean)
            .map(String)
        ),
      ];

      if (!applicationIds.length) {
        throw new Error("No valid students available to advance.");
      }

      const data = await bulkApi.confirmShortlist({
        jobId,
        currentRound: preview.meta.currentRound,
        applicationIds,
        autoRejectOthers: autoReject,
      });

      setResult(data);

      if (onSuccess) {
        await onSuccess();
      }
    }, "Unable to advance students.");

  const summary = preview?.summary;
  const details = preview?.details;

  const advancing = summary?.eligibleToAdvance || 0;

  const rejecting = autoReject
    ? summary?.willBeRejected || 0
    : 0;

  return (
    <BulkDialog
      icon="📥"
      title="Import Shortlisted Students"
      subtitle={jobLabel}
      maxWidth="md"
      busy={busy}
      done={Boolean(result)}
      onClose={onClose}
      extraDoneAction={
        result && result.advancedApplicationIds?.length > 0 ? (
          <Button
            variant="outlined"
            sx={buttonSx}
            onClick={() =>
              onSchedule?.(
                result.nextRound,
                result.advancedApplicationIds
              )
            }
          >
            Schedule Round {result.nextRound} Interview
          </Button>
        ) : null
      }
      actionLabel={
        preview
          ? `Advance ${advancing}${
              rejecting ? ` & Reject ${rejecting}` : ""
            }`
          : "Preview File"
      }
      actionColor={rejecting ? "error" : "primary"}
      actionDisabled={
        preview
          ? advancing === 0
          : !file
      }
      onAction={preview ? confirm : loadPreview}
    >
      {result ? (
        <Stack spacing={2}>
          <Alert
            severity={
              result.rejectEmailsFailed > 0
                ? "warning"
                : "success"
            }
          >
            {result.message}
          </Alert>

          <StatTiles
            items={[
              {
                label: "Advanced",
                value: result.advanced,
                color: "success.main",
              },
              {
                label: "Rejected",
                value: result.rejected,
                color: "error.main",
              },
              {
                label: "Emails Sent",
                value: result.rejectEmailsSent,
              },
              {
                label: "Emails Failed",
                value: result.rejectEmailsFailed,
              },
            ]}
          />
        </Stack>
      ) : (
        <Stack spacing={2}>
          <TextField
            select
            fullWidth
            size="small"
            label="Students currently in"
            value={round}
            disabled={busy}
            onChange={(e) => {
              setRound(Number(e.target.value));
              setPreview(null);
              setError("");
            }}
          >
            {rounds.map((r) => (
              <MenuItem key={r} value={r}>
                Round {r} ({countIn(r)} active) → Round {r + 1}
              </MenuItem>
            ))}
          </TextField>

          <FilePicker
            file={file}
            disabled={busy}
            onChange={(pickedFile) => {
              setFile(pickedFile);
              setPreview(null);
              setError("");
            }}
          />

          <ErrorAlert message={error} />

          {preview && (
            <>
              <StatTiles
                items={[
                  {
                    label: "Rows Read",
                    value: summary.totalInFile,
                  },
                  {
                    label: "Matched",
                    value: summary.matched,
                  },
                  {
                    label: "Will Advance",
                    value: advancing,
                    color: "success.main",
                  },
                  {
                    label: "Not in List",
                    value: summary.willBeRejected,
                    color: "error.main",
                  },
                ]}
              />

              <PeopleList
                title={`Advance to Round ${preview.meta.nextRound}`}
                items={details.eligible || []}
                color="success"
                defaultOpen
              />

              <PeopleList
                title="Not in Shortlist"
                items={details.willBeRejected || []}
                color="error"
                defaultOpen
              />

              <PeopleList
                title="Roll Numbers Not Found"
                items={details.notFound || []}
                color="warning"
              />

              <PeopleList
                title="Did Not Apply for This Job"
                items={details.didNotApply || []}
                color="warning"
              />

              <PeopleList
                title="Different Round"
                items={details.wrongRound || []}
                color="warning"
              />

              <PeopleList
                title="Already Processed"
                items={details.alreadyProcessed || []}
              />

              <PeopleList
                title="Duplicate Excel Rows"
                items={details.duplicates || []}
              />

              {!advancing && (
                <Alert severity="warning">
                  No students can be advanced from Round {round}.
                  Please check the uploaded Excel file.
                </Alert>
              )}

              <FormControlLabel
                control={
                  <Checkbox
                    checked={autoReject}
                    disabled={busy}
                    onChange={(e) =>
                      setAutoReject(e.target.checked)
                    }
                  />
                }
                label={`Reject and email other Round ${round} students`}
              />
            </>
          )}
        </Stack>
      )}
    </BulkDialog>
  );
}
