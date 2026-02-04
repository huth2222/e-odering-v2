"use client";

import { Box, Chip, Typography } from "@mui/material";
import Image from "next/image";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import Link from "next/link";

export type ProductTag = {
  label: string;
  bg?: string;
  text?: string;
};

export type Product = {
  id: string; // เช่น "J600701"
  name: string;
  description?: string;
  image: string;
  tags?: ProductTag[];
  href?: string; // ถ้าไม่ใส่ จะใช้ /main/product/{id}
};

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const href = product.href ?? `/main/product/${product.id}`;

  return (
    <Box
      component={Link}
      href={href}
      sx={{
        width: 160,
        minWidth: 160,
        bgcolor: "#fff",
        border: "1px solid #eee",
        borderRadius: 1,
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        pb: 4.5,
        textDecoration: "none",
        color: "inherit",

        // ✅ hover effect
        transition:
          "transform .18s ease, box-shadow .18s ease, border-color .18s ease",
        boxShadow: "none",
        "&:hover": {
          boxShadow: "0 10px 22px rgba(0,0,0,0.12)",
          transform: "translateY(-2px)",
          borderColor: "#e0e0e0",
        },
      }}
    >
      {/* Image */}
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: 210,
          bgcolor: "#fafafa",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: "contain" }}
        />
      </Box>

      {/* Content */}
      <Box sx={{ px: 1.5, pt: 1.2, pb: 0.5 }}>
        <Typography
          sx={{
            fontSize: 12.5,
            fontWeight: 800,
            color: "#1b3d8a",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {product.name}
        </Typography>

        <Typography
          sx={{
            mt: 0.4,
            fontSize: 12,
            color: "#666",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {product.description ?? ""}
        </Typography>
      </Box>

      {/* Tags */}
      <Box sx={{ px: 1.5, pt: 0.5 }}>
        <Box sx={{ display: "flex", gap: 0.8, flexWrap: "wrap" }}>
          {product.tags?.slice(0, 2).map((t) => (
            <Chip
              key={t.label}
              size="small"
              label={t.label}
              sx={{
                height: 20,
                fontSize: 11,
                fontWeight: 700,
                borderRadius: 999,
                bgcolor: t.bg ?? "#eee",
                color: t.text ?? "#333",
              }}
            />
          ))}
        </Box>
      </Box>

      {/* Arrow (ล่างขวา) */}
      <Box
        sx={{
          position: "absolute",
          right: 10,
          bottom: 10,
          width: 28,
          height: 28,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          color: "#1e55d6",
          "&:hover": { bgcolor: "#f3f6ff" },
          pointerEvents: "none", // ✅ ให้คลิกทั้งการ์ดได้ (ลูกศรไม่แย่งคลิก)
        }}
      >
        <ArrowForwardRoundedIcon />
      </Box>
    </Box>
  );
}
