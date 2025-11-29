// styles/GlobalStyles.js
import { GlobalStyles as MuiGlobalStyles } from "@mui/material";

const GlobalStyles = () => {
  return (
    <MuiGlobalStyles
      styles={`

       @import url('https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap');



        :root {
          --background: #ffffff;
          --foreground: #171717;
          --primary: #006943;
          --primary-light: #D7FEC8;
          --text-primary: #006943;
          --text-secondary: rgba(0, 105, 67, 0.8);
          --heading-font: 'Nunito', -apple-system, BlinkMacSystemFont, sans-serif;
          --body-font: 'Nunito', Arial, sans-serif;
        }

        @media (prefers-color-scheme: dark) {
          :root {
            --background: #000;
            --foreground: #ededed;
            --primary: #D7FEC8;
            --primary-light: #006943;
            --text-primary: #D7FEC8;
            --text-secondary: rgba(215, 254, 200, 0.8);
          }
        }

        html, body {
  padding: 0;
  margin: 0;
  background-color: #fff; /* optional */
}
#__next {
  margin: 0 !important;
  padding: 0 !important;
}

       h1, h2, h3, h4, h5, h6 {
  font-family:'Nunito', -apple-system, BlinkMacSystemFont, "SF Pro Display",
               "Helvetica Neue", Helvetica, Arial, sans-serif;
  letter-spacing: -0.02em;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text",
               "Helvetica Neue", Helvetica, Arial, sans-serif;
}

        * {
          box-sizing: border-box;
          padding: 0;
          margin: 0;
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        @media (prefers-color-scheme: dark) {
          html {
            color-scheme: dark;
          }
            /* GLOBAL STYLES — SSR SAFE */

/* Grain Noise */
.hero-grain {
  position: absolute;
  inset: 0;
  background-image: url("https://grainy-gradients.vercel.app/noise.svg");
  opacity: 0.15;
  mix-blend-mode: soft-light;
  pointer-events: none;
  z-index: 2;
}

/* Floating Particles */
.particle {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.35);
  animation: particle-float 8s linear infinite;
}

@keyframes particle-float {
  from { transform: translateY(0) scale(1); opacity: 0.7; }
  to   { transform: translateY(-120px) scale(1.4); opacity: 0; }
}

/* Title Scatter Animation */
@keyframes scatter {
  0%   { opacity: 0; transform: translateY(30px); }
  40%  { opacity: 1; transform: translateY(0); }
  60%  { letter-spacing: 0.4em; opacity: 0.4; }
  80%  { letter-spacing: 0.1em; opacity: 1; }
  100% { letter-spacing: -0.02em; }
}

/* Rotating Globe */
@keyframes rotate-globe {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

        }
      `}
    />
  );
};

export default GlobalStyles;
