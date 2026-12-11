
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
} from "@mui/material";

import {
  NotificationsActive,
  NotificationsNone,
  DoneAll,
  Refresh,
  MarkEmailRead,
} from "@mui/icons-material";

import api from "../../api/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

      setNotifications((prev) =>
        prev.map((item) => ({ ...item, read: true }))
      );

      setUnread(0);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Failed to mark notifications as read"
      );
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
    <Box sx={{ p: { xs: 2, md: 3 } }}>

      {/* Header */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
        mb={3}
      >
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Notifications
          </Typography>

          <Typography color="text.secondary" variant="body2">
            Stay updated with your latest activities
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} alignItems="center">

          <Badge badgeContent={unread} color="error">
            <NotificationsActive color="primary" />
          </Badge>

          <Button
            variant="outlined"
            startIcon={<Refresh />}
            onClick={() => fetchNotifications(true)}
          >
            Refresh
          </Button>

          <Button
            variant="contained"
            startIcon={<DoneAll />}
            onClick={handleReadAll}
            disabled={unread === 0}
          >
            Read All
          </Button>

        </Stack>
      </Stack>

      {/* Unread Count */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 2,
          bgcolor: "#eaf4ff",
          border: "1px solid #cce5ff",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          <Avatar sx={{ bgcolor: "#0796f5" }}>
            <NotificationsActive />
          </Avatar>

          <Box>
            <Typography fontWeight={700}>
              {unread} Unread Notifications
            </Typography>

            <Typography variant="body2" color="text.secondary">
              You have {notifications.length} recent notifications
            </Typography>
          </Box>
        </Stack>
      </Paper>

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Notification List */}
      <Paper
        elevation={0}
        sx={{
          border: "1px solid #e0e0e0",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        {loading ? (
          <Box sx={{ p: 5, textAlign: "center" }}>
            <CircularProgress />
            <Typography mt={2} color="text.secondary">
              Loading notifications...
            </Typography>
          </Box>
        ) : notifications.length === 0 ? (
          <Box sx={{ p: 6, textAlign: "center" }}>
            <NotificationsNone
              sx={{ fontSize: 55, color: "text.secondary" }}
            />

            <Typography variant="h6" mt={1}>
              No Notifications
            </Typography>

            <Typography color="text.secondary">
              You don't have any notifications yet.
            </Typography>
          </Box>
        ) : (
          notifications.map((item, index) => (
            <React.Fragment key={item._id || item.id || index}>

              <Box
                sx={{
                  p: 2.5,
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 2,
                  bgcolor: item.read ? "#fff" : "#f0f7ff",
                  transition: "0.2s",
                  "&:hover": {
                    bgcolor: "#f5f9ff",
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: item.read ? "#e0e0e0" : "#0796f5",
                    color: item.read ? "#555" : "#fff",
                  }}
                >
                  {item.read ? (
                    <MarkEmailRead />
                  ) : (
                    <NotificationsActive />
                  )}
                </Avatar>

                <Box sx={{ flex: 1, minWidth: 0 }}>

                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    gap={1}
                  >
                    <Typography fontWeight={700}>
                      {item.title || item.type || "Notification"}
                    </Typography>

                    {!item.read && (
                      <Badge color="error" variant="dot" />
                    )}
                  </Stack>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.5, whiteSpace: "pre-wrap" }}
                  >
                    {item.message || item.body || "New notification"}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    display="block"
                    mt={1}
                  >
                    {formatDate(item.createdAt)}
                  </Typography>

                </Box>
              </Box>

              {index !== notifications.length - 1 && <Divider />}

            </React.Fragment>
          ))
        )}
      </Paper>

      <Typography
        variant="caption"
        color="text.secondary"
        display="block"
        textAlign="center"
        mt={2}
      >
        Notifications automatically refresh every 10 seconds.
      </Typography>

    </Box>
  );
};

export default Notifications;
