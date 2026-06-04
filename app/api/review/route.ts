import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { carId, rating, comment } = body;

    if (!carId || !rating) {
      return NextResponse.json({ message: "Vui lòng chọn số sao!" }, { status: 400 });
    }

    // Lưu đánh giá vào Database
    const newReview = await prisma.review.create({
      data: {
        carId,
        rating: Number(rating),
        comment,
      },
    });

    return NextResponse.json({ message: "Cảm ơn bạn đã đánh giá!", review: newReview }, { status: 201 });
    
  } catch (error) {
    console.error("Lỗi API Đánh giá:", error);
    return NextResponse.json({ message: "Lỗi hệ thống khi gửi đánh giá" }, { status: 500 });
  }
}