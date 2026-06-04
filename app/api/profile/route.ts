import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function PATCH(req: Request) {
  try {
    // 1. Lấy thông tin user đang đăng nhập từ Session
    const session = await getServerSession(authOptions);
    
    // Nếu chưa đăng nhập hoặc không có email thì đá ra ngoài
    if (!session?.user?.email) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    // 2. Nhận dữ liệu từ Frontend gửi lên
    const body = await req.json();
    const { fullName, image } = body;

    // 3. Đóng gói dữ liệu cần cập nhật
    const updateData: any = {};
    
    // Ánh xạ fullName từ frontend vào cột 'name' của Prisma
    if (fullName) updateData.name = fullName; 
    
    // Ánh xạ image (chuỗi base64) vào cột 'image' của Prisma
    if (image) updateData.image = image;

    // 4. Gọi Prisma update thẳng vào Database
    const updatedUser = await prisma.user.update({
      where: { 
        email: session.user.email 
      },
      data: updateData,
    });

    // Trả về kết quả thành công
    return NextResponse.json(updatedUser);
    
  } catch (error) {
    console.error("LỖI CẬP NHẬT PROFILE:", error);
    return new NextResponse("Lỗi Server", { status: 500 });
  }
}