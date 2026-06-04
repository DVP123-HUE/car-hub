export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // 1. Tính tổng doanh thu (Total Revenue)
    const revenueResult = await prisma.booking.aggregate({
      _sum: { totalPrice: true },
      where: { 
        // SỬA TẠI ĐÂY: Tính cả tiền của khách đang đi và khách đã trả xe xong
        status: { in: ["CONFIRMED", "COMPLETED"] } 
      }
    });

    // 2. Đếm số lượng Booking đang hoạt động (Active Bookings)
    const activeCount = await prisma.booking.count({
      where: { 
        // Chỉ đếm những đơn đang trong quá trình thuê (Chưa xong, chưa hủy)
        status: "CONFIRMED" 
      }
    });

    // 3. Tính điểm đánh giá trung bình (Average Rating)
    const ratingResult = await prisma.review.aggregate({
      _avg: { rating: true }
    });

    return NextResponse.json({
      totalRevenue: revenueResult._sum.totalPrice || 0,
      activeBookings: activeCount,
      avgRating: ratingResult._avg.rating?.toFixed(1) || "0.0",
      totalReviews: await prisma.review.count()
    });

  } catch (error) {
    console.error("Lỗi API Stats:", error);
    return NextResponse.json({ 
      totalRevenue: 0, 
      activeBookings: 0, 
      avgRating: "0.0" 
    }, { status: 200 });
  }
}