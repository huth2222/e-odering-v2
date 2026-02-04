"use client";

import { Box } from "@mui/material";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  height?: number;
};

export default function BannerItem({ src, alt, height = 310 }: Props) {
  return (
    <Box
      sx={{
        display: "inline-block",
        height,
        position: "relative",
        verticalAlign: "top",
        bgcolor: "#fff",
      }}
    >
      {/* ✅ สร้างกรอบตามความสูง แล้วให้ภาพกว้าง auto ตามสัดส่วน */}
      <Image
        src={src}
        alt={alt}
        height={height}
        width={1000}
        // ✅ width ตรงนี้เป็น dummy เพื่อให้ next/image คำนวณ layout
        // ✅ พอ render จริง ภาพจะปรับตาม height และ aspect ratio
        style={{
          height: "100%",
          width: "auto",
          objectFit: "contain",
          display: "block",
        }}
        priority
      />
    </Box>
  );
}
