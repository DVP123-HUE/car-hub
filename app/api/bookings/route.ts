import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import Stripe from "stripe";

// 1. Khởi tạo Stripe với Secret Key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia", // Sử dụng version mặc định ổn định
});

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const { carId, customerName, customerPhone, startDate, endDate, totalPrice } = body;

    const start = new Date(startDate);
    const end = new Date(endDate);

    // 2. Lấy thông tin xe thật từ DB để hiển thị tên cho đẹp và chuẩn trên Stripe
    const car = await prisma.car.findUnique({
      where: { id: carId }
    });

    if (!car) {
      return NextResponse.json({ message: "Không tìm thấy xe" }, { status: 404 });
    }

    // 3. KIỂM TRA TRÙNG LỊCH (Bỏ qua các đơn đã bị CANCELLED)
    const existingBooking = await prisma.booking.findFirst({
      where: {
        carId: carId,
        status: { not: "CANCELLED" },
        AND: [
          { startDate: { lt: end } },
          { endDate: { gt: start } },
        ],
      },
    });

    if (existingBooking) {
      return NextResponse.json(
        { message: "Rất tiếc, xe đã có người đặt trong khoảng thời gian này!" },
        { status: 400 }
      );
    }

    // 4. TẠO ĐƠN HÀNG VỚI TRẠNG THÁI "PENDING" (Chờ trả tiền)
    const newBooking = await prisma.booking.create({
      data: {
        customerName,
        customerPhone,
        startDate: start,
        endDate: end,
        totalPrice: parseFloat(totalPrice),
        status: "PENDING", // CHÚ TRỌNG: Đã đổi thành PENDING
        car: { connect: { id: carId } },
        user: session?.user ? { connect: { email: session.user.email! } } : undefined
      },
    });

    // --- BỎ ĐOẠN UPDATE TRẠNG THÁI XE (RENTED) Ở ĐÂY ---
    // Chỉ update khi Stripe báo đã thu được tiền!

    // 5. TẠO PHIÊN THANH TOÁN (CHECKOUT SESSION) BÊN STRIPE
    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Thuê xe: ${car.make} ${car.model}`,
              description: `Từ ${start.toLocaleDateString()} đến ${end.toLocaleDateString()}`,
            },
            // Stripe tính tiền bằng cent (1 USD = 100 cent)
            unit_amount: Math.round(parseFloat(totalPrice) * 100), 
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      // Trả về trang Success kèm theo ID đơn hàng nếu thanh toán thành công
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/success?booking_id=${newBooking.id}`,
      // Quay về trang Checkout nếu khách bấm nút Back
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/booking/checkout/${carId}`,
      metadata: {
        bookingId: newBooking.id, // Lưu ID đơn ngầm để Webhook sau này dùng
      },
    });

    // 6. Trả URL của Stripe về cho Frontend chuyển hướng
    return NextResponse.json({ url: stripeSession.url }, { status: 200 });
    
  } catch (error) {
    console.error("Lỗi API Đặt xe/Thanh toán:", error);
    return NextResponse.json({ message: "Lỗi hệ thống khi tạo thanh toán" }, { status: 500 });
  }
}