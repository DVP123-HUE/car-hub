import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { status } = await req.json();

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { status },
    });

    // Nếu đơn hàng hoàn thành, hãy trả xe về trạng thái AVAILABLE
    if (status === "COMPLETED" || status === "CANCELLED") {
      await prisma.car.update({
        where: { id: updatedBooking.carId },
        data: { status: "AVAILABLE" }
      });
    }

    return NextResponse.json(updatedBooking);
  } catch (error) {
    return NextResponse.json({ message: "Lỗi cập nhật đơn hàng" }, { status: 500 });
  }
}