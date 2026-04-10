import { Resend } from 'resend';

// Khởi tạo Resend với API Key từ file .env
const resend = new Resend(process.env.RESEND_API_KEY);

// Domain của web (Khi code thì dùng localhost, lúc đưa lên mạng sẽ đổi tên miền sau)
const domain = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

/**
 * Hàm gửi email Quên mật khẩu
 */
export const sendPasswordResetEmail = async (email: string, token: string) => {
    // Tạo đường link chứa mã token bí mật
    const resetLink = `${domain}/reset-password?token=${token}`;

    try {
        const { data, error } = await resend.emails.send({
            from: 'Car Hub Admin <onboarding@resend.dev>', // Email mặc định của Resend để test
            to: email,
            subject: '🔑 Đặt lại mật khẩu của bạn - Car Hub',
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #1D4ED8; text-align: center;">Yêu cầu đặt lại mật khẩu</h2>
          <p>Chào bạn,</p>
          <p>Ai đó (hy vọng là bạn) vừa yêu cầu đặt lại mật khẩu cho tài khoản tại Car Hub.</p>
          <p>Vui lòng click vào nút bên dưới để thiết lập mật khẩu mới (Link này chỉ có hiệu lực trong 1 tiếng):</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetLink}" style="background-color: #1D4ED8; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; font-weight: bold;">
              Đặt lại mật khẩu
            </a>
          </div>
          <p style="font-size: 12px; color: #666;">Nếu bạn không yêu cầu, vui lòng bỏ qua email này. Tài khoản của bạn vẫn an toàn.</p>
        </div>
      `,
        });

        if (error) {
            console.error("Lỗi gửi mail:", error);
            return { success: false, error };
        }

        return { success: true, data };
    } catch (error) {
        console.error("Lỗi hệ thống mail:", error);
        return { success: false, error };
    }
};

/**
 * Hàm gửi email Xác thực tài khoản bằng mã OTP
 */
export const sendVerificationEmail = async (email: string, otp: string) => {
    try {
        const { data, error } = await resend.emails.send({
            from: 'Car Hub Admin <onboarding@resend.dev>', // Nhớ dùng email test này nếu dùng bản Free
            to: email,
            subject: '🔐 Mã xác thực tài khoản - Car Hub',
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #1D4ED8; text-align: center;">Xác thực địa chỉ Email</h2>
          <p>Chào bạn,</p>
          <p>Cảm ơn bạn đã đăng ký tài khoản tại Car Hub. Để hoàn tất quá trình đăng ký, vui lòng sử dụng mã OTP dưới đây để xác thực email của bạn:</p>
          
          <div style="text-align: center; margin: 30px 0;">
            <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1D4ED8; background-color: #f3f4f6; padding: 10px 20px; border-radius: 8px;">
              ${otp}
            </span>
          </div>
          
          <p style="color: red; text-align: center; font-size: 14px;">
            * Mã này sẽ hết hạn sau <strong>5 phút</strong>.
          </p>
          <p style="font-size: 12px; color: #666; margin-top: 20px;">Nếu bạn không thực hiện đăng ký này, vui lòng bỏ qua email.</p>
        </div>
      `,
        });

        if (error) {
            console.error("Lỗi gửi mail OTP:", error);
            return { success: false, error };
        }

        return { success: true, data };
    } catch (error) {
        console.error("Lỗi hệ thống mail:", error);
        return { success: false, error };
    }
};