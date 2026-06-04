import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    // 1. Kiểm tra đăng nhập
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) {
      return NextResponse.json({ error: "Vui lòng đăng nhập để lưu xe" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "Không tìm thấy user" }, { status: 404 });

    // 2. Lấy ID chiếc xe khách vừa bấm tim
    const { carId } = await req.json();

    // 3. Kiểm tra xem đã lưu chưa
    const existingSaved = await prisma.savedCar.findUnique({
      where: {
        userId_carId: {
          userId: user.id,
          carId: carId,
        }
      }
    });

    if (existingSaved) {
      // ĐÃ LƯU RỒI -> Xóa đi (Hủy tim)
      await prisma.savedCar.delete({ where: { id: existingSaved.id } });
      return NextResponse.json({ message: "Đã bỏ lưu", isSaved: false }, { status: 200 });
    } else {
      // CHƯA LƯU -> Thêm vào DB (Thả tim)
      await prisma.savedCar.create({
        data: { userId: user.id, carId: carId }
      });
      return NextResponse.json({ message: "Đã lưu xe", isSaved: true }, { status: 200 });
    }

  } catch (error) {
    console.error("Lỗi API Saved Car:", error);
    return NextResponse.json({ error: "Lỗi hệ thống" }, { status: 500 });
  }
}