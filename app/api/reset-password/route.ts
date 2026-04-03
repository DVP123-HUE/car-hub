import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function GET() {
    return NextResponse.json({ status: "API ĐỔI MẬT KHẨU ĐÃ SẴN SÀNG!" });
}

export async function POST(req: Request) {
    try {
        const { token, password } = await req.json();

        // 1. Kiểm tra đầu vào
        if (!token || !password) {
            return NextResponse.json({ message: "Dữ liệu không hợp lệ!" }, { status: 400 });
        }

        // 2. Tìm user có chứa cái token này, VÀ token đó phải chưa hết hạn
        const user = await prisma.user.findFirst({
            where: {
                resetToken: token,
                resetTokenExpiry: {
                    gt: new Date(), // 'gt' = greater than, nghĩa là thời hạn phải LỚN HƠN thời điểm hiện tại
                },
            },
        });

        // 3. Báo lỗi nếu token sai hoặc hết hạn
        if (!user) {
            return NextResponse.json(
                { message: "Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn." },
                { status: 400 }
            );
        }

        // 4. Mã hóa (hash) mật khẩu mới
        const hashedPassword = await bcrypt.hash(password, 10);

        // 5. Cập nhật mật khẩu mới vào Database, đồng thời "xóa" luôn token cũ đi để tránh bị dùng lại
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
        console.error("Lỗi khi đặt lại mật khẩu:", error);
        return NextResponse.json({ message: "Lỗi máy chủ!" }, { status: 500 });
    }
}