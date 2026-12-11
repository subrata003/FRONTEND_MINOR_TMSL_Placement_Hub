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

export const toDayKey = (value) => {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    return value.trim();
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
};

export const nextDayKey = (dayKey) => {
  if (!dayKey) return "";
  const [y, m, d] = dayKey.split("-").map(Number);
  if (!y || !m || !d) return "";
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
};

export const getMinInterviewConstraint = ({
  jobDeadline,
  roundNumber = 1,
  roundDates = {},
}) => {
  const todayKey = new Date().toLocaleDateString("en-CA");
  const deadlineKey = toDayKey(jobDeadline);
  const afterDeadline = deadlineKey ? nextDayKey(deadlineKey) : "";

  let latestPrevDay = "";
  let latestPrevRound = null;
  const targetRound = Number(roundNumber) || 1;
  if (targetRound > 1 && roundDates) {
    Object.entries(roundDates).forEach(([r, dt]) => {
      const rNum = Number(r);
      const dKey = toDayKey(dt);
      if (rNum < targetRound && dKey && (!latestPrevDay || dKey > latestPrevDay)) {
        latestPrevDay = dKey;
        latestPrevRound = rNum;
      }
    });
  }
  const afterPrevRound = latestPrevDay ? nextDayKey(latestPrevDay) : "";

  let minDate = todayKey;
  let hint = "";
  if (afterDeadline && afterDeadline > minDate) {
    minDate = afterDeadline;
    hint = `Must be after job deadline (${deadlineKey})`;
  }
  if (afterPrevRound && afterPrevRound >= minDate) {
    minDate = afterPrevRound;
    hint = `Must be after Round ${latestPrevRound} (${latestPrevDay})`;
  }
  if (!hint && afterDeadline) {
    hint = `Job deadline: ${deadlineKey}`;
  }

  return { minDate, hint, deadlineKey, latestPrevDay, latestPrevRound };
};

export const validateInterview = (value, minDate = "") => {
  if (!value.roundName.trim() || !value.date || !value.time) {
    return "Round title, date and start time are required.";
  }

  if (minDate && value.date < minDate) {
    return `Interview date must be on or after ${minDate}.`;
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
