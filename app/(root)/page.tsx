import { prisma } from "@/lib/prisma";
import CarCard from "@/components/CarCard";
import Hero from "@/components/Hero";
import FeaturedSection from "@/components/FeaturedSection";
import Footer from "@/components/Footer";

// Ép trang luôn load mới để không bị kẹt cache tìm kiếm
export const dynamic = 'force-dynamic';

export default async function LandingPage({
  searchParams,
}: {
  // 1. Khai báo searchParams là một Promise (bắt buộc từ Next.js 15)
  searchParams: Promise<{ make?: string; model?: string }>; 
}) {
  
  // 2. Mở "gói quà" searchParams để lấy dữ liệu từ URL
  const resolvedParams = await searchParams;
  const make = resolvedParams.make || "";
  const model = resolvedParams.model || "";

  // 3. Truy vấn Database (MySQL)
  // Lưu ý: MySQL mặc định thường không phân biệt hoa thường nên không cần mode: 'insensitive'
  const cars = await prisma.car.findMany({
    where: {
      AND: [
        { make: { contains: make } },
        { model: { contains: model } },
      ],
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  // Kiểm tra trạng thái tìm kiếm
  const isSearching = !!(make || model);
  const searchHeading = `Results for ${make} ${model}`.trim();

  return (
    <div className="min-h-screen bg-[#faf8ff] text-on-background font-body">
      <main>
        {/* Phần Hero đã tích hợp Search Bar bên trong */}
        <Hero />

        <section className="px-6 py-24 lg:px-16 max-w-[1440px] mx-auto" id="inventory">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-4xl font-extrabold tracking-tight text-[#151b29]">
                {/* Tiêu đề sẽ tự đổi khi bạn nhấn Search */}
                {isSearching ? searchHeading : "My Garage"}
              </h2>
              <div className="h-1.5 w-20 bg-[#0754d6] mt-4 rounded-full"></div>
            </div>
          </div>

          {/* Hiển thị danh sách xe hoặc thông báo trống */}
          {cars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {cars.map((car) => (
                <CarCard key={car.id} car={car as any} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-700">No cars found</h3>
              <p className="text-gray-400">
                We couldn't find any "{make} {model}". Try another search!
              </p>
            </div>
          )}

          <div className="mt-16 flex justify-center">
             <button className="bg-[#e9edff] text-[#424656] font-bold px-8 py-3 rounded-xl hover:bg-[#dde2f6] transition-all">
                View Full Inventory 
             </button>
          </div>
        </section>

        <FeaturedSection />
      </main>

      <Footer />
    </div>
  );
}