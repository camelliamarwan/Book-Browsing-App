import {
  Container, Box, Typography, Button, Divider,
  IconButton, Paper, Grid, Chip
} from "@mui/material";
import {
  Delete as DeleteIcon,
  ShoppingCart as CartIcon,
  ArrowBack as BackIcon,
} from "@mui/icons-material";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getCoverUrl } from "../api/openLibrary";

function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const total = (cartItems.length * 9.99).toFixed(2);

  if (cartItems.length === 0) {
    return (
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "#F7F3EC",
        }}
      >
        <Box textAlign="center" maxWidth={420} px={3}>
          <Box
            sx={{
              width: 100,
              height: 100,
              bgcolor: "#EAF0F8",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
            }}
          >
            <CartIcon sx={{ fontSize: 50, color: "#4A7BA7" }} />
          </Box>
          <Typography
            variant="h5"
            fontWeight={700}
            gutterBottom
            sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208" }}
          >
            {t("cart_empty")}
          </Typography>
          <Typography sx={{ color: "#7A6A5A", mb: 4, lineHeight: 1.7 }}>
            {t("cart_is_still_empty")}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate("/browse")}
            startIcon={<BackIcon />}
            sx={{ borderRadius: "10px", py: 1.4, px: 4 }}
          >
            {t("browse_books")}
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: "#F7F3EC", minHeight: "100vh" }}>
      <Box
        sx={{
          background: "linear-gradient(150deg, #0D2137 0%, #1B3A5C 100%)",
          py: { xs: 4, md: 5 },
          px: 3,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#C9A227", letterSpacing: 4, fontSize: "0.7rem", fontWeight: 700 }}
          >
            Shopping Bag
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
            {t("cart")}
            
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>

          <Grid item xs={12} md={8}>
            <Paper
              elevation={0}
              sx={{
                border: "1px solid #E8DDCA",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 2px 16px rgba(26,18,8,0.06)",
              }}
            >
              {cartItems.map((item, index) => (
                <Box key={item.key}>
                  <Box
                    display="flex"
                    alignItems="center"
                    gap={2.5}
                    sx={{ px: 3, py: 2.5 }}
                  >
                    <Box
                      component="img"
                      src={getCoverUrl(item.coverId, "S")}
                      alt={item.title}
                      sx={{
                        width: 60,
                        height: 90,
                        objectFit: "cover",
                        borderRadius: "8px",
                        flexShrink: 0,
                        boxShadow: "0 2px 8px rgba(26,18,8,0.15)",
                        border: "1px solid #E8DDCA",
                      }}
                    />

                    <Box flexGrow={1} minWidth={0}>
                      <Typography
                        variant="subtitle1"
                        fontWeight={700}
                        noWrap
                        sx={{
                          fontFamily: "'Playfair Display', serif",
                          color: "#1A1208",
                          fontSize: "0.97rem",
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{ color: "#7A6A5A", fontStyle: "italic", fontSize: "0.83rem" }}
                      >
                        {item.author}
                      </Typography>
                      {item.year && (
                        <Typography variant="caption" sx={{ color: "#9A8A7A" }}>
                          {item.year}
                        </Typography>
                      )}
                    </Box>

                    {/* Price + Delete */}
                    <Box
                      textAlign="right"
                      flexShrink={0}
                      display="flex"
                      flexDirection="column"
                      alignItems="flex-end"
                      gap={1}
                    >
                      <Chip
                        label="$9.99"
                        size="small"
                        sx={{
                          bgcolor: "#FBF4DC",
                          color: "#9A7A18",
                          border: "1px solid #E4BE45",
                          fontWeight: 700,
                          fontSize: "0.8rem",
                        }}
                      />
                      <IconButton
                        size="small"
                        onClick={() => removeFromCart(item.key)}
                        sx={{
                          color: "#B91C1C",
                          "&:hover": { bgcolor: "rgba(185,28,28,0.08)" },
                          borderRadius: "8px",
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                  {index < cartItems.length - 1 && (
                    <Divider sx={{ borderColor: "#F0EAE0", mx: 3 }} />
                  )}
                </Box>
              ))}
            </Paper>

            <Box mt={2}>
              <Button
                variant="outlined"
                onClick={clearCart}
                sx={{
                  mt:1,
                  borderColor: "#D4C5A9",
                  color: "#7A6A5A",
                  borderRadius: "8px",
                  "&:hover": { borderColor: "#B91C1C", color: "#B91C1C", bgcolor: "rgba(185,28,28,0.04)" },
                }}
              >
                {t("clear_cart")}
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                position: "sticky",
                top: 84,
                border: "1px solid #E8DDCA",
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(26,18,8,0.08)",
                bgcolor: "white",
              }}
            >
              <Typography
                variant="h6"
                fontWeight={700}
                gutterBottom
                sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208" }}
              >
                {t("order_summary")}
              </Typography>
              <Divider sx={{ mb: 2.5, borderColor: "#E8DDCA" }} />

              <Box display="flex" justifyContent="space-between" mb={1.5}>
                <Typography sx={{ color: "#7A6A5A", fontSize: "0.9rem" }}>
                  {t("items")} ({cartItems.length})
                </Typography>
                <Typography fontWeight={600} sx={{ color: "#1A1208", fontSize: "0.9rem" }}>
                  ${total}
                </Typography>
              </Box>

              <Box display="flex" justifyContent="space-between" mb={1.5}>
                <Typography sx={{ color: "#7A6A5A", fontSize: "0.9rem" }}>{t("shipping")}</Typography>
                <Typography fontWeight={700} sx={{ color: "#2D7A4F", fontSize: "0.9rem" }}>
                  {t("free")}
                </Typography>
              </Box>

              <Divider sx={{ my: 2.5, borderColor: "#E8DDCA" }} />

              <Box display="flex" justifyContent="space-between" mb={3.5}>
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208" }}
                >
                  {t("total")}
                </Typography>
                <Typography
                  variant="h6"
                  fontWeight={800}
                  sx={{ color: "#9A7A18", fontFamily: "'Inter', sans-serif" }}
                >
                  ${total}
                </Typography>
              </Box>

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={() => navigate("/checkout")}
                sx={{ py: 1.5, borderRadius: "10px", fontSize: "0.97rem", mb: 1.5 }}
              >
                {t("checkout")} →
              </Button>

              <Button
                variant="text"
                fullWidth
                onClick={() => navigate("/browse")}
                startIcon={<BackIcon sx={{ fontSize: "0.9rem" }} />}
                sx={{
                  color: "#5A4A3A",
                  fontSize: "0.85rem",
                  "&:hover": { bgcolor: "rgba(27,58,92,0.04)" },
                }}
              >
                {t("continue_shopping")}
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Cart;
