import { useState, useEffect } from "react";
import {
  Box, Container, Grid, Typography, Button,
  CircularProgress, Alert, Chip, Divider
} from "@mui/material";
import {
  ArrowBack as BackIcon,
  ShoppingCart as CartIcon,
  CheckCircle as CheckIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  MenuBook as PagesIcon,
} from "@mui/icons-material";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useCart } from "../context/CartContext";
import { getBookDetails, getAuthorDetails, getCoverUrl } from "../api/openLibrary";

function BookDetail() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { cartItems, addToCart } = useCart();

  const params = useParams();
  const workKey = "/" + params["*"];

  const [book, setBook] = useState(null);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const alreadyInCart = cartItems.some((item) => item.key === workKey);

  useEffect(() => {
    async function loadBook() {
      try {
        setLoading(true);
        setError("");
        const bookData = await getBookDetails(workKey);
        setBook(bookData);
        if (bookData.authors?.[0]?.author?.key) {
          const authorData = await getAuthorDetails(bookData.authors[0].author.key);
          setAuthor(authorData);
        }
      } catch {
        setError("Failed to load book details.");
      } finally {
        setLoading(false);
      }
    }
    loadBook();
  }, [workKey]);

  function getDescription() {
    if (!book?.description) return "No description available.";
    if (typeof book.description === "string") return book.description;
    if (typeof book.description === "object") return book.description.value;
    return "No description available.";
  }

  const coverId = book?.covers?.[0];

  function handleAddToCart() {
    addToCart({
      key: workKey,
      title: book.title,
      author: author?.name || "Unknown Author",
      coverId,
      price: 9.99,
    });
  }

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh" gap={2}>
        <CircularProgress size={52} sx={{ color: "#C9A227" }} />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>{error}</Alert>
        <Button startIcon={<BackIcon />} onClick={() => navigate(-1)} variant="outlined">
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "#F7F3EC", minHeight: "100vh" }}>
      <Box
        sx={{
          background: "linear-gradient(150deg, #0D2137 0%, #1B3A5C 100%)",
          py: { xs: 4, md: 6 },
          px: 3,
          mb: 0,
        }}
      >
        <Container maxWidth="lg">
          <Button
            startIcon={<BackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              color: "rgba(255,255,255,0.75)",
              mb:5,
              mr:2,
              position:'relative',
              fontWeight: 500,
              "&:hover": { color: "white", bgcolor: "rgba(255,255,255,0.08)" },
            }}
          >
            Back
          </Button>
          <Typography
            variant="overline"
            sx={{ color: "#C9A227", left:200, bottom:460,  letterSpacing: 4, fontSize: "0.7rem", fontWeight: 700, position:'absolute' }}
          >
            Book Details
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              color: "white",
              mt: 0.1,
              fontSize: { xs: "1.6rem", md: "2.2rem" },
              maxWidth: 700,
            }}
          >
            {book?.title}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Grid container spacing={5}>

          <Grid item xs={12} md={4}>
            <Box
              sx={{
                position: "sticky",
                top: 90,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 3,
              }}
            >
              <Box
                component="img"
                src={getCoverUrl(coverId, "L")}
                alt={book?.title}
                sx={{
                  width: "100%",
                  maxWidth: 280,
                  borderRadius: "14px",
                  boxShadow: "0 20px 60px rgba(26,18,8,0.22), 0 4px 16px rgba(26,18,8,0.12)",
                  objectFit: "cover",
                  border: "3px solid #E8DDCA",
                }}
              />

              <Box
                sx={{
                  bgcolor: "#FBF4DC",
                  border: "2px solid #E4BE45",
                  borderRadius: "12px",
                  px: 4,
                  py: 1.5,
                  textAlign: "center",
                }}
              >
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, color: "#9A7A18", fontFamily: "'Inter', sans-serif" }}
                >
                  $9.99
                </Typography>
                <Typography variant="caption" sx={{ color: "#7A6A5A" }}>
                  Digital Edition
                </Typography>
              </Box>

              <Button
                fullWidth
                size="large"
                variant={alreadyInCart ? "outlined" : "contained"}
                startIcon={alreadyInCart ? <CheckIcon /> : <CartIcon />}
                onClick={handleAddToCart}
                disabled={alreadyInCart}
                sx={{
                  maxWidth: 280,
                  py: 1.5,
                  borderRadius: "10px",
                  fontSize: "0.95rem",
                  ...(alreadyInCart
                    ? {
                        color: "#2D7A4F",
                        borderColor: "#2D7A4F",
                        "&.Mui-disabled": { color: "#2D7A4F", borderColor: "#2D7A4F", opacity: 0.75 },
                      }
                    : {}),
                }}
              >
                {alreadyInCart ? "Added to Cart" : t("add_to_cart")}
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={8}>
            <Box
              sx={{
                bgcolor: "white",
                borderRadius: "16px",
                p: { xs: 3, md: 5 },
                border: "1px solid #E8DDCA",
                boxShadow: "0 2px 16px rgba(26,18,8,0.06)",
              }}
            >
              {author && (
                <Box display="flex" alignItems="center" gap={1} mb={3}>
                  <PersonIcon sx={{ color: "#C9A227", fontSize: 18 }} />
                  <Typography
                    variant="h6"
                    sx={{ color: "#5A4A3A", fontWeight: 500, fontStyle: "italic", fontSize: "1rem" }}
                  >
                    {author.name}
                  </Typography>
                </Box>
              )}

              <Box display="flex" flexWrap="wrap" gap={1} mb={3}>
                {book?.first_publish_date && (
                  <Chip
                    icon={<CalendarIcon sx={{ fontSize: "0.9rem !important" }} />}
                    label={book.first_publish_date}
                    size="small"
                    sx={{
                      bgcolor: "#EAF0F8",
                      color: "#1B3A5C",
                      border: "1px solid #D4C5A9",
                      fontWeight: 600,
                    }}
                  />
                )}
                {book?.number_of_pages && (
                  <Chip
                    icon={<PagesIcon sx={{ fontSize: "0.9rem !important" }} />}
                    label={`${book.number_of_pages} pages`}
                    size="small"
                    sx={{
                      bgcolor: "#EAF0F8",
                      color: "#1B3A5C",
                      border: "1px solid #D4C5A9",
                      fontWeight: 600,
                    }}
                  />
                )}
              </Box>

              {book?.subjects?.length > 0 && (
                <Box mb={4}>
                  <Typography
                    variant="overline"
                    sx={{ color: "#7A6A5A", letterSpacing: 2, fontSize: "0.68rem", fontWeight: 700 }}
                  >
                    Subjects
                  </Typography>
                  <Box display="flex" flexWrap="wrap" gap={1} mt={1}>
                    {book.subjects.slice(0, 8).map((subject, i) => (
                      <Chip
                        key={i}
                        label={subject}
                        size="small"
                        onClick={() => navigate(`/browse?genre=${subject.toLowerCase()}`)}
                        sx={{
                          bgcolor: "#F7F3EC",
                          color: "#3D2E1E",
                          border: "1px solid #D4C5A9",
                          cursor: "pointer",
                          fontWeight: 500,
                          fontSize: "0.75rem",
                          "&:hover": { bgcolor: "#FBF4DC", borderColor: "#C9A227", color: "#9A7A18" },
                          transition: "all 0.15s ease",
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              <Divider sx={{ my: 3, borderColor: "#E8DDCA" }} />


              <Typography
                variant="overline"
                sx={{ color: "#7A6A5A", letterSpacing: 2, fontSize: "0.68rem", fontWeight: 700 }}
              >
                About this book
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "#3D2E1E",
                  lineHeight: 1.9,
                  whiteSpace: "pre-line",
                  mt: 1.5,
                  fontSize: "0.97rem",
                }}
              >
                {getDescription()}
              </Typography>

              {author?.bio && (
                <>
                  <Divider sx={{ my: 4, borderColor: "#E8DDCA" }} />
                  <Typography
                    variant="overline"
                    sx={{ color: "#7A6A5A", letterSpacing: 2, fontSize: "0.68rem", fontWeight: 700 }}
                  >
                    About the Author
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ color: "#3D2E1E", lineHeight: 1.9, mt: 1.5, fontSize: "0.97rem" }}
                  >
                    {typeof author.bio === "string" ? author.bio : author.bio?.value}
                  </Typography>
                </>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default BookDetail;
