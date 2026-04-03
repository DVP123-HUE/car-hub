import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json();

        // 1. Kiểm tra đầu vào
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

        // 2. Kiểm tra email tồn tại
        const userExists = await prisma.user.findUnique({ where: { email } });
        if (userExists) {
            return NextResponse.json({ message: "Email đã tồn tại!" }, { status: 400 });
        }

        // 3. Mã hóa mật khẩu
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Lưu vào database
        const user = await prisma.user.create({
            data: { name, email, password: hashedPassword }
        });

        // 5. BẢO MẬT: Bóc tách trường password ra, chỉ trả về các thông tin an toàn
        const { password: _, ...userWithoutPassword } = user;

        return NextResponse.json(
            { message: "Đăng ký thành công!", user: userWithoutPassword }, 
            { status: 201 }
        );
    } catch (error) {
        console.error("Lỗi đăng ký:", error);
        return NextResponse.json({ message: "Lỗi máy chủ!" }, { status: 500 });
    }
}