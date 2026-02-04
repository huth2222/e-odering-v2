// src/app/api/auth/login/route.ts
import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { v4 as uuidv4 } from "uuid";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();

  // const userMany = await prisma.viewMasterUser.findMany({
  //   where: { employeeId },
  // });
  // console.log("userMany : ", userMany);

  // if (userMany.length > 1) {
  //   return new Response(JSON.stringify({ message: "มีหลาย Action" }), {
  //     status: 402,
  //   });
  // }
  console.log("User : ", username, password);
  const hashed = await bcrypt.hash(password, 10);

  console.log("hashed:", hashed);
  console.log("compare:", bcrypt.compareSync(password, hashed));

  if (
    username !== "admin" ||
    !bcrypt.compareSync(
      password,
      "$2b$10$XaYrZX6NPZ4YeeVheJJOI.0QROrEUrJBm1ZKGhbBcBRSyHWuF4Rpi"
    ) // password: "password123"
  ) {
    return new Response(
      JSON.stringify({ message: "username หรือ password ไม่ถูกต้อง" }),
      {
        status: 401,
      }
    );
  }

  const accessToken = jwt.sign(
    {
      username: "admin",
      roleId: 1,
    },
    JWT_SECRET,
    { expiresIn: "1d" }
  );
  const refreshToken = uuidv4();
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  const cookieStore = await cookies();
  cookieStore.set("e-ordering", accessToken, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    // sameSite: "none",
    path: "/",
  });

  return new Response(JSON.stringify({ success: true }));
}
