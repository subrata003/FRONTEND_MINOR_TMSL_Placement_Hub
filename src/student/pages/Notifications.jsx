
import React, { useCallback, useEffect, useState } from "react";
import useAutoRefresh from "../../hooks/useAutoRefresh";

import {
  Box,
  Paper,
  Typography,
  Button,
  Badge,
  Stack,
  Avatar,
  Divider,
  CircularProgress,
  Alert,
  Grid,
  Chip,
  Dialog, DialogTitle, DialogContent, DialogActions,
} from "@mui/material";

import {
  NotificationsActive,
  NotificationsNone,
  DoneAll,
  Refresh,
  MarkEmailRead,
  AccessTimeRounded,
  DeleteSweep
} from "@mui/icons-material";

import api from "../../api/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  console.log("unread message ", unread);



  // Fetch notifications
  const fetchNotifications = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);

      setError("");

      const response = await api.get("/notifications");

      setNotifications(response.data.items || []);
      setUnread(response.data.unread || 0);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load notifications"
      );
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  // Initial fetch and automatic refresh
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchNotifications(true);
    }, 0);

    return () => {
      clearTimeout(timer);
    };
  }, [fetchNotifications]);

  useAutoRefresh(
    useCallback(() => fetchNotifications(false), [fetchNotifications]),
    { intervalMs: 10000 }
  );

  // Mark all notifications as read
  const handleReadAll = async () => {
    try {
      await api.patch("/notifications/read-all");
      setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
      setUnread(0);
      window.dispatchEvent(new Event("notifications-updated")); // update sidebar badge
    } catch (err) {
      setError(err.response?.data?.message || "Failed to mark notifications as read");
    }
  };
  const handleClearAll = async () => {
    try {
      setClearing(true);
      await api.delete("/notifications");
      setNotifications([]);
      setUnread(0);
      window.dispatchEvent(new Event("notifications-updated")); // update sidebar badge
    } catch (err) {
      setError(err.response?.data?.message || "Failed to clear notifications");
    } finally {
      setClearing(false);
      setConfirmOpen(false);
    }
  };
  // Format date
  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (

    <Box sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>

      {/* PAGE HEADER */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: "12px",
              bgcolor: "#EFF6FF",
              border: "1px solid #DBEAFE",
              color: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <NotificationsActive sx={{ fontSize: 23 }} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: { xs: 20, sm: 23 },
                fontWeight: 750,
                color: "#0F172A",
                letterSpacing: "-0.5px",
              }}
            >
              Notifications
            </Typography>

            <Typography sx={{ fontSize: 12.5, color: "#64748B", mt: 0.3 }}>
              Stay informed about your placement activities.
            </Typography>
          </Box>
        </Stack>

        <Button
          variant="contained"
          startIcon={<DoneAll />}
          onClick={handleReadAll}
          disabled={unread === 0}
          sx={{
            borderRadius: 2,
            px: 2.2,
            py: 1,
            bgcolor: "#2563EB",
            boxShadow: "none",
            fontSize: 12.5,
            fontWeight: 650,
            textTransform: "none",
            "&:hover": {
              bgcolor: "#1D4ED8",
              boxShadow: "none",
            },
          }}
        >
          Mark All as Read
        </Button>
      </Stack>

      {/* NOTIFICATION SUMMARY */}
      <Paper
        elevation={0}
        sx={{
          margin: "10px 0px",
          p: { xs: 2, sm: 2.5 },
          mb: 3,
          borderRadius: 3,
          border: "1px solid #E2E8F0",
          bgcolor: "#FFFFFF",
        }}
      >
        <Grid container spacing={2} alignItems="center">

          <Grid size={{ xs: 12, sm: 6 }}>
            <Stack direction="row" spacing={1.8} alignItems="center">
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: 2.5,
                  bgcolor: "#EFF6FF",
                  color: "#2563EB",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <NotificationsActive />
              </Box>

              <Box >
                <Typography
                  sx={{ fontSize: 13, color: "#64748B", fontWeight: 600 }}
                >
                  Notification Overview
                </Typography>

                <Typography
                  sx={{
                    fontSize: 21,
                    fontWeight: 750,
                    color: "#0F172A",
                    mt: 0.2,
                  }}
                >
                  {notifications.length} Notifications
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Stack
              direction="row"
              justifyContent={{ xs: "flex-start", sm: "flex-end" }}
              alignItems="center"
              spacing={1.5}
              sx={{
                borderTop: { xs: "1px solid #E2E8F0", sm: "none" },
                pt: { xs: 1.8, sm: 0 },
              }}
            >
              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: "#FFF1F2",
                  border: "1px solid #FFE4E6",
                }}
              >
                <Typography
                  sx={{ fontSize: 20, fontWeight: 750, color: "#E11D48" }}
                >
                  {unread}
                </Typography>
                <Typography sx={{ fontSize: 10.5, color: "#9F1239" }}>
                  Unread
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: 2,
                  bgcolor: "#F0FDF4",
                  border: "1px solid #DCFCE7",
                }}
              >
                <Typography
                  sx={{ fontSize: 20, fontWeight: 750, color: "#15803D" }}
                >
                  {notifications.length - unread}
                </Typography>
                <Typography sx={{ fontSize: 10.5, color: "#166534" }}>
                  Read
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* ERROR */}
      {error && (
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          {error}
        </Alert>
      )}

      {/* NOTIFICATION LIST */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid #E2E8F0",
          overflow: "hidden",
          bgcolor: "#FFFFFF",
        }}
      >
        {/* LIST HEADER */}
        {/* LIST HEADER */}
        <Box
          sx={{
            px: 2.5,
            py: 2,
            borderBottom: "1px solid #E2E8F0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>
              Recent Activity
            </Typography>
            <Typography sx={{ fontSize: 11.5, color: "#94A3B8", mt: 0.3 }}>
              Your latest updates and announcements
            </Typography>
          </Box>

          <Button
            size="small"
            variant="outlined"
            startIcon={<DeleteSweep />}
            onClick={() => setConfirmOpen(true)}
            disabled={notifications.length === 0}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontSize: 12,
              fontWeight: 650,
              color: "#DC2626",
              borderColor: "#FECACA",
              flexShrink: 0,
              "&:hover": { bgcolor: "#FEF2F2", borderColor: "#DC2626" },
            }}
          >
            Clear All
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ py: 7, textAlign: "center" }}>
            <CircularProgress size={30} />
            <Typography sx={{ mt: 2, fontSize: 13, color: "#64748B" }}>
              Loading notifications...
            </Typography>
          </Box>
        ) : notifications.length === 0 ? (
          <Box sx={{ py: 8, px: 2, textAlign: "center" }}>
            <Box
              sx={{
                width: 65,
                height: 65,
                borderRadius: "50%",
                bgcolor: "#F1F5F9",
                color: "#94A3B8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <NotificationsNone sx={{ fontSize: 32 }} />
            </Box>

            <Typography
              sx={{ fontSize: 16, fontWeight: 700, color: "#334155" }}
            >
              You're all caught up!
            </Typography>

            <Typography sx={{ fontSize: 12.5, color: "#94A3B8", mt: 0.7 }}>
              There are no notifications to display right now.
            </Typography>
          </Box>
        ) : (
          notifications.map((item, index) => (
            <React.Fragment key={item._id || item.id || index}>
              <Box
                sx={{
                  px: { xs: 2, sm: 2.5 },
                  py: 2.2,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.8,
                  bgcolor: item.read ? "#FFFFFF" : "#F8FBFF",
                  transition: "background-color 0.2s ease",
                  "&:hover": {
                    bgcolor: "#F1F7FF",
                  },
                }}
              >
                {/* ICON */}
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    borderRadius: 2,
                    bgcolor: item.read ? "#F1F5F9" : "#EFF6FF",
                    color: item.read ? "#64748B" : "#2563EB",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {item.read ? (
                    <MarkEmailRead fontSize="small" />
                  ) : (
                    <NotificationsActive fontSize="small" />
                  )}
                </Box>

                {/* CONTENT */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    spacing={1}
                  >
                    <Typography
                      sx={{
                        fontSize: 13.5,
                        fontWeight: 700,
                        color: "#1E293B",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {item.title || item.type || "Notification"}
                    </Typography>

                    {!item.read && (
                      <Chip
                        label="New"
                        size="small"
                        sx={{
                          height: 21,
                          fontSize: 10,
                          fontWeight: 700,
                          bgcolor: "#EFF6FF",
                          color: "#2563EB",
                          borderRadius: 1,
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </Stack>

                  <Typography
                    sx={{
                      fontSize: 12.5,
                      color: "#64748B",
                      mt: 0.7,
                      lineHeight: 1.7,
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.message || item.body || "New notification"}
                  </Typography>

                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={0.7}
                    mt={1.2}
                  >
                    <AccessTimeRounded
                      sx={{ fontSize: 13, color: "#94A3B8" }}
                    />

                    <Typography
                      sx={{ fontSize: 11, color: "#94A3B8" }}
                    >
                      {formatDate(item.createdAt)}
                    </Typography>

                    {item.read && (
                      <>
                        <Typography sx={{ color: "#CBD5E1", fontSize: 11 }}>
                          •
                        </Typography>
                        <Typography sx={{ fontSize: 11, color: "#16A34A" }}>
                          Read
                        </Typography>
                      </>
                    )}
                  </Stack>
                </Box>
              </Box>

              {index !== notifications.length - 1 && (
                <Divider sx={{ borderColor: "#F1F5F9" }} />
              )}
            </React.Fragment>
          ))
        )}
      </Paper>

      {/* FOOTER */}
      <Stack
        direction="row"
        justifyContent="center"
        alignItems="center"
        spacing={0.7}
        mt={2.5}
      >
        <AccessTimeRounded sx={{ fontSize: 13, color: "#94A3B8" }} />

        <Typography sx={{ fontSize: 11, color: "#94A3B8" }}>
          Notifications automatically refresh every 10 seconds.
        </Typography>
      </Stack>
      {/* CONFIRM CLEAR DIALOG */}
      <Dialog
        open={confirmOpen}
        onClose={() => !clearing && setConfirmOpen(false)}
        PaperProps={{ sx: { borderRadius: 3, p: 1 } }}
      >
        <DialogTitle sx={{ fontSize: 17, fontWeight: 700 }}>
          Clear all notifications?
        </DialogTitle>

        <DialogContent>
          <Typography sx={{ fontSize: 13.5, color: "#64748B" }}>
            This will permanently delete all {notifications.length} notifications.
            This can't be undone.
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setConfirmOpen(false)}
            disabled={clearing}
            sx={{ textTransform: "none", color: "#64748B" }}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleClearAll}
            disabled={clearing}
            startIcon={clearing ? <CircularProgress size={14} color="inherit" /> : <DeleteSweep />}
            sx={{ textTransform: "none", borderRadius: 2, boxShadow: "none" }}
          >
            {clearing ? "Clearing..." : "Clear All"}
          </Button>
        </DialogActions>
      </Dialog>

    </Box>

  );
};

export default Notifications;
