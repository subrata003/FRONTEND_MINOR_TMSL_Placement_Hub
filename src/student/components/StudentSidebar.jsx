import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,

  Button,

} from "@mui/material";

import {
  Dashboard,
  Work,
  Assignment,
  Event,
  EmojiEvents,
  Person,
  Logout,

  NotificationsActive,

  School,
} from "@mui/icons-material";

import { Outlet, useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 250;

const StudentLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const loggedUser = JSON.parse(
    localStorage.getItem("loggedUser") || "{}"
  );

  const menuItems = [
    {
      title: "Dashboard",
      icon: <Dashboard />,
      path: "/student/pages/dashboard",
    },
    {
      title: "Jobs",
      icon: <Work />,
      path: "/student/jobs",
    },
    {
      title: "Applications",
      icon: <Assignment />,
      path: "/student/applications",
    },
    {
      title: "Interviews",
      icon: <Event />,
      path: "/student/interviews",
    },
    {
      title: "Results",
      icon: <EmojiEvents />,
      path: "/student/results",
    },
    {
      title: "Profile",
      icon: <Person />,
      path: "/student/profile",
    },

{
  title: "Notifications",
  icon: <NotificationsActive />,
  path: "/student/notifications",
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

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,

          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            borderRight: "none",
            background: "#001f6d",
            color: "#ffffff",
          },
        }}
      >
        {/* ================= PLACEMENT HUB LOGO ================= */}

        <Box
          sx={{
            height: 100,
            minHeight: 80,
            display: "flex",
            alignItems: "center",
            px: 2.5,
            background: "#102d78",
            color: "#ffffff",
            position: "relative",
            overflow: "hidden",
            isolation: "isolate",
          }}
        >
          {/* Curved Wave Design */}

          <Box
            sx={{
              position: "absolute",
              right: -37,
              top: -40,
              width: 100,
              height: 190,
              borderRadius: "50%",
              background: "#93c5fd",
              opacity: 0.15,
              transform: "rotate(-15deg)",
              zIndex: -1,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              right: -20,
              top: -30,
              width: 75,
              height: 140,
              borderRadius: "50%",
              background: "#ffffff",
              opacity: 0.08,
              transform: "rotate(-15deg)",
              zIndex: -1,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              right: -8,
              top: -30,
              width: 65,
              height: 140,
              borderRadius: "50%",
              background: "#102d78",
              transform: "rotate(-15deg)",
              zIndex: -1,
            }}
          />

          {/* Graduation Cap Icon */}

          <School
            sx={{
              fontSize: 30,
              mr: 1.5,
              color: "#ffffff",
            }}
          />

          {/* Logo Text */}

          <Typography
            variant="h6"
            fontWeight="800"
            sx={{
              color: "#ffffff",
              fontSize: 20,
              whiteSpace: "nowrap",
              letterSpacing: "-0.5px",
            }}
          >
            Placement Hub
          </Typography>
        </Box>



        {/* ================= MENU ================= */}

        <List sx={{ px: 1.5, py: 2 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <ListItemButton
                key={item.path}
                onClick={() => navigate(item.path)}
                selected={isActive}
                sx={{
                  borderRadius: 2,
                  mb: 0.8,
                  py: 1.3,

                  color: "#b8c8ed",

                  "&.Mui-selected": {
                    background: "#25468f",
                    color: "#ffffff",
                  },

                  "&.Mui-selected:hover": {
                    background: "#25468f",
                  },

                  "&:hover": {
                    background: "#1b3b83",
                    color: "#ffffff",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 42,
                    color: isActive ? "#ffffff" : "#b8c8ed",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.title}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 14,
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Box sx={{ flexGrow: 1 }} />

        {/* ================= LOGOUT ================= */}

        <Box sx={{ p: 2 }}>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<Logout />}
            onClick={logout}
            sx={{
              color: "#ffffff",
              borderColor: "#8da5d8",
              textTransform: "none",
              borderRadius: 2,

              "&:hover": {
                background: "#dc1717",
                borderColor: "#ffffff",
              },  
            }}
          >
            Logout
          </Button>
        </Box>
      </Drawer>

      {/* ================= MAIN CONTENT ================= */}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
        }}
      >
       
        {/* ================= PAGE CONTENT ================= */}

        <Box sx={{ p: 4 }}>
          <Outlet />
        </Box>
      </Box>
      <Box>



      </Box>
    </Box>
  );
};

export default StudentLayout;