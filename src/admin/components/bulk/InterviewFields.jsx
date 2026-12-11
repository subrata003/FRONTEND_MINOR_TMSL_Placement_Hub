import React, { useState } from "react";

import {
  Box,
  Button,
  Collapse,
  MenuItem,
  TextField,
} from "@mui/material";

import { buttonSx } from "./bulkHelpers";

export default function InterviewFields({
  value,
  onChange,
  disabled,
  minDate: minDateProp,
  dateHint,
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
  const todayStr = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  const minDate = minDateProp && minDateProp > todayStr ? minDateProp : todayStr;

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
        helperText: dateHint || undefined,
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
