"use client";

import { Box, Typography } from "@mui/material";
import ProductCard, { Product } from "./ProductCard";

type Props = {
  title?: string;
  products: Product[];
};

export default function RecommendedProductsRow({
  title = "สินค้าแนะนำ",
  products,
}: Props) {
  return (
    <Box sx={{ bgcolor: "#fff", py: 2 }}>
      <Typography sx={{ fontSize: 22, fontWeight: 800, mb: 2 }}>
        {title}
      </Typography>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          overflowX: "auto",
          pb: 1,
          "&::-webkit-scrollbar": { height: 8 },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "#c9c9c9",
            borderRadius: 20,
          },
          "&::-webkit-scrollbar-track": { backgroundColor: "#f2f2f2" },
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Box>
    </Box>
  );
}
