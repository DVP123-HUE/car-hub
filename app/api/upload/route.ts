import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ message: "Không tìm thấy file" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Tạo đường dẫn lưu file vào thư mục public/uploads
    const uploadDir = path.join(process.cwd(), "public/uploads");
    
    // Đảm bảo thư mục tồn tại, nếu chưa có thì tạo mới
    await mkdir(uploadDir, { recursive: true });

    // Đặt tên file (nên thêm timestamp để tránh trùng tên)
    const fileName = `${Date.now()}-${file.name.replaceAll(" ", "_")}`;
    const filePath = path.join(uploadDir, fileName);

    // Ghi file vào ổ cứng
    await writeFile(filePath, buffer);

    // Trả về đường dẫn để lưu vào Database (MySQL)
    return NextResponse.json({ url: `/uploads/${fileName}` });
  } catch (error) {
    console.error("Lỗi upload:", error);
    return NextResponse.json({ message: "Lỗi Server" }, { status: 500 });
  }
}