import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/lib/mail"; // Import hàm gửi mail OTP

export async function POST(req: Request) {
    console.log("🚨 CÓ NGƯỜI VỪA BẤM NÚT ĐĂNG KÝ!");
    try {
        const { name, email, password } = await req.json();

        // 1. Kiểm tra đầu vào (Giữ nguyên logic rất tốt của bạn)
        if (!name || !email || !password) {
            return NextResponse.json({ message: "Vui lòng điền đủ thông tin!" }, { status: 400 });
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            return NextResponse.json(
                { message: "Mật khẩu không đủ mạnh! Yêu cầu ít nhất 8 ký tự, có chữ hoa, chữ thường, số và ký tự đặc biệt." }, 
                { status: 400 }
            );
        }

        // 2. Tạo mã OTP 6 số và thời hạn (5 phút)
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

        // 3. Xử lý logic Database
        const existingUser = await prisma.user.findUnique({ where: { email } });
        const hashedPassword = await bcrypt.hash(password, 10);

        if (existingUser) {
            // Nếu email đã tồn tại và ĐÃ XÁC THỰC -> Chặn luôn
            if (existingUser.isVerified) {
                return NextResponse.json({ message: "Email này đã được đăng ký!" }, { status: 400 });
            }
            
            // Nếu tồn tại nhưng CHƯA XÁC THỰC (Đăng ký nửa chừng rồi bỏ) 
            // -> Cập nhật lại pass mới và gửi lại mã OTP mới
            await prisma.user.update({
                where: { email },
                data: { 
                    password: hashedPassword, 
                    name, 
                    verifyOtp: otp, 
                    otpExpiry 
                }
            });
        } else {
            // Nếu email mới hoàn toàn -> Tạo mới với trạng thái isVerified: false
            await prisma.user.create({
                data: { 
                    name, 
                    email, 
                    password: hashedPassword, 
                    verifyOtp: otp, 
                    otpExpiry, 
                    isVerified: false 
                }
            });
        }

        // 4. Gửi email chứa mã OTP bằng Resend
        const mailResult = await sendVerificationEmail(email, otp);

        // In ra Terminal để lúc Dev đỡ phải mở mail
        console.log("=======================================");
        console.log(`🔑 OTP XÁC THỰC CHO [${email}]: ${otp}`);
        console.log("=======================================");

        if (!mailResult.success) {
            return NextResponse.json({ message: "Không thể gửi email OTP, vui lòng thử lại!" }, { status: 500 });
        }

        // 5. Trả về thông báo thành công cho form nhảy sang bước 2
        return NextResponse.json(
            { message: "Mã xác thực đã được gửi đến email của bạn!" }, 
            { status: 201 }
        );

    } catch (error) {
        console.error("Lỗi đăng ký:", error);
        return NextResponse.json({ message: "Lỗi máy chủ!" }, { status: 500 });
    }
}

