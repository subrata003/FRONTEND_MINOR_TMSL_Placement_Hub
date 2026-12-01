// import axios from "axios";

// const API = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// API.interceptors.request.use(
//   (config) => {
//     const loggedUser = JSON.parse(
//       localStorage.getItem("loggedUser") || "{}"
//     );

//     const token =
//       localStorage.getItem("placementToken") ||
//       localStorage.getItem("token") ||
//       localStorage.getItem("accessToken") ||
//       loggedUser.token ||
//       loggedUser.accessToken;

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ================= AUTHENTICATION TOKEN =================

// API.interceptors.request.use(
//   (config) => {
//     const loggedUser = JSON.parse(
//       localStorage.getItem("loggedUser") || "{}"
//     );

//     const token =
//       localStorage.getItem("placementToken") ||
//       localStorage.getItem("token") ||
//       localStorage.getItem("accessToken") ||
//       loggedUser.token ||
//       loggedUser.accessToken;

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ================= COMPANY APIs =================

// // Get all companies
// export const getAllCompanies = () =>
//   API.get("/companies/");

// // Add new company
// export const addCompany = (data) =>
//   API.post("/companies/", data);

// // Update company
// export const updateCompany = (id, data) =>
//   API.put(`/companies/${id}`, data);

// // Delete company
// export const deleteCompany = (id) =>
//   API.delete(`/companies/${id}`);


// // ================= JOB APIs =================

// // Get all jobs
// export const getAllJobs = () =>
//   API.get("/jobs/");

// // Add new job
// export const addJob = (data) =>
//   API.post("/jobs/", data);

// // Update job
// export const updateJob = (id, data) =>
//   API.put(`/jobs/${id}`, data);

// // Delete job
// export const deleteJob = (id) =>
//   API.delete(`/jobs/${id}`);


// // ================= DEFAULT EXPORT =================

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ================= AUTHENTICATION TOKEN =================

// API.interceptors.request.use(
//   (config) => {
//     const loggedUser = JSON.parse(
//       localStorage.getItem("loggedUser") || "{}"
//     );

//     const token =
//       localStorage.getItem("placementToken") ||
//       localStorage.getItem("token") ||
//       localStorage.getItem("accessToken") ||
//       loggedUser.token ||
//       loggedUser.accessToken;

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ================= COMPANY APIs =================

// // Get all companies
// export const getAllCompanies = () =>
//   API.get("/companies/");

// // Add company
// export const addCompany = (data) =>
//   API.post("/companies/", data);

// // Edit company
// export const updateCompany = (id, data) =>
//   API.put(`/companies/${id}`, data);

// // Permanently delete company
// export const deleteCompany = (id) =>
//   API.delete(`/companies/${id}`);


// // ================= JOB APIs =================

// // Get all jobs
// export const getAllJobs = () =>
//   API.get("/jobs/");

// // Add new job
// export const addJob = (data) =>
//   API.post("/jobs/", data);

// // Edit job
// export const updateJob = (id, data) =>
//   API.put(`/jobs/${id}`, data);

// // Permanently delete job
// export const deleteJob = (id) =>
//   API.delete(`/jobs/${id}`);



// // ================= DEFAULT EXPORT =================

// export default API;

// import axios from "axios";

// const API = axios.create({
//   baseURL:
//     import.meta.env.VITE_API_URL ,
    
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // ================= AUTHENTICATION TOKEN =================

// API.interceptors.request.use(
//   (config) => {
//     let loggedUser = {};

//     try {
//       loggedUser = JSON.parse(
//         localStorage.getItem("loggedUser") || "{}"
//       );
//     } catch {
//       loggedUser = {};
//     }

//     const token =
//       localStorage.getItem("placementToken") ||
//       localStorage.getItem("token") ||
//       localStorage.getItem("accessToken") ||
//       loggedUser.token ||
//       loggedUser.accessToken;

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // ================= COMPANY APIs =================

// // Get all companies
// export const getAllCompanies = () =>
//   API.get("/companies/");

// // Add company
// export const addCompany = (data) =>
//   API.post("/companies/", data);

// // Edit company
// export const updateCompany = (id, data) =>
//   API.put(`/companies/${id}`, data);

// // Permanently delete company
// export const deleteCompany = (id) =>
//   API.delete(`/companies/${id}`);

// // ================= JOB APIs =================

// // Get all jobs
// export const getAllJobs = () =>
//   API.get("/jobs/");

// // Add new job
// export const addJob = (data) =>
//   API.post("/jobs/", data);

// // Edit job
// export const updateJob = (id, data) =>
//   API.put(`/jobs/${id}`, data);

// // Permanently delete job
// export const deleteJob = (id) =>
//   API.delete(`/jobs/${id}`);

// // ================= INTERVIEW APIs =================

// // Admin: Schedule interview
// export const scheduleInterview = (data) =>
//   API.post("/interviews/", data);

// // Admin: Get all interviews
// export const getAllInterviews = () =>
//   API.get("/interviews/");

// // Student: Get logged-in student's interviews
// export const getMyInterviews = () =>
//   API.get("/interviews/my");

// // Admin: Cancel interview
// export const cancelInterview = (id) =>
//   API.delete(`/interviews/${id}`);

// // ================= DEFAULT EXPORT =================

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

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
      localStorage.getItem("placementToken") ||
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      loggedUser.token ||
      loggedUser.accessToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ================= AUTHENTICATION APIs =================

// Login
export const loginUser = (data) =>
  API.post("/auth/login", data);

// Student Registration
export const registerStudent = (data) =>
  API.post("/auth/register", data);

// ================= COMPANY APIs =================

// Get all companies
export const getAllCompanies = () =>
  API.get("/companies/");

// Add company
export const addCompany = (data) =>
  API.post("/companies/", data);

// Edit company
export const updateCompany = (id, data) =>
  API.put(`/companies/${id}`, data);

// Permanently delete company
export const deleteCompany = (id) =>
  API.delete(`/companies/${id}`);

// ================= JOB APIs =================

// Get all jobs
export const getAllJobs = () =>
  API.get("/jobs/");

// Add new job
export const addJob = (data) =>
  API.post("/jobs/", data);

// Edit job
export const updateJob = (id, data) =>
  API.put(`/jobs/${id}`, data);

// Permanently delete job
export const deleteJob = (id) =>
  API.delete(`/jobs/${id}`);

// ================= INTERVIEW APIs =================

// Admin: Schedule interview
export const scheduleInterview = (data) =>
  API.post("/interviews/", data);

// Admin: Get all interviews
export const getAllInterviews = () =>
  API.get("/interviews/");

// Student: Get logged-in student's interviews
export const getMyInterviews = () =>
  API.get("/interviews/my");

// Admin: Cancel interview
export const cancelInterview = (id) =>
  API.delete(`/interviews/${id}`);



 // ================= DASHBOARD APIs =================

 // Admin Dashboard
export const fetchAdminDashboard = async () => {
  const response = await API.get("/dashboard/admin");
  return response.data;
};

// Student Dashboard
export const fetchStudentDashboard = async () => {
  const response = await API.get("/dashboard/student");
  return response.data;
};

// Student Jobs with eligibility and application status
export const fetchStudentJobs = async () => {
  const response = await API.get("/jobs/");
  return response.data;
};



// ================= DEFAULT EXPORT =================

export default API;
