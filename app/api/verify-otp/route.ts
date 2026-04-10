// app/api/verify-otp/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { email, otp } = await req.json();

        if (!email || !otp) {
            return NextResponse.json({ message: "Thiếu thông tin xác thực!" }, { status: 400 });
        }

        // 1. Tìm user bằng email
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return NextResponse.json({ message: "Không tìm thấy tài khoản!" }, { status: 404 });
        }

        // 2. So sánh mã OTP người dùng nhập với mã trong Database
        if (user.verifyOtp !== otp) {
            return NextResponse.json({ message: "Mã OTP không chính xác!" }, { status: 400 });
        }

        // 3. Kiểm tra xem mã có bị hết hạn (quá 5 phút) chưa
        if (!user.otpExpiry || user.otpExpiry < new Date()) {
            return NextResponse.json({ message: "Mã OTP đã hết hạn. Vui lòng đăng ký lại!" }, { status: 400 });
        }

        // 4. Nếu mọi thứ OK -> Cập nhật trạng thái thành ĐÃ XÁC THỰC
        await prisma.user.update({
            where: { email },
            data: {
                isVerified: true,  // Bật cờ xanh cho phép đăng nhập
                verifyOtp: null,   // Xóa OTP cũ đi cho an toàn
                otpExpiry: null
            }
        });

        return NextResponse.json({ message: "Xác thực thành công!" }, { status: 200 });

    } catch (error) {
        console.error("Lỗi API Verify OTP:", error);
        return NextResponse.json({ message: "Lỗi máy chủ!" }, { status: 500 });
    }
}