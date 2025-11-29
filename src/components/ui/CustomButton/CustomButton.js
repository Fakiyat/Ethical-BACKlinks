import { styled } from "@mui/material/styles";
import { Box } from "@mui/material";

const StyledButton = styled(Box)(
  ({ theme, variant = "primary", fullWidth = false }) => ({
    // Base Styles
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    cursor: "pointer",
    userSelect: "none",
    borderRadius: "50px",
    padding: variant === "primary" ? "9px 28px" : "12px 28px",
    fontSize: "1rem",
    fontWeight: 600,
    textDecoration: "none",
    fontFamily: "'Factor A', -apple-system, BlinkMacSystemFont, sans-serif",
    transition: "all 0.25s ease",
    width: fullWidth ? "100%" : "auto",
    position: "relative",
    overflow: "hidden",

    // Background + Color
    background:
      variant === "primary"
        ? "linear-gradient(45deg, #F80, #FFB84D)"
        : "transparent",
    color: variant === "primary" ? "#fff" : "#054ADA",
    border: variant === "primary" ? "none" : "2px solid #054ADA",

    // Improved Shadow
    boxShadow:
      variant === "primary"
        ? "0 6px 24px rgba(255, 136, 0, 0.35)"
        : "0 0px 0px rgba(0,0,0,0)",

    // Hover State
    "&:hover": {
      transform: "translateY(-3px)",
      background:
        variant === "primary"
          ? "linear-gradient(45deg, #FFB84D, #F80)"
          : "#054ADA",
      color: "#fff",
      boxShadow:
        variant === "primary"
          ? "0 12px 36px rgba(255, 136, 0, 0.45)"
          : "0 8px 30px rgba(5, 74, 218, 0.25)",
    },

    // Active (Click) State
    "&:active": {
      transform: "scale(0.97)",
      boxShadow:
        variant === "primary"
          ? "0 4px 16px rgba(255, 136, 0, 0.3)"
          : "0 4px 16px rgba(5, 74, 218, 0.2)",
    },

    // Focus (Accessibility)
    "&:focus-visible": {
      outline: "none",
      boxShadow:
        variant === "primary"
          ? "0 0 0 4px rgba(255, 136, 0, 0.35)"
          : "0 0 0 4px rgba(5, 74, 218, 0.35)",
    },

    // Subtle shine animation on hover
    "&::after": {
      content: '""',
      position: "absolute",
      top: 0,
      left: "-120%",
      width: "60%",
      height: "100%",
      background:
        "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)",
      transform: "skewX(-20deg)",
      transition: "0.5s",
    },

    "&:hover::after": {
      left: "120%",
    },
  })
);

export default StyledButton;
