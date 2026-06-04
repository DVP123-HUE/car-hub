import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const bookings = await prisma.booking.findMany({
    include: { car: true }, // Lấy kèm thông tin xe để hiển thị tên xe
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(bookings);
}