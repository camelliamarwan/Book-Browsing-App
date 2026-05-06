import { CssBaseline, Box } from "@mui/material";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <CssBaseline />
      <Navbar />
      <Box sx={{ minHeight: "100vh" }}>
        <AppRoutes />
      </Box>
    </>
  );
}

export default App;