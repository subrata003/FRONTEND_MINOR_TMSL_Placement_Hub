// import {
//   Box,
//   Typography,
//   List,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Button,
// } from "@mui/material";

// import {
  
//   Logout,
// } from "@mui/icons-material";

// import { Outlet, useNavigate, useLocation } from "react-router-dom";

// const AdminSidebar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();

//   const loggedUser = JSON.parse(
//     localStorage.getItem("loggedUser")
//   );


  

//   const menuItems = [
//     {
//       name: "Dashboard",
//       path: "/admin/dashboard",
      
//     },
//     {
//       name: "ManageStudent",
//       path: "/admin/students",
     
//     },
//     {
//      name: "Companies ",
//       path: "/admin/companies",
      

//     },
//     {
//       name: "Jobs & Eligibility",
//       path: "/admin/jobs",
      
//     },
//     {
//       name: "Application Management",
//       path: "/admin/applications",
      
//     },
//     {
//       name: "Interviews",
//       path: "/admin/Interview",
      
//     },
//     {
//       name: "Reports & Results",
//       path: "/admin/Reports",
      
//     },
//   ];

//   const logout = () => {
//     localStorage.removeItem("loggedUser");
//     navigate("/");
//   };

//   return (
//     <Box
//       sx={{
//         display: "flex",
//         minHeight: "100vh",
//         background: "#f5f7fb",
//       }}
//     >
//       {/* ================= SIDEBAR ================= */}
//       <Box
//         sx={{
//           width: 250,
//           background: "#ffffff",
//           borderRight: "1px solid #e5e7eb",
//           display: "flex",
//           flexDirection: "column",
//           position: "fixed",
//           top: 0,
//           bottom: 0,
//           left: 0,
//         }}
//       >
//         {/* Logo */}
//         <Box
//           sx={{
//             p: 2,
//             background: "#2563eb",
//             color: "white",
//           }}
//         >
//           <Typography
//             variant="h6"
//             fontWeight="700"
//           >
//             Placement Hub
//           </Typography>

//           <Typography
//             variant="body2"
//             sx={{ opacity: 0.8 }}
//           >
//             Admin Panel
//           </Typography>
//         </Box>

//         {/* Admin Info */}
//         <Box sx={{ p: 2 }}>
//           <Typography fontWeight="600">
//             {loggedUser?.name || "Admin"}
//           </Typography>

//           <Typography
//             variant="body2"
//             color="text.secondary"
//           >
//             {loggedUser?.email}
//           </Typography>
//         </Box>

//         <Divider />

//         {/* Menu */}
//         <List sx={{ p: 1 }}>
//           {menuItems.map((item) => {
//             const active =
//               location.pathname === item.path;

//             return (
//               <ListItemButton
//                 key={item.path}
//                 onClick={() => navigate(item.path)}
//                 sx={{
//                   borderRadius: 2,
//                   mb: 0.5,
//                   color: active
//                     ? "#2563eb"
//                     : "#475569",
//                   background: active
//                     ? "#eff6ff"
//                     : "transparent",

//                   "&:hover": {
//                     background: "#eff6ff",
//                     color: "#2563eb",
//                   },
//                 }}
//               >
//                 <ListItemIcon
//                   sx={{
//                     minWidth: 40,
//                     color: active
//                       ? "#2563eb"
//                       : "#64748b",
//                   }}
//                 >
//                   {item.icon}
//                 </ListItemIcon>

//                 <ListItemText
//                   primary={item.name}
//                 />
//               </ListItemButton>
//             );
//           })}
//         </List>

//         <Box sx={{ mt: "auto", p: 2 }}>
//           <Button
//             fullWidth
//             startIcon={<Logout />}
//             onClick={logout}
//             sx={{
//               justifyContent: "flex-start",
//               color: "#dc2626",
//               "&:hover": {
//                 background: "#fef2f2",
//               },
//             }}
//           >
//             Logout
//           </Button>
//         </Box>
//       </Box>

//       {/* ================= MAIN CONTENT ================= */}
//       <Box
//         sx={{
//           flex: 1,
//           ml: "250px",
//           minHeight: "100vh",
//         }}
//       >
//         <Outlet />
//       </Box>
//     </Box>
//   );
// };

// export default AdminSidebar;

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Button,
} from "@mui/material";

import { Logout } from "@mui/icons-material";

import { Outlet, useNavigate, useLocation } from "react-router-dom";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const loggedUser = JSON.parse(
    localStorage.getItem("loggedUser") || "{}"
  );

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
    },
    {
      name: "ManageStudent",
      path: "/admin/students",
    },
    {
      name: "Companies",
      path: "/admin/companies",
    },
    {
      name: "Jobs & Eligibility",
      path: "/admin/jobs",
    },
    {
      name: "Application Management",
      path: "/admin/applications",
    },
    {
      name: "Interviews",
      path: "/admin/Interview",
    },
    {
      name: "Reports & Results",
      path: "/admin/Reports",
    },
  ];

  const logout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/");
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >
      {/* ================= SIDEBAR ================= */}

      <Box
        sx={{
          width: 250,
          background: "#02022a",
          borderRight: "none",
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          top: 0,
          bottom: 0,
          left: 0,
          overflowY: "auto",
          zIndex: 1200,
        }}
      >
        {/* ================= LOGO ================= */}

        <Box
          sx={{
            p: 2,
            background: "#061335",
            color: "#ffffff",
            minHeight: 75,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Typography
            variant="h6"
            fontWeight="700"
            sx={{ color: "#ffffff" }}
          >
            Placement Hub
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#b8c8ed" }}
          >
            Admin Panel
          </Typography>
        </Box>

        {/* ================= ADMIN INFO ================= */}

       

        {/* ================= MENU ================= */}

        <List sx={{ p: 1.5 }}>
          {menuItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <ListItemButton
                key={item.path}
                onClick={() => navigate(item.path)}
                selected={active}
                sx={{
                  borderRadius: 2,
                  mb: 0.7,
                  py: 1.2,
                  color: "#b8c8ed",

                  "&.Mui-selected": {
                    background: "#051b49",
                    color: "#ffffff",
                  },

                  "&.Mui-selected:hover": {
                    background: "#051b49",
                    color: "#ffffff",
                  },

                  "&:hover": {
                    background: "#1b3b83",
                    color: "#ffffff",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: active ? "#ffffff" : "#b8c8ed",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.name}
                  primaryTypographyProps={{
                    fontSize: 14,
                    fontWeight: active ? 700 : 500,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        {/* ================= LOGOUT ================= */}

        <Box sx={{ mt: "auto", p: 2 }}>
          <Button
            fullWidth
            startIcon={<Logout />}
            onClick={logout}
            sx={{
              justifyContent: "flex-start",
              color: "#ffffff",
              border: "1px solid #8da5d8",
              borderRadius: 2,
              textTransform: "none",
              py: 1,

              "&:hover": {
                background: "#f21212",
                borderColor: "#ffffff",
              },
            }}
          >
            Logout
          </Button>
        </Box>
      </Box>

      {/* ================= MAIN CONTENT ================= */}

      <Box
        sx={{
          flex: 1,
          ml: "250px",
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminSidebar;
