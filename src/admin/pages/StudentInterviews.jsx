
import React, { useEffect, useState } from "react";
import API from "../../api/axios";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  CircularProgress,
  Alert,
  Stack,
} from "@mui/material";

export default function StudentInterviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const response = await API.get("/interviews/my");
        setInterviews(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load interviews."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchInterviews();
  }, []);

  if (loading) {
    return <Box p={4}><CircularProgress /></Box>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={800} mb={3}>
        My Interviews
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      {!error && interviews.length === 0 && (
        <Alert severity="info">
          No interviews scheduled yet.
        </Alert>
      )}

      <Stack spacing={2}>
        {interviews.map((item) => (
          <Card key={item._id}>
            <CardContent>
              <Typography variant="h6" fontWeight={700}>
                {item.job?.company?.name || "Company"}
              </Typography>

              <Typography color="text.secondary">
                {item.job?.title || "Job"}
              </Typography>

              <Chip
                label={item.roundName || `Round ${item.roundNumber}`}
                color="primary"
                sx={{ my: 2 }}
              />

              <Typography>
                <b>Date:</b>{" "}
                {new Date(item.date).toLocaleDateString()}
              </Typography>

              <Typography>
                <b>Time:</b> {item.time}
              </Typography>

              <Typography>
                <b>Mode:</b> {item.mode}
              </Typography>

              <Typography>
                <b>Venue:</b> {item.venue || "-"}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
