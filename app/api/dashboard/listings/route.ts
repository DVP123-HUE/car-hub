export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Car, CarStatus } from "@prisma/client"; // Import CarStatus để dùng bộ lọc

export async function GET() {
  try {
    const cars = await prisma.car.findMany({
      // ĐIỀU KIỆN LỌC: Loại bỏ các xe đã bị xóa mềm (status là DELETED)
      where: {
        status: {
          not: CarStatus.DELETED
        }
      },
      select: {
        id: true,
        make: true,
        model: true,
        year: true,
        category: true,
        transmission: true,
        price: true,
        status: true,
        image: true,
        mileage: true, 
      },
      orderBy: { createdAt: 'desc' }
    });
    
    // Format lại dữ liệu trước khi gửi về Frontend
    const formattedCars = cars.map((car: any) => ({
      ...car,
      // Logic tính % độ mới: Xe càng đi nhiều km thì độ sẵn sàng (availability) càng giảm
      availability: Math.max(0, 100 - Math.floor(car.mileage / 1000)) 
    }));

    return NextResponse.json(formattedCars);

  } catch (error) {
    console.error("Lỗi lấy danh sách Listings:", error);
    return NextResponse.json(
      { message: "Không thể lấy danh sách xe" }, 
      { status: 500 }
    );
  }
}