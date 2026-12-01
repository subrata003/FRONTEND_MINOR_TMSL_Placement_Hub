// import React, { useState } from "react";
// import { Box, Button, Collapse, MenuItem, TextField } from "@mui/material";
// import { buttonSx } from "./shared";

// export const emptyInterview = {
//   roundName: "",
//   date: "",
//   time: "",
//   endTime: "",
//   mode: "Online",
//   meetingPlatform: "Google Meet",
//   meetingLink: "",
//   meetingInstructions: "",
//   venue: "",
//   buildingRoom: "",
//   completeAddress: "",
//   reportingTime: "",
//   venueInstructions: "",
//   whatWillHappen: "",
//   description: "",
//   topics: "",
//   additionalInstructions: "",
// };

// export const validateInterview = (v) => {
//   if (!v.roundName.trim() || !v.date || !v.time) {
//     return "Round title, date and start time are required.";
//   }
//   if (new Date(`${v.date}T${v.time}`) < new Date()) {
//     return "Choose a future date and time.";
//   }
//   if (v.endTime && v.endTime <= v.time) {
//     return "End time must be after start time.";
//   }
//   if (v.mode === "Online" && !v.meetingLink.trim()) {
//     return "Meeting link is required for Online mode.";
//   }
//   if (v.mode === "Offline" && !v.venue.trim()) {
//     return "Venue is required for Offline mode.";
//   }
//   return "";
// };

// const ONLINE = ["meetingPlatform", "meetingLink", "meetingInstructions"];
// const OFFLINE = ["venue", "buildingRoom", "completeAddress", "reportingTime", "venueInstructions"];

// // Sends only the fields that belong to the chosen mode
// export const cleanInterview = (v) => {
//   const skip = v.mode === "Online" ? OFFLINE : ONLINE;
//   return Object.fromEntries(
//     Object.entries(v)
//       .filter(([key]) => !skip.includes(key))
//       .map(([key, value]) => [key, value.trim()])
//   );
// };

// export default function InterviewFields({ value, onChange, disabled }) {
//   const [showMore, setShowMore] = useState(false);

//   const field = (name, label, props = {}) => (
//     <TextField
//       fullWidth
//       size="small"
//       label={label}
//       disabled={disabled}
//       value={value[name]}
//       onChange={(e) => onChange({ ...value, [name]: e.target.value })}
//       {...props}
//     />
//   );

//   const wide = { sx: { gridColumn: "1 / -1" } };
//   const long = { multiline: true, minRows: 2, ...wide };
//   const picker = (type) => ({ type, InputLabelProps: { shrink: true } });

//   return (
//     <Box
//       sx={{
//         display: "grid",
//         gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
//         gap: 2,
//       }}
//     >
//       {field("roundName", "Round title", { required: true, placeholder: "Technical Interview", ...wide })}
//       {field("date", "Date", {
//         required: true,
//         ...picker("date"),
//         inputProps: { min: new Date().toLocaleDateString("en-CA") },
//       })}
//       {field("mode", "Mode", {
//         select: true,
//         children: ["Online", "Offline"].map((m) => (
//           <MenuItem key={m} value={m}>{m}</MenuItem>
//         )),
//       })}
//       {field("time", "Start time", { required: true, ...picker("time") })}
//       {field("endTime", "End time", picker("time"))}

//       {value.mode === "Online" ? (
//         <>
//           {field("meetingPlatform", "Platform", {
//             select: true,
//             children: ["Google Meet", "Zoom", "Microsoft Teams"].map((p) => (
//               <MenuItem key={p} value={p}>{p}</MenuItem>
//             )),
//           })}
//           {field("meetingLink", "Meeting link", { required: true })}
//           {field("meetingInstructions", "Meeting instructions", long)}
//         </>
//       ) : (
//         <>
//           {field("venue", "Venue", { required: true })}
//           {field("buildingRoom", "Building / Room")}
//           {field("completeAddress", "Complete address", wide)}
//           {field("reportingTime", "Reporting time", { placeholder: "9:30 AM" })}
//           {field("venueInstructions", "Venue instructions", long)}
//         </>
//       )}

//       <Box sx={{ gridColumn: "1 / -1" }}>
//         <Button size="small" onClick={() => setShowMore((v) => !v)} sx={buttonSx}>
//           {showMore ? "− Hide extra details" : "+ Add extra details (optional)"}
//         </Button>
//         <Collapse in={showMore}>
//           <Box sx={{ display: "grid", gap: 2, pt: 1.5 }}>
//             {field("whatWillHappen", "What will happen", long)}
//             {field("description", "Description", long)}
//             {field("topics", "Topics to prepare", long)}
//             {field("additionalInstructions", "Additional instructions", long)}
//           </Box>
//         </Collapse>
//       </Box>
//     </Box>
//   );
// }

import React, { useState } from "react";

import {
  Box,
  Button,
  Collapse,
  MenuItem,
  TextField,
} from "@mui/material";

import { buttonSx } from "./shared";

export const emptyInterview = {
  roundName: "",
  date: "",
  time: "",
  endTime: "",
  mode: "Online",
  meetingPlatform: "Google Meet",
  meetingLink: "",
  meetingInstructions: "",
  venue: "",
  buildingRoom: "",
  completeAddress: "",
  reportingTime: "",
  venueInstructions: "",
  whatWillHappen: "",
  description: "",
  topics: "",
  additionalInstructions: "",
};

export const validateInterview = (value) => {
  if (
    !value.roundName.trim() ||
    !value.date ||
    !value.time
  ) {
    return "Round title, date and start time are required.";
  }

  if (
    new Date(`${value.date}T${value.time}`) < new Date()
  ) {
    return "Choose a future date and time.";
  }

  if (
    value.endTime &&
    value.endTime <= value.time
  ) {
    return "End time must be after start time.";
  }

  if (
    value.mode === "Online" &&
    !value.meetingLink.trim()
  ) {
    return "Meeting link is required for Online mode.";
  }

  if (
    value.mode === "Offline" &&
    !value.venue.trim()
  ) {
    return "Venue is required for Offline mode.";
  }

  return "";
};

const ONLINE = [
  "meetingPlatform",
  "meetingLink",
  "meetingInstructions",
];

const OFFLINE = [
  "venue",
  "buildingRoom",
  "completeAddress",
  "reportingTime",
  "venueInstructions",
];

export const cleanInterview = (value) => {
  const skip =
    value.mode === "Online" ? OFFLINE : ONLINE;

  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !skip.includes(key))
      .map(([key, fieldValue]) => [
        key,
        typeof fieldValue === "string"
          ? fieldValue.trim()
          : fieldValue,
      ])
  );
};

export default function InterviewFields({
  value,
  onChange,
  disabled,
}) {
  const [showMore, setShowMore] = useState(false);

  const field = (name, label, props = {}) => (
    <TextField
      fullWidth
      size="small"
      label={label}
      disabled={disabled}
      value={value[name] ?? ""}
      onChange={(e) =>
        onChange({
          ...value,
          [name]: e.target.value,
        })
      }
      {...props}
    />
  );

  const wide = {
    sx: {
      gridColumn: "1 / -1",
    },
  };

  const long = {
    multiline: true,
    minRows: 2,
    ...wide,
  };

  const picker = (type) => ({
    type,
    InputLabelProps: {
      shrink: true,
    },
  });

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "1fr 1fr",
        },
        gap: 2,
      }}
    >
      {field("roundName", "Round Title", {
        required: true,
        placeholder: "Technical Interview",
        ...wide,
      })}

      {field("date", "Interview Date", {
        required: true,
        ...picker("date"),
        inputProps: {
          min: minDate,
        },
      })}

      {field("mode", "Interview Mode", {
        select: true,
        children: ["Online", "Offline"].map((mode) => (
          <MenuItem key={mode} value={mode}>
            {mode}
          </MenuItem>
        )),
      })}

      {field("time", "Start Time", {
        required: true,
        ...picker("time"),
      })}

      {field("endTime", "End Time", picker("time"))}

      {value.mode === "Online" ? (
        <>
          {field("meetingPlatform", "Platform", {
            select: true,
            children: [
              "Google Meet",
              "Zoom",
              "Microsoft Teams",
            ].map((platform) => (
              <MenuItem key={platform} value={platform}>
                {platform}
              </MenuItem>
            )),
          })}

          {field("meetingLink", "Meeting Link", {
            required: true,
            ...wide,
          })}

          {field(
            "meetingInstructions",
            "Meeting Instructions",
            long
          )}
        </>
      ) : (
        <>
          {field("venue", "Venue", {
            required: true,
          })}

          {field("buildingRoom", "Building / Room")}

          {field("completeAddress", "Complete Address", wide)}

          {field("reportingTime", "Reporting Time", {
            placeholder: "9:30 AM",
          })}

          {field(
            "venueInstructions",
            "Venue Instructions",
            long
          )}
        </>
      )}

      <Box sx={{ gridColumn: "1 / -1" }}>
        <Button
          size="small"
          onClick={() =>
            setShowMore((previous) => !previous)
          }
          sx={buttonSx}
        >
          {showMore
            ? "− Hide Extra Details"
            : "+ Add Extra Details (Optional)"}
        </Button>

        <Collapse in={showMore}>
          <Box
            sx={{
              display: "grid",
              gap: 2,
              pt: 1.5,
            }}
          >
            {field(
              "whatWillHappen",
              "What Will Happen",
              long
            )}

            {field("description", "Description", long)}

            {field("topics", "Topics to Prepare", long)}

            {field(
              "additionalInstructions",
              "Additional Instructions",
              long
            )}
          </Box>
        </Collapse>
      </Box>
    </Box>
  );
}
