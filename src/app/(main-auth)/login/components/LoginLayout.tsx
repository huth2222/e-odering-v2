"use client";

import {
  Box,
  Typography,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Link,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ImageSlider from "./ImageSlider";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { http } from "@/app/services/http-service";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Visibility from "@mui/icons-material/Visibility";

type LoginFormData = {
  username: string;
  password: string;
};

export default function LoginLayout() {
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const {
    control,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setError("");
    // setLoading(true);
    try {
      const res = await http.post("/api/auth/login", data);
      if (res.status === 200) {
        router.push("/");
      } else {
        router.push("/login");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "เกิดข้อผิดพลาด");
    } finally {
      // setLoading(false);
    }
  };
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f2f2f2",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      {/* White container */}
      <Box
        sx={{
          width: "100%",
          height: { xs: "auto", md: 550 },
          // maxWidth: 1200,
          bgcolor: "white",
          display: "flex",
          borderRadius: 1,
          overflow: "hidden",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.06)",
        }}
      >
        {/* LEFT: SLIDER */}
        <Box sx={{ width: "65%", display: { xs: "none", md: "block" } }}>
          <ImageSlider
            images={[
              "/banner/banner-01.jpeg",
              "/banner/banner-02.jpeg",
              "/banner/banner-03.jpeg",
            ]}
            interval={4000}
          />
        </Box>

        {/* RIGHT: LOGIN FORM */}

        <Box
          sx={{
            width: { xs: "100%", md: "35%" },
            p: { xs: 4, md: 6 },
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)}>
            <Typography
              sx={{
                fontSize: 28,
                fontWeight: 600,
                mb: 4,
                display: "flex",
                justifyContent: "center",
              }}
            >
              เข้าสู่ระบบ TOA E-Ordering
            </Typography>

            <Typography sx={{ fontWeight: 500, mb: 1 }}>
              ชื่อผู้ใช้งาน
            </Typography>
            <Controller
              name="username"
              control={control}
              rules={{ required: "กรุณากรอก Employee ID" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  // value={employeeId}
                  // onChange={(e) => setEmployeeId(e.target.value)}
                  size="small"
                  fullWidth
                  sx={{ mb: 3 }}
                  // placeholder="กรอกชื่อผู้ใช้งาน"
                  error={!!errors.username}
                  helperText={errors.username?.message}
                />
              )}
            />
            <Typography sx={{ fontWeight: 500, mb: 1 }}>รหัสผ่าน</Typography>
            <Controller
              name="password"
              control={control}
              rules={{ required: "กรุณากรอกรหัสผ่าน" }}
              render={({ field }) => (
                <TextField
                  {...field}
                  size="small"
                  fullWidth
                  type={showPw ? "text" : "password"}
                  // placeholder="Enter your password"
                  error={!!errors.password}
                  helperText={errors.password?.message}
                  sx={{ mb: 2 }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPw(!showPw)}
                          edge="end"
                        >
                          {showPw ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 3,
              }}
            >
              <FormControlLabel control={<Checkbox />} label="จำฉันไว้" />
              <Link href="#" underline="none" sx={{ fontWeight: 600 }}>
                ลืมรหัสผ่าน
              </Link>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                bgcolor: "#1e88e5",
                borderRadius: 0,
                py: 1.3,
                fontSize: 16,
                fontWeight: 700,
                "&:hover": { bgcolor: "#1976d2" },
              }}
            >
              เข้าสู่ระบบ
            </Button>
            {error && (
              <Typography color="error" sx={{ mt: 3, textAlign: "center" }}>
                {error}
              </Typography>
            )}
          </form>
        </Box>
      </Box>
    </Box>
  );
}
