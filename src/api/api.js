
import axios from "axios";

// ================= AXIOS INSTANCE =================

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ================= AUTHENTICATION TOKEN =================

API.interceptors.request.use(
  (config) => {
    let loggedUser = {};

    try {
      loggedUser = JSON.parse(
        localStorage.getItem("loggedUser") || "{}"
      );
    } catch {
      loggedUser = {};
    }

    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("placementToken") ||
      localStorage.getItem("accessToken") ||
      loggedUser.token ||
      loggedUser.accessToken;

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ================= RESPONSE INTERCEPTOR =================

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response?.status === 401 &&
      !window.location.pathname.startsWith("/login")
    ) {
      localStorage.removeItem("token");
      localStorage.removeItem("placementToken");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("loggedUser");

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

// ================= COMMON HELPERS =================

export const errMsg = (error) =>
  error.response?.data?.message ||
  error.message ||
  "Something went wrong";

export const fmtDate = (date) =>
  date
    ? new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

// ================= AUTHENTICATION APIs =================

// Login
export const loginUser = (data) =>
  API.post("/auth/login", data);

// Register student
export const registerStudent = async (registerData) => {
  const response = await API.post(
    "/auth/register",
    registerData
  );
  return response.data;
};

// Verify OTP
export const verifyOtp = async (otpData) => {
  const response = await API.post(
    "/auth/verify-otp",
    otpData
  );
  return response.data;
};

// Resend OTP
export const resendOtp = async (email) => {
  const response = await API.post(
    "/auth/resend-otp",
    { email }
  );
  return response.data;
};

// Get authenticated user
export const getMe = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};

// Forgot password
export const forgotPassword = async (email) => {
  const { data } = await API.post(
    "/auth/forgot-password",
    { email }
  );
  return data;
};

// Reset password
export const resetPassword = async (
  email,
  otp,
  newPassword,
  confirmPassword
) => {
  const { data } = await API.post(
    "/auth/reset-password",
    {
      email,
      otp,
      newPassword,
      confirmPassword,
    }
  );

  return data;
};

// ================= COMPANY APIs =================

export const getAllCompanies = () =>
  API.get("/companies/");

export const addCompany = (data) =>
  API.post("/companies/", data);

export const updateCompany = (id, data) =>
  API.put(`/companies/${id}`, data);

export const deleteCompany = (id) =>
  API.delete(`/companies/${id}`);

// ================= JOB APIs =================

export const getAllJobs = () =>
  API.get("/jobs/");

export const addJob = (data) =>
  API.post("/jobs/", data);

export const updateJob = (id, data) =>
  API.put(`/jobs/${id}`, data);

export const deleteJob = (id) =>
  API.delete(`/jobs/${id}`);

export const fetchStudentJobs = async () => {
  const response = await API.get("/jobs/");
  return response.data;
};

// ================= INTERVIEW APIs =================

// Admin: Schedule interview
export const scheduleInterview = (data) =>
  API.post("/interviews/", data);

// Admin: Get all interviews
export const getAllInterviews = () =>
  API.get("/interviews/");

// Student: Get all my interviews
export const getMyInterviews = () =>
  API.get("/interviews/my");

// Admin: Cancel interview
export const cancelInterview = (id) =>
  API.delete(`/interviews/${id}`);

// ================= STUDENT APIs =================

// Admin: Get all students
export const getAllStudents = (params = {}) =>
  API.get("/students", { params });

// Admin: Get student by ID
export const getStudentById = (id) =>
  API.get(`/students/${id}`);

// Admin: Delete student
export const deleteStudent = (id) =>
  API.delete(`/students/${id}`);

// ================= DASHBOARD APIs =================

// Admin dashboard
export const fetchAdminDashboard = async () => {
  const response = await API.get("/dashboard/admin");
  return response.data;
};

// Student dashboard
export const fetchStudentDashboard = async () => {
  const response = await API.get("/dashboard/student");
  return response.data;
};

// ================= RESUME API =================

// export async function openResume(
//   studentId = "me",
//   {
//     download = false,
//     fileName = "resume.pdf",
//   } = {}
// ) {
//   try {
//     const response = await API.get(
//       `/students/${studentId}/resume${
//         download ? "?download=1" : ""
//       }`,
//       {
//         responseType: "blob",
//       }
//     );

//     const blob = new Blob([response.data], {
//       type: "application/pdf",
//     });

//     const url = URL.createObjectURL(blob);

//     if (download) {
//       const a = document.createElement("a");

//       a.href = url;
//       a.download = fileName;

//       document.body.appendChild(a);
//       a.click();
//       a.remove();

//       setTimeout(() => URL.revokeObjectURL(url), 1000);
//     } else {
//       window.open(url, "_blank", "noopener,noreferrer");

//       setTimeout(
//         () => URL.revokeObjectURL(url),
//         60000
//       );
//     }
//   } catch (error) {
//     if (error.response?.data instanceof Blob) {
//       try {
//         const text = await error.response.data.text();
//         const json = JSON.parse(text);

//         throw new Error(
//           json.message || "Failed to load resume"
//         );
//       } catch (parseError) {
//         if (parseError instanceof SyntaxError) {
//           throw new Error("Failed to load resume");
//         }

//         throw parseError;
//       }
//     }

//     throw error;
//   }
// }
export async function openResume(
  studentId = "me",
  {
    download = false,
    fileName = "resume.pdf",
  } = {}
) {
  try {
    const response = await API.get(
      `/students/${studentId}/resume${download ? "?download=1" : ""}`,
      {
        responseType: "blob",
      }
    );

    const blob = new Blob([response.data], {
      type: "application/pdf",
    });

    const url = window.URL.createObjectURL(blob);

    if (download) {
      const link = document.createElement("a");

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } else {
      const newWindow = window.open(url, "_blank");

      if (!newWindow) {
        window.URL.revokeObjectURL(url);
        throw new Error("Please allow pop-ups to view your resume.");
      }

      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 60000);
    }
  } catch (error) {
    if (error.response?.data instanceof Blob) {
      const text = await error.response.data.text();

      try {
        const json = JSON.parse(text);
        throw new Error(json.message || "Failed to load resume.");
      } catch (parseError) {
        if (parseError instanceof SyntaxError) {
          throw new Error("Failed to load resume.");
        }
        throw parseError;
      }
    }

    throw error;
  }
}
// ================= DEFAULT EXPORT =================

export default API;
