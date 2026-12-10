import React from "react";
import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { ErrorOutlineOutlined as ErrorOutlineIcon } from "@mui/icons-material";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "An unexpected error occurred.",
    };
  }

  componentDidCatch(error, info) {
    console.error("Uncaught application error:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "#f8fafc",
            p: 3,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              maxWidth: 460,
              width: "100%",
              p: 4,
              borderRadius: 3,
              border: "1px solid #e2e8f0",
              textAlign: "center",
            }}
          >
            <Stack spacing={2} alignItems="center">
              <ErrorOutlineIcon sx={{ fontSize: 48, color: "error.main" }} />
              <Typography variant="h5" fontWeight={700} color="#0f172a">
                Something went wrong
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {this.state.errorMessage}
              </Typography>
              <Button
                variant="contained"
                onClick={this.handleReload}
                sx={{ textTransform: "none", borderRadius: 2, px: 3 }}
              >
                Reload Application
              </Button>
            </Stack>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
