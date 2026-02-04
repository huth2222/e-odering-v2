import type { Metadata } from "next";
import { Inter } from "next/font/google";
// import "../globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v14-appRouter";
import { ThemeProvider } from "@mui/material";
import theme from "../theme";
import CssBaseline from "@mui/material/CssBaseline";
import HomeLayout from "./components/layout/HomeLayout";

const inter = Inter({ subsets: ["latin"] });

// export const metadata: Metadata = {
//   title: "zzz",
//   description: "Data Management Center",
//   icons: { icon: "/icon/toa-icon.ico" },
// };

export const metadata: Metadata = {
  title: "E-Ordering TOA",
  description: "E-Ordering TOA Application",
  icons: {
    icon: "/toa-logo.ico",
  },
  // icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppRouterCacheProvider>
      <ThemeProvider theme={theme}>
        {/* ✅ ควรครอบไว้ด้านนอกสุดของส่วน Auth */}
        <HomeLayout>{children}</HomeLayout>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
