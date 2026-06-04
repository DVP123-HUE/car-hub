export const dynamic = 'force-dynamic';

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { CarStatus } from "@prisma/client";
import { getServerSession } from "next-auth"; // THÊM DÒNG NÀY
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; // THÊM DÒNG NÀY

// ==========================================
// 1. LẤY DANH SÁCH XE (Cập nhật check isSaved)
// ==========================================
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const session = await getServerSession(authOptions); // Lấy session người dùng

    const search = searchParams.get("search") || "";
    const type = searchParams.get("type");
    const capacity = searchParams.get("capacity");
    const maxPrice = searchParams.get("maxPrice");

    const where: any = {
      status: {
        not: CarStatus.DELETED,
      },
      AND: [
        {
          OR: [
            { make: { contains: search } },
            { model: { contains: search } },
          ],
        },
      ],
    };

    if (type && type !== "all") where.category = type;
    if (capacity && capacity !== "all") {
      const seatsNum = parseInt(capacity);
      if (!isNaN(seatsNum)) where.seats = seatsNum;
    }
    if (maxPrice) {
      const priceNum = parseInt(maxPrice);
      if (!isNaN(priceNum)) where.price = { lte: priceNum };
    }

    // 1. Lấy danh sách xe từ DB
    const cars = await prisma.car.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    // 2. Nếu đã đăng nhập, lấy list ID xe mà user này đã lưu
    let savedCarIds: string[] = [];
    if (session?.user?.email) {
      const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { 
            savedCars: {
                select: { carId: true }
            } 
        }
      });
      if (user) {
        savedCarIds = user.savedCars.map((s) => s.carId);
      }
    }

    // 3. Map lại danh sách xe, gắn thêm thuộc tính isSaved
    const carsWithSavedStatus = cars.map((car) => ({
      ...car,
      isSaved: savedCarIds.includes(car.id), // True nếu ID xe nằm trong list đã lưu
    }));

    return NextResponse.json(carsWithSavedStatus);

  } catch (error) {
    console.error("Lỗi API Trang chủ:", error);
    return NextResponse.json(
      { message: "Không thể lấy danh sách xe" },
      { status: 500 }
    );
  }
}

// ==========================================
// 2. THÊM XE MỚI (Giữ nguyên logic của ông)
// ==========================================
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { make, model, year, price, fuel, transmission, seats, image } = body;
    
    if (!make || !model || !year || !price || !image) {
      return NextResponse.json({ message: "Thiếu thông tin xe bắt buộc" }, { status: 400 });
    }

    const newCar = await prisma.car.create({
      data: {
        make,
        model,
        year: parseInt(year),
        price: parseInt(price),
        fuel,
        transmission,
        seats: parseInt(seats),
        image,
        mileage: parseInt(body.mileage) || 0,
        category: body.category || "Sedan",
        description: body.description || "",
      },
    });

    return NextResponse.json({ message: "Thành công!", car: newCar }, { status: 201 });
  } catch (error) {
    console.error("Lỗi API thêm xe:", error);
    return NextResponse.json({ message: "Lỗi hệ thống" }, { status: 500 });
  }
}