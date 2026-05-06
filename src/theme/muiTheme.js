import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1565c0", // deep blue
    },
    secondary: {
      main: "#ff6f00", // warm amber
    },
    background: {
      default: "#f5f5f5",
    },
  },
  typography: {
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
  },
  shape: {
    borderRadius: 10,
  },
});

export default theme;