import React from 'react';
import { Shield, MapPin, Award, ArrowRight, PhoneCall } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#faf8ff] pb-24">
      
      {/* ================= 1. HERO BANNER SANG TRỌNG ================= */}
      <div className="relative bg-[#151b29] pt-40 pb-32 px-6 overflow-hidden">
        {/* Ảnh nền làm mờ */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
        {/* Gradient gradient chuyển từ đen sang trong suốt */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151b29] to-transparent"></div>

        <div className="relative max-w-[1200px] mx-auto text-center space-y-6 z-10">
          <span className="text-[#3b82f6] font-bold tracking-[0.2em] uppercase text-sm">
            Elevate Your Journey
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Services</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Experience luxury with personalized services tailored specifically for your perfect journey.
          </p>
        </div>
      </div>

      {/* ================= 2. GRID 3 HỘP DỊCH VỤ CÓ HIỆU ỨNG ================= */}
      {/* Kéo ngược lưới dịch vụ lên đè một nửa vào phần Hero màu đen (nhờ -mt-16) */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6 -mt-16 relative z-20">
        
        {/* Box 1 */}
        <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 hover:-translate-y-3 transition-transform duration-300 group cursor-pointer flex flex-col h-full">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
            <Award size={36} />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-4">White Glove Delivery</h3>
          <p className="text-gray-500 leading-relaxed mb-8 flex-grow text-[15px]">
            Chauffeur-style delivery, red carpet treatment, and a detailed walkthrough of all luxury vehicle features.
          </p>
          <div className="flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all text-sm uppercase tracking-wider">
            Explore More <ArrowRight size={16} />
          </div>
        </div>

        {/* Box 2 */}
        <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 hover:-translate-y-3 transition-transform duration-300 group cursor-pointer flex flex-col h-full">
          <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-sm">
            <Shield size={36} />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-4">Premium Insurance</h3>
          <p className="text-gray-500 leading-relaxed mb-8 flex-grow text-[15px]">
            100% coverage with zero deductible. On-site vehicle replacement support in case of any roadside incidents.
          </p>
          <div className="flex items-center gap-2 text-emerald-600 font-bold group-hover:gap-4 transition-all text-sm uppercase tracking-wider">
            Explore More <ArrowRight size={16} />
          </div>
        </div>

        {/* Box 3 */}
        <div className="bg-white p-10 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-200/50 hover:-translate-y-3 transition-transform duration-300 group cursor-pointer flex flex-col h-full">
          <div className="w-20 h-20 bg-purple-50 text-purple-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300 shadow-sm">
            <MapPin size={36} />
          </div>
          <h3 className="text-2xl font-black text-gray-900 mb-4">Anywhere Pick-up</h3>
          <p className="text-gray-500 leading-relaxed mb-8 flex-grow text-[15px]">
            Vehicle delivery to the airport, your hotel, or any exact location you desire within 60 minutes.
          </p>
          <div className="flex items-center gap-2 text-purple-600 font-bold group-hover:gap-4 transition-all text-sm uppercase tracking-wider">
            Explore More <ArrowRight size={16} />
          </div>
        </div>

      </div>

      {/* ================= 3. CALL TO ACTION (CTA) ================= */}
      <div className="max-w-[1200px] mx-auto px-6 mt-24">
        <div className="bg-[#2B4CDB] rounded-[3rem] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-blue-900/20 relative overflow-hidden">
          {/* Ánh sáng trang trí */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Need a Custom Request?</h2>
            <p className="text-blue-100 text-lg max-w-xl">
              Our concierge team is available 24/7 to tailor every detail of your rental experience.
            </p>
          </div>
          
          <button className="relative z-10 bg-white text-[#2B4CDB] px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 hover:scale-105 transition-transform shadow-xl w-full md:w-auto justify-center">
            <PhoneCall size={20} />
            Contact Concierge
          </button>
        </div>
      </div>

    </div>
  );
}