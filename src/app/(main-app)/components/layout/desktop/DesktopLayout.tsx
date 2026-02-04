"use client";

import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import Grid from "@mui/material/GridLegacy";
import Image from "next/image";
import BannerScroll from "../desktop/BannerScroll";
import BannerItem from "../desktop/BannerItem";
import Link from "next/link";
import EOrderingFooter from "../desktop/EOrderingFooter";
import { useEffect, useState } from "react";

type MenuItem =
  | { label: string; href: string; external?: boolean }
  | { label: string; onClick: () => void };

const menus: MenuItem[] = [
  {
    label: "ผลิตภัณฑ์",
    onClick: () => {
      console.log("open tracking modal");
      // setOpenTracking(true);
    },
  },
  {
    label: "กระเบื้องและยิปซัม",
    onClick: () => {
      console.log("open tracking modal");
      // setOpenTracking(true);
    },
  },
  {
    label: "ตรวจสอบคำสั่งซื้อ",
    onClick: () => {
      console.log("open tracking modal");
      // setOpenTracking(true);
    },
  },
  {
    label: "โปรโมชั่น",
    onClick: () => {
      console.log("open tracking modal");
      // setOpenTracking(true);
    },
  },

  // ✅ อันนี้เป็น external link
  { label: "เว็บไซต์ทีโอเอ", href: "https://www.toagroup.com", external: true },

  // ✅ อันนี้เป็น function (เปิด dialog / drawer / modal / etc.)
  {
    label: "ตรวจสอบสถานะขนส่ง",
    onClick: () => {
      console.log("open tracking modal");
      // setOpenTracking(true);
    },
  },
];

const categories = [
  "สีน้ำ สีทาบ้าน และรองพื้นต่างๆ",
  "สีย้อมไม้ แลกเกอร์ สีพ่นอุตสาหกรรม พียู",
  "สีท้อง สีลอฟ",
  "สีงานอุตสาหกรรม สีทาถนน รัสท์เกรด",
  "เซนไดร์ท",
  "เคมีก่อสร้าง (รูพซีล บนกาว, ซิลิโคน)",
  "สเปรย์ กาว กระดาษทราย",
  "กระเบื้องและยิปซัม",
];

const recommendedProducts = [
  {
    id: "1",
    name: "TOA 201 ROOFS...",
    description: "ทีโอเอ 201 รูฟซีล",
    image: "/products/product-01.png",
    href: "/product/1",
  },
  {
    id: "2",
    name: "TOA ROOF PAINT",
    description: "ทีโอเอ สีทากระเบื้อง...",
    image: "/products/product-02.png",
    href: "/product/2",
  },
  {
    id: "3",
    name: "TOA GOLD ENA...",
    description: "ทีโอเอ โกลด์ สูตรน้ำ...",
    image: "/products/product-03.png",
    href: "/product/3",
  },
  {
    id: "4",
    name: "SHARK KACS A...",
    description: "ปลาสลามกระดาษ...",
    image: "/products/product-04.png",
    href: "/product/4",
  },
  {
    id: "5",
    name: "SUPERSHIELD E...",
    description: "ซุปเปอร์ชิลด์ สีรอง...",
    image: "/products/product-05.png",
    tags: [{ label: "รองพื้น", bg: "#777", text: "#fff" }],
    href: "/product/5",
  },
  {
    id: "6",
    name: "TOA LATEX LA-...",
    description: "ทีโอเอ กาวลาเท็กซ์...",
    image: "/products/product-06.png",
    href: "/product/6",
  },
  {
    id: "7",
    name: "TOA SPRAY RUS...",
    description: "สเปรย์น้ำมันป้องกัน...",
    image: "/products/product-07.png",
    href: "/product/7",
  },
  {
    id: "8",
    name: "SUPERSHIELD E...",
    description: "ซุปเปอร์ชิลด์ สีทา...",
    image: "/products/product-08.png",
    tags: [
      { label: "ภายนอก", bg: "#ef6c00", text: "#fff" },
      { label: "ติดตั้งฯ", bg: "#1e88e5", text: "#fff" },
    ],
    href: "/product/8",
  },
];

export default function DesktopLayout(
  // obj: any,
  {
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>
) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuTextSx = {
    fontSize: 18,
    fontWeight: 600,
    lineHeight: "30px", // ✅ ให้เท่ากันทุกเมนู
    color: "#222",
    "&:hover": { color: "#1e88e5" },
  };

  const clickableSx = {
    all: "unset", // ✅ reset style ของ a / button ให้เหมือนกัน
    cursor: "pointer",
    display: "inline-flex",
    alignItems: "center",
  };
  return (
    <Box sx={{ bgcolor: "#f2f2f2", minHeight: "100vh" }}>
      {/* ================= HEADER ================= */}
      {/* <EOrderingHeader /> */}
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 1200,
          backgroundColor: "#f2f2f2",

          // 🎯 เอฟเฟกต์เด้งดึ๋ง
          transform: isScrolled ? "translateY(0)" : "translateY(0)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",

          boxShadow: isScrolled ? "0 4px 12px rgba(0,0,0,0.08)" : "none",

          borderBottom: isScrolled ? "1px solid #e0e0e0" : "1px solid #e5e5e5",
        }}
      >
        <Box sx={{ borderBottom: "1px solid #e5e5e5" }}>
          <Container maxWidth={false} disableGutters sx={{ px: 2 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                py: 1.5,
              }}
            >
              {/* Logo */}
              <Box
                component={Link}
                href="/"
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <Image
                  src="/icon/toa-logo.png"
                  alt="TOA"
                  width={56}
                  height={40}
                  style={{ objectFit: "contain" }}
                  priority
                />
              </Box>

              {/* Search */}
              <Box sx={{ flex: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="ค้นหาสินค้า เช่น รหัส, ชื่อสินค้า, แบรนด์"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton edge="end">
                          <SearchIcon />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    backgroundColor: "#fff",

                    "& .MuiOutlinedInput-root": {
                      backgroundColor: "#fff",
                      height: 40,
                      borderRadius: 0,
                      transition:
                        "box-shadow 0.25s ease, border-color 0.25s ease",

                      "& fieldset": {
                        borderColor: "#dcdcdc",
                      },

                      "&:hover fieldset": {
                        borderColor: "#bdbdbd",
                      },

                      // 🎯 ตอน focus
                      "&.Mui-focused": {
                        boxShadow: "0 0 0 3px rgba(30, 136, 229, 0.18)", // 🔥 เงานุ่ม
                      },

                      "&.Mui-focused fieldset": {
                        borderColor: "#1e88e5",
                        borderWidth: 1,
                      },
                    },

                    "& input": {
                      padding: "0 12px",
                      backgroundColor: "#fff",
                    },
                  }}
                />
              </Box>

              {/* Right Icons */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <IconButton>
                  <ShoppingCartOutlinedIcon />
                </IconButton>
                <IconButton>
                  <LocalShippingOutlinedIcon />
                </IconButton>
                <IconButton>
                  <PersonOutlineOutlinedIcon />
                </IconButton>

                <Box sx={{ display: { xs: "none", md: "block" } }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                    Patsaporn Pintfai
                  </Typography>
                  <Typography sx={{ fontSize: 12, opacity: 0.7 }}>
                    บริษัท เจริญสวัสดิ์...
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Menu Bar */}
            <Box
              sx={{
                display: "flex",
                gap: 4,
                py: 1,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              {menus.map((m) => {
                // ✅ function menu
                if ("onClick" in m) {
                  return (
                    <Box
                      key={m.label}
                      component="button"
                      onClick={m.onClick}
                      sx={clickableSx}
                    >
                      <Typography sx={menuTextSx}>{m.label}</Typography>
                    </Box>
                  );
                }

                // ✅ link menu
                return (
                  <Box
                    key={m.label}
                    component={Link}
                    href={m.href}
                    target={m.external ? "_blank" : undefined}
                    rel={m.external ? "noopener noreferrer" : undefined}
                    sx={clickableSx}
                  >
                    <Typography sx={menuTextSx}>{m.label}</Typography>
                  </Box>
                );
              })}
            </Box>
          </Container>
        </Box>
      </Box>
      {/* ================= MAIN CONTENT ================= */}

      {children}
      <EOrderingFooter />
    </Box>
  );
}
