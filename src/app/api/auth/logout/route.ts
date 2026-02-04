// src/app/api/auth/logout/route.ts
import { cookies } from "next/headers";
import prisma from "@/app/lib/db";

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("cCmRefreshToken")?.value;

  if (refreshToken) {
    await prisma.refreshToken.updateMany({
      data: { revoked: true },
      where: { token: refreshToken },
    });
  }

  // 🔥 ลบ cookies ทั้งหมด
  cookieStore.delete("ccm");
  cookieStore.delete("cCmRefreshToken");
  // cookieStore.delete("__next_hmr_refresh_hash__");

  return new Response(JSON.stringify({ success: true }));
}
