import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma"; 
import { CarStatus } from "@prisma/client";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Vui lòng đăng nhập" }, { status: 401 });
    }

    const currentUser = await prisma.user.findUnique({ 
        where: { email: session.user.email } 
    });

    if (!currentUser) {
        return NextResponse.json({ error: "Không tìm thấy người dùng" }, { status: 404 });
    }

    // 1. Lấy toàn bộ đơn hàng của User để tính tổng chi tiêu chính xác
    const allBookings = await prisma.booking.findMany({
      where: { userId: currentUser.id },
      select: { totalPrice: true, carId: true, status: true }
    });

    // Tính tổng tiền từ TẤT CẢ các đơn hàng (không phải chỉ 5 đơn gần nhất)
    const totalSpent = allBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const activeBookings = allBookings.filter(b => b.status === "CONFIRMED" || b.status === "PENDING").length;

    // 2. Lấy 5 chuyến gần nhất để hiển thị giao diện "Recent Rentals"
    const recentRentals = await prisma.booking.findMany({
      where: { userId: currentUser.id },
      include: { car: true },
      orderBy: { createdAt: 'desc' },
      take: 5,
    });

    // 3. MỞ KHÓA: Lấy danh sách xe đã lưu (Saved Cars)
    const savedRecords = await prisma.savedCar.findMany({
      where: { userId: currentUser.id },
      include: { car: true },
      orderBy: { createdAt: 'desc' },
      take: 6, // Lấy 6 xe để hiển thị ở grid
    });

    // 4. ĐỀ XUẤT THÔNG MINH
    const bookedCarIds = allBookings.map(b => b.carId);
    const recommended = await prisma.car.findMany({
      where: {
        status: CarStatus.AVAILABLE,
        id: { notIn: bookedCarIds } // Không gợi ý lại xe khách đã từng thuê
      },
      take: 4,
      orderBy: { createdAt: 'desc' }
    });

    // 5. Trả dữ liệu về Frontend
    return NextResponse.json({
      stats: {
        totalSpent,
        activeBookings,
        savedCount: savedRecords.length // Số lượng xe đã thả tim
      },
      recentRentals: recentRentals,
      savedVehicles: savedRecords.map(record => record.car), // Map lại để lấy object Car
      recommended: recommended
    });

  } catch (error) {
    console.error("Lỗi API User Dashboard:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}