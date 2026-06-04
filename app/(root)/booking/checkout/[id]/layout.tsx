import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// 1. Thêm Metadata để tab trình duyệt hiện tên web xịn xò
export const metadata: Metadata = {
  title: "CarHub | Premium Car Rental",
  description: "Next-gen car rental management system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* 2. Nhúng Google Material Symbols để trang Checkout hiện Icon */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
      />

      {/* Navbar xuất hiện ở mọi trang */}
      <Navbar /> 

      {/* Nội dung chính của các trang */}
      <main className="flex-grow bg-[#faf8ff]">
        {children}
      </main>

      {/* Footer xuất hiện ở cuối trang */}
      <Footer />
    </div>
  );
}