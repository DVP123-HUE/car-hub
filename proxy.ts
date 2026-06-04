import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

// Bắt buộc phải là một function export default theo chuẩn Next.js 16
export default async function proxy(req: NextRequest) {
  // 1. Lấy "thẻ bài" của người dùng hiện tại
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  
  const { pathname } = req.nextUrl;

  // 2. Định nghĩa các "Vùng Cấm" (chỉ cho phép vào khi đã đăng nhập)
  const isProtectedRoute = pathname.startsWith('/booking/checkout') || pathname.startsWith('/dashboard');

  // 3. Nếu khách cố tình lẻn vào vùng cấm mà không có thẻ bài
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', req.url);
    // Lưu lại cái link khách vừa định vào, để login xong tự động chở khách về lại đúng chỗ đó
    loginUrl.searchParams.set('callbackUrl', encodeURI(req.url));
    return NextResponse.redirect(loginUrl);
  }

  // 4. Nếu hợp lệ hoặc đang đi dạo ở trang chủ thì cho qua thoải mái
  return NextResponse.next();
}

// Config này giúp Next.js tối ưu hiệu suất, chỉ chạy proxy function ở những route cần thiết
export const config = {
  matcher: [
    "/booking/checkout/:path*",
    "/dashboard/:path*",
  ],
};