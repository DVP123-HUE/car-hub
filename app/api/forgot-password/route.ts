import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import { sendPasswordResetEmail } from "@/lib/mail"; 

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ message: "Vui lòng cung cấp email!" }, { status: 400 });
        }

        // 1. Kiểm tra xem user có tồn tại không
        const user = await prisma.user.findUnique({ where: { email } });
        
        // ĐÃ SỬA: Báo lỗi thẳng tay nếu không có email trong Database!
        if (!user) {
            return NextResponse.json(
                { message: "Không tìm thấy tài khoản nào đăng ký với email này!" }, 
                { status: 404 } // Trả về mã lỗi 404 Not Found
            );
        }

        // 2. Tạo một token ngẫu nhiên (dài 64 ký tự) và thời hạn (1 tiếng)
        const resetToken = crypto.randomBytes(32).toString("hex");
        const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 giờ

        // 3. Lưu token vào Database
        await prisma.user.update({
            where: { email },
            data: {
                resetToken: resetToken,
                resetTokenExpiry: resetTokenExpiry,
            },
        });

        // 4. Gửi Email bằng Resend
        const mailResult = await sendPasswordResetEmail(user.email, resetToken);

        console.log("=======================================");
        console.log("🚀 LINK TEST ĐỔI MẬT KHẨU CỦA CAR HUB:");
        console.log(`http://localhost:3000/reset-password?token=${resetToken}`);
        console.log("=======================================");

        if (!mailResult.success) {
            console.error("Lỗi khi gửi email bằng Resend:", mailResult.error);
            return NextResponse.json({ message: "Lỗi máy chủ, không thể gửi email lúc này!" }, { status: 500 });
        }

        // Thông báo thành công (Chỉ chạy đến đây nếu email có thật và gửi thành công)
        return NextResponse.json({ message: "Liên kết đặt lại mật khẩu đã được gửi!" }, { status: 200 });

    } catch (error) {
        console.error("Lỗi hệ thống API Forgot Password:", error);
        return NextResponse.json({ message: "Lỗi máy chủ, không thể thực hiện lúc này!" }, { status: 500 });
    }
}