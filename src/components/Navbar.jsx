import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Divider,
  Tooltip,
} from "@mui/material";
import {
  MenuBook as MenuBookIcon,
  ShoppingCart as CartIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  Language as LanguageIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useThemeContext } from "../context/ThemeContext";
import { useTranslation } from "react-i18next";

function Navbar() {
  const { currentUser, logout } = useAuth();
  const { cartCount } = useCart();
  const { toggleLanguage, currentLang } = useThemeContext();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const [drawerOpen, setDrawerOpen] = useState(false);

  const navLinks = [
    { label: t("home"), path: "/home" },
    { label: t("browse"), path: "/browse" },
    ...(currentUser
      ? [{ label: t("profile"), path: "/profile" }]
      : [
          { label: t("login"), path: "/login" },
          { label: t("register"), path: "/register" },
        ]),
  ];

  async function handleLogout() {
    try {
      await logout();
      setDrawerOpen(false);
      navigate("/home");
    } catch (err) {
      console.error(err);
    }
  }

  const hideOn = ["/login", "/register", "/"];
  if (hideOn.includes(location.pathname)) return null;

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "white",
          borderBottom: "1px solid #D4C5A9",
          color: "text.primary",
        }}>
        <Toolbar
          sx={{
            justifyContent: "space-between",
            minHeight: { xs: 60, md: 68 },
          }}>
          <Box
            display="flex"
            alignItems="center"
            gap={1.5}
            sx={{ cursor: "pointer" }}
            onClick={() => navigate("/home")}>
            <Box
              sx={{
                width: 38,
                height: 38,
                background: "linear-gradient(135deg, #2A5280 0%, #1B3A5C 100%)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 2px 8px rgba(27,58,92,0.30)",
                flexShrink: 0,
              }}>
              <MenuBookIcon sx={{ color: "white", fontSize: 20 }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                color: "#1B3A5C",
                fontSize: "1.2rem",
                letterSpacing: -0.3,
              }}>
              {t("app_name")}
            </Typography>
          </Box>

          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 0.5 }}>
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Button
                  key={link.path}
                  onClick={() => navigate(link.path)}
                  sx={{
                    color: active ? "#1B3A5C" : "#5A4A3A",
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.875rem",
                    px: 2,
                    py: 1,
                    borderRadius: 2,
                    position: "relative",
                    "&::after": {
                      content: '""',
                      position: "absolute",
                      bottom: 4,
                      left: "50%",
                      transform: active
                        ? "translateX(-50%) scaleX(1)"
                        : "translateX(-50%) scaleX(0)",
                      width: "55%",
                      height: "2px",
                      bgcolor: "#C9A227",
                      borderRadius: 1,
                      transition: "transform 0.2s ease",
                    },
                    "&:hover": {
                      bgcolor: "rgba(27,58,92,0.05)",
                      color: "#1B3A5C",
                    },
                    "&:hover::after": {
                      transform: "translateX(-50%) scaleX(1)",
                    },
                  }}>
                  {link.label}
                </Button>
              );
            })}
          </Box>

          <Box display="flex" alignItems="center" gap={0.5}>
            <Tooltip title={t("language")}>
              <IconButton
                onClick={toggleLanguage}
                size="small"
                sx={{
                  color: "#1B3A5C",
                  border: "1px solid #1B3A5C",
                  borderRadius: "8px",
                  px: 1.5,
                  py: 0.75,
                  gap: 0.5,
                  "&:hover": {
                    bgcolor: "#EAF0F8",
                    borderColor: "#4A7BA7",
                    color: "#1B3A5C",
                  },
                }}>
                <LanguageIcon fontSize="small" />
                <Typography
                  variant="caption"
                  fontWeight={700}
                  fontSize="0.7rem">
                  {currentLang === "en" ? "AR" : "EN"}
                </Typography>
              </IconButton>
            </Tooltip>

            <Tooltip title={t("cart")}>
              <IconButton
                onClick={() => navigate("/cart")}
                sx={{
                  color: "#1B3A5C",
                  borderRadius: "8px",
                  "&:hover": { bgcolor: "#EAF0F8", color: "#1B3A5C" },
                }}>
                <Badge
                  badgeContent={cartCount}
                  showZero
                  sx={{
                    "& .MuiBadge-badge": {
                      bgcolor: "#C9A227",
                      color: "white",
                      fontWeight: 700,
                      fontSize: "0.68rem",
                    },
                  }}>
                  <CartIcon />
                </Badge>
              </IconButton>
            </Tooltip>

            {currentUser && (
              <Tooltip title={t("profile")}>
                <IconButton
                  onClick={() => navigate("/profile")}
                  sx={{
                    display: { xs: "none", md: "flex" },
                    color: "#1B3A5C",
                    borderRadius: "8px",
                    "&:hover": { bgcolor: "#EAF0F8", color: "#1B3A5C" },
                  }}>
                  <PersonIcon />
                </IconButton>
              </Tooltip>
            )}

            {currentUser && (
              <Tooltip title={t("logout")}>
                <IconButton
                  onClick={handleLogout}
                  sx={{
                    display: { xs: "none", md: "flex" },
                    color: "#1B3A5C",
                    borderRadius: "8px",
                    "&:hover": {
                      bgcolor: "rgba(185,28,28,0.06)",
                      color: "error.main",
                    },
                  }}>
                  <LogoutIcon />
                </IconButton>
              </Tooltip>
            )}

            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: "flex", md: "none" },
                color: "#1B3A5C",
                border: "1px solid #D4C5A9",
                borderRadius: "8px",
              }}>
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor={currentLang === "ar" ? "right" : "left"}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: "white",
            border: "none",
            boxShadow: "4px 0 24px rgba(26,18,8,0.12)",
          },
        }}>
        <Box sx={{ p: 3 }}>
          <Box display="flex" alignItems="center" gap={1.5} mb={2}>
            <Box
              sx={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg, #2A5280 0%, #1B3A5C 100%)",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}>
              <MenuBookIcon sx={{ color: "white", fontSize: 18 }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                color: "#1B3A5C",
                fontSize: "1.1rem",
              }}>
              {t("app_name")}
            </Typography>
          </Box>

          {currentUser && (
            <Box
              sx={{
                bgcolor: "#EAF0F8",
                borderRadius: 2,
                p: 1.5,
                mb: 2,
                border: "1px solid #D4C5A9",
              }}>
              <Typography
                variant="caption"
                color="text.secondary"
                fontWeight={500}>
                {currentUser.email}
              </Typography>
            </Box>
          )}

          <Divider sx={{ mb: 1 }} />

          <List sx={{ px: 0 }}>
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <ListItem key={link.path} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    onClick={() => {
                      navigate(link.path);
                      setDrawerOpen(false);
                    }}
                    selected={active}
                    sx={{
                      borderRadius: 2,
                      position: "relative",
                      "&.Mui-selected": {
                        bgcolor: "#EAF0F8",
                        color: "#1B3A5C",
                        "&::before": {
                          content: '""',
                          position: "absolute",
                          left: 0,
                          top: "20%",
                          bottom: "20%",
                          width: 3,
                          bgcolor: "#C9A227",
                          borderRadius: "0 2px 2px 0",
                        },
                      },
                      "&:hover": { bgcolor: "rgba(27,58,92,0.05)" },
                    }}>
                    <ListItemText
                      primary={link.label}
                      primaryTypographyProps={{
                        fontWeight: active ? 700 : 500,
                        fontSize: "0.9rem",
                        color: active ? "#1B3A5C" : "#3D2E1E",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>

          {currentUser && (
            <>
              <Divider sx={{ my: 1 }} />

              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={handleLogout}
                    sx={{
                      borderRadius: 2,
                      "&:hover": { bgcolor: "rgba(185,28,28,0.06)" },
                    }}>
                    <LogoutIcon
                      sx={{ mr: 1.5, color: "error.main" }}
                      fontSize="small"
                    />
                    <ListItemText
                      primary={t("logout")}
                      primaryTypographyProps={{
                        fontWeight: 500,
                        fontSize: "0.9rem",
                        color: "error.main",
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            </>
          )}
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;
