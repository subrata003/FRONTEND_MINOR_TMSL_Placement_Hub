// import React, { useState } from "react";
// import {
//   Alert,
//   Box,
//   Checkbox,
//   FormControlLabel,
//   MenuItem,
//   Paper,
//   Stack,
//   TextField,
// } from "@mui/material";
// import { bulkApi, errorMessage } from "./bulkApi";
// import { BulkDialog, ErrorAlert, isActiveInRound } from "./shared";
// import InterviewFields, {
//   cleanInterview,
//   emptyInterview,
//   validateInterview,
// } from "./InterviewFields";

// // POST /bulk/schedule-interviews
// export default function ScheduleInterviewsDialog({
//   jobId,
//   jobLabel,
//   applications,
//   maxRound,
//   initialRound,
//   initialIds,
//   onSuccess,
//   onClose,
// }) {
//   const rounds = Array.from({ length: Math.max(maxRound, initialRound || 1) }, (_, i) => i + 1);
//   const idsIn = (r) =>
//     applications.filter((a) => isActiveInRound(a, r)).map((a) => String(a._id));

//   const [round, setRound] = useState(
//     () => initialRound || [...rounds].reverse().find((r) => idsIn(r).length) || 1
//   );
//   const [selected, setSelected] = useState(() => initialIds || idsIn(round));
//   const [form, setForm] = useState(emptyInterview);
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState("");
//   const [result, setResult] = useState(null);

//   // Only active students of this round. Rejected students are never sent.
//   const candidates = applications.filter((a) => isActiveInRound(a, round));
//   const chosen = candidates
//     .map((a) => String(a._id))
//     .filter((id) => selected.includes(id));
//   const allChosen = candidates.length > 0 && chosen.length === candidates.length;

//   const toggle = (id) =>
//     setSelected((prev) =>
//       prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
//     );

//   const submit = async () => {
//     const problem = validateInterview(form);
//     if (problem) return setError(problem);

//     try {
//       setBusy(true);
//       setError("");
//       const data = await bulkApi.scheduleInterviews({
//         ...cleanInterview(form),
//         jobId,
//         roundNumber: round,
//         applicationIds: chosen,
//       });
//       setResult(data);
//       await onSuccess();
//     } catch (err) {
//       setError(errorMessage(err, "Unable to schedule interviews."));
//     } finally {
//       setBusy(false);
//     }
//   };

//   return (
//     <BulkDialog
//       icon="🗓️"
//       title="Bulk Schedule Interviews"
//       subtitle={jobLabel}
//       maxWidth="md"
//       busy={busy}
//       done={Boolean(result)}
//       onClose={onClose}
//       actionLabel={`Schedule for ${chosen.length} student(s)`}
//       actionDisabled={!chosen.length}
//       onAction={submit}
//     >
//       {result ? (
//         <Alert severity="success">
//           {result.message} ({result.roundName}, {result.date} at {result.time}, {result.mode})
//         </Alert>
//       ) : (
//         <Stack spacing={2}>
//           <TextField
//             select
//             size="small"
//             label="Round"
//             value={round}
//             disabled={busy}
//             onChange={(e) => {
//               const next = Number(e.target.value);
//               setRound(next);
//               setSelected(idsIn(next));
//             }}
//           >
//             {rounds.map((r) => (
//               <MenuItem key={r} value={r}>
//                 Round {r} ({idsIn(r).length} active)
//               </MenuItem>
//             ))}
//           </TextField>

//           {candidates.length ? (
//             <Paper variant="outlined" sx={{ borderRadius: 2, px: 2, py: 1 }}>
//               <FormControlLabel
//                 label={<b>Select all ({chosen.length}/{candidates.length})</b>}
//                 control={
//                   <Checkbox
//                     checked={allChosen}
//                     indeterminate={!allChosen && chosen.length > 0}
//                     disabled={busy}
//                     onChange={() => setSelected(allChosen ? [] : idsIn(round))}
//                   />
//                 }
//               />
//               <Box sx={{ maxHeight: 180, overflowY: "auto", display: "flex", flexDirection: "column" }}>
//                 {candidates.map((app) => (
//                   <FormControlLabel
//                     key={app._id}
//                     label={`${app.student?.name || "Student"} · ${app.student?.rollNumber || "-"} · ${app.status}`}
//                     control={
//                       <Checkbox
//                         size="small"
//                         disabled={busy}
//                         checked={selected.includes(String(app._id))}
//                         onChange={() => toggle(String(app._id))}
//                       />
//                     }
//                   />
//                 ))}
//               </Box>
//             </Paper>
//           ) : (
//             <Alert severity="warning">No active students in Round {round}.</Alert>
//           )}

//           <InterviewFields value={form} onChange={setForm} disabled={busy} />
//           <ErrorAlert message={error} />
//         </Stack>
//       )}
//     </BulkDialog>
//   );
// }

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
  isActiveInRound,
} from "./shared";

import InterviewFields, {
  cleanInterview,
  emptyInterview,
  validateInterview,
} from "./InterviewFields";

export default function ScheduleInterviewsDialog({
  jobId,
  jobLabel,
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

  const submit = async () => {
    const problem = validateInterview(form);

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
      icon="🗓️"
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
          />

          <ErrorAlert message={error} />
        </Stack>
      )}
    </BulkDialog>
  );
}
