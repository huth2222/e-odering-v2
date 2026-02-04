"use client";

import {
  Box,
  // Grid,
  Typography,
  Select,
  MenuItem,
  TextField,
  IconButton,
  Button,
  Divider,
} from "@mui/material";
import Grid from "@mui/material/GridLegacy";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import Image from "next/image";
import { useState } from "react";

type PageProps = {
  params: {
    code: string;
  };
};

export default function ProductDetailPage({ params }: PageProps) {
  const [qty, setQty] = useState(0);
  const [variant, setVariant] = useState("");

  return (
    <Box maxWidth="lg" mx="auto" px={3} py={4}>
      <Grid container spacing={6}>
        {/* LEFT */}
        <Grid xs={12} md={6}>
          <Box
            sx={{
              border: "1px solid #eee",
              borderRadius: 2,
              p: 3,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Image
              src="/product.png"
              alt={params.code}
              width={400}
              height={400}
              style={{ objectFit: "contain" }}
            />
          </Box>
        </Grid>

        {/* RIGHT */}
        <Grid xs={12} md={6}>
          <Typography variant="h5" fontWeight={600} gutterBottom>
            ซุปเปอร์ชิลด์ สีรองพื้นปูนใหม่
          </Typography>

          <Typography variant="subtitle2" color="text.secondary">
            SUPERSHIELD EMULSION EXT ALKALI PRIMER
          </Typography>

          <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
            ราคาตั้ง 1,185.00 – 5,730.00 บาท
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body2" gutterBottom>
            สี / เบอร์ / รุ่น
          </Typography>

          <Select
            fullWidth
            size="small"
            displayEmpty
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
          >
            <MenuItem value="">
              <em>กรุณาเลือก</em>
            </MenuItem>
            <MenuItem value="5kg">5 กก.</MenuItem>
            <MenuItem value="15kg">15 กก.</MenuItem>
          </Select>

          <Box mt={3}>
            <Typography variant="body2" gutterBottom>
              จำนวน
            </Typography>

            <Box display="flex" alignItems="center" gap={1}>
              <IconButton onClick={() => setQty(Math.max(0, qty - 1))}>
                <RemoveIcon />
              </IconButton>

              <TextField
                size="small"
                value={qty}
                inputProps={{
                  readOnly: true,
                  style: { textAlign: "center", width: 60 },
                }}
              />

              <IconButton onClick={() => setQty(qty + 1)}>
                <AddIcon />
              </IconButton>

              <Typography variant="caption" color="error">
                *โปรโมชั่นแถม ให้สั่งซื้อจำนวนแถม
              </Typography>
            </Box>
          </Box>

          <Box display="flex" gap={2} mt={4}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              disabled={!variant || qty === 0}
            >
              เพิ่มลงในตะกร้า
            </Button>

            <IconButton sx={{ border: "1px solid #ddd", borderRadius: 2 }}>
              <FavoriteBorderIcon />
            </IconButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
