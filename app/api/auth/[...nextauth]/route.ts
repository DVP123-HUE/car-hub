import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

// Tách authOptions ra và export để tái sử dụng ở Server Components
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Vui lòng nhập đầy đủ email và mật khẩu!");
        }

        // Tìm user trong database bằng Prisma
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });

        // Nếu không có user, HOẶC user này đăng nhập bằng Google (không có password)
        if (!user || !user.password) {
          throw new Error("Email không tồn tại hoặc bạn đã đăng ký bằng Google!");
        }

        // So sánh mật khẩu đã hash
        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);
        if (!isPasswordCorrect) {
          throw new Error("Mật khẩu không chính xác!");
        }

        // ĐÃ THÊM: CHỐT CHẶN XÁC THỰC OTP
        if (!user.isVerified) {
          throw new Error("Tài khoản chưa xác thực! Vui lòng đăng ký lại hoặc kiểm tra email để xác thực.");
        }

        // Trả về object user nếu thành công
        return {
          id: user.id.toString(), 
          name: user.name,
          email: user.email,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    // 1. Nhét user.id vào JWT Token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    // 2. Kéo token.id ra Session để Frontend (Navbar) có thể dùng được
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
      }
      return session;
    }
  },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login", // Custom lại trang đăng nhập
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };