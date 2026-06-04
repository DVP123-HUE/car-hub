import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar /> {/* Chỉ những trang trong (root) mới có Navbar */}
      <main>{children}</main>
      <Footer /> {/* Chỉ những trang trong (root) mới có Footer */}
    </>
  );
}