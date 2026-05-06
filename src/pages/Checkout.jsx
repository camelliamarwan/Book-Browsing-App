import { useState } from "react";
import {
  Container, Box, Typography, Button, Divider,
  Paper, Grid, Alert, CircularProgress
} from "@mui/material";
import {
  CheckCircle as CheckIcon,
  ArrowBack as BackIcon,
  Lock as LockIcon,
  ShoppingBag as BagIcon,
} from "@mui/icons-material";
import {
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getCoverUrl } from "../api/openLibrary";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      fontSize: "16px",
      color: "#1A1208",
      fontFamily: "'Inter', sans-serif",
      fontWeight: "400",
      "::placeholder": { color: "#9A8A7A" },
    },
    invalid: { color: "#B91C1C" },
  },
};

function Checkout() {
  const { cartItems, clearCart } = useCart();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const total = (cartItems.length * 9.99).toFixed(2);

  async function handleSubmit() {
    if (!stripe || !elements) return;
    const cardElement = elements.getElement(CardElement);
    if (!cardElement) return;

    try {
      setLoading(true);
      setError("");
      const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card: cardElement,
      });
      if (stripeError) {
        setError(stripeError.message);
        return;
      }
      console.log("PaymentMethod created:", paymentMethod.id);
      await new Promise((res) => setTimeout(res, 1500));
      clearCart();
      setSuccess(true);
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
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
        <Box textAlign="center" maxWidth={480} px={3}>
          <Box
            sx={{
              width: 110,
              height: 110,
              bgcolor: "#E6F4ED",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
              border: "3px solid #2D7A4F",
            }}
          >
            <CheckIcon sx={{ fontSize: 60, color: "#2D7A4F" }} />
          </Box>
          <Typography
            variant="h4"
            fontWeight={700}
            gutterBottom
            sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208" }}
          >
            {t("payment_success")}
          </Typography>
          <Typography sx={{ color: "#7A6A5A", mb: 5, lineHeight: 1.7 }}>
            Thank you for your purchase! Your books are ready to read.
          </Typography>
          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/home")}
              sx={{ borderRadius: "10px", px: 4, py: 1.4 }}
            >
              Back to Home
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/browse")}
              sx={{ borderRadius: "10px", px: 4, py: 1.4, borderColor: "#D4C5A9", color: "#3D2E1E" }}
            >
              Browse More
            </Button>
          </Box>
        </Box>
      </Box>
    );
  }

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
        <Box textAlign="center">
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208" }}
          >
            {t("cart_empty")}
          </Typography>
          <Button
            variant="contained"
            onClick={() => navigate("/browse")}
            sx={{ mt: 2, borderRadius: "10px" }}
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
          <Button
            startIcon={<BackIcon />}
            onClick={() => navigate("/cart")}
            sx={{
              color: "rgba(255,255,255,0.75)",
              mb: 2,
              "&:hover": { color: "white", bgcolor: "rgba(255,255,255,0.08)" },
            }}
          >
            Back to Cart
          </Button>
          <Typography
            variant="overline"
            sx={{ color: "#C9A227", letterSpacing: 4, fontSize: "0.7rem", fontWeight: 700 }}
          >
            Secure Payment
          </Typography>
          <Typography
            variant="h4"
            fontWeight={700}
            sx={{ fontFamily: "'Playfair Display', serif", color: "white", mt: 0.5 }}
          >
            {t("checkout")}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={4}>

          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4.5 },
                border: "1px solid #E8DDCA",
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(26,18,8,0.07)",
              }}
            >
              <Box display="flex" alignItems="center" gap={1.5} mb={0.5}>
                <BagIcon sx={{ color: "#1B3A5C", fontSize: 22 }} />
                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208" }}
                >
                  {t("payment_details")}
                </Typography>
              </Box>

              <Box
                sx={{
                  bgcolor: "#EAF0F8",
                  border: "1px solid #D4C5A9",
                  borderRadius: 2,
                  p: 2,
                  mb: 3,
                }}
              >
                <Typography variant="body2" sx={{ color: "#1B3A5C", fontWeight: 500 }}>
                  🧪 Test mode — use card{" "}
                  <Box component="span" sx={{ fontWeight: 700, fontFamily: "monospace" }}>
                    4242 4242 4242 4242
                  </Box>{" "}
                  with any future date and any 3-digit CVC.
                </Typography>
              </Box>

              <Divider sx={{ mb: 3, borderColor: "#E8DDCA" }} />

              <Typography
                variant="caption"
                sx={{
                  color: "#7A6A5A",
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  textTransform: "uppercase",
                  fontSize: "0.68rem",
                  mb: 1,
                  display: "block",
                }}
              >
                {t("card_info")}
              </Typography>
              <Box
                sx={{
                  border: "1.5px solid #D4C5A9",
                  borderRadius: "10px",
                  p: 2.5,
                  mb: 3,
                  bgcolor: "white",
                  transition: "border-color 0.2s ease",
                  "&:focus-within": { borderColor: "#1B3A5C", boxShadow: "0 0 0 3px rgba(27,58,92,0.08)" },
                }}
              >
                <CardElement options={CARD_ELEMENT_OPTIONS} />
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}

              <Button
                variant="contained"
                fullWidth
                size="large"
                onClick={handleSubmit}
                disabled={loading || !stripe}
                startIcon={loading ? null : <LockIcon sx={{ fontSize: "1rem !important" }} />}
                sx={{ py: 1.6, borderRadius: "10px", fontSize: "1rem", mb: 2 }}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  `${t("pay_now")} — $${total}`
                )}
              </Button>

              <Box display="flex" alignItems="center" justifyContent="center" gap={0.75}>
                <LockIcon sx={{ fontSize: 14, color: "#7A6A5A" }} />
                <Typography variant="caption" sx={{ color: "#7A6A5A", fontSize: "0.75rem" }}>
                  Secured by Stripe. Your card details are encrypted.
                </Typography>
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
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

              <Box display="flex" flexDirection="column" gap={2} mb={3}>
                {cartItems.map((item) => (
                  <Box key={item.key} display="flex" gap={2} alignItems="center">
                    <Box
                      component="img"
                      src={getCoverUrl(item.coverId, "S")}
                      alt={item.title}
                      sx={{
                        width: 46,
                        height: 66,
                        objectFit: "cover",
                        borderRadius: "6px",
                        flexShrink: 0,
                        boxShadow: "0 2px 6px rgba(26,18,8,0.12)",
                        border: "1px solid #E8DDCA",
                      }}
                    />
                    <Box flexGrow={1} minWidth={0}>
                      <Typography
                        variant="body2"
                        fontWeight={700}
                        noWrap
                        sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208", fontSize: "0.85rem" }}
                      >
                        {item.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: "#7A6A5A", fontStyle: "italic" }}>
                        {item.author}
                      </Typography>
                    </Box>
                    <Typography variant="body2" fontWeight={700} sx={{ color: "#9A7A18", flexShrink: 0 }}>
                      $9.99
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Divider sx={{ mb: 2, borderColor: "#E8DDCA" }} />

              <Box display="flex" justifyContent="space-between" mb={1.5}>
                <Typography sx={{ color: "#7A6A5A", fontSize: "0.9rem" }}>{t("subtotal")}</Typography>
                <Typography fontWeight={600} sx={{ fontSize: "0.9rem" }}>${total}</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography sx={{ color: "#7A6A5A", fontSize: "0.9rem" }}>{t("shipping")}</Typography>
                <Typography fontWeight={700} sx={{ color: "#2D7A4F", fontSize: "0.9rem" }}>{t("free")}</Typography>
              </Box>

              <Divider sx={{ mb: 2.5, borderColor: "#E8DDCA" }} />

              <Box display="flex" justifyContent="space-between">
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
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Checkout;
