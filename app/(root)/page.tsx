import { prisma } from "@/lib/prisma";
import { CarStatus } from "@prisma/client";
import CarCard from "@/components/CarCard";
import Hero from "@/components/Hero";
import FeaturedSection from "@/components/FeaturedSection";
import Footer from "@/components/Footer";

// THÊM 2 DÒNG NÀY ĐỂ LẤY SESSION NGƯỜI DÙNG
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const dynamic = 'force-dynamic';

export default async function LandingPage({
  searchParams,
}: {
  searchParams: Promise<{ make?: string; model?: string }>; 
}) {
  
  const resolvedParams = await searchParams;
  const make = resolvedParams.make || "";
  const model = resolvedParams.model || "";

  // 1. LẤY THÔNG TIN NGƯỜI ĐANG ĐĂNG NHẬP
  const session = await getServerSession(authOptions);

  // 2. Truy vấn Database lấy danh sách xe
  const cars = await prisma.car.findMany({
    where: {
      status: {
        not: CarStatus.DELETED,
      },
      AND: [
        { make: { contains: make } },
        { model: { contains: model } },
      ],
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  // ==============================================================
  // 3. LOGIC XỬ LÝ LỖI TRẮNG TIM KHI F5 NẰM Ở ĐÂY NÀY!
  // ==============================================================
  let savedCarIds: string[] = [];
  
  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { 
        savedCars: { select: { carId: true } } // Chỉ lấy ID của xe đã lưu cho nhẹ
      }
    });
    
    if (user) {
      // Biến nó thành 1 mảng chỉ chứa ID: ['id_xe_1', 'id_xe_2']
      savedCarIds = user.savedCars.map((s) => s.carId);
    }
  }

  // Gắn thêm cờ isSaved vào từng chiếc xe
  const carsWithSavedStatus = cars.map((car) => ({
    ...car,
    isSaved: savedCarIds.includes(car.id), // Nếu ID xe nằm trong list đã lưu thì là true
  }));
  // ==============================================================

  const isSearching = !!(make || model);
  const searchHeading = `Results for ${make} ${model}`.trim();

  return (
    <div className="min-h-screen bg-[#faf8ff] text-on-background font-body">
      <main>
        <Hero />
        <section className="px-6 py-24 lg:px-16 max-w-[1440px] mx-auto" id="inventory">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-headline text-4xl font-extrabold tracking-tight text-[#151b29]">
                {isSearching ? searchHeading : "My Garage"}
              </h2>
              <div className="h-1.5 w-20 bg-[#0754d6] mt-4 rounded-full"></div>
            </div>
          </div>

          {carsWithSavedStatus.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* SỬ DỤNG MẢNG MỚI ĐÃ CÓ ISSAVED (carsWithSavedStatus) THAY VÌ MẢNG CŨ (cars) */}
              {carsWithSavedStatus.map((car) => (
                <CarCard key={car.id} car={car as any} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-700">No cars found</h3>
              <p className="text-gray-400">
                Try another search!
              </p>
            </div>
          )}
        </section>
        <FeaturedSection />
      </main>
    </div>
  );
}