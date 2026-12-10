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
  Assessment,
  Assignment,
  Business,
  Dashboard,
  Event,
  Logout,
  Menu as MenuIcon,
  People,
  School,
  Work,
} from "@mui/icons-material";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { clearAuthSession, getStoredUser } from "../../utils/auth";

const drawerWidth = 250;

const menuItems = [
  {
    name: "Dashboard",
    path: "/admin/dashboard",
    icon: <Dashboard />,
  },
  {
    name: "Manage Students",
    path: "/admin/students",
    icon: <People />,
  },
  {
    name: "Companies",
    path: "/admin/companies",
    icon: <Business />,
  },
  {
    name: "Jobs & Eligibility",
    path: "/admin/jobs",
    icon: <Work />,
  },
  {
    name: "Applications",
    path: "/admin/applications",
    icon: <Assignment />,
  },
  {
    name: "Interviews",
    path: "/admin/interview",
    icon: <Event />,
  },
  {
    name: "Reports & Results",
    path: "/admin/reports",
    icon: <Assessment />,
  },
];

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const loggedUser = getStoredUser() || {};
  const displayName = loggedUser.name || loggedUser.fullName || "Administrator";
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
        background: "#02022a",
        color: "#ffffff",
      }}
    >
      {/* ================= LOGO ================= */}
      <Box
        sx={{
          p: 2.5,
          background: "#061335",
          color: "#ffffff",
          minHeight: 80,
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <School sx={{ fontSize: 28, color: "#60a5fa" }} />
        <Box>
          <Typography
            variant="h6"
            fontWeight={700}
            sx={{ color: "#ffffff", lineHeight: 1.2, fontSize: 18 }}
          >
            Placement Hub
          </Typography>
          <Typography variant="caption" sx={{ color: "#b8c8ed" }}>
            Admin Panel
          </Typography>
        </Box>
      </Box>

      {/* ================= MENU ================= */}
      <List sx={{ p: 1.5, flexGrow: 1, overflowY: "auto" }}>
        {menuItems.map((item) => {
          const active =
            location.pathname.toLowerCase() === item.path.toLowerCase();

          return (
            <ListItemButton
              key={item.path}
              onClick={() => handleNavigate(item.path)}
              selected={active}
              sx={{
                borderRadius: 2,
                mb: 0.7,
                py: 1.2,
                color: "#b8c8ed",
                "&.Mui-selected": {
                  background: "#1e3a8a",
                  color: "#ffffff",
                },
                "&.Mui-selected:hover": {
                  background: "#1e3a8a",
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
                slotProps={{
                  primary: {
                    fontSize: 14,
                    fontWeight: active ? 700 : 500,
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {/* ================= ADMIN INFO & LOGOUT ================= */}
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
          bgcolor: "#02022a",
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
          <School sx={{ mr: 1, fontSize: 22, color: "#60a5fa" }} />
          <Typography variant="subtitle1" fontWeight={700} noWrap>
            Placement Hub — Admin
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
          minHeight: "100vh",
          pt: { xs: 7, md: 0 },
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminSidebar;
