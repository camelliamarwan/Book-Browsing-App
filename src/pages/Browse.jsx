import { useState, useEffect } from "react";
import {
  Box, Typography, Grid, Container, TextField,
  InputAdornment, CircularProgress, Alert,
  Chip, Stack, Select, MenuItem, FormControl, InputLabel
} from "@mui/material";
import { Search as SearchIcon } from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { searchBooks, getBooksBySubject } from "../api/openLibrary";
import BookCard from "../components/BookCard";

const GENRES = [
  { label: "All",     value: "fiction"  },
  { label: "Fantasy", value: "fantasy"  },
  { label: "Science", value: "science"  },
  { label: "History", value: "history"  },
  { label: "Romance", value: "romance"  },
  { label: "Thriller",value: "thriller" },
];

function Browse() {
  const { t } = useTranslation();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const genreFromUrl = params.get("genre");

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(genreFromUrl || "fiction");
  const [searching, setSearching] = useState(false);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    if (searchQuery.trim().length >= 3) return;
    async function loadBooks() {
      try {
        setLoading(true);
        setError("");
        const data = await getBooksBySubject(selectedGenre);
        setBooks(data);
      } catch {
        setError("Failed to load books.");
      } finally {
        setLoading(false);
      }
    }
    loadBooks();
  }, [selectedGenre, searchQuery]);

  useEffect(() => {
    if (searchQuery.trim().length < 3) return;
    const timer = setTimeout(async () => {
      try {
        setSearching(true);
        setError("");
        const data = await searchBooks(searchQuery);
        setBooks(data);
      } catch {
        setError("Search failed.");
      } finally {
        setSearching(false);
        setLoading(false);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === "title")  return (a.title || "").localeCompare(b.title || "");
    if (sortBy === "year")   return (b.first_publish_year || 0) - (a.first_publish_year || 0);
    if (sortBy === "rating") return (b.ratings_average || 0) - (a.ratings_average || 0);
    return 0;
  });

  return (
    <Box sx={{ bgcolor: "#F7F3EC", minHeight: "100vh" }}>
      <Box
        sx={{
          background: "linear-gradient(150deg, #0D2137 0%, #1B3A5C 100%)",
          color: "white",
          py: { xs: 5, md: 7 },
          px: 3,
          mb: 0,
        }}
      >
        <Container maxWidth="xl">
          <Typography
            variant="overline"
            sx={{ color: "#C9A227", letterSpacing: 4, fontSize: "0.7rem", fontWeight: 700 }}
          >
            {t("library_collection")}
          </Typography>
          <Typography
            variant="h4"
            fontWeight={700}
            sx={{
              fontFamily: "'Playfair Display', serif",
              mt: 0.5,
              mb: 0.5,
              fontSize: { xs: "1.8rem", md: "2.4rem" },
            }}
          >
            {t("browse_books")}
          </Typography>
          <Typography sx={{ opacity: 0.65, fontSize: "0.9rem" }}>
            {books.length} {t("titles_available")}
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 4 }}>

        <Box display="flex" gap={2} mb={3} flexWrap="wrap">
          <TextField
            placeholder={t("search")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            sx={{
              flexGrow: 1,
              minWidth: 200,
              "& .MuiOutlinedInput-root": {
                bgcolor: "white",
                borderRadius: "10px",
                boxShadow: "0 1px 4px rgba(26,18,8,0.06)",
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  {searching
                    ? <CircularProgress size={18} sx={{ color: "#C9A227" }} />
                    : <SearchIcon sx={{ color: "#7A6A5A" }} />}
                </InputAdornment>
              ),
            }}
          />
          <FormControl
            sx={{
              ml:1,
              minWidth: 160,
              "& .MuiOutlinedInput-root": {
                bgcolor: "white",
                borderRadius: "10px",
                boxShadow: "0 1px 4px rgba(26,18,8,0.06)",
              },
            }}
          >
            <InputLabel sx={{ color: "#7A6A5A" }}>Sort By</InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="default">Default</MenuItem>
              <MenuItem value="title">Title A–Z</MenuItem>
              <MenuItem value="year">Newest First</MenuItem>
              <MenuItem value="rating">Top Rated</MenuItem>
            </Select>
          </FormControl>
        </Box>

        {searchQuery.trim().length < 3 && (
          <Stack direction="row" spacing={1} flexWrap="wrap" mb={4} sx={{mb:2, mt:4}}>
            {GENRES.map((genre) => {
              const active = selectedGenre === genre.value;
              return (
                <Chip
                  key={genre.value}
                  label={genre.label}
                  onClick={() => setSelectedGenre(genre.value)}
                  sx={{
                    mb: 1,
                    fontWeight: active ? 700 : 500,
                    fontSize: "0.82rem",
                    height: 34,
                    px: 0.5,
                    cursor: "pointer",
                    ...(active
                      ? {
                          bgcolor: "#1B3A5C",
                          color: "white",
                          border: "1px solid #1B3A5C",
                          "&:hover": { bgcolor: "#0D2137" },
                        }
                      : {
                          bgcolor: "white",
                          color: "#5A4A3A",
                          border: "1px solid #D4C5A9",
                          "&:hover": {
                            bgcolor: "#EAF0F8",
                            borderColor: "#4A7BA7",
                            color: "#1B3A5C",
                          },
                        }),
                    transition: "all 0.18s ease",
                  }}
                />
              );
            })}
          </Stack>
        )}

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        {searchQuery.trim().length >= 3 && !searching && (
          <Box
            sx={{
              mb: 3,
              px: 2,
              py: 1.5,
              bgcolor: "#EAF0F8",
              borderRadius: 2,
              border: "1px solid #D4C5A9",
              display: "inline-block",
            }}
          >
            <Typography variant="body2" sx={{ color: "#1B3A5C", fontWeight: 500 }}>
              {books.length} results for{" "}
              <Box component="span" sx={{ fontWeight: 700, fontStyle: "italic" }}>
                "{searchQuery}"
              </Box>
            </Typography>
          </Box>
        )}

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" mt={10} gap={2}>
            <CircularProgress size={52} sx={{ color: "#C9A227" }} />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {sortedBooks.map((book) => (
              <Grid item xs={6} sm={4} md={3} lg={2} key={book.key}>
                <BookCard book={book} />
              </Grid>
            ))}
            {sortedBooks.length === 0 && (
              <Grid item xs={12}>
                <Box
                  textAlign="center"
                  mt={8}
                  sx={{
                    py: 8,
                    borderRadius: 3,
                    border: "2px dashed #D4C5A9",
                    bgcolor: "rgba(255,255,255,0.5)",
                  }}
                >
                  <Typography variant="h4" sx={{ mb: 1 }}>📚</Typography>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "'Playfair Display', serif",
                      color: "#5A4A3A",
                      fontWeight: 600,
                    }}
                  >
                    No books found
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={1}>
                    Try a different search term or genre
                  </Typography>
                </Box>
              </Grid>
            )}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

export default Browse;
