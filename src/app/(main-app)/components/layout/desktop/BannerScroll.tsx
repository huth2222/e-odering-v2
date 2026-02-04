"use client";

import { Box } from "@mui/material";
import { ReactNode, useRef } from "react";

type Props = {
  children: ReactNode;
  height?: number;
};

export default function BannerScroll({ children, height = 310 }: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    isDown.current = true;
    startX.current = e.pageX - ref.current.offsetLeft;
    scrollLeft.current = ref.current.scrollLeft;
  };

  const onMouseUp = () => {
    isDown.current = false;
  };

  const onMouseLeave = () => {
    isDown.current = false;
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !isDown.current) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX.current) * 1.2;
    ref.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <Box
      ref={ref}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
      onMouseMove={onMouseMove}
      sx={{
        width: "100%",
        height,
        overflowX: "auto",
        overflowY: "hidden",
        whiteSpace: "nowrap",
        bgcolor: "#fff",

        // ✅ ให้ scrollbar เหมือนตัวอย่าง (ไม่ซ่อน)
        "&::-webkit-scrollbar": { height: 6 },
        "&::-webkit-scrollbar-track": { backgroundColor: "#fff" },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#e5e5e5", //777
          borderRadius: 10,
        },
      }}
    >
      {children}
    </Box>
  );
}
