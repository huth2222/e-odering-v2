"use client";

import { Box, Typography, Button, Container } from "@mui/material";
import RecommendedProductsRow from "./RecommendedProductsRow";
import BannerScroll from "../layout/desktop/BannerScroll";
import BannerItem from "../layout/desktop/BannerItem";

type MenuItem =
  | { label: string; href: string; external?: boolean }
  | { label: string; onClick: () => void };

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
    href: "/main/product/1",
  },
  {
    id: "2",
    name: "TOA ROOF PAINT",
    description: "ทีโอเอ สีทากระเบื้อง...",
    image: "/products/product-02.png",
    href: "/main/product/2",
  },
  {
    id: "3",
    name: "TOA GOLD ENA...",
    description: "ทีโอเอ โกลด์ สูตรน้ำ...",
    image: "/products/product-03.png",
    href: "/main/product/3",
  },
  {
    id: "4",
    name: "SHARK KACS A...",
    description: "ปลาสลามกระดาษ...",
    image: "/products/product-04.png",
    href: "/main/product/4",
  },
  {
    id: "5",
    name: "SUPERSHIELD E...",
    description: "ซุปเปอร์ชิลด์ สีรอง...",
    image: "/products/product-05.png",
    tags: [{ label: "รองพื้น", bg: "#777", text: "#fff" }],
    href: "/main/product/5",
  },
  {
    id: "6",
    name: "TOA LATEX LA-...",
    description: "ทีโอเอ กาวลาเท็กซ์...",
    image: "/products/product-06.png",
    href: "/main/product/6",
  },
  {
    id: "7",
    name: "TOA SPRAY RUS...",
    description: "สเปรย์น้ำมันป้องกัน...",
    image: "/products/product-07.png",
    href: "/main/product/7",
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

export default function HomePage() {
  const menuTextSx = {
    fontSize: 15,
    fontWeight: 600,
    lineHeight: "54px", // ✅ ให้เท่ากันทุกเมนู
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
    <>
      <Container maxWidth={false} disableGutters sx={{ p: 2 }}>
        {/* Banner section (2 images) */}
        {/* <Box sx={{ bgcolor: "#fff", px: 2, pt: 2 }}> */}
        {/* ✅ Banner horizontal scroll แบบเว็บจริง */}
        <BannerScroll height={310}>
          <BannerItem
            src="/banner/banner-01.jpeg"
            alt="banner-1"
            height={310}
          />
          <BannerItem
            src="/banner/banner-02.jpeg"
            alt="banner-2"
            height={310}
          />
          <BannerItem
            src="/banner/banner-03.jpeg"
            alt="banner-3"
            height={310}
          />
        </BannerScroll>

        {/* ✅ เส้นดำใต้ banner (เหมือนตัวอย่าง) */}
        {/* <Box sx={{ mt: 2, height: 2, bgcolor: "#333" }} /> */}
        {/* </Box> */}

        {/* Categories Section */}
        {/* <Box sx={{ mt: 3 }}></Box> */}

        {/* Categories Section */}
        <Box sx={{ bgcolor: "#fff", p: 3, border: "1px solid #eaeaea" }}>
          <Typography sx={{ fontWeight: 800, fontSize: 22, mb: 2 }}>
            ผลิตภัณฑ์
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
            {categories.map((c) => (
              <Button
                key={c}
                variant="outlined"
                sx={{
                  textTransform: "none",
                  borderRadius: 0,
                  borderColor: "#ddd",
                  color: "#333",
                  fontSize: 14,
                  px: 2,
                  py: 1,
                  "&:hover": { borderColor: "#1e88e5", color: "#1e88e5" },
                }}
              >
                {c}
              </Button>
            ))}
          </Box>
        </Box>

        {/* Recommended Products */}
        <Box sx={{ mt: 3, bgcolor: "#fff", p: 3, border: "1px solid #eaeaea" }}>
          <RecommendedProductsRow products={recommendedProducts} />
        </Box>
      </Container>
    </>
  );
}
