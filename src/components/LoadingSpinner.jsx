import { Box, CircularProgress } from "@mui/material";

function LoadingSpinner({
  minHeight = "60vh",
  size = 52
}) {
  return (
    <Box
      sx={{
        minHeight: minHeight,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
      }}
    >
      <CircularProgress
        size={size}
        sx={{ color: "#C9A227" }}
      />
    </Box>
  );
}

export default LoadingSpinner;