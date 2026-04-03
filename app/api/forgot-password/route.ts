import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import crypto from "crypto";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
    try {
        const { email } = await req.json();

        if (!email) {
            return NextResponse.json({ message: "Vui lòng cung cấp email!" }, { status: 400 });
        }

        // 1. Kiểm tra xem user có tồn tại không
        const user = await prisma.user.findUnique({ where: { email } });
        
        // Lưu ý bảo mật: Dù email không tồn tại, ta vẫn báo thành công để hacker không dò được email nào có trong hệ thống
        if (!user) {
            return NextResponse.json({ message: "Nếu email hợp lệ, liên kết đã được gửi!" }, { status: 200 });
        }

        // 2. Tạo một token ngẫu nhiên (dài 64 ký tự) và thời hạn (1 tiếng)
        const resetToken = crypto.randomBytes(32).toString("hex");
        const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 giờ tính từ lúc này

        // 3. Lưu token vào Database của user đó
        await prisma.user.update({
            where: { email },
            data: {
                resetToken: resetToken,
                resetTokenExpiry: resetTokenExpiry,
            },
        });

        // 4. Cấu hình gửi Email bằng Nodemailer (Dùng Gmail)
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER, // Email của bạn (người gửi)
                pass: process.env.EMAIL_PASS, // Mật khẩu ứng dụng Gmail (KHÔNG phải mật khẩu đăng nhập bình thường)
            },
        });

        // 5. Tạo đường link chứa token để gửi cho user
        // NEXTAUTH_URL thường là http://localhost:3000 khi chạy ở máy bạn
        const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${resetToken}`;

        // Nội dung Email
        const mailOptions = {
            from: `"Car Hub Support" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Yêu cầu đặt lại mật khẩu - Car Hub",
            html: `
                <div style="font-family: Arial, sans-serif; max-w: 600px; margin: 0 auto;">
                    <h2 style="color: #2B4CDB;">Car Hub</h2>
                    <p>Chào <strong>${user.name || 'bạn'}</strong>,</p>
                    <p>Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản liên kết với email này.</p>
                    <p>Vui lòng click vào nút bên dưới để tạo mật khẩu mới. Liên kết này sẽ <strong>hết hạn sau 1 giờ</strong>.</p>
                    <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background-color: #2B4CDB; color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold; margin: 16px 0;">
                        Đặt lại mật khẩu
                    </a>
                    <p style="color: #666; font-size: 14px;">Nếu bạn không yêu cầu đổi mật khẩu, vui lòng bỏ qua email này. Tài khoản của bạn vẫn an toàn.</p>
                </div>
            `,
        };

        // 6. Gửi email
        //await transporter.sendMail(mailOptions);

        console.log("=======================================");
        console.log("🚀 LINK TEST ĐỔI MẬT KHẨU CỦA CAR HUB:");
        console.log(`http://localhost:3000/reset-password?token=${resetToken}`);
        console.log("=======================================");

        return NextResponse.json({ message: "Liên kết đặt lại mật khẩu đã được gửi!" }, { status: 200 });

    } catch (error) {
        console.error("Lỗi khi gửi email reset:", error);
        return NextResponse.json({ message: "Lỗi máy chủ, không thể gửi email lúc này!" }, { status: 500 });
    }
}