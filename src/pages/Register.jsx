import { useState } from "react";
import {
  Box, Button, TextField, Typography,
  Divider, Alert, CircularProgress
} from "@mui/material";
import { MenuBook as MenuBookIcon } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Register() {
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleRegister() {
    if (!formData.email || !formData.password || !formData.confirmPassword) {
      return setError(t("fill_fields"));
    }
    if (formData.password !== formData.confirmPassword) {
      return setError(t("passwords_no_match"));
    }
    if (formData.password.length < 6) {
      return setError(t("password_too_short"));
    }
    try {
      setError("");
      setLoading(true);
      await register(formData.email, formData.password);
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    try {
      setError("");
      setLoading(true);
      await loginWithGoogle();
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ minHeight: "100vh", display: "flex" }}>

      
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flex: "0 0 44%",
          background: "linear-gradient(155deg, #0D2137 0%, #1B3A5C 55%, #2A5280 100%)",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: 6,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
        <Box sx={{ position: "absolute", top: -60, right: -60, width: 220, height: 220, borderRadius: "50%", background: "radial-gradient(circle, rgba(201,162,39,0.22) 0%, transparent 70%)" }} />
        <Box sx={{ position: "absolute", bottom: -40, left: -40, width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle, rgba(74,123,167,0.25) 0%, transparent 70%)" }} />

        <Box sx={{ position: "relative", zIndex: 1, textAlign: "center", color: "white" }}>
          <Box
            sx={{
              width: 72,
              height: 72,
              bgcolor: "#C9A227",
              borderRadius: "18px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3.5,
              boxShadow: "0 6px 24px rgba(201,162,39,0.45)",
            }}
          >
            <MenuBookIcon sx={{ fontSize: 40, color: "#1A1208" }} />
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              mb: 2,
              letterSpacing: -0.5,
            }}
          >
            {t("app_name")}
          </Typography>

          <Box sx={{ width: 40, height: 3, bgcolor: "#C9A227", mx: "auto", mb: 3, borderRadius: 2 }} />

          <Typography
            variant="body1"
            sx={{
              opacity: 0.72,
              maxWidth: 290,
              mx: "auto",
              lineHeight: 1.8,
              fontStyle: "italic",
              fontSize: "1.05rem",
            }}
          >
            "A reader lives a thousand lives before he dies. The man who never reads lives only one."
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.45, mt: 2, display: "block" }}>
            — George R.R. Martin
          </Typography>
        </Box>
      </Box>

      
      <Box
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 3, sm: 5, md: 6 },
          bgcolor: "#FDFAF6",
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 420 }}>

          
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 1.5,
              mb: 5,
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                width: 42,
                height: 42,
                background: "linear-gradient(135deg, #2A5280, #1B3A5C)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <MenuBookIcon sx={{ color: "white", fontSize: 22 }} />
            </Box>
            <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: "#1B3A5C" }}>
              {t("app_name")}
            </Typography>
          </Box>

          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ fontFamily: "'Playfair Display', serif", mb: 0.75, color: "#1A1208" }}
          >
            {t("create_account")}
          </Typography>
          <Typography variant="body2" sx={{ color: "#7A6A5A", mb: 4 }}>
            {t("join")}
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            label={t("email")}
            name="email"
            type="email"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            label={t("password")}
            name="password"
            type="password"
            fullWidth
            margin="normal"
            value={formData.password}
            onChange={handleChange}
          />
          <TextField
            label={t("confirm_password")}
            name="confirmPassword"
            type="password"
            fullWidth
            margin="normal"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ mt: 3, py: 1.5, fontSize: "1rem", borderRadius: "10px" }}
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : t("register")}
          </Button>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" sx={{ color: "#7A6A5A", px: 1, fontSize: "0.75rem" }}>
              or continue with
            </Typography>
          </Divider>

          <Button
            variant="outlined"
            fullWidth
            size="large"
            onClick={handleGoogle}
            disabled={loading}
            sx={{
              gap: 2,
              py: 1.4,
              borderRadius: "10px",
              borderColor: "#D4C5A9",
              color: "#3D2E1E",
              mb: 1,
              bgcolor: "white",
              "&:hover": { borderColor: "#C9A227", bgcolor: "#FBF4DC" },
            }}
          >
            <Box component="img" src="/google.png" alt="Google" sx={{ width: 20, height: 20 }} />
            {t("continue_google")}
          </Button>

          <Typography textAlign="center" mt={3.5} variant="body2" sx={{ color: "#7A6A5A" }}>
            {t("have_account")}{" "}
            <Link to="/login" style={{ color: "#1B3A5C", fontWeight: 700, textDecoration: "none" }}>
              {t("login")}
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default Register;
