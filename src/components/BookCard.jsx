import {
  Card, CardMedia, CardContent, CardActions,
  Typography, Button, Box, Chip, Rating
} from "@mui/material";
import { ShoppingCart as CartIcon, CheckCircle as CheckIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTranslation } from "react-i18next";
import { getCoverUrl } from "../api/openLibrary";

function BookCard({ book }) {
  const { addToCart, cartItems } = useCart();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const title  = book.title || "Unknown Title";
  const author = book.author_name?.[0] || book.authors?.[0]?.name || "Unknown Author";
  const coverId = book.cover_i || book.cover_id;
  const year   = book.first_publish_year || book.first_publish_date || "";
  const rating = book.ratings_average ? parseFloat(book.ratings_average.toFixed(1)) : null;
  const bookKey = book.key;

  const alreadyInCart = cartItems.some((item) => item.key === bookKey);

  function handleAddToCart(e) {
    e.stopPropagation();
    addToCart({ key: bookKey, title, author, coverId, year, price: 9.99 });
  }

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        borderRadius: "12px",
        border: "1px solid #E8DDCA",
        boxShadow: "0 2px 12px rgba(26,18,8,0.07), 0 1px 3px rgba(26,18,8,0.04)",
        transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
        overflow: "hidden",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 3,
          bgcolor: "#C9A227",
          zIndex: 1,
        },
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0 16px 40px rgba(27,58,92,0.14), 0 4px 12px rgba(26,18,8,0.08)",
          borderColor: "#C9A227",
        },
      }}
      onClick={() => navigate(`/book${bookKey}`)}
    >
      
      <CardMedia
        component="img"
        image={getCoverUrl(coverId)}
        alt={title}
        sx={{
          height: 230,
          objectFit: "cover",
          borderBottom: "1px solid #E8DDCA",
        }}
      />

      
      <CardContent sx={{ flexGrow: 1, px: 2.5, pt: 2, pb: 1 }}>
        <Typography
          variant="subtitle1"
          fontWeight={700}
          gutterBottom
          noWrap
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.95rem",
            color: "#1A1208",
            lineHeight: 1.3,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          noWrap
          sx={{ color: "#7A6A5A", fontStyle: "italic", fontSize: "0.82rem" }}
        >
          {author}
        </Typography>
        {year && (
          <Typography
            variant="caption"
            sx={{ color: "#9A8A7A", fontSize: "0.75rem", display: "block", mt: 0.25 }}
          >
            {year}
          </Typography>
        )}
        {rating && (
          <Box display="flex" alignItems="center" gap={0.5} mt={0.75}>
            <Rating
              value={rating}
              max={5}
              precision={0.1}
              size="small"
              readOnly
              sx={{ "& .MuiRating-iconFilled": { color: "#C9A227" } }}
            />
            <Typography
              variant="caption"
              sx={{ color: "#5A4A3A", fontWeight: 600, fontSize: "0.75rem" }}
            >
              {rating}
            </Typography>
          </Box>
        )}
      </CardContent>

      
      <CardActions sx={{ px: 2.5, pb: 2, pt: 0.5 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
          <Chip
            label="$9.99"
            size="small"
            sx={{
              position: "absolute", top: 10, right: 10,
              bgcolor: "#FBF4DC",
              color: "#9A7A18",
              border: "1px solid #E4BE45",
              fontWeight: 700,
              fontSize: "0.78rem",
              height: 24,
            }}
          />
          <Button
            size="small"
            variant={alreadyInCart ? "outlined" : "contained"}
            startIcon={alreadyInCart ? <CheckIcon sx={{ fontSize: "0.85rem !important" }} /> : <CartIcon sx={{ fontSize: "0.85rem !important" }} />}
            onClick={handleAddToCart}
            disabled={alreadyInCart}
            sx={{
              fontSize: "0.75rem",
              fontWeight: 600,
              px: 1.5,
              py: 0.5,
              borderRadius: "7px",
              ...(alreadyInCart
                ? {
                    color: "#2D7A4F",
                    borderColor: "#2D7A4F",
                    "&.Mui-disabled": { color: "#2D7A4F", borderColor: "#2D7A4F", opacity: 0.75 },
                  }
                : {
                    background: "linear-gradient(135deg, #2A5280 0%, #1B3A5C 100%)",
                    boxShadow: "0 2px 6px rgba(27,58,92,0.25)",
                    color: "white",
                    "&:hover": {
                      background: "linear-gradient(135deg, #1B3A5C 0%, #0D2137 100%)",
                      boxShadow: "0 4px 12px rgba(27,58,92,0.35)",
                    },
                  }),
            }}
          >
            {alreadyInCart ? "Added" : t("add_to_cart")}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default BookCard;
