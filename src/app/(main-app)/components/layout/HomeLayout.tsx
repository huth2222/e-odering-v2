"use client";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
// import MobileLayout from "./mobile/MobileLayout";
import DesktopLayout from "./desktop/DesktopLayout";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isTheme = useTheme();
  const isSmSize = useMediaQuery(isTheme.breakpoints.down("md"));

  return (
    <>
      {isSmSize ? (
        <DesktopLayout>{children}</DesktopLayout>
      ) : (
        <DesktopLayout>{children}</DesktopLayout>
      )}
    </>
  );
}
