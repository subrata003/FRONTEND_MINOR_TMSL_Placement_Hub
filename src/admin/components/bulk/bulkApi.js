import API from "../../../api/axios"

// Bulk routes send many emails one after another, so allow more time.
const LONG = { timeout: 180000 };

const upload = (url, fields) => {
  const form = new FormData();
  Object.entries(fields).forEach(([key, value]) => form.append(key, value));
  return API.post(url, form, {
    ...LONG,
    headers: { "Content-Type": "multipart/form-data" },
  }).then((res) => res.data);
};

const post = (url, body) => API.post(url, body, LONG).then((res) => res.data);

export const bulkApi = {
  stats: (jobId) => API.get(`/bulk/stats/${jobId}`).then((res) => res.data),

  assignRound1: (jobId, interviewDetails) =>
    post("/bulk/assign-round1", {
      jobId,
      ...(interviewDetails ? { interviewDetails } : {}),
    }),

  previewShortlist: (jobId, currentRound, file) =>
    upload("/bulk/preview-shortlist", { jobId, currentRound, file }),

  confirmShortlist: (body) => post("/bulk/confirm-shortlist", body),

  scheduleInterviews: (body) => post("/bulk/schedule-interviews", body),

  previewSelection: (jobId, file) =>
    upload("/bulk/preview-company-select", { jobId, file }),

  confirmSelection: (body) => post("/bulk/confirm-company-select", body),

  retryEmails: (body) => post("/bulk/retry-result-emails", body),

  reopenResults: (jobId, reason) =>
    post("/bulk/reopen-results", { jobId, reason }),

  // The route needs the auth token, so a plain <a href> would not work.
  downloadTemplate: async (type) => {
    const res = await API.get(`/bulk/template/${type}`, {
      responseType: "blob",
    });
    const url = URL.createObjectURL(res.data);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      type === "selection"
        ? "Company_Final_Selection_Template.xlsx"
        : "Round_Shortlist_Template.xlsx";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
};

export const errorMessage = (err, fallback) => {
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.request && !err?.response) {
    return `${fallback} No reply from the server. It may still be processing, so refresh and check before trying again.`;
  }
  return fallback;
};
