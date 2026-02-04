"use client";

import { createTheme } from "@mui/material/styles";
import { Kanit } from "next/font/google";

export const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap", // ✅ ป้องกัน Flash of Invisible Text (FOIT)
});

const theme = createTheme({
  typography: {
    fontFamily: kanit.style.fontFamily,
  },
  palette: {
    primary: {
      main: "#280274",
      // main: "#030e18",
    },
    secondary: {
      main: "#dae3f5",
    },
  },
  components: {
    MuiLink: {
      styleOverrides: {
        underlineAlways: ({ ownerState, theme }) => ({
          padding: 6,
        }),
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#e8f6ff",
          color: "#280274",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: kanit.style.fontFamily,
          "&.kanit-font": {
            fontFamily: kanit.style.fontFamily,
          },
        },
      },
    },
  },
});

export default theme;
