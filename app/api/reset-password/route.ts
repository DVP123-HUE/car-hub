import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma"; // Sửa lại cách import (thêm ngoặc nhọn) cho chuẩn với hệ thống của bạn
import bcrypt from "bcryptjs";

// Hàm GET này rất hay để test xem API có sống không (giữ nguyên của bạn)
export async function GET() {
    return NextResponse.json({ status: "API ĐỔI MẬT KHẨU ĐÃ SẴN SÀNG!" });
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { token, password } = body;

        // 1. Kiểm tra đầu vào (Thêm kiểm tra độ dài password để đồng bộ với phần Đăng ký)
        if (!token || !password) {
            return NextResponse.json({ message: "Dữ liệu không hợp lệ!" }, { status: 400 });
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            return NextResponse.json(
                { message: "Mật khẩu không đủ mạnh! Yêu cầu ít nhất 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt." }, 
                { status: 400 }
            );
        }

        // 2. Tìm user bằng token (Dùng findFirst thay vì findUnique vì findUnique đôi khi báo lỗi TypeScript với các trường có thể null)
        const user = await prisma.user.findFirst({
            where: {
                resetToken: token,
                resetTokenExpiry: {
                    gt: new Date(), // Kiểm tra thời hạn > hiện tại
                },
            },
        });

        // 3. Nếu không tìm thấy (token sai) hoặc token hết hạn
        if (!user) {
            return NextResponse.json(
                { message: "Liên kết đổi mật khẩu không hợp lệ hoặc đã hết hạn!" },
                { status: 400 }
            );
        }

        // 4. Mã hóa mật khẩu mới
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Cập nhật và "dọn rác" (Xóa token)
        await prisma.user.update({
            where: { id: user.id },
            data: {
                password: hashedPassword,
                resetToken: null,
                resetTokenExpiry: null,
            },
        });

        return NextResponse.json({ message: "Đặt lại mật khẩu thành công!" }, { status: 200 });

    } catch (error) {
        console.error("Lỗi API Reset Password:", error);
        return NextResponse.json({ message: "Lỗi máy chủ, không thể thực hiện lúc này!" }, { status: 500 });
    }
}