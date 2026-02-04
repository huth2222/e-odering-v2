"use client";

import { Box } from "@mui/material";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Props = {
  images: string[];
  interval?: number;
};

export default function ImageSlider({ images, interval = 4000 }: Props) {
  const [index, setIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  // ✅ clone รูปแรกไปท้ายสุดเพื่อ loop เนียน
  const slides = useMemo(() => {
    if (!images.length) return [];
    return [...images, images[0]];
  }, [images]);

  useEffect(() => {
    if (!images.length) return;

    const timer = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, interval);

    return () => clearInterval(timer);
  }, [images, interval]);

  // ✅ เมื่อเลื่อนไปถึง slide clone (index === images.length)
  // ให้กระโดดกลับไป index 0 แบบ "ไม่ใช้ transition"
  useEffect(() => {
    if (!images.length) return;

    if (index === images.length) {
      const t = setTimeout(() => {
        setEnableTransition(false);
        setIndex(0);
      }, 500); // ต้องเท่ากับ transition duration

      return () => clearTimeout(t);
    } else {
      // กลับมาเปิด transition ต่อเมื่อ index เปลี่ยนแล้ว
      if (!enableTransition) {
        const t = setTimeout(() => setEnableTransition(true), 50);
        return () => clearTimeout(t);
      }
    }
  }, [index, images.length, images, enableTransition]);

  if (!slides.length) return null;

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        position: "relative",
        minHeight: 360,
        overflow: "hidden",
        bgcolor: "#fff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          height: "100%",
          width: `${slides.length * 100}%`,
          transform: `translateX(-${index * (100 / slides.length)}%)`,
          transition: enableTransition ? "transform 0.5s ease-in-out" : "none",
        }}
      >
        {slides.map((src, i) => (
          <Box
            key={i}
            sx={{
              width: `${100 / slides.length}%`,
              height: "100%",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <Image
              src={src}
              alt={`slide-${i}`}
              fill
              priority={i === 0}
              style={{
                objectFit: "contain", // ✅ cover ให้เหมือน banner จริง
                background: "#fff",
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
