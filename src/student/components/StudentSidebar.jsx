import { useCallback, useEffect, useState } from "react";
import {
  AppBar,
  Avatar,
  Badge,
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
import api from "../../api/api"; // ← change to the same path your Notifications page uses

const drawerWidth = 250;
const NOTIFICATIONS_PATH = "/student/notifications";

const menuItems = [
  { title: "Dashboard", icon: <Dashboard />, path: "/student/dashboard" },
  { title: "Jobs", icon: <Work />, path: "/student/jobs" },
  { title: "Applications", icon: <Assignment />, path: "/student/applications" },
  { title: "Interviews", icon: <Event />, path: "/student/interviews" },
  { title: "Results", icon: <EmojiEvents />, path: "/student/results" },
  { title: "Profile", icon: <Person />, path: "/student/profile" },
  { title: "Notifications", icon: <NotificationsActive />, path: NOTIFICATIONS_PATH },
];

const StudentLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [unread, setUnread] = useState(0);

  const loggedUser = getStoredUser() || {};
  const displayName = loggedUser.name || loggedUser.fullName || "Student";
  const displayInitial = displayName.charAt(0).toUpperCase();

  // ===== Unread notification count =====
  const fetchUnread = useCallback(async () => {
    try {
      const res = await api.get("/notifications");
      setUnread(res.data.unread || 0);
    } catch {
      // ignore: badge just won't update
    }
  }, []);

  // Load on page change + every 30 seconds
  useEffect(() => {
    fetchUnread();
    const timer = setInterval(fetchUnread, 30000);
    return () => clearInterval(timer);
  }, [fetchUnread, location.pathname]);

  // Refresh instantly when Notifications page fires the event
  useEffect(() => {
    window.addEventListener("notifications-updated", fetchUnread);
    return () => window.removeEventListener("notifications-updated", fetchUnread);
  }, [fetchUnread]);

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
        background: "#252525",
        color: "#ffffff",
      }}
    >
      {/* PLACEMENT HUB HEADER */}
      <Box
        sx={{
          height: 88,
          minHeight: 80,
          display: "flex",
          alignItems: "center",
          px: 2.5,
          background: "#252525",
          color: "#ffffff",
          position: "relative",
          overflow: "hidden",
          isolation: "isolate",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            right: -35,
            top: -45,
            width: 100,
            height: 180,
            borderRadius: "50%",
            background: "#16A34A",
            opacity: 0.12,
            transform: "rotate(-15deg)",
            zIndex: -1,
          }}
        />

        <School sx={{ fontSize: 30, mr: 1.5, color: "#4ADE80" }} />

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

          <Typography variant="caption" sx={{ color: "#A3A3A3" }}>
            Student Portal
          </Typography>
        </Box>
      </Box>

      {/* MENU */}
      <List sx={{ px: 1.5, py: 2, flexGrow: 1, overflowY: "auto" }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const isNotifications = item.path === NOTIFICATIONS_PATH;

          return (
            <ListItemButton
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              selected={isActive}
              sx={{
                borderRadius: 2,
                mb: 0.8,
                py: 1.2,
                color: "#BDBDBD",
                transition: "all 0.2s ease",

                "&.Mui-selected": {
                  background: "rgba(22, 163, 74, 0.16)",
                  color: "#4ADE80",
                  borderLeft: "3px solid #16A34A",
                  "& .MuiListItemIcon-root": { color: "#4ADE80" },
                },

                "&.Mui-selected:hover": {
                  background: "rgba(22, 163, 74, 0.22)",
                },

                "&:hover": {
                  background: "rgba(255,255,255,0.07)",
                  color: "#ffffff",
                  "& .MuiListItemIcon-root": { color: "#ffffff" },
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive ? "#4ADE80" : "#A3A3A3",
                  transition: "color 0.2s ease",
                }}
              >
                {isNotifications ? (
                  <Badge
                    badgeContent={unread}
                    color="error"
                    max={99}
                    invisible={unread === 0}
                  >
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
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

              {/* Count pill on the right side */}
              {isNotifications && unread > 0 && (
                <Box
                  sx={{
                    ml: 1,
                    px: 1,
                    minWidth: 22,
                    height: 20,
                    borderRadius: 10,
                    bgcolor: "#DC2626",
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {unread > 99 ? "99+" : unread}
                </Box>
              )}
            </ListItemButton>
          );
        })}
      </List>

      {/* USER PROFILE & LOGOUT */}
      <Box
        sx={{
          p: 2,
          borderTop: "1px solid rgba(255,255,255,0.10)",
          background: "#202020",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, mb: 1.8 }}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              bgcolor: "#166534",
              color: "#DCFCE7",
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {displayInitial}
          </Avatar>

          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" fontWeight={600} noWrap sx={{ color: "#ffffff" }}>
              {displayName}
            </Typography>

            {loggedUser.email && (
              <Typography
                variant="caption"
                noWrap
                display="block"
                sx={{ color: "#A3A3A3", fontSize: 11 }}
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
            color: "#D4D4D4",
            borderColor: "#525252",
            textTransform: "none",
            borderRadius: 2,
            py: 1,
            fontWeight: 600,
            transition: "all 0.2s ease",
            "&:hover": {
              background: "#DC2626",
              borderColor: "#DC2626",
              color: "#ffffff",
            },
          }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F7F7F5" }}>
      {/* MOBILE TOP BAR */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          display: { xs: "flex", md: "none" },
          bgcolor: "#252525",
          color: "#FFFFFF",
          borderBottom: "1px solid #3A3A3A",
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ minHeight: "64px !important" }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(true)}
            sx={{ mr: 1.5 }}
            aria-label="Open navigation menu"
          >
            <Badge color="error" variant="dot" invisible={unread === 0}>
              <MenuIcon />
            </Badge>
          </IconButton>

          <School sx={{ mr: 1.2, fontSize: 23, color: "#D4D4D4" }} />

          <Typography
            sx={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.3px", flexGrow: 1 }}
            noWrap
          >
            TMSL Placement Hub
          </Typography>

          {/* Bell icon with count on mobile */}
          <IconButton
            color="inherit"
            onClick={() => navigate(NOTIFICATIONS_PATH)}
            aria-label="Notifications"
          >
            <Badge badgeContent={unread} color="error" max={99} invisible={unread === 0}>
              <NotificationsActive />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* SIDEBAR */}
      <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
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
              bgcolor: "#252525",
              color: "#FFFFFF",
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
              bgcolor: "#252525",
              color: "#FFFFFF",
              borderRight: "none",
              boxShadow: "2px 0 12px rgba(0,0,0,0.06)",
            },
          }}
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          minHeight: "100vh",
          pt: { xs: "64px", md: 0 },
          bgcolor: "#F7F7F5",
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 2.5, md: 3, lg: 3.5 }, maxWidth: 1800, mx: "auto" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default StudentLayout;