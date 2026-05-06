import { useState, useEffect } from "react";
import {
  Box, Typography, Container, Grid, Button,
  CircularProgress, Alert, Card, CardActionArea,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getBooksBySubject } from "../api/openLibrary";
import BookCard from "../components/BookCard";

const CATEGORIES = [
  { label: "Fiction",  value: "fiction",  emoji: "📖", gradient: "linear-gradient(145deg, #1B3A5C, #2A5280)" },
  { label: "Fantasy",  value: "fantasy",  emoji: "🧙", gradient: "linear-gradient(145deg, #4A235A, #7B2FBE)" },
  { label: "Science",  value: "science",  emoji: "🔬", gradient: "linear-gradient(145deg, #1A4731, #2D7A4F)" },
  { label: "History",  value: "history",  emoji: "🏛️", gradient: "linear-gradient(145deg, #7B3530, #A0522D)" },
  { label: "Romance",  value: "romance",  emoji: "💕", gradient: "linear-gradient(145deg, #8B1A4A, #C2185B)" },
  { label: "Thriller", value: "thriller", emoji: "🔪", gradient: "linear-gradient(145deg, #1A1208, #3D2E1E)" },
];

function SectionHeading({ children }) {
  return (
    <Box display="flex" alignItems="center" gap={2} mb={3}>
      <Typography
        variant="h5"
        fontWeight={700}
        sx={{ fontFamily: "'Playfair Display', serif", color: "#1A1208", whiteSpace: "nowrap" }}
      >
        {children}
      </Typography>
      <Box sx={{ flex: 1, height: "1px", bgcolor: "#D4C5A9" }} />
      <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#C9A227", flexShrink: 0 }} />
    </Box>
  );
}

function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadFeatured() {
      try {
        const data = await getBooksBySubject("fiction", 8);
        setFeaturedBooks(data);
      } catch {
        setError("Failed to load featured books.");
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  return (
    <Box>
      
      <Box
        sx={{
          background: "linear-gradient(150deg, #0D2137 0%, #1B3A5C 50%, #2A5280 100%)",
          color: "white",
          py: { xs: 10, md: 16 },
          px: 3,
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E\")",
          },
          "&::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 80
          },
        }}
      >
        
        <Box
          sx={{
            position: "absolute",
            top: "5%",
            right: "8%",
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(201,162,39,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "5%",
            left: "4%",
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(201,162,39,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <Box sx={{ position: "relative", zIndex: 1, maxWidth: 680, mx: "auto" }}>
          <Typography
            variant="overline"
            sx={{
              color: "#C9A227",
              letterSpacing: 4,
              fontSize: "0.7rem",
              fontWeight: 700,
              display: "block",
              mb: 2,
            }}
          >
            {t("welcome")}
          </Typography>

          <Typography
            variant="h2"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 800,
              fontSize: { xs: "2.6rem", md: "4rem" },
              lineHeight: 1.12,
              letterSpacing: -1,
              mb: 1,
            }}
          >
            {t("app_name")}
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontStyle: "italic",
              fontSize: { xs: "1.2rem", md: "1.6rem" },
              color: "rgba(255,255,255,0.65)",
              mb: 4,
            }}
          >
            {t("intro_headline")}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              opacity: 0.78,
              mb: 5,
              maxWidth: 460,
              mx: "auto",
              lineHeight: 1.75,
              fontSize: "1rem",
            }}
          >
            {t("intro_paragraph")}
          </Typography>

          <Box display="flex" gap={2} justifyContent="center" flexWrap="wrap">
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/browse")}
              sx={{
                bgcolor: "#C9A227",
                color: "white",
                fontWeight: 700,
                mr:5,
                px: 4,
                py: 1.6,
                fontSize: "1rem",
                borderRadius: "10px",
                boxShadow: "0 4px 20px rgba(201,162,39,0.45)",
                "&:hover": {
                  bgcolor: "#E4BE45",
                  boxShadow: "0 6px 28px rgba(201,162,39,0.55)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.2s ease",
                background: "none",
              }}
            >
              {t("browse_books")}
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/browse")}
              sx={{
                bgcolor: "#C9A227",
                color: "white",
                fontWeight: 700,
                px: 4,
                py: 1.6,
                fontSize: "1rem",
                borderRadius: "10px",
                boxShadow: "0 4px 20px rgba(201,162,39,0.45)",
                "&:hover": {
                  bgcolor: "#E4BE45",
                  boxShadow: "0 6px 28px rgba(201,162,39,0.55)",
                  transform: "translateY(-2px)",
                },
                transition: "all 0.2s ease",
                background: "none",
              }}
            >
              {t("explore_genres")}
            </Button>
          </Box>
        </Box>
      </Box>

      <Container maxWidth="xl" sx={{ py: 7 }}>

        
        <SectionHeading>{t("browse_by_genre")}</SectionHeading>

        <Grid container spacing={2} sx={{ mb: 8 }}>
          {CATEGORIES.map((cat) => (
            <Grid item xs={4} sm={2} key={cat.value}>
              <Card
                elevation={0}
                sx={{
                  cursor: "pointer",
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.1)",
                  transition: "transform 0.22s ease, box-shadow 0.22s ease",
                  "&:hover": {
                    transform: "translateY(-6px)",
                    boxShadow: "0 14px 36px rgba(26,18,8,0.2)",
                  },
                }}
                onClick={() => navigate(`/browse?genre=${cat.value}`)}
              >
                <CardActionArea
                  sx={{
                    background: cat.gradient,
                    py: { xs: 2.5, sm: 3.5 },
                    px: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 0.75,
                    minHeight: { xs: 100, sm: 130 },
                  }}
                >
                  <Typography fontSize={{ xs: 28, sm: 36 }}>{cat.emoji}</Typography>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    textAlign="center"
                    sx={{
                      color: "rgba(255,255,255,0.92)",
                      fontSize: { xs: "0.7rem", sm: "0.78rem" },
                      letterSpacing: 0.3,
                    }}
                  >
                    {cat.label}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>

        
        <SectionHeading>{t("featured_books")}</SectionHeading>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" mt={8} gap={2}>
            <CircularProgress size={48} sx={{ color: "#C9A227" }} />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {featuredBooks.map((book) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={book.key}>
                <BookCard book={book} />
              </Grid>
            ))}
          </Grid>
        )}

        
      </Container>
    </Box>
  );
}

export default Home;
