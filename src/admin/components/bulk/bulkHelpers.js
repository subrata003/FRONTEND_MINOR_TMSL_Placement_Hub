// Same list as the backend
export const TERMINAL = ["Rejected", "Withdrawn", "Selected"];

export const buttonSx = {
  textTransform: "none",
  fontWeight: 700,
  borderRadius: 2,
  boxShadow: "none",
};

export const isActiveInRound = (app, round) =>
  Number(app.currentRound || 0) === Number(round) &&
  !TERMINAL.includes(app.status);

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
  if (!value.roundName.trim() || !value.date || !value.time) {
    return "Round title, date and start time are required.";
  }

  if (new Date(`${value.date}T${value.time}`) < new Date()) {
    return "Choose a future date and time.";
  }

  if (value.endTime && value.endTime <= value.time) {
    return "End time must be after start time.";
  }

  if (value.mode === "Online" && !value.meetingLink.trim()) {
    return "Meeting link is required for Online mode.";
  }

  if (value.mode === "Offline" && !value.venue.trim()) {
    return "Venue is required for Offline mode.";
  }

  return "";
};

const ONLINE = ["meetingPlatform", "meetingLink", "meetingInstructions"];

const OFFLINE = [
  "venue",
  "buildingRoom",
  "completeAddress",
  "reportingTime",
  "venueInstructions",
];

export const cleanInterview = (value) => {
  const skip = value.mode === "Online" ? OFFLINE : ONLINE;

  return Object.fromEntries(
    Object.entries(value)
      .filter(([key]) => !skip.includes(key))
      .map(([key, fieldValue]) => [
        key,
        typeof fieldValue === "string" ? fieldValue.trim() : fieldValue,
      ])
  );
};
