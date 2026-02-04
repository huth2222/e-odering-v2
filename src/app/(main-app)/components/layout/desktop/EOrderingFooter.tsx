"use client";

import { Box, Container, Typography } from "@mui/material";

const FOOTER_BG = "#3e3e3e";
const FOOTER_BOTTOM_BG = "#2f2f2f";

export default function EOrderingFooter() {
  return (
    <Box sx={{ width: "100%", mt: 6 }}>
      {/* Main Footer */}
      <Box sx={{ bgcolor: FOOTER_BG, color: "#fff", py: 6 }}>
        <Container
          maxWidth={false}
          disableGutters
          sx={{ px: { xs: 3, md: 8 } }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "2.2fr 1fr 1fr" },
              gap: { xs: 4, md: 8 },
              alignItems: "start",
            }}
          >
            {/* LEFT */}
            <Box>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>
                &quot; LETS COLOR YOUR LIFE &quot;
              </Typography>

              <Typography sx={{ fontWeight: 800, mb: 2 }}>
                บริษัท ทีโอเอ เพ้นท์ (ประเทศไทย) จำกัด (มหาชน)
              </Typography>

              <Typography sx={{ mb: 3, lineHeight: 1.8 }}>
                31/2 หมู่ 3 ถนนบางนา-ตราด ตำบลบางเสาธง อำเภอบางเสาธง จังหวัด
                สมุทรปราการ 10570
              </Typography>

              <Typography sx={{ fontWeight: 800, mb: 1.5 }}>
                ติดต่อเรา
              </Typography>

              <Typography sx={{ lineHeight: 2 }}>
                สายตรงธุรกิจ : 02-335-5555 <br />
                สายตรงบริการลูกค้าสัมพันธ์ : 02-335-5777 <br />
                ฝ่ายบริการเครื่องผสมสีอัตโนมัติ : 02-335-5666
              </Typography>
            </Box>

            {/* MIDDLE */}
            <Box>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>ผลิตภัณฑ์</Typography>
              <Typography sx={{ fontWeight: 800 }}>โปรโมชั่น</Typography>
            </Box>

            {/* RIGHT */}
            <Box>
              <Typography sx={{ fontWeight: 800, mb: 2 }}>
                ตรวจสอบคำสั่งซื้อ
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Bottom Footer */}
      <Box sx={{ bgcolor: "#edebee", py: 0.5 }}>
        <Container
          maxWidth={false}
          disableGutters
          sx={{ px: { xs: 3, md: 8 } }}
        >
          <Typography sx={{ fontSize: 12, fontWeight: 500, color: "#555" }}>
            © สงวนลิขสิทธิ์ พ.ศ. 2564 บริษัท ทีโอเอ เพ้นท์ (ประเทศไทย) จำกัด
            (มหาชน)
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
