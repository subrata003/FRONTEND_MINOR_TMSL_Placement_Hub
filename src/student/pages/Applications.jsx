
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Card,
//   CardContent,
//   Chip,
//   Button,
//   Divider,
//   CircularProgress,
//   Alert,
//   LinearProgress,
// } from "@mui/material";

// import {
//   CheckCircle,
//   RadioButtonUnchecked,
//   Cancel,
//   Work,
// } from "@mui/icons-material";

// import API from '../../api/api'

// const stages = [
//   "Applied",
//   "Under Review",
//   "Shortlisted",
//   "Interview Scheduled",
//   "Selected",
// ];

// const Applications = () => {
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Fetch student results
//   const fetchApplications = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await API.get("/results/my");

//       setApplications(
//         Array.isArray(response.data) ? response.data : []
//       );
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//         "Unable to fetch application results."
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchApplications();
//   }, []);

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Selected":
//         return "success";
//       case "Rejected":
//         return "error";
//       default:
//         return "warning";
//     }
//   };

//   const getProgress = (status) => {
//     if (status === "Selected") return 100;
//     if (status === "Rejected") return 100;

//     return 0;
//   };

//   const getStageIndex = (status) => {
//     if (status === "Selected") return 4;
//     return -1;
//   };

//   const formatDate = (date) => {
//     if (!date) return "Date unavailable";

//     return new Date(date).toLocaleDateString("en-IN", {
//       day: "2-digit",
//       month: "short",
//       year: "numeric",
//     });
//   };

//   const renderTimeline = (application) => {
//     const status = application.status;
//     const selectedIndex = getStageIndex(status);

//     return (
//       <Box sx={{ mt: 3 }}>
//         {status === "Rejected" ? (
//           <Box>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 gap: 1,
//                 color: "#d32f2f",
//                 mb: 2,
//               }}
//             >
//               <Cancel />
//               <Typography fontWeight={600}>
//                 Application Rejected
//               </Typography>
//             </Box>

//             <Divider sx={{ borderColor: "#e0e0e0" }} />

//             <Typography
//               variant="body2"
//               color="text.secondary"
//               sx={{ mt: 2 }}
//             >
//               Your application was not selected this time.
//             </Typography>
//           </Box>
//         ) : (
//           <>
//             <Box
//               sx={{
//                 display: "flex",
//                 alignItems: "center",
//                 width: "100%",
//                 mb: 1,
//               }}
//             >
//               {stages.map((stage, index) => (
//                 <React.Fragment key={stage}>
//                   <Box
//                     sx={{
//                       flex: 1,
//                       height: 4,
//                       borderRadius: 2,
//                       backgroundColor:
//                         index <= selectedIndex
//                           ? "#4caf50"
//                           : "#e0e0e0",
//                     }}
//                   />
//                 </React.Fragment>
//               ))}
//             </Box>

//             <Box
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 gap: 1,
//               }}
//             >
//               {stages.map((stage, index) => (
//                 <Box
//                   key={stage}
//                   sx={{
//                     flex: 1,
//                     textAlign: "center",
//                   }}
//                 >
//                   {index <= selectedIndex ? (
//                     <CheckCircle
//                       sx={{
//                         color: "#4caf50",
//                         fontSize: 18,
//                       }}
//                     />
//                   ) : (
//                     <RadioButtonUnchecked
//                       sx={{
//                         color: "#bdbdbd",
//                         fontSize: 18,
//                       }}
//                     />
//                   )}

//                   <Typography
//                     sx={{
//                       fontSize: {
//                         xs: "9px",
//                         sm: "12px",
//                       },
//                       color:
//                         index <= selectedIndex
//                           ? "#388e3c"
//                           : "#777",
//                       fontWeight:
//                         index === selectedIndex ? 600 : 400,
//                       mt: 0.5,
//                     }}
//                   >
//                     {stage}
//                   </Typography>
//                 </Box>
//               ))}
//             </Box>
//           </>
//         )}
//       </Box>
//     );
//   };

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           mt: 10,
//         }}
//       >
//         <CircularProgress />
//       </Box>
//     );
//   }

//   return (
//     <Box
//       sx={{
//         p: { xs: 2, md: 4 },
//         width: "90%",
//         minHeight: "90vh",
//         backgroundColor: "#fafafa",
//       }}
//     >
//       <Typography
//         variant="h5"
//         sx={{
//           fontWeight: 700,
//           color: "#26354d",
//           mb: 3,
//         }}
//       >
//         My Applications
//       </Typography>

//       {error && (
//         <Alert severity="error" sx={{ mb: 3 }}>
//           {error}
//         </Alert>
//       )}

//       {!error && applications.length === 0 && (
//         <Card sx={{ p: 4, textAlign: "center" }}>
//           <Work
//             sx={{
//               fontSize: 55,
//               color: "#9e9e9e",
//               mb: 1,
//             }}
//           />

//           <Typography variant="h6">
//             No application results found
//           </Typography>

//           <Typography color="text.secondary">
//             Your final selection results will appear here.
//           </Typography>
//         </Card>
//       )}

//       {applications.map((application) => {
//         const job = application.job || {};
//         const company = job.company || {};

//         return (
//           <Card
//             key={application._id}
//             elevation={0}
//             sx={{
//               mb: 3,
//               border: "1px solid #e5e7eb",
//               borderRadius: 2,
//               backgroundColor: "#fff",
//               boxShadow: "0px 2px 8px rgba(0,0,0,0.04)",
//             }}
//           >
//             <CardContent
//               sx={{
//                 p: { xs: 2, md: 3 },
//                 "&:last-child": { pb: 3 },
//               }}
//             >
//               {/* Job details */}
//               <Box
//                 sx={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "flex-start",
//                   flexWrap: "wrap",
//                   gap: 2,
//                 }}
//               >
//                 <Box>
//                   <Typography
//                     variant="h6"
//                     sx={{
//                       fontWeight: 600,
//                       color: "#26354d",
//                       display:'flex',
//                       gap:"10px"
//                     }}
//                   >
//                     {job.title || "Job Position " }
                    
//                   </Typography>

//                   <Typography
//                     color="text.secondary"
//                     sx={{ mt: 0.5 }}
//                   >
                 
//                     {company.name || "Company"} · Result declared{" "}
//                     {formatDate(application.createdAt)}
//                   </Typography>
//                 </Box>

//                 <Chip
//                   label={application.status}
//                   color={getStatusColor(application.status)}
//                   size="small"
//                   sx={{
//                     fontWeight: 600,
//                     px: 1,
//                   }}
//                 />
//               </Box>

//               {/* Package */}
//               {application.status === "Selected" && (
//                 <Typography
//                   sx={{
//                     mt: 1.5,
//                     color: "#388e3c",
//                     fontWeight: 600,
//                   }}
//                 >
//                   Package:{" "}
//                   {application.package ?? job.package ?? "Not specified"} LPA
//                 </Typography>
//               )}

//               <Divider sx={{ my: 3 }} />

//               {/* Application progress */}
//               <Typography
//                 fontWeight={600}
//                 sx={{ mb: 2, color: "#374151" }}
//               >
//                 Application Progress
//               </Typography>

//               {renderTimeline(application)}

//               {application.remarks && (
//                 <Alert
//                   severity={
//                     application.status === "Selected"
//                       ? "success"
//                       : "info"
//                   }
//                   sx={{ mt: 3 }}
//                 >
//                   <strong>Remarks:</strong> {application.remarks}
//                 </Alert>
//               )}
//             </CardContent>
//           </Card>
//         );
//       })}
//     </Box>
//   );
// };

// export default Applications;

import React, { useEffect, useState, useCallback } from "react";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Divider,
  CircularProgress,
  Alert,
  LinearProgress,
  Button,
} from "@mui/material";

import {
  CheckCircle,
  RadioButtonUnchecked,
  Cancel,
  Work,
  Refresh,
} from "@mui/icons-material";

import API from "../../api/api";

const stages = [
  "Applied",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Selected",
];

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Normalize status from backend
  const normalizeStatus = (status) => {
    return String(status || "Applied")
      .trim()
      .toLowerCase()
      .replace(/_/g, " ");
  };

  // Fetch latest application results
  const fetchApplications = useCallback(async (manual = false) => {
    try {
      if (manual) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await API.get("/applications/my");

      const data = response.data;

      setApplications(
        Array.isArray(data)
          ? data
          : Array.isArray(data.applications)
            ? data.applications
            : Array.isArray(data.results)
              ? data.results
              : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to fetch your applications."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  // Initial fetch and automatic refresh
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchApplications();
    }, 0);

    const interval = setInterval(() => {
      fetchApplications(true);
    }, 15000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, [fetchApplications]);

  // Status colors
  const getStatusColor = (status) => {
    const normalized = normalizeStatus(status);

    switch (normalized) {
      case "selected":
        return "success";

      case "rejected":
        return "error";

      case "shortlisted":
        return "info";

      default:
        return "warning";
    }
  };

  // Get current stage index
  const getStageIndex = (status) => {
    const normalized = normalizeStatus(status);

    const statusMap = {
      applied: 0,
      pending: 0,
      "under review": 1,
      shortlisted: 2,
      "interview scheduled": 3,
      selected: 4,
    };

    return statusMap[normalized] ?? -1;
  };

  // Progress calculation
  const getProgress = (status) => {
    const normalized = normalizeStatus(status);

    if (normalized === "rejected") return 100;

    const index = getStageIndex(status);

    return index >= 0
      ? ((index + 1) / stages.length) * 100
      : 0;
  };

  // Date formatting
  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Application timeline
  const renderTimeline = (application) => {
    const status = normalizeStatus(application.status);
    const selectedIndex = getStageIndex(application.status);

    // Rejected application
    if (status === "rejected") {
      return (
        <Box sx={{ mt: 3 }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              color: "#d32f2f",
              mb: 2,
            }}
          >
            <Cancel />

            <Typography fontWeight={600}>
              Application Rejected
            </Typography>
          </Box>

          <Divider />

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 2 }}
          >
            {application.remarks ||
              "Your application was not selected this time."}
          </Typography>
        </Box>
      );
    }

    return (
      <Box sx={{ mt: 3 }}>
        {/* Progress bar */}
        <LinearProgress
          variant="determinate"
          value={getProgress(application.status)}
          sx={{
            height: 7,
            borderRadius: 5,
            mb: 3,
            backgroundColor: "#e5e7eb",

            "& .MuiLinearProgress-bar": {
              backgroundColor: "#4caf50",
              borderRadius: 5,
            },
          }}
        />

        {/* Timeline stages */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          {stages.map((stage, index) => {
            const completed = index <= selectedIndex;

            return (
              <Box
                key={stage}
                sx={{
                  flex: 1,
                  textAlign: "center",
                  minWidth: 0,
                }}
              >
                {completed ? (
                  <CheckCircle
                    sx={{
                      color: "#4caf50",
                      fontSize: 22,
                    }}
                  />
                ) : (
                  <RadioButtonUnchecked
                    sx={{
                      color: "#bdbdbd",
                      fontSize: 22,
                    }}
                  />
                )}

                <Typography
                  sx={{
                    fontSize: {
                      xs: "8px",
                      sm: "11px",
                      md: "12px",
                    },

                    color: completed ? "#388e3c" : "#777",

                    fontWeight:
                      index === selectedIndex ? 700 : 400,

                    mt: 0.5,

                    wordBreak: "break-word",
                  }}
                >
                  {stage}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    );
  };

  // Loading screen
  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "70vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        width: "90%",
        minHeight: "90vh",
        backgroundColor: "#fafafa",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              color: "#26354d",
            }}
          >
            My Applications
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.5 }}
          >
            Track your placement application progress.
          </Typography>
        </Box>

        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={() => fetchApplications(true)}
          disabled={refreshing}
        >
          {refreshing ? "Refreshing..." : "Refresh"}
        </Button>
      </Box>

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Empty state */}
      {!error && applications.length === 0 && (
        <Card
          elevation={0}
          sx={{
            p: 4,
            textAlign: "center",
            border: "1px solid #e5e7eb",
            borderRadius: 2,
          }}
        >
          <Work
            sx={{
              fontSize: 55,
              color: "#9e9e9e",
              mb: 1,
            }}
          />

          <Typography variant="h6" fontWeight={600}>
            No application results found
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Your application results will appear here after
            the admin updates them.
          </Typography>
        </Card>
      )}

      {/* Application cards */}
      {applications.map((application) => {
        const job = application.job || {};
        const company = job.company || {};

        return (
          <Card
            key={application._id}
            elevation={0}
            sx={{
              mb: 3,
              border: "1px solid #e5e7eb",
              borderRadius: 2,
              backgroundColor: "#fff",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2, md: 3 },

                "&:last-child": {
                  pb: 3,
                },
              }}
            >
              {/* Job details and status */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      color: "#26354d",
                    }}
                  >
                    {job.title || "Job Position"}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{ mt: 0.5 }}
                  >
                    {company.name || "Company"} · Updated{" "}
                    {formatDate(
                      application.updatedAt ||
                      application.createdAt
                    )}
                  </Typography>
                </Box>

                <Chip
                  label={application.status || "Applied"}
                  color={getStatusColor(application.status)}
                  size="small"
                  sx={{
                    fontWeight: 600,
                    px: 1,
                  }}
                />
              </Box>

              {/* Selected package */}
              {normalizeStatus(application.status) ===
                "selected" && (
                <Typography
                  sx={{
                    mt: 1.5,
                    color: "#388e3c",
                    fontWeight: 600,
                  }}
                >
                  Package:{" "}
                  {application.package ??
                    job.package ??
                    "Not specified"}
                  {" "}LPA
                </Typography>
              )}

              <Divider sx={{ my: 3 }} />

              {/* Application progress */}
              <Typography
                fontWeight={600}
                sx={{
                  mb: 2,
                  color: "#374151",
                }}
              >
                Application Progress
              </Typography>

              {renderTimeline(application)}

              {/* Admin remarks */}
              {application.remarks && (
                <Alert
                  severity={
                    normalizeStatus(application.status) ===
                    "selected"
                      ? "success"
                      : normalizeStatus(application.status) ===
                          "rejected"
                        ? "error"
                        : "info"
                  }
                  sx={{ mt: 3 }}
                >
                  <strong>Admin Remarks:</strong>{" "}
                  {application.remarks}
                </Alert>
              )}
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
};

export default Applications;

