import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma"; 
import { getServerSession } from "next-auth";
import SaveCarButton from "@/components/SaveCarButton";

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 1. GỌI DATABASE TRỰC TIẾP (Chuẩn SEO, không cần loading)
  const car = await prisma.car.findUnique({
    where: { id: id },
  });

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bold text-red-500 text-2xl">
        Không tìm thấy siêu xe này.
      </div>
    );
  }

  // 2. KIỂM TRA TRẠNG THÁI ĐÃ LƯU BẰNG SESSION (Chống lỗi F5 trắng tim)
  let isSaved = false;
  const session = await getServerSession();
  
  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: { 
        savedCars: {
          where: { carId: id }
        } 
      }
    });
    if (user && user.savedCars.length > 0) {
      isSaved = true;
    }
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-12 bg-[#faf8ff]">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        <div className="lg:col-span-5 z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#dbe1ff] text-[#00184a] rounded-full text-xs font-bold mb-6">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            PREMIUM SELECTION
          </div>
          
          <h1 className="text-6xl font-black tracking-tighter leading-tight mb-6 text-[#004fcd] uppercase">
            {car.year} <br/> {car.make} {car.model}
          </h1>
          
          <p className="text-[#424656] leading-relaxed max-w-md mb-10 text-lg">
            {car.description || "Experience the pinnacle of engineering combined with sophisticated luxury."}
          </p>
          <div className="flex flex-wrap gap-4">
            
            <Link 
              href={`/booking/checkout/${car.id}`}
              className="px-8 py-4 bg-[#004fcd] text-white font-bold rounded-lg shadow-lg flex items-center gap-3 hover:bg-blue-700 transition-all"
            >
              Book Now <span className="material-symbols-outlined text-xl">calendar_today</span>
            </Link>

            <button className="px-8 py-4 bg-[#e2e8fc] text-[#151b29] font-bold rounded-lg flex items-center gap-3 hover:bg-blue-100 transition-all">
              Inquire to Buy <span className="material-symbols-outlined text-xl">request_quote</span>
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="lg:col-span-7 relative flex justify-center items-center overflow-hidden rounded-[40px] shadow-sm bg-white/50 group min-h-[400px]">
          <div className="absolute inset-0 bg-[#004fcd]/5 blur-[100px] rounded-full"></div>
          
          {/* ĐÃ THÊM: Nút SaveCarButton (Sẽ tự động neo lên góc phải nhờ CSS absolute) */}
          <SaveCarButton carId={car.id} initialSaved={isSaved} />

          <img 
            src={car.image || "https://placehold.co/800x500?text=No+Image"} 
            alt={`${car.make} ${car.model}`} 
            className="w-full h-full object-cover relative z-10 transition-transform duration-700 group-hover:scale-105" 
          />

          <div className="absolute left-6 bottom-[20%] z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Mileage</p>
            <p className="text-2xl font-black text-[#004fcd]">{car.mileage?.toLocaleString()} km</p>
          </div>

          <div className="absolute right-6 top-[15%] z-20 bg-[#151b29]/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/10 text-white">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</p>
            <p className={`text-xl font-black ${car.status === "AVAILABLE" ? "text-green-400" : "text-orange-400"}`}>
              {car.status || "UNKNOWN"}
            </p>
          </div>
        </div>
      </section>

      {/* Thông số (Bento Grid) */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
        <div className="md:col-span-2 bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold mb-8 text-[#151b29]">Core Specifications</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10">
            <SpecItem icon="settings_input_component" label="Transmission" value={car.transmission || "N/A"} />
            <SpecItem icon="category" label="Category" value={car.category || "N/A"} />
            <SpecItem icon="local_gas_station" label="Fuel Type" value={car.fuel || "N/A"} />
            <SpecItem icon="airline_seat_recline_extra" label="Capacity" value={`${car.seats || 4} Seats`} />
          </div>
        </div>
        
        <div className="bg-[#004fcd] p-10 rounded-2xl text-white flex flex-col justify-between">
          <span className="material-symbols-outlined text-[48px] opacity-40">key</span>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-80 mb-1">Daily Rental</p>
            <p className="text-[40px] font-black leading-none">${car.price} <span className="text-sm font-medium opacity-70">/day</span></p>
          </div>
        </div>
        
        <div className="bg-[#dde2f6] p-10 rounded-2xl text-[#151b29] flex flex-col justify-between">
          <span className="material-symbols-outlined text-[48px] text-[#004fcd] opacity-60">directions_car</span>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500 mb-1">Vehicle Age</p>
            <p className="text-[40px] font-black leading-none">{car.year ? new Date().getFullYear() - car.year : 0} <span className="text-sm font-medium text-slate-500">Years</span></p>
          </div>
        </div>
      </section>

      {/* Crafted Interior Section */}
      <section className="mb-20">
        <div className="flex justify-between items-end mb-10">
          <div className="max-w-xl">
            <h2 className="text-4xl font-black text-[#151b29] mb-4">Crafted Interior</h2>
            <p className="text-[#424656] leading-relaxed">
              Step into a cockpit designed for the purist. Hand-stitched Alcantara, carbon fiber accents, and a state-of-the-art infotainment system await.
            </p>
          </div>
          <button className="text-[#004fcd] font-bold flex items-center gap-2 hover:underline group">
            View full gallery 
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1 text-xl">arrow_forward</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[300px]">
          <div className="md:col-span-8 md:row-span-2 relative overflow-hidden rounded-[40px] shadow-sm group">
            <img 
              src="https://photo.znews.vn/w660/Uploaded/aobhuua/2024_03_06/Aston_Martin_Vantage_F1_Safety_Car_8.jpg" 
              alt="Interior Dashboard Large" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
          </div>

          <div className="md:col-span-4 relative overflow-hidden rounded-[40px] shadow-sm group">
            <img 
              src="https://photo.znews.vn/w660/Uploaded/aobhuua/2024_02_12/Aston_Martin_Vantage_12_2.jpg" 
              alt="Interior Detail Top" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
          </div>

          <div className="md:col-span-4 relative overflow-hidden rounded-[40px] shadow-sm group">
            <img 
              src="https://media.vov.vn/sites/default/files/styles/large/public/2024-02/z5163702233002_c9aa6c8e199a912f854a1fffa56c2df1.jpg" 
              alt="Interior Detail Bottom" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Component phụ trợ không đổi
function SpecItem({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="flex items-center gap-5">
      <div className="w-14 h-14 rounded-xl bg-[#f1f3ff] flex items-center justify-center text-[#004fcd] border border-[#dbe1ff]/50">
        <span className="material-symbols-outlined text-[28px]">{icon}</span>
      </div>
      <div>
        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{label}</p>
        <p className="font-black text-[#151b29] text-lg leading-tight">{value}</p>
      </div>
    </div>
  );
}