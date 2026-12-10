import { useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import {
  Assignment,
  Dashboard,
  EmojiEvents,
  Event,
  Logout,
  Menu as MenuIcon,
  NotificationsActive,
  Person,
  School,
  Work,
} from "@mui/icons-material";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { clearAuthSession, getStoredUser } from "../../utils/auth";

const drawerWidth = 250;

const menuItems = [
  {
    title: "Dashboard",
    icon: <Dashboard />,
    path: "/student/dashboard",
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

const StudentLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const loggedUser = getStoredUser() || {};
  const displayName = loggedUser.name || loggedUser.fullName || "Student";
  const displayInitial = displayName.charAt(0).toUpperCase();

  const logout = () => {
    clearAuthSession();
    navigate("/", { replace: true });
  };

  const handleNavigate = (path) => {
    navigate(path);
    setMobileOpen(false);
  };

  const drawerContent = (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "#001f6d",
        color: "#ffffff",
      }}
    >
      {/* ================= PLACEMENT HUB LOGO ================= */}
      <Box
        sx={{
          height: 88,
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
        <School sx={{ fontSize: 30, mr: 1.5, color: "#ffffff" }} />
        <Box>
          <Typography
            variant="h6"
            fontWeight={800}
            sx={{
              color: "#ffffff",
              fontSize: 19,
              whiteSpace: "nowrap",
              letterSpacing: "-0.4px",
              lineHeight: 1.2,
            }}
          >
            Placement Hub
          </Typography>
          <Typography variant="caption" sx={{ color: "#b8c8ed" }}>
            Student Portal
          </Typography>
        </Box>
      </Box>

      {/* ================= MENU ================= */}
      <List sx={{ px: 1.5, py: 2, flexGrow: 1, overflowY: "auto" }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              selected={isActive}
              sx={{
                borderRadius: 2,
                mb: 0.8,
                py: 1.2,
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
                  minWidth: 40,
                  color: isActive ? "#ffffff" : "#b8c8ed",
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.title}
                slotProps={{
                  primary: {
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 14,
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {/* ================= USER & LOGOUT ================= */}
      <Box sx={{ p: 2, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.5 }}>
          <Avatar
            sx={{
              width: 34,
              height: 34,
              bgcolor: "#2563eb",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {displayInitial}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="body2"
              fontWeight={600}
              noWrap
              sx={{ color: "#ffffff" }}
            >
              {displayName}
            </Typography>
            {loggedUser.email && (
              <Typography
                variant="caption"
                noWrap
                display="block"
                sx={{ color: "#b8c8ed" }}
              >
                {loggedUser.email}
              </Typography>
            )}
          </Box>
        </Box>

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
              background: "#dc2626",
              borderColor: "#dc2626",
            },
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      {/* Mobile Top Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { xs: "flex", md: "none" },
          bgcolor: "#001f6d",
          borderBottom: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1.5 }}
            aria-label="Open navigation menu"
          >
            <MenuIcon />
          </IconButton>
          <School sx={{ mr: 1, fontSize: 22 }} />
          <Typography variant="subtitle1" fontWeight={700} noWrap>
            TMSL Placement Hub
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawers */}
      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: "none",
            },
          }}
        >
          {drawerContent}
        </Drawer>

        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              borderRight: "none",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          pt: { xs: 8, md: 0 },
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default StudentLayout;
