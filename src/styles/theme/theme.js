// theme/theme.js
import { createTheme } from "@mui/material/styles";

const baseTheme = createTheme({
  typography: {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',

    /* Apple Display Headings */
    h1: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: "52px",
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 700,
      fontSize: "40px",
      lineHeight: 1.18,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 600,
      fontSize: "30px",
      lineHeight: 1.22,
    },
    h4: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 600,
      fontSize: "22px",
      lineHeight: 1.28,
    },
    h5: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 600,
      fontSize: "18px",
      lineHeight: 1.35,
    },
    h6: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 600,
      fontSize: "16px",
      lineHeight: 1.4,
    },

    /* Apple Body Text */
    body1: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontSize: "17px",
      lineHeight: 1.55,
      fontWeight: 400,
      letterSpacing: "-0.01em",
    },

    body2: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontSize: "15px",
      lineHeight: 1.5,
      fontWeight: 400,
      letterSpacing: "-0.01em",
    },

    /* Apple Buttons */
    button: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 600,
      fontSize: "15px",
      letterSpacing: "-0.015em",
      textTransform: "none",
    },

    overline: {
      fontFamily: '"DM Sans", sans-serif',
      fontWeight: 500,
      fontSize: "12px",
      lineHeight: "16px",
      color: "#888",
      textRendering: "optimizeLegibility",
    },
    subtitle2: {
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "22px",
      color: "#666",
      textRendering: "optimizeLegibility",
    },
  },
  palette: {
    mode: "light",
    primary: {
      main: "#003FC1",
      dark: "#054ADA",
      contrastText: "#fff",
    },
    secondary: {
      main: "#F80",
      contrastText: "#fff",
    },
    background: {
      default: "#fff",
      paper: "#fff",
      blue: "#054ADA",
      darkBlue: "#003FC1",
    },
    text: {
      primary: "#000",
      secondary: "#054ADA",
    },
    common: {
      orange: "#F80",
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "none",
          background: "transparent",
          position: "fixed",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "transparent",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "999px",
          textTransform: "none",
          fontWeight: 600,
          padding: "12px 32px",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "'IBM Plex Sans', Arial, sans-serif",
          textTransform: "none",
          borderRadius: "999px",
          fontWeight: 600,
          padding: "12px 32px",
        },
        containedPrimary: {
          backgroundColor: "#F80",
          color: "#fff",
          borderRadius: "999px",
          fontWeight: 600,
          padding: "12px 32px",
          "&:hover": {
            backgroundColor: "#d96a00",
          },
        },
        containedSecondary: {
          backgroundColor: "#F80",
          color: "#fff",
          borderRadius: "999px",
          fontWeight: 600,
          padding: "12px 32px",
          "&:hover": {
            backgroundColor: "#d96a00",
          },
        },
        outlined: {
          borderRadius: "999px",
          fontWeight: 600,
          padding: "12px 32px",
        },
        text: {
          borderRadius: "999px",
          fontWeight: 600,
          padding: "12px 32px",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          "&.MuiTypography-h1, &.MuiTypography-h2, &.MuiTypography-h3, &.MuiTypography-h4, &.MuiTypography-h5, &.MuiTypography-h6":
            {
              fontFamily:
                "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
            },
          textRendering: "optimizeLegibility",
        },
      },
    },
  },
});
const theme = createTheme({
  ...baseTheme,
});

export const darkTheme = createTheme({
  ...baseTheme,
  palette: {
    ...baseTheme.palette,
    mode: "dark",
    background: {
      default: "#000",
      paper: "#171717",
    },
    text: {
      primary: "#fff",
      secondary: "#F80",
    },
  },
});

export default theme;
