import {
  Container, Box, Typography, Paper,
  Avatar, Divider, Button, Chip, Stack
} from "@mui/material";
import {
  Person as PersonIcon,
  Email as EmailIcon,
  Logout as LogoutIcon,
  ShoppingCart as CartIcon,
  Google as GoogleIcon,
  MenuBook as MenuBookIcon,
} from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { currentUser, logout } = useAuth();
  const { cartCount } = useCart();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const isGoogleUser = currentUser?.providerData[0]?.providerId === "google.com";

  async function handleLogout() {
    await logout();
    navigate("/login");
  }

  const initials = currentUser?.email?.[0]?.toUpperCase();

  return (
    <Box sx={{ bgcolor: "#F7F3EC", minHeight: "100vh" }}>
      {/* ── Header ── */}
      <Box
        sx={{
          background: "linear-gradient(150deg, #0D2137 0%, #1B3A5C 100%)",
          py: { xs: 5, md: 7 },
          px: 3,
        }}
      >
        <Container maxWidth="sm">
          <Typography
            variant="overline"
            sx={{ color: "#C9A227", letterSpacing: 4, fontSize: "0.7rem", fontWeight: 700 }}
          >
            Account
          </Typography>
          <Typography
            variant="h4"
            fontWeight={700}
            sx={{
              fontFamily: "'Playfair Display', serif",
              color: "white",
              mt: 0.5,
            }}
          >
            {t("profile")}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="sm" sx={{ py: 5 }}>

        
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            mb: 3,
            textAlign: "center",
            border: "1px solid #E8DDCA",
            borderRadius: "18px",
            boxShadow: "0 4px 20px rgba(26,18,8,0.08)",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: "linear-gradient(90deg, #1B3A5C, #C9A227, #1B3A5C)",
            },
          }}
        >
          <Avatar
            src={currentUser?.photoURL}
            sx={{
              width: 96,
              height: 96,
              mx: "auto",
              mb: 2.5,
              background: "linear-gradient(135deg, #2A5280, #1B3A5C)",
              fontSize: 38,
              fontWeight: 700,
              boxShadow: "0 4px 16px rgba(27,58,92,0.30)",
              border: "3px solid white",
            }}
          >
            {initials}
          </Avatar>

          <Typography
            variant="h6"
            fontWeight={700}
            sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208", mb: 0.5 }}
          >
            {currentUser?.displayName || "Reader"}
          </Typography>

          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap={0.75}
            mb={2.5}
          >
            <EmailIcon sx={{ fontSize: 15, color: "#7A6A5A" }} />
            <Typography variant="body2" sx={{ color: "#7A6A5A", fontSize: "0.85rem" }}>
              {currentUser?.email}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1} justifyContent="center">
            <Chip
              icon={isGoogleUser ? <GoogleIcon sx={{ fontSize: "0.9rem !important" }} /> : <PersonIcon sx={{ fontSize: "0.9rem !important" }} />}
              label={isGoogleUser ? "Google Account" : "Email Account"}
              size="small"
              sx={{
                bgcolor: "#EAF0F8",
                color: "#1B3A5C",
                border: "1px solid #D4C5A9",
                fontWeight: 600,
                fontSize: "0.78rem",
              }}
            />
          </Stack>
        </Paper>

        
        <Paper
          elevation={0}
          sx={{
            p: 3.5,
            mb: 3,
            border: "1px solid #E8DDCA",
            borderRadius: "16px",
            boxShadow: "0 2px 12px rgba(26,18,8,0.06)",
          }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
            gutterBottom
            sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208", mb: 2 }}
          >
            {t("quick_actions")}
          </Typography>
          <Divider sx={{ mb: 2.5, borderColor: "#E8DDCA" }} />

          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<CartIcon />}
            onClick={() => navigate("/cart")}
            sx={{
              mb: 1.5,
              justifyContent: "flex-start",
              px: 3,
              borderRadius: "10px",
              borderColor: "#D4C5A9",
              color: "#3D2E1E",
              bgcolor: "white",
              fontWeight: 600,
              "&:hover": { borderColor: "#1B3A5C", bgcolor: "#EAF0F8", color: "#1B3A5C" },
            }}
          >
            {t("view_cart")}
            {cartCount > 0 && (
              <Box
                component="span"
                sx={{
                  ml: "auto",
                  bgcolor: "#C9A227",
                  color: "#1A1208",
                  borderRadius: "10px",
                  px: 1.2,
                  py: 0.2,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  lineHeight: 1.5,
                }}
              >
                {cartCount}
              </Box>
            )}
          </Button>

          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={<MenuBookIcon />}
            onClick={() => navigate("/browse")}
            sx={{
              justifyContent: "flex-start",
              px: 3,
              borderRadius: "10px",
              borderColor: "#D4C5A9",
              color: "#3D2E1E",
              bgcolor: "white",
              fontWeight: 600,
              "&:hover": { borderColor: "#1B3A5C", bgcolor: "#EAF0F8", color: "#1B3A5C" },
            }}
          >
            {t("browse_books")}
          </Button>
        </Paper>

        
        <Button
          variant="outlined"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          fullWidth
          size="large"
          sx={{
            py: 1.5,
            borderRadius: "10px",
            borderColor: "#FECACA",
            color: "#B91C1C",
            bgcolor: "white",
            fontWeight: 600,
            "&:hover": {
              bgcolor: "#FEF2F2",
              borderColor: "#B91C1C",
            },
          }}
        >
          {t("logout")}
        </Button>
      </Container>
    </Box>
  );
}

export default Profile;
