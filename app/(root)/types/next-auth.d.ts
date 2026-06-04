import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  // Mở rộng kiểu dữ liệu cho Session
  interface Session {
    user: {
      id: string;
      role: string;
    } & DefaultSession["user"];
  }

  // Mở rộng kiểu dữ liệu cho User
  interface User {
    role: string;
  }
}

declare module "next-auth/jwt" {
  // Mở rộng kiểu dữ liệu cho JWT Token
  interface JWT {
    id: string;
    role: string;
  }
}