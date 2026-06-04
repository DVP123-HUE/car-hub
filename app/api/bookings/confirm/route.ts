import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { bookingId } = await req.json();

    if (!bookingId) {
      return NextResponse.json({ message: "Thiếu mã đơn hàng" }, { status: 400 });
    }

    // 1. Chuyển đơn hàng sang COMPLETED (Đã thanh toán)
    const updatedBooking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: "COMPLETED" } 
    });

    // 2. Chuyển trạng thái xe thành RENTED (Đã cho thuê) để nó biến khỏi trang chủ
    await prisma.car.update({
      where: { id: updatedBooking.carId },
      data: { status: "RENTED" }
    });

    return NextResponse.json({ message: "Đã chốt đơn và cập nhật doanh thu!" }, { status: 200 });
    
  } catch (error) {
    console.error("Lỗi xác nhận thanh toán:", error);
    return NextResponse.json({ message: "Lỗi hệ thống" }, { status: 500 });
  }
}