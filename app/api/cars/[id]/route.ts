export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { CarStatus } from "@prisma/client";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

// ==========================================
// 1. LẤY THÔNG TIN CHI TIẾT (Cho trang Edit & Detail)
// ==========================================
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // Lấy session để xem ai đang đăng nhập
    const session = await getServerSession(authOptions);

    const car = await prisma.car.findUnique({
      where: { id: id },
    });

    if (!car) {
      return NextResponse.json({ message: "Không tìm thấy xe" }, { status: 404 });
    }

    // Kiểm tra xem User hiện tại đã lưu chiếc xe này chưa
    let isSaved = false;
    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { 
          savedCars: {
            where: { carId: id } // Chỉ tìm xem có record của xe này không
          } 
        }
      });
      
      if (user && user.savedCars.length > 0) {
        isSaved = true;
      }
    }

    // Trả về dữ liệu xe KÈM THEO trạng thái isSaved
    return NextResponse.json({ ...car, isSaved });
    
  } catch (error) {
    console.error("Lỗi lấy thông tin xe:", error);
    return NextResponse.json({ message: "Lỗi hệ thống" }, { status: 500 });
  }
}

// ==========================================
// 2. CẬP NHẬT THÔNG TIN (Sau khi nhấn Save)
// ==========================================
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updatedCar = await prisma.car.update({
      where: { id: id },
      data: {
        make: body.make,
        model: body.model,
        year: parseInt(body.year),
        price: parseInt(body.price),
        fuel: body.fuel,
        transmission: body.transmission,
        seats: parseInt(body.seats),
        image: body.image,
        mileage: parseInt(body.mileage) || 0,
        category: body.category || "Sedan",
        description: body.description || "",
      },
    });

    return NextResponse.json({ 
      message: "Cập nhật thông tin xe thành công!", 
      car: updatedCar 
    });
  } catch (error) {
    console.error("Lỗi cập nhật xe:", error);
    return NextResponse.json({ message: "Lỗi hệ thống khi cập nhật" }, { status: 500 });
  }
}

// ==========================================
// 3. XOÁ MỀM (ẨN XE)
// ==========================================
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const { id } = await params; 

    if (!id) {
      return NextResponse.json({ message: "Thiếu ID xe" }, { status: 400 });
    }

    await prisma.car.update({
      where: { id: id },
      data: {
        status: CarStatus.DELETED,
      },
    });

    return NextResponse.json({ message: "Đã ẩn xe thành công!" });
  } catch (error) {
    console.error("Lỗi xóa xe:", error);
    return NextResponse.json({ message: "Lỗi hệ thống khi xóa" }, { status: 500 });
  }
}