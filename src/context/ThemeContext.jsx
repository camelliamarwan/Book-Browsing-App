/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useMemo } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { prefixer } from "stylis";
import rtlPlugin from "stylis-plugin-rtl";
import { useTranslation } from "react-i18next";

const ThemeContext = createContext();

// cache for LTR (default)
const ltrCache = createCache({ key: "muiltr" });

// cache for RTL (Arabic)
const rtlCache = createCache({
  key: "muirtl",
  stylisPlugins: [prefixer, rtlPlugin],
});

export function ThemeContextProvider({ children }) {
  const [mode, setMode] = useState("light");
  const { i18n } = useTranslation();

  const isRTL = i18n.language === "ar";

  function toggleLanguage() {
    const newLang = i18n.language === "en" ? "ar" : "en";
    i18n.changeLanguage(newLang);
    document.dir = newLang === "ar" ? "rtl" : "ltr";
  }

  function toggleMode() {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  }

  const theme = useMemo(
    () =>
      createTheme({
        direction: isRTL ? "rtl" : "ltr",
        palette: {
          mode,
          primary: {
            main: "#1B3A5C",
            light: "#4A7BA7",
            dark: "#0D2137",
            contrastText: "#FFFFFF",
          },
          secondary: {
            main: "#C9A227",
            light: "#E4BE45",
            dark: "#9A7A18",
            contrastText: "#1A1208",
          },
          success: { main: "#2D7A4F", light: "#E6F4ED" },
          error: { main: "#B91C1C" },
          background: {
            default: mode === "light" ? "#F7F3EC" : "#0D1117",
            paper:   mode === "light" ? "#FFFFFF"  : "#161B22",
          },
          text: {
            primary:   mode === "light" ? "#1A1208" : "#E8DDD0",
            secondary: mode === "light" ? "#5A4A3A" : "#9E8E7E",
          },
          divider: "#D4C5A9",
        },
        typography: {
          fontFamily: "'Inter', 'DM Sans', sans-serif",
          h1: { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 800 },
          h2: { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 },
          h3: { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 },
          h4: { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700 },
          h5: { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 },
          h6: { fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 },
          subtitle1: { fontWeight: 600 },
          button: { fontWeight: 600, textTransform: "none", letterSpacing: 0.3 },
        },
        shape: { borderRadius: 8 },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                borderRadius: 8,
                fontWeight: 600,
                textTransform: "none",
                letterSpacing: 0.3,
                transition: "all 0.2s ease",
              },
              containedPrimary: {
                background: "linear-gradient(135deg, #2A5280 0%, #1B3A5C 100%)",
                boxShadow: "0 2px 8px rgba(27,58,92,0.25)",
                "&:hover": {
                  background: "linear-gradient(135deg, #1B3A5C 0%, #0D2137 100%)",
                  boxShadow: "0 4px 16px rgba(27,58,92,0.35)",
                  transform: "translateY(-1px)",
                },
              },
              containedSecondary: {
                background: "linear-gradient(135deg, #E4BE45 0%, #C9A227 100%)",
                boxShadow: "0 2px 8px rgba(201,162,39,0.30)",
                color: "#1A1208",
                "&:hover": {
                  background: "linear-gradient(135deg, #C9A227 0%, #9A7A18 100%)",
                  boxShadow: "0 4px 16px rgba(201,162,39,0.40)",
                  transform: "translateY(-1px)",
                },
              },
              outlinedPrimary: {
                borderColor: "#1B3A5C",
                "&:hover": {
                  bgcolor: "rgba(27,58,92,0.06)",
                  borderColor: "#0D2137",
                },
              },
            },
          },
          MuiCard: {
            styleOverrides: {
              root: {
                boxShadow: "0 2px 16px rgba(26,18,8,0.08), 0 1px 4px rgba(26,18,8,0.04)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                backgroundImage: "none",
              },
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: { backgroundImage: "none" },
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
              },
            },
          },
          MuiTextField: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-root": {
                  borderRadius: 8,
                  backgroundColor: "#FFFFFF",
                  "& fieldset": { borderColor: "#D4C5A9" },
                  "&:hover fieldset": { borderColor: "#4A7BA7" },
                  "&.Mui-focused fieldset": { borderColor: "#1B3A5C" },
                },
                "& .MuiInputLabel-root": { color: "#7A6A5A" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#1B3A5C" },
              },
            },
          },
          MuiAppBar: {
            styleOverrides: {
              root: { backgroundImage: "none" },
            },
          },
          MuiDivider: {
            styleOverrides: {
              root: { borderColor: "#D4C5A9" },
            },
          },
        },
      }),
    [isRTL, mode]
  );

  const value = { toggleLanguage, toggleMode, isRTL, mode, currentLang: i18n.language };

  return (
    <ThemeContext.Provider value={value}>
      <CacheProvider value={isRTL ? rtlCache : ltrCache}>
        <ThemeProvider theme={theme}>
          {children}
        </ThemeProvider>
      </CacheProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeContext() {
  return useContext(ThemeContext);
}
