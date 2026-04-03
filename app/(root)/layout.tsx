import Navbar from "@/components/Navbar";
import "../globals.css"; // ĐÃ SỬA: Thêm một dấu chấm để ra ngoài lấy CSS

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* Ở Layout này chúng ta KHÔNG dùng thẻ <html> và <body> nữa 
          vì nó đã có ở Layout tổng ngoài cùng rồi.
      */}
      <div className="min-h-full flex flex-col">
          {/* Navbar luôn hiện ở các trang trong group (root) */}
          <Navbar />
          
          {/* pt-20 để không bị Navbar đè lên nội dung */}
          <main className="flex-1 pt-20"> 
            {children}
          </main>
      </div>
    </>
  );
}