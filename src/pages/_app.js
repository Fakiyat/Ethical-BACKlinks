// pages/_app.js

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import theme, { darkTheme } from "../styles/theme/theme";
import GlobalStyles from "../styles/GlobalStyles.js";
import Navbar from "@/components/common/Header/Header";
import { CalendlyPopup } from "@/components/common/CalendlyPopup";

// Lazy load Footer (below fold)
const Footer = dynamic(() => import("@/components/common/Footer/Footer"), {
  ssr: true,
});
function MyApp({ Component, pageProps }) {
  const [currentTheme, setCurrentTheme] = useState(theme);

  useEffect(() => {
    // Check system preference
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e) => {
      setCurrentTheme(e.matches ? darkTheme : theme);
    };

    handleChange(mediaQuery);
    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <>
      <ThemeProvider theme={currentTheme}>
        <CssBaseline />
        <GlobalStyles />
        <Navbar />
        <Component {...pageProps} />

        <Footer />
        <Analytics />
        <SpeedInsights />
      </ThemeProvider>
    </>
  );
}

export default MyApp;
