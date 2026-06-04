import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';

import { prisma } from '@/lib/prisma'; 

export async function GET() {
  try {
    const session = await getServerSession();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Chưa đăng nhập' }, { status: 401 });
    }

    // Truy vấn Prisma: Tìm User theo email và đếm số lượng Bookings, SavedCars
    const user = await prisma.user.findUnique({
      where: { 
        email: session.user.email 
      },
      select: {
        createdAt: true, // Lấy ngày tạo tài khoản
        _count: {
          select: {
            bookings: true,  // Tự động đếm tổng số chuyến đi trong bảng Booking
            savedCars: true, // Tự động đếm số xe yêu thích trong bảng SavedCar
          }
        }
      }
    });

    if (!user) {
      return NextResponse.json({ error: 'Không tìm thấy thông tin người dùng' }, { status: 404 });
    }

    // Trích xuất dữ liệu ra các biến
    const totalBookings = user._count.bookings;
    const favoriteCars = user._count.savedCars;
    const memberSince = new Date(user.createdAt).getFullYear().toString();

    // Trả về Frontend
    return NextResponse.json({ 
      totalBookings, 
      favoriteCars, 
      memberSince 
    }, { status: 200 });

  } catch (error) {
    console.error("Lỗi lấy thống kê từ Database:", error);
    return NextResponse.json({ error: 'Lỗi server khi truy xuất Database' }, { status: 500 });
  }
}