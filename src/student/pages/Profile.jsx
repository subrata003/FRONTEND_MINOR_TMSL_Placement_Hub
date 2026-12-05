// // import { useState } from "react";
// // import {
// //   Box,
// //   Card,
// //   CardContent,
// //   Typography,
// //   Avatar,
// //   Button,
// //   Divider,
// //   Stack,
// //   Chip,
// // } from "@mui/material";

// // import {
// //   Edit,
// //   Email,
// //   Phone,
// //   School,
// //   Description,
// //   Visibility,
// // } from "@mui/icons-material";

// // import EditProfileDialog from "./EditProfileDialog";

// // const Profile = () => {
// //   const loggedUser = JSON.parse(
// //     localStorage.getItem("loggedUser")
// //   );

// //   const [profile, setProfile] = useState({
// //     profileImage: "",
// //     name: loggedUser?.name || "Student Name",
// //     email: loggedUser?.email || "student@gmail.com",
// //     number: "9876543210",
// //     qualification: "MCA",

// //     cgpa: "8.10",
// //     tenth: "85%",
// //     twelfth: "82%",

// //     graduation: {
// //       college: "Siliguri Institute of Technology",
// //       university: "MAKAUT",
// //       cgpa: "8.10",
// //     },

// //     postGraduation: {
// //       college: "Techno Main Salt Lake",
// //       university: "MAKAUT",
// //       cgpa: "8.20",
// //     },

// //     resume: null,
// //   });

// //   const [openEdit, setOpenEdit] = useState(false);

// //   const handleSave = (updatedProfile) => {
// //     setProfile(updatedProfile);
// //     setOpenEdit(false);
// //   };

// //   const viewResume = () => {
// //     if (!profile.resume) {
// //       alert("Resume not uploaded yet.");
// //       return;
// //     }

// //     const resumeUrl = URL.createObjectURL(profile.resume);
// //     window.open(resumeUrl, "_blank");
// //   };

// //   const viewStudentDetails = () => {
// //     alert(
// //       `Student Details

// // Name: ${profile.name}
// // Email: ${profile.email}
// // Phone: ${profile.number}
// // Qualification: ${profile.qualification}
// // CGPA: ${profile.cgpa}
// // 10th: ${profile.tenth}
// // 12th: ${profile.twelfth}`
// //     );
// //   };

// //   return (
// //     <Box>
// //       {/* Page Header */}
// //       <Box
// //         sx={{
// //           display: "flex",
// //           justifyContent: "space-between",
// //           alignItems: "center",
// //           mb: 3,
// //         }}
// //       >
// //         <Box>
// //           <Typography variant="h4" fontWeight="700">
// //             My Profile
// //           </Typography>

// //           <Typography color="text.secondary" sx={{ mt: 1 }}>
// //             Manage your placement profile and academic details.
// //           </Typography>
// //         </Box>

// //         <Button
// //           variant="contained"
// //           startIcon={<Edit />}
// //           onClick={() => setOpenEdit(true)}
// //         >
// //           Edit Profile
// //         </Button>
// //       </Box>

// //       {/* Profile Card */}
// //       <Card
// //         sx={{
// //           borderRadius: 3,
// //           boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
// //         }}
// //       >
// //         <CardContent sx={{ p: 4 }}>
// //           {/* Profile Top */}
// //           <Box
// //             sx={{
// //               display: "flex",
// //               alignItems: "center",
// //               gap: 3,
// //               mb: 3,
// //             }}
// //           >
// //             <Avatar
// //               src={profile.profileImage}
// //               sx={{
// //                 width: 110,
// //                 height: 110,
// //                 bgcolor: "#2563eb",
// //                 fontSize: 40,
// //               }}
// //             >
// //               {!profile.profileImage &&
// //                 profile.name?.charAt(0)?.toUpperCase()}
// //             </Avatar>

// //             <Box>
// //               <Typography variant="h5" fontWeight="700">
// //                 {profile.name}
// //               </Typography>

// //               <Chip
// //                 label={profile.qualification}
// //                 sx={{ mt: 1 }}
// //               />
// //             </Box>
// //           </Box>

// //           <Divider />

// //           {/* Basic Details */}
// //           <Typography
// //             variant="h6"
// //             fontWeight="700"
// //             sx={{ mt: 3, mb: 2 }}
// //           >
// //             Personal Information
// //           </Typography>

// //           <Stack spacing={2}>
// //             <Box sx={{ display: "flex", gap: 2 }}>
// //               <Email color="primary" />

// //               <Box>
// //                 <Typography
// //                   variant="body2"
// //                   color="text.secondary"
// //                 >
// //                   Email
// //                 </Typography>

// //                 <Typography fontWeight="600">
// //                   {profile.email}
// //                 </Typography>
// //               </Box>
// //             </Box>

// //             <Box sx={{ display: "flex", gap: 2 }}>
// //               <Phone color="primary" />

// //               <Box>
// //                 <Typography
// //                   variant="body2"
// //                   color="text.secondary"
// //                 >
// //                   Phone Number
// //                 </Typography>

// //                 <Typography fontWeight="600">
// //                   {profile.number}
// //                 </Typography>
// //               </Box>
// //             </Box>

// //             <Box sx={{ display: "flex", gap: 2 }}>
// //               <School color="primary" />

// //               <Box>
// //                 <Typography
// //                   variant="body2"
// //                   color="text.secondary"
// //                 >
// //                   Current Qualification
// //                 </Typography>

// //                 <Typography fontWeight="600">
// //                   {profile.qualification}
// //                 </Typography>
// //               </Box>
// //             </Box>
// //           </Stack>

// //           <Divider sx={{ my: 3 }} />

// //           {/* Academic Details */}
// //           <Typography
// //             variant="h6"
// //             fontWeight="700"
// //             sx={{ mb: 2 }}
// //           >
// //             Academic Details
// //           </Typography>

// //           <Box
// //             sx={{
// //               display: "grid",
// //               gridTemplateColumns:
// //                 "repeat(auto-fit, minmax(180px, 1fr))",
// //               gap: 2,
// //             }}
// //           >
// //             <Card variant="outlined">
// //               <CardContent>
// //                 <Typography color="text.secondary">
// //                   10th Percentage
// //                 </Typography>

// //                 <Typography variant="h5" fontWeight="700">
// //                   {profile.tenth}
// //                 </Typography>
// //               </CardContent>
// //             </Card>

// //             <Card variant="outlined">
// //               <CardContent>
// //                 <Typography color="text.secondary">
// //                   12th Percentage
// //                 </Typography>

// //                 <Typography variant="h5" fontWeight="700">
// //                   {profile.twelfth}
// //                 </Typography>
// //               </CardContent>
// //             </Card>

// //             <Card variant="outlined">
// //               <CardContent>
// //                 <Typography color="text.secondary">
// //                   Current CGPA
// //                 </Typography>

// //                 <Typography variant="h5" fontWeight="700">
// //                   {profile.cgpa}
// //                 </Typography>
// //               </CardContent>
// //             </Card>
// //           </Box>

// //           {/* Graduation */}
// //           <Typography
// //             variant="h6"
// //             fontWeight="700"
// //             sx={{ mt: 4, mb: 2 }}
// //           >
// //             Graduation
// //           </Typography>

// //           <Card variant="outlined">
// //             <CardContent>
// //               <Typography fontWeight="700">
// //                 {profile.graduation.college}
// //               </Typography>

// //               <Typography color="text.secondary">
// //                 University: {profile.graduation.university}
// //               </Typography>

// //               <Typography sx={{ mt: 1 }}>
// //                 CGPA: <b>{profile.graduation.cgpa}</b>
// //               </Typography>
// //             </CardContent>
// //           </Card>

// //           {/* Post Graduation */}
// //           {profile.qualification === "MCA" ||
// //           profile.qualification === "M.Tech" ||
// //           profile.qualification === "MBA" ||
// //           profile.postGraduation?.college ? (
// //             <>
// //               <Typography
// //                 variant="h6"
// //                 fontWeight="700"
// //                 sx={{ mt: 4, mb: 2 }}
// //               >
// //                 Post Graduation
// //               </Typography>

// //               <Card variant="outlined">
// //                 <CardContent>
// //                   <Typography fontWeight="700">
// //                     {profile.postGraduation.college}
// //                   </Typography>

// //                   <Typography color="text.secondary">
// //                     University:{" "}
// //                     {profile.postGraduation.university}
// //                   </Typography>

// //                   <Typography sx={{ mt: 1 }}>
// //                     CGPA:{" "}
// //                     <b>{profile.postGraduation.cgpa}</b>
// //                   </Typography>
// //                 </CardContent>
// //               </Card>
// //             </>
// //           ) : null}

// //           {/* Resume */}
// //           <Typography
// //             variant="h6"
// //             fontWeight="700"
// //             sx={{ mt: 4, mb: 2 }}
// //           >
// //             Resume
// //           </Typography>

// //           <Card variant="outlined">
// //             <CardContent
// //               sx={{
// //                 display: "flex",
// //                 justifyContent: "space-between",
// //                 alignItems: "center",
// //               }}
// //             >
// //               <Box
// //                 sx={{
// //                   display: "flex",
// //                   alignItems: "center",
// //                   gap: 2,
// //                 }}
// //               >
// //                 <Description color="primary" />

// //                 <Typography>
// //                   {profile.resume
// //                     ? profile.resume.name
// //                     : "No resume uploaded"}
// //                 </Typography>
// //               </Box>

// //               <Button
// //                 variant="outlined"
// //                 startIcon={<Visibility />}
// //                 onClick={viewResume}
// //               >
// //                 View Resume
// //               </Button>
// //             </CardContent>
// //           </Card>

// //           {/* View Buttons */}
// //           <Box
// //             sx={{
// //               display: "flex",
// //               gap: 2,
// //               mt: 4,
// //               flexWrap: "wrap",
// //             }}
// //           >
// //             <Button
// //               variant="outlined"
// //               startIcon={<Visibility />}
// //               onClick={viewResume}
// //             >
// //               View Resume
// //             </Button>

// //             <Button
// //               variant="outlined"
// //               startIcon={<Visibility />}
// //               onClick={viewStudentDetails}
// //             >
// //               View Student Details
// //             </Button>
// //           </Box>
// //         </CardContent>
// //       </Card>

// //       {/* Edit Popup */}
// //       <EditProfileDialog
// //         open={openEdit}
// //         onClose={() => setOpenEdit(false)}
// //         profile={profile}
// //         onSave={handleSave}
// //       />
// //     </Box>
// //   );
// // };

// // export default Profile;
// import { useEffect, useState } from "react";

// import {
//   Box,
//   Card,
//   CardContent,
//   Typography,
//   Avatar,
//   Button,
//   Divider,
//   Stack,
//   Chip,
// } from "@mui/material";

// import {
//   Edit,
//   Email,
//   Phone,
//   School,
//   Description,
//   Visibility,
// } from "@mui/icons-material";

// import EditProfileDialog from "./EditProfileDialog";

// import {
//   defaultProfile,
//   getProfile,
//   saveProfile,
// } from "./ProfileStorage";

// const Profile = () => {
//   // Get logged-in student
//   const loggedUser = JSON.parse(
//     localStorage.getItem("loggedUser") || "null"
//   );

//   // Use student ID; if unavailable, use email
//   const userId = loggedUser?.id || loggedUser?.email;

//   const [profile, setProfile] = useState({
//     ...defaultProfile,
//     name: loggedUser?.name || "",
//     email: loggedUser?.email || "",
//   });

//   const [openEdit, setOpenEdit] = useState(false);

//   // Load saved profile when page opens
//   useEffect(() => {
//     if (!userId) return;

//     const savedProfile = getProfile(userId);

//     if (savedProfile) {
//       setProfile({
//         ...defaultProfile,
//         ...savedProfile,

//         graduation: {
//           ...defaultProfile.graduation,
//           ...savedProfile.graduation,
//         },

//         postGraduation: {
//           ...defaultProfile.postGraduation,
//           ...savedProfile.postGraduation,
//         },
//       });
//     }
//   }, [userId]);

//   // Save updated profile
//   const handleSave = (updatedProfile) => {
//     try {
//       const savedProfile = saveProfile(userId, updatedProfile);

//       setProfile(savedProfile);
//       setOpenEdit(false);

//       alert("Profile saved successfully!");
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   // View uploaded resume
//   const viewResume = () => {
//     if (!profile.resume?.data) {
//       alert("Resume not uploaded yet.");
//       return;
//     }

//     const resumeWindow = window.open("", "_blank");

//     if (!resumeWindow) {
//       alert("Please allow pop-ups to view your resume.");
//       return;
//     }

//     resumeWindow.location.href = profile.resume.data;
//   };

//   // View student details
//   const viewStudentDetails = () => {
//     alert(
//       `Student Details

// Name: ${profile.name}
// Email: ${profile.email}
// Phone: ${profile.number}
// Qualification: ${profile.qualification}

// CGPA: ${profile.cgpa}
// 10th: ${profile.tenth}
// 12th: ${profile.twelfth}

// Graduation College: ${profile.graduation.college}
// Graduation University: ${profile.graduation.university}
// Graduation CGPA: ${profile.graduation.cgpa}

// Post Graduation College: ${profile.postGraduation.college}
// Post Graduation University: ${profile.postGraduation.university}
// Post Graduation CGPA: ${profile.postGraduation.cgpa}`
//     );
//   };

//   return (
//     <Box>
//       {/* Page Header */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//           flexWrap: "wrap",
//           gap: 2,
//         }}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight="700">
//             My Profile
//           </Typography>

//           <Typography color="text.secondary" sx={{ mt: 1 }}>
//             Manage your placement profile and academic details.
//           </Typography>
//         </Box>

//         <Button
//           variant="contained"
//           startIcon={<Edit />}
//           onClick={() => setOpenEdit(true)}
//         >
//           Edit Profile
//         </Button>
//       </Box>

//       {/* Profile Card */}
//       <Card
//         sx={{
//           borderRadius: 3,
//           boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
//         }}
//       >
//         <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
//           {/* Profile Top */}
//           <Box
//             sx={{
//               display: "flex",
//               alignItems: "center",
//               gap: 3,
//               mb: 3,
//               flexWrap: "wrap",
//             }}
//           >
//             <Avatar
//               src={profile.profileImage?.data || ""}
//               sx={{
//                 width: 110,
//                 height: 110,
//                 bgcolor: "#2563eb",
//                 fontSize: 40,
//               }}
//             >
//               {!profile.profileImage?.data &&
//                 profile.name?.charAt(0)?.toUpperCase()}
//             </Avatar>

//             <Box>
//               <Typography variant="h5" fontWeight="700">
//                 {profile.name || "Student Name"}
//               </Typography>

//               <Chip
//                 label={profile.qualification || "Qualification"}
//                 sx={{ mt: 1 }}
//               />
//             </Box>
//           </Box>

//           <Divider />

//           {/* Personal Information */}
//           <Typography
//             variant="h6"
//             fontWeight="700"
//             sx={{ mt: 3, mb: 2 }}
//           >
//             Personal Information
//           </Typography>

//           <Stack spacing={2}>
//             <Box sx={{ display: "flex", gap: 2 }}>
//               <Email color="primary" />

//               <Box>
//                 <Typography variant="body2" color="text.secondary">
//                   Email
//                 </Typography>

//                 <Typography fontWeight="600">
//                   {profile.email || "Not provided"}
//                 </Typography>
//               </Box>
//             </Box>

//             <Box sx={{ display: "flex", gap: 2 }}>
//               <Phone color="primary" />

//               <Box>
//                 <Typography variant="body2" color="text.secondary">
//                   Phone Number
//                 </Typography>

//                 <Typography fontWeight="600">
//                   {profile.number || "Not provided"}
//                 </Typography>
//               </Box>
//             </Box>

//             <Box sx={{ display: "flex", gap: 2 }}>
//               <School color="primary" />

//               <Box>
//                 <Typography variant="body2" color="text.secondary">
//                   Current Qualification
//                 </Typography>

//                 <Typography fontWeight="600">
//                   {profile.qualification}
//                 </Typography>
//               </Box>
//             </Box>
//           </Stack>

//           <Divider sx={{ my: 3 }} />

//           {/* Academic Details */}
//           <Typography variant="h6" fontWeight="700" sx={{ mb: 2 }}>
//             Academic Details
//           </Typography>

//           <Box
//             sx={{
//               display: "grid",
//               gridTemplateColumns:
//                 "repeat(auto-fit, minmax(180px, 1fr))",
//               gap: 2,
//             }}
//           >
//             <Card variant="outlined">
//               <CardContent>
//                 <Typography color="text.secondary">
//                   10th Percentage
//                 </Typography>

//                 <Typography variant="h5" fontWeight="700">
//                   {profile.tenth || "Not provided"}
//                 </Typography>
//               </CardContent>
//             </Card>

//             <Card variant="outlined">
//               <CardContent>
//                 <Typography color="text.secondary">
//                   12th Percentage
//                 </Typography>

//                 <Typography variant="h5" fontWeight="700">
//                   {profile.twelfth || "Not provided"}
//                 </Typography>
//               </CardContent>
//             </Card>

//             <Card variant="outlined">
//               <CardContent>
//                 <Typography color="text.secondary">
//                   Current CGPA
//                 </Typography>

//                 <Typography variant="h5" fontWeight="700">
//                   {profile.cgpa || "Not provided"}
//                 </Typography>
//               </CardContent>
//             </Card>
//           </Box>

//           {/* Graduation */}
//           <Typography
//             variant="h6"
//             fontWeight="700"
//             sx={{ mt: 4, mb: 2 }}
//           >
//             Graduation
//           </Typography>

//           <Card variant="outlined">
//             <CardContent>
//               <Typography fontWeight="700">
//                 {profile.graduation?.college || "College not provided"}
//               </Typography>

//               <Typography color="text.secondary">
//                 University:{" "}
//                 {profile.graduation?.university || "Not provided"}
//               </Typography>

//               <Typography sx={{ mt: 1 }}>
//                 CGPA:{" "}
//                 <b>{profile.graduation?.cgpa || "Not provided"}</b>
//               </Typography>
//             </CardContent>
//           </Card>

//           {/* Post Graduation */}
//           {["MCA", "M.Tech", "MBA"].includes(profile.qualification) && (
//             <>
//               <Typography
//                 variant="h6"
//                 fontWeight="700"
//                 sx={{ mt: 4, mb: 2 }}
//               >
//                 Post Graduation
//               </Typography>

//               <Card variant="outlined">
//                 <CardContent>
//                   <Typography fontWeight="700">
//                     {profile.postGraduation?.college || "College not provided"}
//                   </Typography>

//                   <Typography color="text.secondary">
//                     University:{" "}
//                     {profile.postGraduation?.university || "Not provided"}
//                   </Typography>

//                   <Typography sx={{ mt: 1 }}>
//                     CGPA:{" "}
//                     <b>
//                       {profile.postGraduation?.cgpa || "Not provided"}
//                     </b>
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </>
//           )}

//           {/* Resume */}
//           <Typography
//             variant="h6"
//             fontWeight="700"
//             sx={{ mt: 4, mb: 2 }}
//           >
//             Resume
//           </Typography>

//           <Card variant="outlined">
//             <CardContent
//               sx={{
//                 display: "flex",
//                 justifyContent: "space-between",
//                 alignItems: "center",
//                 flexWrap: "wrap",
//                 gap: 2,
//               }}
//             >
//               <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
//                 <Description color="primary" />

//                 <Typography>
//                   {profile.resume?.name || "No resume uploaded"}
//                 </Typography>
//               </Box>

//               <Button
//                 variant="outlined"
//                 startIcon={<Visibility />}
//                 onClick={viewResume}
//                 disabled={!profile.resume?.data}
//               >
//                 View Resume
//               </Button>
//             </CardContent>
//           </Card>

//           {/* View Buttons */}
//           <Box
//             sx={{
//               display: "flex",
//               gap: 2,
//               mt: 4,
//               flexWrap: "wrap",
//             }}
//           >
//             <Button
//               variant="outlined"
//               startIcon={<Visibility />}
//               onClick={viewStudentDetails}
//             >
//               View Student Details
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>

//       {/* Edit Profile Dialog */}
//       <EditProfileDialog
//         open={openEdit}
//         onClose={() => setOpenEdit(false)}
//         profile={profile}
//         onSave={handleSave}
//       />
//     </Box>
//   );
// };

// export default Profile;
// import React, { useEffect, useState } from "react";
// import {
//   Box, Card, CardContent, Typography, Avatar, Button, Divider,
//   Stack, Chip, Grid,
// } from "@mui/material";
// import { Edit, Email, Phone, School, Description, Visibility } from "@mui/icons-material";
// import EditProfileDialog from "./EditProfileDialog";
// import Eligibility from "./Eligibility";
// import { defaultProfile, getProfile, saveProfile, getLoggedUserId } from './ProfileStorage';

// export default function Profile() {
//   const loggedUser = (() => {
//     try { return JSON.parse(localStorage.getItem("loggedUser") || "null"); }
//     catch { return null; }
//   })();
//   const userId = getLoggedUserId();
//   const [profile, setProfile] = useState({
//     ...defaultProfile,
//     name: loggedUser?.name || "",
//     email: loggedUser?.email || "",
//   });
//   const [openEdit, setOpenEdit] = useState(false);

//   useEffect(() => {
//     if (!userId) return;
//     const saved = getProfile(userId);
//     if (saved) setProfile({ ...defaultProfile, ...saved });
//   }, [userId]);

//   const handleSave = (updated) => {
//     try {
//       const saved = saveProfile(userId, updated);
//       setProfile(saved);
//       setOpenEdit(false);
//       alert("Profile saved successfully.");
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   const viewFile = (file) => {
//     if (!file?.data) {
//       alert("File has not been uploaded.");
//       return;
//     }
//     const newWindow = window.open();
//     if (!newWindow) {
//       alert("Please allow pop-ups to view the file.");
//       return;
//     }
//     newWindow.location.href = file.data;
//   };

//   const detail = (label, value) => (
//     <Box>
//       <Typography variant="body2" color="text.secondary">{label}</Typography>
//       <Typography fontWeight={600}>{value || "Not provided"}</Typography>
//     </Box>
//   );

//   return (
//     <Box>
//       <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} mb={3}>
//         <Box>
//           <Typography variant="h4" fontWeight={700}>My Profile</Typography>
//           <Typography color="text.secondary" sx={{ mt: 1 }}>Manage your placement profile and academic details.</Typography>
//         </Box>
//         <Button variant="contained" startIcon={<Edit />} onClick={() => setOpenEdit(true)}>Edit Profile</Button>
//       </Box>

//       <Card sx={{ borderRadius: 3, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
//         <CardContent sx={{ p: { xs: 2, sm: 4 } }}>
//           <Box display="flex" alignItems="center" gap={3} flexWrap="wrap" mb={3}>
//             <Avatar src={profile.profileImage?.data || ""} sx={{ width: 105, height: 105, bgcolor: "#2563eb", fontSize: 40 }}>
//               {!profile.profileImage?.data && (profile.name?.charAt(0)?.toUpperCase() || "S")}
//             </Avatar>
//             <Box>
//               <Typography variant="h5" fontWeight={700}>{profile.name || "Student Name"}</Typography>
//               <Chip label={profile.qualification || "Qualification not provided"} sx={{ mt: 1 }} />
//             </Box>
//           </Box>
//           <Divider />
//           <Typography variant="h6" fontWeight={700} sx={{ mt: 3, mb: 2 }}>Personal Information</Typography>
//           <Stack spacing={2}>
//             <Box display="flex" gap={2}><Email color="primary" />{detail("Email", profile.email)}</Box>
//             <Box display="flex" gap={2}><Phone color="primary" />{detail("Phone Number", profile.number)}</Box>
//             <Box display="flex" gap={2}><School color="primary" />{detail("Department", profile.department)}</Box>
//           </Stack>

//           <Divider sx={{ my: 3 }} />
//           <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>Academic Details</Typography>
//           <Grid container spacing={2}>
//             {[
//               ["10th Percentage", profile.tenth],
//               ["12th Percentage", profile.twelfth],
//               ["Current CGPA", profile.cgpa],
//               ["Current Backlogs", profile.currentBacklogs],
//               ["Total Backlogs", profile.totalBacklogs],
//             ].map(([label, value]) => (
//               <Grid item xs={12} sm={6} md={4} key={label}>
//                 <Card variant="outlined"><CardContent>{detail(label, value)}</CardContent></Card>
//               </Grid>
//             ))}
//           </Grid>

//           <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>Graduation</Typography>
//           <Card variant="outlined"><CardContent>
//             {detail("College", profile.graduation?.college)}
//             {detail("University", profile.graduation?.university)}
//             {detail("CGPA", profile.graduation?.cgpa)}
//           </CardContent></Card>

//           {["MCA", "M.Tech", "MBA", "M.Sc"].includes(profile.qualification) && (
//             <>
//               <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>Post Graduation</Typography>
//               <Card variant="outlined"><CardContent>
//                 {detail("College", profile.postGraduation?.college)}
//                 {detail("University", profile.postGraduation?.university)}
//                 {detail("CGPA", profile.postGraduation?.cgpa)}
//               </CardContent></Card>
//             </>
//           )}

//           <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>Placement Information</Typography>
//           <Card variant="outlined"><CardContent>
//             {detail("Preferred Role", profile.targetRole)}
//           </CardContent></Card>

//           <Typography variant="h6" fontWeight={700} sx={{ mt: 4, mb: 2 }}>Resume</Typography>
//           <Card variant="outlined"><CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
//             <Box display="flex" alignItems="center" gap={2}><Description color="primary" /><Typography>{profile.resume?.name || "No resume uploaded"}</Typography></Box>
//             <Button variant="outlined" startIcon={<Visibility />} onClick={() => viewFile(profile.resume)} disabled={!profile.resume?.data}>View Resume</Button>
//           </CardContent></Card>

//           <Box mt={3}>
//             <Button variant="outlined" startIcon={<Visibility />} onClick={() => {
//               const lines = [
//                 `Name: ${profile.name}`, `Email: ${profile.email}`,
//                 `Phone: ${profile.number}`, `Qualification: ${profile.qualification}`,
//                 `Department: ${profile.department}`, `CGPA: ${profile.cgpa}`,
//                 `10th: ${profile.tenth}`, `12th: ${profile.twelfth}`,
//                 `Current Backlogs: ${profile.currentBacklogs}`,
//                 `Total Backlogs: ${profile.totalBacklogs}`,
//                 `Preferred Role: ${profile.targetRole}`,
//               ];
//               alert(lines.join("\n"));
//             }}>View Student Details</Button>
//           </Box>
//         </CardContent>
//       </Card>

            

//       <EditProfileDialog open={openEdit} onClose={() => setOpenEdit(false)} profile={profile} onSave={handleSave} />
//     </Box>
//   );
// }

// import React, { useCallback, useEffect, useState } from "react";

// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   Stack,
//   Divider,
//   Avatar,
//   LinearProgress,
//   Alert,
//   CircularProgress,
//   Chip,
// } from "@mui/material";

// import {
//   Person,
//   School,
//   Save,
//   UploadFile,
//   Download,
//   Refresh,
//   AssignmentInd,
// } from "@mui/icons-material";

// // ================= API CONFIGURATION =================

// const API_URL = "http://localhost:8080/api/students/me";
// const RESUME_API = "http://localhost:8080/api/students/me/resume";

// // ================= AUTH TOKEN =================

// const getToken = () => {
//   let loggedUser = {};

//   try {
//     loggedUser = JSON.parse(
//       localStorage.getItem("loggedUser") || "{}"
//     );
//   } catch {
//     loggedUser = {};
//   }

//   return (
//     localStorage.getItem("token") ||
//     localStorage.getItem("accessToken") ||
//     loggedUser.token ||
//     loggedUser.accessToken ||
//     ""
//   );
// };

// // ================= EMPTY PROFILE =================

// const initialProfile = {
//   name: "",
//   rollNumber: "",
//   phone: "",
//   department: "",
//   degree: "",
//   passingYear: "",
//   cgpa: "",
//   percentage: "",
//   tenthPercentage: "",
//   twelfthPercentage: "",
//   backlogs: 0,
//   placementStatus: "Unplaced",
//   placedCompany: "",
//   placedPackage: "",
//   resume: "",
//   profileCompletion: 0,
// };

// // ================= COMPONENT =================

// const Profile = () => {
//   const [profile, setProfile] = useState(initialProfile);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [uploading, setUploading] = useState(false);

//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const [resumeFile, setResumeFile] = useState(null);

//   // ================= RESPONSE HANDLER =================

//   const getResponseData = async (response) => {
//     const data = await response.json().catch(() => ({}));

//     if (!response.ok) {
//       throw new Error(
//         data.message || `Request failed (${response.status})`
//       );
//     }

//     return data;
//   };

//   // ================= GET PROFILE =================
//   // GET /api/students/me

//   const fetchProfile = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const token = getToken();

//       if (!token) {
//         throw new Error("Authentication token not found. Please login again.");
//       }

//       const response = await fetch(API_URL, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await getResponseData(response);

//       setProfile({
//         ...initialProfile,
//         ...data,
//         passingYear: data.passingYear ?? "",
//         cgpa: data.cgpa ?? "",
//         percentage: data.percentage ?? "",
//         tenthPercentage: data.tenthPercentage ?? "",
//         twelfthPercentage: data.twelfthPercentage ?? "",
//         backlogs: data.backlogs ?? 0,
//         placedPackage: data.placedPackage ?? "",
//       });
//     } catch (err) {
//       setError(err.message || "Unable to load profile.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   // ================= HANDLE INPUT =================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ================= UPDATE PROFILE =================
//   // PUT /api/students/me

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);
//       setError("");
//       setSuccess("");

//       const token = getToken();

//       if (!token) {
//         throw new Error("Please login again.");
//       }

//       const payload = {
//         name: profile.name,
//         rollNumber: profile.rollNumber,
//         phone: profile.phone,
//         department: profile.department,
//         degree: profile.degree,
//         passingYear: profile.passingYear,
//         cgpa: profile.cgpa,
//         percentage: profile.percentage,
//         tenthPercentage: profile.tenthPercentage,
//         twelfthPercentage: profile.twelfthPercentage,
//         backlogs: profile.backlogs,
//       };

//       const response = await fetch(API_URL, {
//         method: "PUT",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await getResponseData(response);

//       setProfile((prev) => ({
//         ...prev,
//         ...data,
//       }));

//       setSuccess("Profile updated successfully!");
//     } catch (err) {
//       setError(err.message || "Failed to update profile.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ================= SELECT RESUME =================

//   const handleResumeChange = (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     if (file.type !== "application/pdf") {
//       setError("Only PDF resume files are allowed.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setError("Resume size must be less than 5 MB.");
//       e.target.value = "";
//       return;
//     }

//     setError("");
//     setSuccess("");
//     setResumeFile(file);
//   };

//   // ================= UPLOAD RESUME =================
//   // POST /api/students/me/resume

//   const handleResumeUpload = async () => {
//     if (!resumeFile) {
//       setError("Please select a PDF resume first.");
//       return;
//     }

//     try {
//       setUploading(true);
//       setError("");
//       setSuccess("");

//       const token = getToken();

//       if (!token) {
//         throw new Error("Please login again.");
//       }

//       const formData = new FormData();

//       formData.append("resume", resumeFile);

//       const response = await fetch(RESUME_API, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       const data = await getResponseData(response);

//       setProfile((prev) => ({
//         ...prev,
//         ...data,
//       }));

//       setResumeFile(null);

//       setSuccess("Resume uploaded successfully!");

//     } catch (err) {
//       setError(err.message || "Resume upload failed.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // ================= RESUME URL =================

//   const getResumeUrl = () => {
//     if (!profile.resume) return "";

//     if (profile.resume.startsWith("http")) {
//       return profile.resume;
//     }

//     return `http://localhost:8080${
//       profile.resume.startsWith("/") ? "" : "/"
//     }${profile.resume}`;
//   };

//   // ================= LOADING =================

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           minHeight: "60vh",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           gap: 2,
//         }}
//       >
//         <CircularProgress />

//         <Typography color="text.secondary">
//           Loading your profile...
//         </Typography>
//       </Box>
//     );
//   }

//   // ================= MAIN UI =================

//   return (
//     <Box sx={{ p: { xs: 2, md: 3 } }}>

//       {/* HEADER */}

//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         justifyContent="space-between"
//         alignItems={{ xs: "flex-start", sm: "center" }}
//         spacing={2}
//         mb={3}
//       >
//         <Box>
//           <Typography variant="h4" fontWeight={700}>
//             My Profile
//           </Typography>

//           <Typography color="text.secondary" mt={0.5}>
//             View and update your personal and academic information.
//           </Typography>
//         </Box>

//         <Button
//           variant="outlined"
//           startIcon={<Refresh />}
//           onClick={fetchProfile}
//         >
//           Refresh
//         </Button>
//       </Stack>

//       {/* ALERTS */}

//       {error && (
//         <Alert
//           severity="error"
//           sx={{ mb: 2 }}
//           onClose={() => setError("")}
//         >
//           {error}
//         </Alert>
//       )}

//       {success && (
//         <Alert
//           severity="success"
//           sx={{ mb: 2 }}
//           onClose={() => setSuccess("")}
//         >
//           {success}
//         </Alert>
//       )}

//       {/* PROFILE COMPLETION */}

//       <Paper
//         elevation={2}
//         sx={{ p: 3, mb: 3, borderRadius: 3 }}
//       >
//         <Stack
//           direction={{ xs: "column", sm: "row" }}
//           spacing={2}
//           alignItems="center"
//         >
//           <Avatar
//             sx={{
//               width: 65,
//               height: 65,
//               bgcolor: "primary.main",
//             }}
//           >
//             <Person sx={{ fontSize: 38 }} />
//           </Avatar>

//           <Box flex={1} width="100%">
//             <Typography variant="h6" fontWeight={700}>
//               {profile.name || "Student"}
//             </Typography>

//             <Typography variant="body2" color="text.secondary">
//               {profile.department || "Department not added"}
//             </Typography>

//             <Box mt={2}>
//               <Stack
//                 direction="row"
//                 justifyContent="space-between"
//                 mb={1}
//               >
//                 <Typography variant="body2" fontWeight={600}>
//                   Profile Completion
//                 </Typography>

//                 <Typography variant="body2" fontWeight={700}>
//                   {profile.profileCompletion || 0}%
//                 </Typography>
//               </Stack>

//               <LinearProgress
//                 variant="determinate"
//                 value={Math.min(
//                   100,
//                   Math.max(0, Number(profile.profileCompletion) || 0)
//                 )}
//                 sx={{
//                   height: 9,
//                   borderRadius: 5,
//                 }}
//               />
//             </Box>
//           </Box>
//         </Stack>
//       </Paper>

//       {/* PROFILE FORM */}

//       <Box component="form" onSubmit={handleSubmit}>

//         {/* PERSONAL INFORMATION */}

//         <Paper
//           elevation={2}
//           sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3 }}
//         >
//           <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//             <Person color="primary" />

//             <Typography variant="h6" fontWeight={700}>
//               Personal Information
//             </Typography>
//           </Stack>

//           <Divider sx={{ mb: 3 }} />

//           <Grid container spacing={2.5}>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 required
//                 label="Full Name"
//                 name="name"
//                 value={profile.name}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 required
//                 label="Roll Number"
//                 name="rollNumber"
//                 value={profile.rollNumber}
//                 onChange={handleChange}
//                 inputProps={{
//                   maxLength: 11,
//                   inputMode: "numeric",
//                   pattern: "[0-9]{11}",
//                 }}
//                 helperText="Enter exactly 11 digits."
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Phone Number"
//                 name="phone"
//                 value={profile.phone}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Department"
//                 name="department"
//                 value={profile.department}
//                 onChange={handleChange}
//                 placeholder="Example: MCA"
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 label="Degree"
//                 name="degree"
//                 value={profile.degree}
//                 onChange={handleChange}
//                 placeholder="Example: Master of Computer Applications"
//               />
//             </Grid>

//           </Grid>
//         </Paper>

//         {/* ACADEMIC INFORMATION */}

//         <Paper
//           elevation={2}
//           sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3 }}
//         >
//           <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//             <School color="primary" />

//             <Typography variant="h6" fontWeight={700}>
//               Academic Information
//             </Typography>
//           </Stack>

//           <Divider sx={{ mb: 3 }} />

//           <Grid container spacing={2.5}>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Passing Year"
//                 name="passingYear"
//                 value={profile.passingYear}
//                 onChange={handleChange}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="CGPA"
//                 name="cgpa"
//                 value={profile.cgpa}
//                 onChange={handleChange}
//                 inputProps={{
//                   min: 0,
//                   max: 10,
//                   step: 0.01,
//                 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Overall Percentage"
//                 name="percentage"
//                 value={profile.percentage}
//                 onChange={handleChange}
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="10th Percentage"
//                 name="tenthPercentage"
//                 value={profile.tenthPercentage}
//                 onChange={handleChange}
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="12th Percentage"
//                 name="twelfthPercentage"
//                 value={profile.twelfthPercentage}
//                 onChange={handleChange}
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />
//             </Grid>

//             <Grid item xs={12} sm={6}>
//               <TextField
//                 fullWidth
//                 type="number"
//                 label="Backlogs"
//                 name="backlogs"
//                 value={profile.backlogs}
//                 onChange={handleChange}
//                 inputProps={{
//                   min: 0,
//                   step: 1,
//                 }}
//               />
//             </Grid>

//           </Grid>

//           <Box mt={3}>
//             <Button
//               type="submit"
//               variant="contained"
//               size="large"
//               startIcon={
//                 saving ? (
//                   <CircularProgress size={20} color="inherit" />
//                 ) : (
//                   <Save />
//                 )
//               }
//               disabled={saving}
//             >
//               {saving ? "Saving..." : "Update Profile"}
//             </Button>
//           </Box>
//         </Paper>

//       </Box>

//       {/* PLACEMENT INFORMATION */}

//       <Paper
//         elevation={2}
//         sx={{ p: { xs: 2, md: 3 }, mb: 3, borderRadius: 3 }}
//       >
//         <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//           <AssignmentInd color="primary" />

//           <Typography variant="h6" fontWeight={700}>
//             Placement Information
//           </Typography>
//         </Stack>

//         <Divider sx={{ mb: 3 }} />

//         <Grid container spacing={2}>

//           <Grid item xs={12} sm={6}>
//             <Typography color="text.secondary" variant="body2">
//               Placement Status
//             </Typography>

//             <Chip
//               sx={{ mt: 1 }}
//               label={profile.placementStatus || "Unplaced"}
//               color={
//                 profile.placementStatus === "Placed"
//                   ? "success"
//                   : "default"
//               }
//             />
//           </Grid>

//           {profile.placementStatus === "Placed" && (
//             <>
//               <Grid item xs={12} sm={6}>
//                 <Typography color="text.secondary" variant="body2">
//                   Placed Company
//                 </Typography>

//                 <Typography fontWeight={600} mt={1}>
//                   {profile.placedCompany || "N/A"}
//                 </Typography>
//               </Grid>

//               <Grid item xs={12} sm={6}>
//                 <Typography color="text.secondary" variant="body2">
//                   Package
//                 </Typography>

//                 <Typography fontWeight={600} mt={1}>
//                   {profile.placedPackage
//                     ? `${profile.placedPackage} LPA`
//                     : "N/A"}
//                 </Typography>
//               </Grid>
//             </>
//           )}

//         </Grid>
//       </Paper>

//       {/* RESUME UPLOAD */}

//       <Paper
//         elevation={2}
//         sx={{ p: { xs: 2, md: 3 }, borderRadius: 3 }}
//       >
//         <Stack direction="row" alignItems="center" spacing={1} mb={2}>
//           <UploadFile color="primary" />

//           <Typography variant="h6" fontWeight={700}>
//             Resume Management
//           </Typography>
//         </Stack>

//         <Divider sx={{ mb: 3 }} />

//         {profile.resume ? (
//           <Alert severity="success" sx={{ mb: 2 }}>
//             Your resume is uploaded successfully.
//           </Alert>
//         ) : (
//           <Alert severity="info" sx={{ mb: 2 }}>
//             No resume uploaded. Please upload your PDF resume.
//           </Alert>
//         )}

//         <Stack
//           direction={{ xs: "column", sm: "row" }}
//           spacing={2}
//           alignItems={{ xs: "stretch", sm: "center" }}
//         >

//           <Button
//             component="label"
//             variant="outlined"
//             startIcon={<UploadFile />}
//           >
//             Choose PDF Resume

//             <input
//               type="file"
//               hidden
//               accept="application/pdf,.pdf"
//               onChange={handleResumeChange}
//             />
//           </Button>

//           <Typography variant="body2" color="text.secondary">
//             {resumeFile
//               ? resumeFile.name
//               : "PDF only (Maximum 5 MB)"}
//           </Typography>

//         </Stack>

//         <Stack
//           direction={{ xs: "column", sm: "row" }}
//           spacing={2}
//           mt={3}
//         >

//           <Button
//             variant="contained"
//             startIcon={
//               uploading ? (
//                 <CircularProgress size={20} color="inherit" />
//               ) : (
//                 <UploadFile />
//               )
//             }
//             onClick={handleResumeUpload}
//             disabled={!resumeFile || uploading}
//           >
//             {uploading ? "Uploading..." : "Upload Resume"}
//           </Button>

//           {profile.resume && (
//             <Button
//               component="a"
//               href={getResumeUrl()}
//               target="_blank"
//               rel="noopener noreferrer"
//               variant="outlined"
//               startIcon={<Download />}
//             >
//               View / Download Resume
//             </Button>
//           )}

//         </Stack>
//       </Paper>

//     </Box>
//   );
// };

// export default Profile;

// import React, { useCallback, useEffect, useState } from "react";

// import {
//   Box,
//   Paper,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   Stack,
//   Avatar,
//   LinearProgress,
//   CircularProgress,
//   Chip,
//   Divider,
// } from "@mui/material";

// import {
//   Person,
//   School,
//   Save,
//   UploadFile,
//   Download,
//   Refresh,
//   AssignmentInd,
//   Edit,
//   Email,
//   Phone,
//   Badge,
//   CalendarMonth,
//   Percent,
//   Business,
//   Description,
//   CheckCircle,
//   Work,
//   Close,
// } from "@mui/icons-material";

// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // ================= API CONFIGURATION =================

// const API_URL = "http://localhost:8080/api/students/me";
// const RESUME_API = "http://localhost:8080/api/students/me/resume";

// // ================= AUTH TOKEN =================

// const getToken = () => {
//   let loggedUser = {};

//   try {
//     loggedUser = JSON.parse(
//       localStorage.getItem("loggedUser") || "{}"
//     );
//   } catch {
//     loggedUser = {};
//   }

//   return (
//     localStorage.getItem("token") ||
//     localStorage.getItem("accessToken") ||
//     loggedUser.token ||
//     loggedUser.accessToken ||
//     ""
//   );
// };

// // ================= EMPTY PROFILE =================

// const initialProfile = {
//   name: "",
//   rollNumber: "",
//   phone: "",
//   department: "",
//   degree: "",
//   passingYear: "",
//   cgpa: "",
//   percentage: "",
//   tenthPercentage: "",
//   twelfthPercentage: "",
//   backlogs: 0,
//   placementStatus: "Unplaced",
//   placedCompany: "",
//   placedPackage: "",
//   resume: "",
//   profileCompletion: 0,
// };

// // ================= COMPONENT =================

// const Profile = () => {
//   const [profile, setProfile] = useState(initialProfile);
//   const [originalProfile, setOriginalProfile] = useState(initialProfile);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [editing, setEditing] = useState(false);

//   const [resumeFile, setResumeFile] = useState(null);

//   // ================= RESPONSE HANDLER =================

//   const getResponseData = async (response) => {
//     const data = await response.json().catch(() => ({}));

//     if (!response.ok) {
//       throw new Error(
//         data.message || `Request failed (${response.status})`
//       );
//     }

//     return data;
//   };

//   // ================= GET PROFILE =================

//   const fetchProfile = useCallback(async () => {
//     try {
//       setLoading(true);

//       const token = getToken();

//       if (!token) {
//         throw new Error(
//           "Authentication token not found. Please login again."
//         );
//       }

//       const response = await fetch(API_URL, {
//         method: "GET",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       const data = await getResponseData(response);

//       const updatedProfile = {
//         ...initialProfile,
//         ...data,
//         passingYear: data.passingYear ?? "",
//         cgpa: data.cgpa ?? "",
//         percentage: data.percentage ?? "",
//         tenthPercentage: data.tenthPercentage ?? "",
//         twelfthPercentage: data.twelfthPercentage ?? "",
//         backlogs: data.backlogs ?? 0,
//         placedPackage: data.placedPackage ?? "",
//       };

//       setProfile(updatedProfile);
//       setOriginalProfile(updatedProfile);

//     } catch (err) {
//       toast.error(err.message || "Unable to load profile.");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   // ================= HANDLE INPUT =================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ================= EDIT DETAILS =================

//   const handleEdit = () => {
//     setOriginalProfile({ ...profile });
//     setEditing(true);
//   };

//   // ================= CANCEL EDIT =================

//   const handleCancel = () => {
//     setProfile(originalProfile);
//     setEditing(false);
//   };

//   // ================= UPDATE PROFILE =================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);

//       const token = getToken();

//       if (!token) {
//         throw new Error("Please login again.");
//       }

//       const payload = {
//         name: profile.name,
//         rollNumber: profile.rollNumber,
//         phone: profile.phone,
//         department: profile.department,
//         degree: profile.degree,
//         passingYear: profile.passingYear,
//         cgpa: profile.cgpa,
//         percentage: profile.percentage,
//         tenthPercentage: profile.tenthPercentage,
//         twelfthPercentage: profile.twelfthPercentage,
//         backlogs: profile.backlogs,
//       };

//       const response = await fetch(API_URL, {
//         method: "PUT",
//         headers: {
//           Authorization: `Bearer ${token}`,
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await getResponseData(response);

//       const updatedProfile = {
//         ...profile,
//         ...data,
//       };

//       setProfile(updatedProfile);
//       setOriginalProfile(updatedProfile);
//       setEditing(false);

//       toast.success("Profile updated successfully!", {
//         position: "top-right",
//         autoClose: 3000,
//       });

//     } catch (err) {
//       toast.error(err.message || "Failed to update profile.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ================= SELECT RESUME =================

//   const handleResumeChange = (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     if (file.type !== "application/pdf") {
//       toast.error("Only PDF resume files are allowed.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("Resume size must be less than 5 MB.");
//       e.target.value = "";
//       return;
//     }

//     setResumeFile(file);
//   };

//   // ================= UPLOAD RESUME =================

//   const handleResumeUpload = async () => {
//     if (!resumeFile) {
//       toast.error("Please select a PDF resume first.");
//       return;
//     }

//     try {
//       setUploading(true);

//       const token = getToken();

//       if (!token) {
//         throw new Error("Please login again.");
//       }

//       const formData = new FormData();

//       formData.append("resume", resumeFile);

//       const response = await fetch(RESUME_API, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       const data = await getResponseData(response);

//       setProfile((prev) => ({
//         ...prev,
//         ...data,
//       }));

//       setResumeFile(null);

//       toast.success("Resume uploaded successfully!");

//     } catch (err) {
//       toast.error(err.message || "Resume upload failed.");
//     } finally {
//       setUploading(false);
//     }
//   };

//   // ================= RESUME URL =================

//   // const getResumeUrl = () => {
//   //   if (!profile.resume) return "";

//   //   if (profile.resume.startsWith("http")) {
//   //     return profile.resume;
//   //   }

//   //   return `http://localhost:8080${
//   //     profile.resume.startsWith("/") ? "" : "/"
//   //   }${profile.resume}`;
//   // };

//   // ================= PROFILE FIELD COMPONENT =================

//   const ProfileField = ({
//     icon,
//     label,
//     name,
//     value,
//     type = "text",
//     placeholder = "",
//     inputProps = {},
//   }) => (
//     <Grid item xs={12} sm={6} md={4}>
//       <Box
//         sx={{
//           minHeight: 75,
//           height: "100%",
//           display: "flex",
//           alignItems: "center",
//           gap: 1.5,
//           p: 1.8,
//           borderRadius: 3,
//           border: "1px solid #D5DDE5",
//           background: editing ? "#FFFFFF" : "#F8FAFC",
//           transition: "all 0.2s",
//           "&:hover": {
//             borderColor: "#2563EB",
//             boxShadow: "0 3px 12px rgba(37,99,235,0.08)",
//           },
//         }}
//       >
//         <Box
//           sx={{
//             color: "#64748B",
//             display: "flex",
//             alignItems: "center",
//           }}
//         >
//           {icon}
//         </Box>

//         <Box sx={{ flex: 1, minWidth: 0 }}>
//           <Typography
//             variant="body2"
//             color="#64748B"
//             fontSize={13}
//           >
//             {label}
//           </Typography>

//           {editing ? (
//             <TextField
//               fullWidth
//               size="small"
//               variant="standard"
//               type={type}
//               name={name}
//               value={value ?? ""}
//               onChange={handleChange}
//               placeholder={placeholder}
//               InputProps={{
//                 disableUnderline: false,
//               }}
//               inputProps={inputProps}
//             />
//           ) : (
//             <Typography
//               fontWeight={500}
//               fontSize={14}
//               color="#172033"
//               sx={{
//                 overflowWrap: "anywhere",
//               }}
//             >
//               {value !== "" && value !== null && value !== undefined
//                 ? value
//                 : "Not added"}
//             </Typography>
//           )}
//         </Box>
//       </Box>
//     </Grid>
//   );

//   // ================= LOADING =================

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           minHeight: "60vh",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           gap: 2,
//         }}
//       >
//         <CircularProgress />
//         <Typography color="text.secondary">
//           Loading your profile...
//         </Typography>

//         <ToastContainer />
//       </Box>
//     );
//   }

//   const completion = Math.min(
//     100,
//     Math.max(0, Number(profile.profileCompletion) || 0)
//   );

//   // ================= MAIN UI =================

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         p: { xs: 1.5, sm: 2, md: 3 },
//         background: "#F3F6FA",
//       }}
//     >
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         newestOnTop
//         closeOnClick
//         pauseOnHover
//         theme="colored"
//       />

//       {/* MAIN PROFILE CONTAINER */}

//       <Box
//         sx={{
//           maxWidth: 1450,
//           mx: "auto",
//           p: { xs: 2, sm: 2.5, md: 3.5 },
//           borderRadius: 4,
//           background: "linear-gradient(135deg, #EAF0F7, #DCE5EF)",
//           border: "4px solid #FFFFFF",
//           boxShadow: "0 12px 30px rgba(15,23,42,0.10)",
//         }}
//       >
//         {/* PROFILE HEADER */}

//         <Grid
//           container
//           spacing={3}
//           alignItems="center"
//           mb={3}
//         >
//           <Grid item xs={12} md={7}>
//             <Stack
//               direction="row"
//               alignItems="center"
//               spacing={2}
//             >
//               <Avatar
//                 sx={{
//                   width: { xs: 75, sm: 95 },
//                   height: { xs: 75, sm: 95 },
//                   bgcolor: "#2563EB",
//                   border: "4px solid white",
//                   boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//                 }}
//               >
//                 <Person sx={{ fontSize: 55 }} />
//               </Avatar>

//               <Box sx={{ minWidth: 0 }}>
//                 <Typography
//                   variant="h4"
//                   fontWeight={800}
//                   color="#101828"
//                   sx={{
//                     fontSize: { xs: 21, sm: 28 },
//                     overflowWrap: "anywhere",
//                   }}
//                 >
//                   {profile.name || "Student Name"}
//                 </Typography>

//                 <Stack
//                   direction="row"
//                   spacing={1}
//                   alignItems="center"
//                   mt={0.5}
//                 >
//                   <Email
//                     sx={{ fontSize: 17, color: "#64748B" }}
//                   />

//                   <Typography
//                     variant="body2"
//                     color="#475569"
//                   >
//                     {(() => {
//                       try {
//                         return JSON.parse(
//                           localStorage.getItem("loggedUser") || "{}"
//                         ).email || "Student Account";
//                       } catch {
//                         return "Student Account";
//                       }
//                     })()}
//                   </Typography>
//                 </Stack>

//                 <Typography
//                   variant="body2"
//                   color="#64748B"
//                   mt={0.5}
//                 >
//                   {profile.department || "Department not added"}
//                   {" | Roll: "}
//                   {profile.rollNumber || "Not added"}
//                 </Typography>
//               </Box>
//             </Stack>
//           </Grid>

//           {/* PROFILE COMPLETION CARD */}

//           <Grid item xs={12} md={5}>
//             <Paper
//               elevation={2}
//               sx={{
//                 p: 2.5,
//                 borderRadius: 3,
//                 Width: "90%",
//                 background: "rgba(255,255,255,0.78)",
//                 border: "1px solid #E2E8F0",
//               }}
//             >
//               <Stack
//                 direction="row"
//                 justifyContent="space-between"
//                 alignItems="center"
//                 mb={1}
//                 gap={1}
//               >
//                 <Typography
//                   fontWeight={700}
//                   fontSize={18}
//                 >
//                   Profile Completion: {completion}%
//                 </Typography>


//               </Stack>

//               <LinearProgress
//                 variant="determinate"
//                 value={completion}
//                 sx={{
//                   height: 13,
//                   borderRadius: 5,
//                   bgcolor: "#DCE4ED",
//                   "& .MuiLinearProgress-bar": {
//                     borderRadius: 5,
//                     background:
//                       "linear-gradient(90deg,#2563EB,#10B981)",
//                   },
//                 }}
//               />

//               <Stack
//                 direction="row"
//                 alignItems="center"
//                 spacing={0.8}
//                 mt={1.5}
//               >
//                 <CheckCircle
//                   sx={{ fontSize: 18, color: "#10B981" }}
//                 />

//                 <Typography
//                   variant="body2"
//                   color="#475569"
//                 >
//                   {completion >= 80
//                     ? "Profile is almost complete"
//                     : "Complete your profile for better opportunities"}
//                 </Typography>
//               </Stack>
//             </Paper>
//           </Grid>
//         </Grid>

//         {/* PERSONAL INFORMATION */}

//         <Typography
//           variant="h5"
//           fontWeight={800}
//           color="#101828"
//           mb={1.5}
//           sx={{ fontSize: { xs: 20, sm: 24 } }}
//         >
//           Personal Information
//         </Typography>

//         <Paper
//           elevation={3}
//           sx={{
//             p: { xs: 2, sm: 3 },
//             borderRadius: 4,
//             background: "#FFFFFF",
//             mb: 3,
//           }}
//         >
//           {/* SECTION HEADER */}

//           <Stack
//             direction={{ xs: "column", sm: "row" }}
//             justifyContent="space-between"
//             alignItems={{ xs: "stretch", sm: "center" }}
//             spacing={2}
//             mb={3}
//           >
//             <Typography
//               variant="h5"
//               fontWeight={800}
//               color="#101828"
//             >
//               Edit Details
//             </Typography>

//             {!editing && (
//               <Button
//                 variant="outlined"
//                 startIcon={<Edit />}
//                 onClick={handleEdit}
//                 sx={{
//                   borderRadius: 2.5,
//                   textTransform: "none",
//                   fontWeight: 700,
//                   borderColor: "#94A3B8",
//                   color: "#2563EB",
//                 }}
//               >
//                 Edit Details
//               </Button>
//             )}
//           </Stack>

//           <Divider sx={{ mb: 3 }} />

//           <Box
//             component="form"
//             onSubmit={handleSubmit}
//           >
//             <Grid container spacing={2}>
//               {/* PERSONAL DETAILS */}

//               <ProfileField
//                 icon={<Person fontSize="large" />}
//                 label="Full Name"
//                 name="name"
//                 value={profile.name}
//               />

//               <ProfileField
//                 icon={<Badge fontSize="large" />}
//                 label="Roll Number"
//                 name="rollNumber"
//                 value={profile.rollNumber}
//                 inputProps={{
//                   maxLength: 11,
//                   inputMode: "numeric",
//                   pattern: "[0-9]{11}",
//                 }}
//               />

//               <ProfileField
//                 icon={<Phone fontSize="large" />}
//                 label="Phone Number"
//                 name="phone"
//                 value={profile.phone}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="Degree"
//                 name="degree"
//                 value={profile.degree}
//               />

//               <ProfileField
//                 icon={<Business fontSize="large" />}
//                 label="Department"
//                 name="department"
//                 value={profile.department}
//               />

//               {/* ACADEMIC DETAILS */}

//               <ProfileField
//                 icon={<CalendarMonth fontSize="large" />}
//                 label="Passing Year"
//                 name="passingYear"
//                 value={profile.passingYear}
//                 type="number"
//               />

//               <ProfileField
//                 icon={<Percent fontSize="large" />}
//                 label="Current CGPA"
//                 name="cgpa"
//                 value={profile.cgpa}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 10,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<Percent fontSize="large" />}
//                 label="Overall Percentage"
//                 name="percentage"
//                 value={profile.percentage}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="10th Percentage"
//                 name="tenthPercentage"
//                 value={profile.tenthPercentage}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="12th Percentage"
//                 name="twelfthPercentage"
//                 value={profile.twelfthPercentage}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<AssignmentInd fontSize="large" />}
//                 label="Backlogs"
//                 name="backlogs"
//                 value={profile.backlogs}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   step: 1,
//                 }}
//               />
//             </Grid>

//             {/* UPDATE / CANCEL BUTTONS */}

//             {editing && (
//               <Stack
//                 direction={{ xs: "column", sm: "row" }}
//                 justifyContent="flex-end"
//                 spacing={2}
//                 mt={3}
//               >
//                 <Button
//                   type="submit"
//                   variant="contained"
//                   disabled={saving}
//                   startIcon={
//                     saving ? (
//                       <CircularProgress
//                         size={18}
//                         color="inherit"
//                       />
//                     ) : (
//                       <Save />
//                     )
//                   }
//                   sx={{
//                     px: 3,
//                     py: 1.2,
//                     borderRadius: 2.5,
//                     textTransform: "none",
//                     fontWeight: 700,
//                     bgcolor: "#2563EB",
//                     "&:hover": {
//                       bgcolor: "#1D4ED8",
//                     },
//                   }}
//                 >
//                   {saving ? "Updating..." : "Update Details"}
//                 </Button>

//                 <Button
//                   variant="text"
//                   startIcon={<Close />}
//                   onClick={handleCancel}
//                   disabled={saving}
//                   sx={{
//                     color: "#64748B",
//                     fontWeight: 700,
//                     textTransform: "none",
//                   }}
//                 >
//                   Cancel
//                 </Button>
//               </Stack>
//             )}
//           </Box>
//         </Paper>


//         {/* RESUME MANAGEMENT */}

//         <Paper
//           elevation={3}
//           sx={{
//             p: { xs: 2, sm: 3 },
//             borderRadius: 4,
//           }}
//         >
//           <Stack
//             direction="row"
//             alignItems="center"
//             spacing={1}
//             mb={2}
//           >
//             <UploadFile color="primary" />

//             <Typography
//               variant="h5"
//               fontWeight={800}
//             >
//               Resume Management
//             </Typography>
//           </Stack>

//           <Divider sx={{ mb: 3 }} />

//           <Box
//             sx={{
//               p: 2,
//               border: "1px dashed #94A3B8",
//               borderRadius: 3,
//               bgcolor: "#F8FAFC",
//             }}
//           >
//             <Stack
//               direction={{ xs: "column", sm: "row" }}
//               alignItems={{ xs: "stretch", sm: "center" }}
//               spacing={2}
//             >
//               <Description
//                 sx={{
//                   fontSize: 38,
//                   color: "#64748B",
//                 }}
//               />

//               <Box flex={1}>
//                 <Typography fontWeight={700}>
//                   {resumeFile
//                     ? resumeFile.name
//                     : profile.resume
//                     ? "Resume uploaded successfully"
//                     : "No resume uploaded"}
//                 </Typography>

//                 <Typography
//                   variant="body2"
//                   color="text.secondary"
//                 >
//                   PDF format only • Maximum size 5 MB
//                 </Typography>
//               </Box>

//               {profile.resume && (
//                 <Chip
//                   icon={<CheckCircle />}
//                   label="Uploaded"
//                   color="success"
//                   variant="outlined"
//                 />
//               )}
//             </Stack>
//           </Box>

//           <Stack
//             direction={{ xs: "column", sm: "row" }}
//             spacing={2}
//             mt={3}
//           >
//             <Button
//               component="label"
//               variant="outlined"
//               startIcon={<UploadFile />}
//               sx={{
//                 borderRadius: 2.5,
//                 textTransform: "none",
//                 fontWeight: 700,
//               }}
//             >
//               Choose PDF Resume

//               <input
//                 type="file"
//                 hidden
//                 accept="application/pdf,.pdf"
//                 onChange={handleResumeChange}
//               />
//             </Button>

//             <Button
//               variant="contained"
//               startIcon={
//                 uploading ? (
//                   <CircularProgress
//                     size={18}
//                     color="inherit"
//                   />
//                 ) : (
//                   <UploadFile />
//                 )
//               }
//               onClick={handleResumeUpload}
//               disabled={!resumeFile || uploading}
//               sx={{
//                 borderRadius: 2.5,
//                 textTransform: "none",
//                 fontWeight: 700,
//               }}
//             >
//               {uploading ? "Uploading..." : "Upload Resume"}
//             </Button>

//             {/* {profile.resume && (
//               <Button
//                 component="a"
//                 href={getResumeUrl()}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 variant="outlined"
//                 startIcon={<Download />}
//                 sx={{
//                   borderRadius: 2.5,
//                   textTransform: "none",
//                   fontWeight: 700,
//                 }}
//               >
//                 View / Download Resume
//               </Button>
//             )} */}
//           </Stack>
//         </Paper>
//       </Box>
//     </Box>
//   );
// };

// export default Profile;

// import React, { useCallback, useEffect, useState } from "react";

// import {
//   Box,
//   Paper,
//   Card,
//   CardContent,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   Stack,
//   Avatar,
//   LinearProgress,
//   CircularProgress,
//   Divider,
// } from "@mui/material";

// import {
//   Person,
//   School,
//   Save,
//   AssignmentInd,
//   Edit,
//   Email,
//   Phone,
//   Badge,
//   CalendarMonth,
//   Percent,
//   Business,
//   Close,
// } from "@mui/icons-material";

// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// // import API from "../../api/api.js";
// import API, { openResume } from "../../api/api.js";
// // import ResumeManagement from "./ResumeManagement.jsx";

// // ================= EMPTY PROFILE =================

// const initialProfile = {
//   name: "",
//   rollNumber: "",
//   phone: "",
//   department: "",
//   degree: "",
//   passingYear: "",
//   cgpa: "",
//   percentage: "",
//   tenthPercentage: "",
//   twelfthPercentage: "",
//   backlogs: 0,
//   placementStatus: "Unplaced",
//   placedCompany: "",
//   placedPackage: "",
//   resume: "",
//   profileCompletion: 0,
// };

// // ================= RESPONSE HELPER =================

// const getProfileData = (data) => {
//   return data?.profile || data?.student || data;
// };

// // ================= PROFILE COMPONENT =================

// const Profile = () => {
//   const [profile, setProfile] = useState(initialProfile);
//   const [originalProfile, setOriginalProfile] = useState(initialProfile);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [editing, setEditing] = useState(false);

//   // ================= GET PROFILE =================

//   const fetchProfile = useCallback(async () => {
//     try {
//       setLoading(true);

//       const response = await API.get("/students/me");

//       const data = getProfileData(response.data);

//       const updatedProfile = {
//         ...initialProfile,
//         ...data,
//         passingYear: data.passingYear ?? "",
//         cgpa: data.cgpa ?? "",
//         percentage: data.percentage ?? "",
//         tenthPercentage: data.tenthPercentage ?? "",
//         twelfthPercentage: data.twelfthPercentage ?? "",
//         backlogs: data.backlogs ?? 0,
//         placedPackage: data.placedPackage ?? "",
//       };

//       setProfile(updatedProfile);
//       setOriginalProfile(updatedProfile);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//         "Unable to load student profile."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   // ================= HANDLE INPUT =================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ================= EDIT PROFILE =================

//   const handleEdit = () => {
//     setOriginalProfile({ ...profile });
//     setEditing(true);
//   };

//   // ================= CANCEL EDIT =================

//   const handleCancel = () => {
//     setProfile({ ...originalProfile });
//     setEditing(false);
//   };

//   // ================= UPDATE PROFILE =================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);

//       const payload = {
//         name: profile.name.trim(),
//         rollNumber: profile.rollNumber,
//         phone: profile.phone,
//         department: profile.department,
//         degree: profile.degree,
//         passingYear: profile.passingYear,
//         cgpa: profile.cgpa,
//         percentage: profile.percentage,
//         tenthPercentage: profile.tenthPercentage,
//         twelfthPercentage: profile.twelfthPercentage,
//         backlogs: profile.backlogs,
//       };

//       const response = await API.put(
//         "/students/me",
//         payload
//       );

//       const data = getProfileData(response.data);

//       const updatedProfile = {
//         ...profile,
//         ...data,
//       };

//       setProfile(updatedProfile);
//       setOriginalProfile(updatedProfile);
//       setEditing(false);

//       toast.success("Profile updated successfully!");
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//         "Failed to update profile."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ================= RESUME UPLOADED =================

//   // const handleResumeUploaded = (data) => {
//   //   const updatedData = getProfileData(data);

//   //   setProfile((prev) => ({
//   //     ...prev,
//   //     ...updatedData,
//   //   }));

//   //   setOriginalProfile((prev) => ({
//   //     ...prev,
//   //     ...updatedData,
//   //   }));
//   // };

//   // ================= EMAIL =================

//   const getEmail = () => {
//     try {
//       const user = JSON.parse(
//         localStorage.getItem("loggedUser") || "{}"
//       );

//       return user.email || "Student Account";
//     } catch {
//       return "Student Account";
//     }
//   };

//   // ================= PROFILE FIELD =================

//   const ProfileField = ({
//     icon,
//     label,
//     name,
//     value,
//     type = "text",
//     inputProps = {},
//   }) => (
//     <Grid item xs={12} sm={6} md={4}>
//       <Box
//         sx={{
//           minHeight: 75,
//           height: "100%",
//           display: "flex",
//           alignItems: "center",
//           gap: 1.5,
//           p: 1.8,
//           borderRadius: 3,
//           border: "1px solid #D5DDE5",
//           background: editing ? "#FFFFFF" : "#F8FAFC",
//           transition: "all 0.2s",
//           "&:hover": {
//             borderColor: "#2563EB",
//             boxShadow: "0 3px 12px rgba(37,99,235,0.08)",
//           },
//         }}
//       >
//         <Box
//           sx={{
//             color: "#64748B",
//             display: "flex",
//             alignItems: "center",
//           }}
//         >
//           {icon}
//         </Box>

//         <Box sx={{ flex: 1, minWidth: 0 }}>
//           <Typography
//             variant="body2"
//             color="#64748B"
//             fontSize={13}
//           >
//             {label}
//           </Typography>

//           {editing ? (
//             <TextField
//               fullWidth
//               size="small"
//               variant="standard"
//               type={type}
//               name={name}
//               value={value ?? ""}
//               onChange={handleChange}
//               inputProps={inputProps}
//             />
//           ) : (
//             <Typography
//               fontWeight={500}
//               fontSize={14}
//               color="#172033"
//               sx={{ overflowWrap: "anywhere" }}
//             >
//               {value !== "" &&
//               value !== null &&
//               value !== undefined
//                 ? value
//                 : "Not added"}
//             </Typography>
//           )}
//         </Box>
//       </Box>
//     </Grid>
//   );

//   // ================= LOADING =================

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           minHeight: "60vh",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           gap: 2,
//         }}
//       >
//         <CircularProgress />
//         <Typography color="text.secondary">
//           Loading your profile...
//         </Typography>
//         <ToastContainer position="top-right" />
//       </Box>
//     );
//   }

//   const completion = Math.min(
//     100,
//     Math.max(0, Number(profile.profileCompletion) || 0)
//   );

//   // ================= MAIN UI =================

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         p: { xs: 1.5, sm: 2, md: 3 },
//         background: "#F3F6FA",
//       }}
//     >
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         newestOnTop
//         closeOnClick
//         pauseOnHover
//         theme="colored"
//       />

//       <Box
//         sx={{
//           maxWidth: 1450,
//           mx: "auto",
//           p: { xs: 2, sm: 2.5, md: 3.5 },
//           borderRadius: 4,
//           background: "linear-gradient(135deg, #EAF0F7, #DCE5EF)",
//           border: "4px solid #FFFFFF",
//           boxShadow: "0 12px 30px rgba(15,23,42,0.10)",
//         }}
//       >
//         {/* PROFILE HEADER */}

//         <Grid container spacing={3} alignItems="center" mb={3}>
//           <Grid item xs={12} md={7}>
//             <Stack
//               direction="row"
//               alignItems="center"
//               spacing={2}
//             >
//               <Avatar
//                 sx={{
//                   width: { xs: 75, sm: 95 },
//                   height: { xs: 75, sm: 95 },
//                   bgcolor: "#2563EB",
//                   border: "4px solid white",
//                   boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//                 }}
//               >
//                 <Person sx={{ fontSize: 55 }} />
//               </Avatar>

//               <Box sx={{ minWidth: 0 }}>
//                 <Typography
//                   variant="h4"
//                   fontWeight={800}
//                   color="#101828"
//                   sx={{
//                     fontSize: { xs: 21, sm: 28 },
//                     overflowWrap: "anywhere",
//                   }}
//                 >
//                   {profile.name || "Student Name"}
//                 </Typography>

//                 <Stack
//                   direction="row"
//                   spacing={1}
//                   alignItems="center"
//                   mt={0.5}
//                 >
//                   <Email sx={{ fontSize: 17, color: "#64748B" }} />

//                   <Typography variant="body2" color="#475569">
//                     {getEmail()}
//                   </Typography>
//                 </Stack>

//                 <Typography
//                   variant="body2"
//                   color="#64748B"
//                   mt={0.5}
//                 >
//                   {profile.department || "Department not added"}
//                   {" | Roll: "}
//                   {profile.rollNumber || "Not added"}
//                 </Typography>
//               </Box>
//             </Stack>
//           </Grid>

//           {/* COMPLETION */}

//           <Grid item xs={12} md={5}>
//             <Paper
//               elevation={2}
//               sx={{
//                 p: 2.5,
//                 borderRadius: 3,
//                 width: "100%",
//                 background: "rgba(255,255,255,0.78)",
//                 border: "1px solid #E2E8F0",
//               }}
//             >
//               <Typography fontWeight={700} fontSize={18} mb={1}>
//                 Profile Completion: {completion}%
//               </Typography>

//               <LinearProgress
//                 variant="determinate"
//                 value={completion}
//                 sx={{
//                   height: 13,
//                   borderRadius: 5,
//                   bgcolor: "#DCE4ED",
//                   "& .MuiLinearProgress-bar": {
//                     borderRadius: 5,
//                     background:
//                       "linear-gradient(90deg,#2563EB,#10B981)",
//                   },
//                 }}
//               />

//               <Typography
//                 variant="body2"
//                 color="#475569"
//                 mt={1.5}
//               >
//                 {completion >= 80
//                   ? "Profile is almost complete"
//                   : "Complete your profile for better opportunities"}
//               </Typography>
//             </Paper>
//           </Grid>
//         </Grid>

//         {/* PERSONAL INFORMATION */}

//         <Typography
//           variant="h5"
//           fontWeight={800}
//           color="#101828"
//           mb={1.5}
//           sx={{ fontSize: { xs: 20, sm: 24 } }}
//         >
//           Personal Information
//         </Typography>

//         <Paper
//           elevation={3}
//           sx={{
//             p: { xs: 2, sm: 3 },
//             borderRadius: 4,
//             background: "#FFFFFF",
//             mb: 3,
//           }}
//         >
//           <Stack
//             direction={{ xs: "column", sm: "row" }}
//             justifyContent="space-between"
//             alignItems={{ xs: "stretch", sm: "center" }}
//             spacing={2}
//             mb={3}
//           >
//             <Typography variant="h5" fontWeight={800}>
//               Edit Details
//             </Typography>

//             {!editing && (
//               <Button
//                 variant="outlined"
//                 startIcon={<Edit />}
//                 onClick={handleEdit}
//                 sx={{
//                   borderRadius: 2.5,
//                   textTransform: "none",
//                   fontWeight: 700,
//                   borderColor: "#94A3B8",
//                   color: "#2563EB",
//                 }}
//               >
//                 Edit Details
//               </Button>
//             )}
//           </Stack>

//           <Divider sx={{ mb: 3 }} />

//           <Box component="form" onSubmit={handleSubmit}>
//             <Grid container spacing={2}>
//               <ProfileField
//                 icon={<Person fontSize="large" />}
//                 label="Full Name"
//                 name="name"
//                 value={profile.name}
//               />

//               <ProfileField
//                 icon={<Badge fontSize="large" />}
//                 label="Roll Number"
//                 name="rollNumber"
//                 value={profile.rollNumber}
//                 inputProps={{
//                   maxLength: 11,
//                   inputMode: "numeric",
//                   pattern: "[0-9]{11}",
//                 }}
//               />

//               <ProfileField
//                 icon={<Phone fontSize="large" />}
//                 label="Phone Number"
//                 name="phone"
//                 value={profile.phone}
//                 inputProps={{
//                   maxLength: 10,
//                 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="Degree"
//                 name="degree"
//                 value={profile.degree}
//               />

//               <ProfileField
//                 icon={<Business fontSize="large" />}
//                 label="Department"
//                 name="department"
//                 value={profile.department}
//               />

//               <ProfileField
//                 icon={<CalendarMonth fontSize="large" />}
//                 label="Passing Year"
//                 name="passingYear"
//                 value={profile.passingYear}
//                 type="number"
//               />

//               <ProfileField
//                 icon={<Percent fontSize="large" />}
//                 label="Current CGPA"
//                 name="cgpa"
//                 value={profile.cgpa}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 10,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<Percent fontSize="large" />}
//                 label="Overall Percentage"
//                 name="percentage"
//                 value={profile.percentage}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="10th Percentage"
//                 name="tenthPercentage"
//                 value={profile.tenthPercentage}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="12th Percentage"
//                 name="twelfthPercentage"
//                 value={profile.twelfthPercentage}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   max: 100,
//                   step: 0.01,
//                 }}
//               />

//               <ProfileField
//                 icon={<AssignmentInd fontSize="large" />}
//                 label="Backlogs"
//                 name="backlogs"
//                 value={profile.backlogs}
//                 type="number"
//                 inputProps={{
//                   min: 0,
//                   step: 1,
//                 }}
//               />
//             </Grid>

//             {/* UPDATE AND CANCEL */}

//             {editing && (
//               <Stack
//                 direction={{ xs: "column", sm: "row" }}
//                 justifyContent="flex-end"
//                 spacing={2}
//                 mt={3}
//               >
//                 <Button
//                   type="submit"
//                   variant="contained"
//                   disabled={saving}
//                   startIcon={
//                     saving ? (
//                       <CircularProgress size={18} color="inherit" />
//                     ) : (
//                       <Save />
//                     )
//                   }
//                   sx={{
//                     px: 3,
//                     py: 1.2,
//                     borderRadius: 2.5,
//                     textTransform: "none",
//                     fontWeight: 700,
//                     bgcolor: "#2563EB",
//                   }}
//                 >
//                   {saving ? "Updating..." : "Update Details"}
//                 </Button>

//                 <Button
//                   variant="text"
//                   startIcon={<Close />}
//                   onClick={handleCancel}
//                   disabled={saving}
//                   sx={{
//                     color: "#64748B",
//                     fontWeight: 700,
//                     textTransform: "none",
//                   }}
//                 >
//                   Cancel
//                 </Button>
//               </Stack>
//             )}
//           </Box>
//         </Paper>

//         {/* RESUME COMPONENT */}
//         {/* RESUME MANAGEMENT */}

// <Card
//   elevation={3}
//   sx={{
//     mt: 3,
//     borderRadius: 4,
//     backgroundColor: "#FFFFFF",
//   }}
// >
//   <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
//     <Typography
//       variant="h5"
//       fontWeight={800}
//       color="#101828"
//       mb={1}
//     >
//       Resume Management
//     </Typography>

//     <Typography color="text.secondary" mb={3}>
//       Upload, view and download your resume in PDF format.
//       Maximum file size: 2 MB.
//     </Typography>

//     {profile.resume &&
//     (typeof profile.resume === "string"
//       ? profile.resume
//       : profile.resume?.url) ? (
//       <Stack
//         direction={{ xs: "column", sm: "row" }}
//         spacing={2}
//         mb={3}
//       >
//         <Button
//           variant="outlined"
//           onClick={() =>
//             openResume("me").catch((err) =>
//               toast.error(err.message || "Unable to view resume.")
//             )
//           }
//         >
//           View Resume
//         </Button>

//         <Button
//           variant="contained"
//           onClick={() =>
//             openResume("me", {
//               download: true,
//               fileName: `${profile.name || "resume"}_${profile.rollNumber || ""}.pdf`,
//             }).catch((err) =>
//               toast.error(err.message || "Unable to download resume.")
//             )
//           }
//         >
//           Download Resume
//         </Button>
//       </Stack>
//     ) : (
//       <Typography color="text.secondary" mb={2}>
//         No resume uploaded yet.
//       </Typography>
//     )}

   

// <Button
//   variant="contained"
//   component="label"
//   disabled={saving}
//   sx={{
//     borderRadius: 2,
//     textTransform: "none",
//     fontWeight: 700,
//   }}
// >
//   Upload Resume

//   <input
//     hidden
//     type="file"
//     accept=".pdf,application/pdf"
//     onChange={async (e) => {
//       const file = e.target.files?.[0];

//       if (!file) return;

//       if (
//         file.type !== "application/pdf" ||
//         !file.name.toLowerCase().endsWith(".pdf")
//       ) {
//         toast.error("Please select a valid PDF file.");
//         e.target.value = "";
//         return;
//       }

//       if (file.size > 2 * 1024 * 1024) {
//         toast.error("Resume size must not exceed 2 MB.");
//         e.target.value = "";
//         return;
//       }

//       try {
//         setSaving(true);

//         const formData = new FormData();
//         formData.append("resume", file);

//         // IMPORTANT: POST, not PUT
//         const response = await API.post(
//           "/students/me/resume",
//           formData
//         );

//         const uploadedResume = response.data?.resume;
        

//         if (!uploadedResume) {
//           throw new Error("Resume URL was not returned by server.");
//         }

//         setProfile((prev) => ({
//           ...prev,
//           resume: uploadedResume,
//         }));

//         setOriginalProfile((prev) => ({
//           ...prev,
//           resume: uploadedResume,
//         }));

//         toast.success("Resume uploaded successfully!");

//       } catch (error) {
//         console.error("Resume upload error:", error);

//         toast.error(
//           error.response?.data?.message ||
//           error.message ||
//           "Resume upload failed."
//         );
//       } finally {
//         setSaving(false);
//         e.target.value = "";
//       }
//     }}
//   />
// </Button>

//   </CardContent>
// </Card>

       
//       </Box>
//     </Box>
//   );
// };

// export default Profile;
// import React, { useCallback, useEffect, useState } from "react";

// import {
//   Box,
//   Paper,
//   Card,
//   CardContent,
//   Typography,
//   TextField,
//   Button,
//   Grid,
//   Stack,
//   Avatar,
//   LinearProgress,
//   CircularProgress,
//   Divider,
// } from "@mui/material";

// import {
//   Person,
//   School,
//   Save,
//   AssignmentInd,
//   Edit,
//   Email,
//   Phone,
//   Badge,
//   CalendarMonth,
//   Percent,
//   Business,
//   Close,
// } from "@mui/icons-material";

// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// import API, { openResume } from "../../api/api.js";

// // ================= EMPTY PROFILE =================

// const initialProfile = {
//   name: "",
//   rollNumber: "",
//   phone: "",
//   department: "",
//   degree: "",
//   passingYear: "",
//   cgpa: "",
//   percentage: "",
//   tenthPercentage: "",
//   twelfthPercentage: "",
//   backlogs: 0,
//   placementStatus: "Unplaced",
//   placedCompany: "",
//   placedPackage: "",
//   resume: "",
//   profileCompletion: 0,
// };

// // ================= RESPONSE HELPER =================

// const getProfileData = (data) => {
//   return data?.profile || data?.student || data;
// };

// // ================= PROFILE FIELD =================
// // Defined OUTSIDE Profile so it is not re-created on every render
// // (this fixes the input losing focus after each keystroke).

// const ProfileField = ({
//   icon,
//   label,
//   name,
//   value,
//   type = "text",
//   inputProps = {},
//   editing,
//   onChange,
// }) => (
//   <Grid item xs={12} sm={6} md={4}>
//     <Box
//       sx={{
//         minHeight: 75,
//         height: "100%",
//         display: "flex",
//         alignItems: "center",
//         gap: 1.5,
//         p: 1.8,
//         borderRadius: 3,
//         border: "1px solid #D5DDE5",
//         background: editing ? "#FFFFFF" : "#F8FAFC",
//         transition: "all 0.2s",
//         "&:hover": {
//           borderColor: "#2563EB",
//           boxShadow: "0 3px 12px rgba(37,99,235,0.08)",
//         },
//       }}
//     >
//       <Box sx={{ color: "#64748B", display: "flex", alignItems: "center" }}>
//         {icon}
//       </Box>

//       <Box sx={{ flex: 1, minWidth: 0 }}>
//         <Typography variant="body2" color="#64748B" fontSize={13}>
//           {label}
//         </Typography>

//         {editing ? (
//           <TextField
//             fullWidth
//             size="small"
//             variant="standard"
//             type={type}
//             name={name}
//             value={value ?? ""}
//             onChange={onChange}
//             inputProps={inputProps}
//           />
//         ) : (
//           <Typography
//             fontWeight={500}
//             fontSize={14}
//             color="#172033"
//             sx={{ overflowWrap: "anywhere" }}
//           >
//             {value !== "" && value !== null && value !== undefined
//               ? value
//               : "Not added"}
//           </Typography>
//         )}
//       </Box>
//     </Box>
//   </Grid>
// );

// // ================= PROFILE COMPONENT =================

// const Profile = () => {
//   const [profile, setProfile] = useState(initialProfile);
//   const [originalProfile, setOriginalProfile] = useState(initialProfile);

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [editing, setEditing] = useState(false);

//   // ================= GET PROFILE =================

//   const fetchProfile = useCallback(async () => {
//     try {
//       setLoading(true);

//       const response = await API.get("/students/me");
//       const data = getProfileData(response.data);

//       const updatedProfile = {
//         ...initialProfile,
//         ...data,
//         passingYear: data.passingYear ?? "",
//         cgpa: data.cgpa ?? "",
//         percentage: data.percentage ?? "",
//         tenthPercentage: data.tenthPercentage ?? "",
//         twelfthPercentage: data.twelfthPercentage ?? "",
//         backlogs: data.backlogs ?? 0,
//         placedPackage: data.placedPackage ?? "",
//       };

//       setProfile(updatedProfile);
//       setOriginalProfile(updatedProfile);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Unable to load student profile."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchProfile();
//   }, [fetchProfile]);

//   // ================= HANDLE INPUT =================

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // ================= EDIT / CANCEL =================

//   const handleEdit = () => {
//     setOriginalProfile({ ...profile });
//     setEditing(true);
//   };

//   const handleCancel = () => {
//     setProfile({ ...originalProfile });
//     setEditing(false);
//   };

//   // ================= UPDATE PROFILE =================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);

//       const payload = {
//         name: profile.name.trim(),
//         rollNumber: profile.rollNumber,
//         phone: profile.phone,
//         department: profile.department,
//         degree: profile.degree,
//         passingYear: profile.passingYear,
//         cgpa: profile.cgpa,
//         percentage: profile.percentage,
//         tenthPercentage: profile.tenthPercentage,
//         twelfthPercentage: profile.twelfthPercentage,
//         backlogs: profile.backlogs,
//       };

//       const response = await API.put("/students/me", payload);
//       const data = getProfileData(response.data);

//       const updatedProfile = {
//         ...profile,
//         ...data,
//       };

//       setProfile(updatedProfile);
//       setOriginalProfile(updatedProfile);
//       setEditing(false);

//       toast.success("Profile updated successfully!");
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message || "Failed to update profile."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ================= RESUME UPLOAD =================

//   const handleResumeUpload = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     // Accept if MIME type OR extension says PDF.
//     // file.type can be empty/different on some browsers and Windows systems.
//     const isPdf =
//       file.type === "application/pdf" ||
//       file.name.toLowerCase().endsWith(".pdf");

//     if (!isPdf) {
//       toast.error("Please select a valid PDF file.");
//       e.target.value = "";
//       return;
//     }

//     if (file.size > 2 * 1024 * 1024) {
//       toast.error("Resume size must not exceed 2 MB.");
//       e.target.value = "";
//       return;
//     }

//     try {
//       setUploading(true);

//       const formData = new FormData();
//       formData.append("resume", file); // must match upload.single("resume")

//       // POST (not PUT). Do NOT set Content-Type manually: the browser adds
//       // the multipart boundary itself. See api.js interceptor note below.
      
//       const response = await API.post("/students/me/resume", formData, {
//   headers: { "Content-Type": "multipart/form-data" },
// });

//       const uploadedResume = response.data?.resume;

//       if (!uploadedResume) {
//         throw new Error("Resume was not returned by server.");
//       }

//       const newCompletion = response.data?.profileCompletion;

//       setProfile((prev) => ({
//         ...prev,
//         resume: uploadedResume,
//         profileCompletion: newCompletion ?? prev.profileCompletion,
//       }));

//       setOriginalProfile((prev) => ({
//         ...prev,
//         resume: uploadedResume,
//         profileCompletion: newCompletion ?? prev.profileCompletion,
//       }));

//       toast.success("Resume uploaded successfully!");
//     } catch (error) {
//       console.error("Resume upload error:", error);

//       toast.error(
//         error.response?.data?.message ||
//           error.message ||
//           "Resume upload failed."
//       );
//     } finally {
//       setUploading(false);
//       e.target.value = "";
//     }
//   };

//   // ================= EMAIL =================

//   const getEmail = () => {
//     try {
//       const user = JSON.parse(localStorage.getItem("loggedUser") || "{}");
//       return user.email || "Student Account";
//     } catch {
//       return "Student Account";
//     }
//   };

//   // ================= LOADING =================

//   if (loading) {
//     return (
//       <Box
//         sx={{
//           minHeight: "60vh",
//           display: "flex",
//           flexDirection: "column",
//           alignItems: "center",
//           justifyContent: "center",
//           gap: 2,
//         }}
//       >
//         <CircularProgress />
//         <Typography color="text.secondary">Loading your profile...</Typography>
//         <ToastContainer position="top-right" />
//       </Box>
//     );
//   }

//   const completion = Math.min(
//     100,
//     Math.max(0, Number(profile.profileCompletion) || 0)
//   );

//   const hasResume = Boolean(
//     profile.resume &&
//       (typeof profile.resume === "string"
//         ? profile.resume
//         : profile.resume?.url)
//   );

//   // ================= MAIN UI =================

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         p: { xs: 1.5, sm: 2, md: 3 },
//         background: "#F3F6FA",
//       }}
//     >
//       <ToastContainer
//         position="top-right"
//         autoClose={3000}
//         newestOnTop
//         closeOnClick
//         pauseOnHover
//         theme="colored"
//       />

//       <Box
//         sx={{
//           maxWidth: 1450,
//           mx: "auto",
//           p: { xs: 2, sm: 2.5, md: 3.5 },
//           borderRadius: 4,
//           background: "linear-gradient(135deg, #EAF0F7, #DCE5EF)",
//           border: "4px solid #FFFFFF",
//           boxShadow: "0 12px 30px rgba(15,23,42,0.10)",
//         }}
//       >
//         {/* PROFILE HEADER */}

//         <Grid container spacing={3} alignItems="center" mb={3}>
//           <Grid item xs={12} md={7}>
//             <Stack direction="row" alignItems="center" spacing={2}>
//               <Avatar
//                 sx={{
//                   width: { xs: 75, sm: 95 },
//                   height: { xs: 75, sm: 95 },
//                   bgcolor: "#2563EB",
//                   border: "4px solid white",
//                   boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
//                 }}
//               >
//                 <Person sx={{ fontSize: 55 }} />
//               </Avatar>

//               <Box sx={{ minWidth: 0 }}>
//                 <Typography
//                   variant="h4"
//                   fontWeight={800}
//                   color="#101828"
//                   sx={{
//                     fontSize: { xs: 21, sm: 28 },
//                     overflowWrap: "anywhere",
//                   }}
//                 >
//                   {profile.name || "Student Name"}
//                 </Typography>

//                 <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
//                   <Email sx={{ fontSize: 17, color: "#64748B" }} />
//                   <Typography variant="body2" color="#475569">
//                     {getEmail()}
//                   </Typography>
//                 </Stack>

//                 <Typography variant="body2" color="#64748B" mt={0.5}>
//                   {profile.department || "Department not added"}
//                   {" | Roll: "}
//                   {profile.rollNumber || "Not added"}
//                 </Typography>
//               </Box>
//             </Stack>
//           </Grid>

//           {/* COMPLETION */}

//           <Grid item xs={12} md={5}>
//             <Paper
//               elevation={2}
//               sx={{
//                 p: 2.5,
//                 borderRadius: 3,
//                 width: "100%",
//                 background: "rgba(255,255,255,0.78)",
//                 border: "1px solid #E2E8F0",
//               }}
//             >
//               <Typography fontWeight={700} fontSize={18} mb={1}>
//                 Profile Completion: {completion}%
//               </Typography>

//               <LinearProgress
//                 variant="determinate"
//                 value={completion}
//                 sx={{
//                   height: 13,
//                   borderRadius: 5,
//                   bgcolor: "#DCE4ED",
//                   "& .MuiLinearProgress-bar": {
//                     borderRadius: 5,
//                     background: "linear-gradient(90deg,#2563EB,#10B981)",
//                   },
//                 }}
//               />

//               <Typography variant="body2" color="#475569" mt={1.5}>
//                 {completion >= 80
//                   ? "Profile is almost complete"
//                   : "Complete your profile for better opportunities"}
//               </Typography>
//             </Paper>
//           </Grid>
//         </Grid>

//         {/* PERSONAL INFORMATION */}

//         <Typography
//           variant="h5"
//           fontWeight={800}
//           color="#101828"
//           mb={1.5}
//           sx={{ fontSize: { xs: 20, sm: 24 } }}
//         >
//           Personal Information
//         </Typography>

//         <Paper
//           elevation={3}
//           sx={{
//             p: { xs: 2, sm: 3 },
//             borderRadius: 4,
//             background: "#FFFFFF",
//             mb: 3,
//           }}
//         >
//           <Stack
//             direction={{ xs: "column", sm: "row" }}
//             justifyContent="space-between"
//             alignItems={{ xs: "stretch", sm: "center" }}
//             spacing={2}
//             mb={3}
//           >
//             <Typography variant="h5" fontWeight={800}>
//               Edit Details
//             </Typography>

//             {!editing && (
//               <Button
//                 variant="outlined"
//                 startIcon={<Edit />}
//                 onClick={handleEdit}
//                 sx={{
//                   borderRadius: 2.5,
//                   textTransform: "none",
//                   fontWeight: 700,
//                   borderColor: "#94A3B8",
//                   color: "#2563EB",
//                 }}
//               >
//                 Edit Details
//               </Button>
//             )}
//           </Stack>

//           <Divider sx={{ mb: 3 }} />

//           <Box component="form" onSubmit={handleSubmit}>
//             <Grid container spacing={2}>
//               <ProfileField
//                 icon={<Person fontSize="large" />}
//                 label="Full Name"
//                 name="name"
//                 value={profile.name}
//                 editing={editing}
//                 onChange={handleChange}
//               />

//               <ProfileField
//                 icon={<Badge fontSize="large" />}
//                 label="Roll Number"
//                 name="rollNumber"
//                 value={profile.rollNumber}
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{
//                   maxLength: 11,
//                   inputMode: "numeric",
//                   pattern: "[0-9]{11}",
//                 }}
//               />

//               <ProfileField
//                 icon={<Phone fontSize="large" />}
//                 label="Phone Number"
//                 name="phone"
//                 value={profile.phone}
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{ maxLength: 10 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="Degree"
//                 name="degree"
//                 value={profile.degree}
//                 editing={editing}
//                 onChange={handleChange}
//               />

//               <ProfileField
//                 icon={<Business fontSize="large" />}
//                 label="Department"
//                 name="department"
//                 value={profile.department}
//                 editing={editing}
//                 onChange={handleChange}
//               />

//               <ProfileField
//                 icon={<CalendarMonth fontSize="large" />}
//                 label="Passing Year"
//                 name="passingYear"
//                 value={profile.passingYear}
//                 type="number"
//                 editing={editing}
//                 onChange={handleChange}
//               />

//               <ProfileField
//                 icon={<Percent fontSize="large" />}
//                 label="Current CGPA"
//                 name="cgpa"
//                 value={profile.cgpa}
//                 type="number"
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 10, step: 0.01 }}
//               />

//               <ProfileField
//                 icon={<Percent fontSize="large" />}
//                 label="Overall Percentage"
//                 name="percentage"
//                 value={profile.percentage}
//                 type="number"
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 100, step: 0.01 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="10th Percentage"
//                 name="tenthPercentage"
//                 value={profile.tenthPercentage}
//                 type="number"
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 100, step: 0.01 }}
//               />

//               <ProfileField
//                 icon={<School fontSize="large" />}
//                 label="12th Percentage"
//                 name="twelfthPercentage"
//                 value={profile.twelfthPercentage}
//                 type="number"
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, max: 100, step: 0.01 }}
//               />

//               <ProfileField
//                 icon={<AssignmentInd fontSize="large" />}
//                 label="Backlogs"
//                 name="backlogs"
//                 value={profile.backlogs}
//                 type="number"
//                 editing={editing}
//                 onChange={handleChange}
//                 inputProps={{ min: 0, step: 1 }}
//               />
//             </Grid>

//             {/* UPDATE AND CANCEL */}

//             {editing && (
//               <Stack
//                 direction={{ xs: "column", sm: "row" }}
//                 justifyContent="flex-end"
//                 spacing={2}
//                 mt={3}
//               >
//                 <Button
//                   type="submit"
//                   variant="contained"
//                   disabled={saving}
//                   startIcon={
//                     saving ? (
//                       <CircularProgress size={18} color="inherit" />
//                     ) : (
//                       <Save />
//                     )
//                   }
//                   sx={{
//                     px: 3,
//                     py: 1.2,
//                     borderRadius: 2.5,
//                     textTransform: "none",
//                     fontWeight: 700,
//                     bgcolor: "#2563EB",
//                   }}
//                 >
//                   {saving ? "Updating..." : "Update Details"}
//                 </Button>

//                 <Button
//                   variant="text"
//                   startIcon={<Close />}
//                   onClick={handleCancel}
//                   disabled={saving}
//                   sx={{
//                     color: "#64748B",
//                     fontWeight: 700,
//                     textTransform: "none",
//                   }}
//                 >
//                   Cancel
//                 </Button>
//               </Stack>
//             )}
//           </Box>
//         </Paper>

//         {/* RESUME MANAGEMENT */}

//         <Card
//           elevation={3}
//           sx={{
//             mt: 3,
//             borderRadius: 4,
//             backgroundColor: "#FFFFFF",
//           }}
//         >
//           <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
//             <Typography variant="h5" fontWeight={800} color="#101828" mb={1}>
//               Resume Management
//             </Typography>

//             <Typography color="text.secondary" mb={3}>
//               Upload, view and download your resume in PDF format. Maximum file
//               size: 2 MB.
//             </Typography>

//             {hasResume ? (
//               <Stack direction={{ xs: "column", sm: "row" }} spacing={2} mb={3}>
//                 <Button
//                   variant="outlined"
//                   onClick={() =>
//                     openResume("me").catch((err) =>
//                       toast.error(err.message || "Unable to view resume.")
//                     )
//                   }
//                 >
//                   View Resume
//                 </Button>

//                 <Button
//                   variant="contained"
//                   onClick={() =>
//                     openResume("me", {
//                       download: true,
//                       fileName: `${profile.name || "resume"}_${
//                         profile.rollNumber || ""
//                       }.pdf`,
//                     }).catch((err) =>
//                       toast.error(err.message || "Unable to download resume.")
//                     )
//                   }
//                 >
//                   Download Resume
//                 </Button>
//               </Stack>
//             ) : (
//               <Typography color="text.secondary" mb={2}>
//                 No resume uploaded yet.
//               </Typography>
//             )}

//             <Button
//               variant="contained"
//               component="label"
//               disabled={uploading}
//               startIcon={
//                 uploading ? (
//                   <CircularProgress size={18} color="inherit" />
//                 ) : null
//               }
//               sx={{
//                 borderRadius: 2,
//                 textTransform: "none",
//                 fontWeight: 700,
//               }}
//             >
//               {uploading
//                 ? "Uploading..."
//                 : hasResume
//                 ? "Update Resume"
//                 : "Upload Resume"}

//               <input
//                 hidden
//                 type="file"
//                 accept=".pdf,application/pdf"
//                 onChange={handleResumeUpload}
//               />
//             </Button>
//           </CardContent>
//         </Card>
//       </Box>
//     </Box>
//   );
// };

// export default Profile;

import React, { useCallback, useEffect, useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Stack,
  Avatar,
  LinearProgress,
  CircularProgress,
  Divider,
  Card,
  CardContent,
} from "@mui/material";

import {
  Person,
  School,
  Save,
  AssignmentInd,
  Edit,
  Email,
  Phone,
  Badge,
  CalendarMonth,
  Percent,
  Business,
  Close,
  Description,
  CloudUpload,
  Visibility,
  Download,
} from "@mui/icons-material";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import API, { openResume } from "../../api/api.js";

// ================= EMPTY PROFILE =================

const initialProfile = {
  name: "",
  rollNumber: "",
  phone: "",
  department: "",
  degree: "",
  passingYear: "",
  cgpa: "",
  percentage: "",
  tenthPercentage: "",
  twelfthPercentage: "",
  backlogs: 0,
  placementStatus: "Unplaced",
  placedCompany: "",
  placedPackage: "",
  resume: "",
  profileCompletion: 0,
};

// ================= RESPONSE HELPER =================

const getProfileData = (data) => {
  return data?.profile || data?.student || data;
};

// ================= PROFILE FIELD =================

const ProfileField = ({
  icon,
  label,
  name,
  value,
  type = "text",
  inputProps = {},
  editing,
  onChange,
  disabled = false,
}) => (
  <Grid item xs={12} sm={6} md={4}>
    <Box
      sx={{
        minHeight: 96,
        height: "100%",
        display: "flex",
        alignItems: "center",
        gap: 2,
        p: 2,
        borderRadius: 3,
        background: disabled
          ? "#F1F5FC"
          : editing
          ? "#FFFFFF"
          : "#F3F6FD",
        border: "1px solid #E5EAF5",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: "#2563EB",
          boxShadow: "0 4px 12px rgba(37,99,235,0.08)",
        },
      }}
    >
      <Box
        sx={{
          color: "#475B91",
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
          "& svg": { fontSize: 39 },
        }}
      >
        {icon}
      </Box>

      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          fontSize={14}
          color="#475B91"
          mb={0.4}
        >
          {label}
        </Typography>

        {editing ? (
          <TextField
            fullWidth
            size="small"
            variant="standard"
            type={type}
            name={name}
            value={value ?? ""}
            onChange={onChange}
            disabled={disabled}
            inputProps={inputProps}
            sx={{
              "& .MuiInputBase-input": {
                fontWeight: 700,
                color: "#101828",
                fontSize: 15,
              },
            }}
          />
        ) : (
          <Typography
            fontWeight={700}
            fontSize={15}
            color="#101828"
            sx={{ overflowWrap: "anywhere" }}
          >
            {value !== "" && value !== null && value !== undefined
              ? value
              : "Not added"}
          </Typography>
        )}

        {disabled && editing && (
          <Typography fontSize={10} color="text.secondary">
            Automatically managed
          </Typography>
        )}
      </Box>
    </Box>
  </Grid>
);

// ================= PROFILE COMPONENT =================

const Profile = () => {
  const [profile, setProfile] = useState(initialProfile);
  const [originalProfile, setOriginalProfile] = useState(initialProfile);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState(false);

  // ================= GET PROFILE =================

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);

      const response = await API.get("/students/me");
      const data = getProfileData(response.data);

      const updatedProfile = {
        ...initialProfile,
        ...data,
        passingYear: data.passingYear ?? "",
        cgpa: data.cgpa ?? "",
        percentage: data.percentage ?? "",
        tenthPercentage: data.tenthPercentage ?? "",
        twelfthPercentage: data.twelfthPercentage ?? "",
        backlogs: data.backlogs ?? 0,
        placedPackage: data.placedPackage ?? "",
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to load student profile."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // ================= HANDLE INPUT =================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ================= EDIT / CANCEL =================

  const handleEdit = () => {
    setOriginalProfile({ ...profile });
    setEditing(true);
  };

  const handleCancel = () => {
    setProfile({ ...originalProfile });
    setEditing(false);
  };

  // ================= UPDATE PROFILE =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        name: profile.name.trim(),
        rollNumber: profile.rollNumber,
        phone: profile.phone,
        department: profile.department,
        degree: profile.degree,
        // Passing year is not editable.
        cgpa: profile.cgpa,
        percentage: profile.percentage,
        tenthPercentage: profile.tenthPercentage,
        twelfthPercentage: profile.twelfthPercentage,
        backlogs: profile.backlogs,
      };

      const response = await API.put("/students/me", payload);
      const data = getProfileData(response.data);

      const updatedProfile = {
        ...profile,
        ...data,
      };

      setProfile(updatedProfile);
      setOriginalProfile(updatedProfile);
      setEditing(false);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // ================= RESUME UPLOAD =================

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      toast.error("Please select a valid PDF file.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("Resume size must not exceed 2 MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("resume", file);

      const response = await API.post(
        "/students/me/resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      const uploadedResume = response.data?.resume;

      if (!uploadedResume) {
        throw new Error("Resume was not returned by server.");
      }

      const newCompletion = response.data?.profileCompletion;

      setProfile((prev) => ({
        ...prev,
        resume: uploadedResume,
        profileCompletion:
          newCompletion ?? prev.profileCompletion,
      }));

      setOriginalProfile((prev) => ({
        ...prev,
        resume: uploadedResume,
        profileCompletion:
          newCompletion ?? prev.profileCompletion,
      }));

      toast.success("Resume uploaded successfully!");
    } catch (error) {
      console.error("Resume upload error:", error);

      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Resume upload failed."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // ================= EMAIL =================

  const getEmail = () => {
    try {
      const user = JSON.parse(
        localStorage.getItem("loggedUser") || "{}"
      );

      return user.email || "Student Account";
    } catch {
      return "Student Account";
    }
  };

  // ================= LOADING =================

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <CircularProgress />
        <Typography color="text.secondary">
          Loading your profile...
        </Typography>
        <ToastContainer position="top-right" />
      </Box>
    );
  }

  const completion = Math.min(
    100,
    Math.max(0, Number(profile.profileCompletion) || 0)
  );

  const hasResume = Boolean(
    profile.resume &&
      (typeof profile.resume === "string"
        ? profile.resume
        : profile.resume?.url)
  );

  // ================= MAIN UI =================

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: { xs: 1.5, sm: 2, md: 3 },
        background: "#F1F5FD",
      }}
    >
      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="colored"
      />

      <Box sx={{ maxWidth: 1500, mx: "auto" }}>

        {/* BREADCRUMB */}

        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          mb={3}
          sx={{ color: "#475B91" }}
        >
          <Person sx={{ color: "#2563EB", fontSize: 25 }} />

          <Typography fontSize={16}>
            Dashboard
          </Typography>

          <Typography color="#94A3B8">
            ›
          </Typography>

          <Typography
            fontSize={16}
            fontWeight={700}
            color="#14234C"
          >
            Profile
          </Typography>
        </Stack>

        {/* ================= PROFILE HEADER ================= */}

        <Paper
          elevation={2}
          sx={{
            p: { xs: 2, sm: 3, md: 4 },
            mb: 3,
            borderRadius: 4,
            background: "#FFFFFF",
            border: "1px solid #E3EAF7",
            boxShadow: "0 5px 18px rgba(37,99,235,0.08)",
          }}
        >
          <Grid container spacing={3} alignItems="center">

            {/* STUDENT DETAILS */}

            <Grid item xs={12} md={7}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={3}
                alignItems="center"
              >
                <Avatar
                  sx={{
                    width: 145,
                    height: 145,
                    bgcolor: "#2563EB",
                    border: "6px solid #FFFFFF",
                    boxShadow: "0 3px 12px rgba(37,99,235,0.25)",
                  }}
                >
                  <Person sx={{ fontSize: 105 }} />
                </Avatar>

                <Box sx={{ minWidth: 0, textAlign: { xs: "center", sm: "left" } }}>

                  <Typography
                    fontSize={{ xs: 25, sm: 32 }}
                    fontWeight={800}
                    color="#10183B"
                    sx={{ overflowWrap: "anywhere" }}
                  >
                    {profile.name || "Student Name"}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent={{ xs: "center", sm: "flex-start" }}
                    spacing={1}
                    mt={1}
                  >
                    <Email sx={{ color: "#475B91" }} />

                    <Typography color="#475B91">
                      {getEmail()}
                    </Typography>
                  </Stack>

                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent={{ xs: "center", sm: "flex-start" }}
                    spacing={1}
                    mt={1}
                  >
                    <School sx={{ color: "#475B91" }} />

                    <Typography color="#475B91">
                      {profile.degree || "Degree not added"}
                      {"  |  "}
                      Roll: {profile.rollNumber || "Not added"}
                    </Typography>
                  </Stack>

                </Box>
              </Stack>
            </Grid>

            {/* PROFILE COMPLETION */}

            <Grid item xs={12} md={5}>
              <Divider
                orientation="vertical"
                sx={{ display: { xs: "none", md: "block" }, float: "left", height: 155, mr: 4 }}
              />

              <Box sx={{ px: { xs: 0, md: 1 } }}>

                <Typography
                  fontSize={21}
                  fontWeight={600}
                  color="#10183B"
                  mb={0.5}
                >
                  Profile Completion
                </Typography>

                <Typography
                  fontSize={{ xs: 43, sm: 55 }}
                  fontWeight={800}
                  color="#10183B"
                  lineHeight={1.2}
                >
                  {completion}%
                </Typography>

                <LinearProgress
                  variant="determinate"
                  value={completion}
                  sx={{
                    height: 15,
                    borderRadius: 10,
                    bgcolor: "#E5EAF5",
                    "& .MuiLinearProgress-bar": {
                      borderRadius: 10,
                      background:
                        "linear-gradient(90deg,#2563EB,#1D4ED8)",
                    },
                  }}
                />

                <Typography
                  mt={1.5}
                  color="#475B91"
                  fontSize={16}
                >
                  {completion >= 80
                    ? "Almost there! ✨"
                    : "Complete your profile for better opportunities"}
                </Typography>

              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* ================= PERSONAL INFORMATION ================= */}

        <Paper
          elevation={2}
          sx={{
            p: { xs: 2, sm: 3 },
            mb: 3,
            borderRadius: 4,
            background: "#FFFFFF",
            border: "1px solid #E3EAF7",
            boxShadow: "0 5px 18px rgba(37,99,235,0.07)",
          }}
        >
          {/* SECTION HEADER */}

          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "stretch", sm: "center" }}
            spacing={2}
            mb={3}
          >
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Person sx={{ fontSize: 38, color: "#2563EB" }} />

              <Typography
                fontSize={{ xs: 21, sm: 27 }}
                fontWeight={800}
                color="#10183B"
              >
                Personal Information
              </Typography>
            </Stack>

            {!editing ? (
              <Button
                variant="outlined"
                startIcon={<Edit />}
                onClick={handleEdit}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  py: 1.2,
                  border: "1.5px solid #2563EB",
                  color: "#2563EB",
                  fontSize: 15,
                  fontWeight: 700,
                  textTransform: "none",
                  "&:hover": {
                    background: "#EFF6FF",
                    border: "1.5px solid #1D4ED8",
                  },
                }}
              >
                Edit Details
              </Button>
            ) : (
              <Stack direction="row" spacing={1}>
                <Button
                  startIcon={<Close />}
                  onClick={handleCancel}
                  disabled={saving}
                  sx={{
                    color: "#64748B",
                    textTransform: "none",
                  }}
                >
                  Cancel
                </Button>
              </Stack>
            )}
          </Stack>

          <Divider sx={{ mb: 3 }} />

          {/* PROFILE FORM */}

          <Box component="form" onSubmit={handleSubmit}>

            <Grid container spacing={1.5}>

              <ProfileField
                icon={<Person />}
                label="Full Name"
                name="name"
                value={profile.name}
                editing={editing}
                onChange={handleChange}
              />

              <ProfileField
                icon={<Badge />}
                label="Roll Number"
                name="rollNumber"
                value={profile.rollNumber}
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  maxLength: 11,
                  inputMode: "numeric",
                }}
              />

              <ProfileField
                icon={<Phone />}
                label="Phone Number"
                name="phone"
                value={profile.phone}
                editing={editing}
                onChange={handleChange}
                inputProps={{ maxLength: 10 }}
              />

              <ProfileField
                icon={<School />}
                label="Degree"
                name="degree"
                value={profile.degree}
                editing={editing}
                onChange={handleChange}
              />

              <ProfileField
                icon={<Business />}
                label="Department"
                name="department"
                value={profile.department}
                editing={editing}
                onChange={handleChange}
              />

              {/* PASSING YEAR - DISABLED */}

              <ProfileField
                icon={<CalendarMonth />}
                label="Passing Year"
                name="passingYear"
                value={profile.passingYear}
                type="number"
                editing={editing}
                onChange={handleChange}
                disabled={true}
              />

              <ProfileField
                icon={<Percent />}
                label="Current CGPA"
                name="cgpa"
                value={profile.cgpa}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 10,
                  step: 0.01,
                }}
              />

              <ProfileField
                icon={<Percent />}
                label="Overall Percentage"
                name="percentage"
                value={profile.percentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 100,
                  step: 0.01,
                }}
              />

              <ProfileField
                icon={<School />}
                label="10th Percentage"
                name="tenthPercentage"
                value={profile.tenthPercentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 100,
                  step: 0.01,
                }}
              />

              <ProfileField
                icon={<School />}
                label="12th Percentage"
                name="twelfthPercentage"
                value={profile.twelfthPercentage}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  max: 100,
                  step: 0.01,
                }}
              />

              <ProfileField
                icon={<AssignmentInd />}
                label="Backlogs"
                name="backlogs"
                value={profile.backlogs}
                type="number"
                editing={editing}
                onChange={handleChange}
                inputProps={{
                  min: 0,
                  step: 1,
                }}
              />

            </Grid>

            {/* UPDATE BUTTON */}

            {editing && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="flex-end"
                spacing={2}
                mt={3}
              >
                <Button
                  type="submit"
                  variant="contained"
                  disabled={saving}
                  startIcon={
                    saving ? (
                      <CircularProgress size={18} color="inherit" />
                    ) : (
                      <Save />
                    )
                  }
                  sx={{
                    px: 4,
                    py: 1.3,
                    borderRadius: 2.5,
                    textTransform: "none",
                    fontWeight: 700,
                    bgcolor: "#2563EB",
                    "&:hover": {
                      bgcolor: "#1D4ED8",
                    },
                  }}
                >
                  {saving ? "Updating..." : "Update Details"}
                </Button>

                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  disabled={saving}
                  startIcon={<Close />}
                  sx={{
                    borderRadius: 2.5,
                    px: 3,
                    textTransform: "none",
                    color: "#64748B",
                  }}
                >
                  Cancel
                </Button>
              </Stack>
            )}

          </Box>
        </Paper>

        {/* ================= RESUME MANAGEMENT ================= */}

        <Card
          elevation={2}
          sx={{
            borderRadius: 4,
            background: "#FFFFFF",
            border: "1px solid #E3EAF7",
            boxShadow: "0 5px 18px rgba(37,99,235,0.07)",
            
            
          }}
        >
          <CardContent
            sx={{
              p: { xs: 2, sm: 3 },
              "&:last-child": { pb: 3 },
              }}
          >
            <Grid container spacing={3} alignItems="center">

              {/* LEFT SIDE */}

              <Grid item xs={12} md={7}>

                <Stack
                  direction="row"
                  alignItems="center"
                  spacing={1.5}
                  mb={0.5}
                >
                  <Description
                    sx={{
                      fontSize: 43,
                      color: "#2563EB",
                    }}
                  />

                  <Typography
                    fontSize={{ xs: 21, sm: 27 }}
                    fontWeight={800}
                    color="#10183B"
                  >
                    Resume Management
                  </Typography>
                </Stack>

                <Typography
                  color="#475B91"
                  fontSize={15}
                  mb={2}
                  sx={{ ml: { xs: 0, sm: 7 } }}
                >
                  Upload, view and download your resume (PDF format).
                  Max size: 2 MB.
                </Typography>

                {hasResume ? (
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.5}
                    sx={{ ml: { xs: 0, sm: 7 } }}
                  >
                    <Button
                      variant="outlined"
                      startIcon={<Visibility />}
                      onClick={() =>
                        openResume("me").catch((err) =>
                          toast.error(
                            err.message || "Unable to view resume."
                          )
                        )
                      }
                      sx={{
                        px: 3,
                        py: 1.2,
                        borderRadius: 2.5,
                        borderColor: "#2563EB",
                        color: "#2563EB",
                        fontWeight: 700,
                        textTransform: "none",
                        "&:hover": {
                          bgcolor: "#EFF6FF",
                        },
                      }}
                    >
                      View Resume
                    </Button>

                    <Button
                      variant="contained"
                      startIcon={<Download />}
                      onClick={() =>
                        openResume("me", {
                          download: true,
                          fileName: `${profile.name || "resume"}_${
                            profile.rollNumber || ""
                          }.pdf`,
                        }).catch((err) =>
                          toast.error(
                            err.message || "Unable to download resume."
                          )
                        )
                      }
                      sx={{
                        px: 3,
                        py: 1.2,
                        borderRadius: 2.5,
                        bgcolor: "#2563EB",
                        fontWeight: 700,
                        textTransform: "none",
                        "&:hover": {
                          bgcolor: "#1D4ED8",
                        },
                      }}
                    >
                      Download Resume
                    </Button>
                  </Stack>
                ) : (
                  <Typography
                    color="text.secondary"
                    sx={{ ml: { xs: 0, sm: 7 }, mb: 2 }}
                  >
                    No resume uploaded yet.
                  </Typography>
                )}

              </Grid>

              {/* RIGHT SIDE - UPLOAD */}

              <Grid item xs={12} md={5}>
                <Divider
                  orientation="vertical"
                  sx={{ 
                    display:{ xs: "none", md: "block" },
                   
                    float: "left",
                    height: 140,
                    mr: 3,
                  }}
                />

                <Button
                  component="label"
                  disabled={uploading}
                  fullWidth
                  sx={{
                    minHeight: 140,
                    // p: 2,
                    borderRadius: 4,
                    background: "#EAF0FF",
                    display: "flex",
                    flexDirection: "column",
                    gap: 0.5,
                    color: "#2563EB",
                    textTransform: "none",
                    "&:hover": {
                      background: "#DBEAFE",
                    },
                  }}
                >
                  {uploading ? (
                    <CircularProgress
                      size={35}
                      sx={{ color: "#2563EB" }}
                    />
                  ) : (
                    <CloudUpload sx={{ fontSize: 48 }} />
                  )}

                  <Typography
                    fontSize={19}
                    fontWeight={800}
                  >
                    {uploading
                      ? "Uploading..."
                      : hasResume
                      ? "Update Resume"
                      : "Upload Resume"}
                  </Typography>

                  <Typography
                    fontSize={14}
                    color="#475B91"
                  >
                    Click to upload PDF file (≤ 2 MB)
                  </Typography>

                  <input
                    hidden
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleResumeUpload}
                  />
                </Button>
              </Grid>

            </Grid>
          </CardContent>
        </Card>

      </Box>
    </Box>
  );
};

export default Profile;
