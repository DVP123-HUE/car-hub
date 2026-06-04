'use client';

import React from 'react';
import { CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import Link from 'next/link';

const FeaturedSection = () => {
  return (
    <section className="py-24 bg-[#f1f3ff] px-6 lg:px-12 relative overflow-hidden">
      <div className="container mx-auto grid lg:grid-cols-2 gap-20 items-center max-w-[1440px]">
        {/* Cột trái: Ảnh với hiệu ứng thẻ nổi */}
        <div className="relative">
          <div className="bg-[#2f69eb] h-[400px] w-full rounded-2xl absolute -rotate-3 top-0 left-0 opacity-20"></div>
          <img 
            className="relative z-10 w-full h-[450px] object-cover rounded-2xl shadow-2xl" 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" 
            alt="Personalization Service"
          />
          {/* Thẻ 24/7 Concierge */}
          <div className="absolute -right-4 -bottom-4 z-20 h-40 w-40 bg-[#006466] rounded-2xl flex items-center justify-center p-6 text-white shadow-xl">
            <div className="text-center">
              <span className="text-3xl font-extrabold block">24/7</span>
              <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">
                Concierge Support
              </span>
            </div>
          </div>
        </div>

        {/* Cột phải: Nội dung */}
        <div>
          <h2 className="font-headline font-extrabold text-5xl mb-6 leading-tight text-[#151b29]">
            The Luxury of <br/><span className="text-[#004fcd]">Personalization</span>
          </h2>
          <p className="text-lg text-[#424656] mb-10 leading-relaxed font-body">
            Beyond just a car, we provide an experience tailored to your specific needs. From destination delivery to professional drivers, your journey is our priority.
          </p>

          <ul className="space-y-6 mb-12">
            <li className="flex items-center gap-4 group">
              <div className="bg-[#dbe1ff] p-2 rounded-lg group-hover:bg-[#004fcd] transition-colors">
                <CheckCircle2 className="text-[#004fcd] group-hover:text-white w-5 h-5" />
              </div>
              <span className="font-bold text-[#151b29]">White Glove Delivery</span>
            </li>
            <li className="flex items-center gap-4 group">
              <div className="bg-[#dbe1ff] p-2 rounded-lg group-hover:bg-[#004fcd] transition-colors">
                <ShieldCheck className="text-[#004fcd] group-hover:text-white w-5 h-5" />
              </div>
              <span className="font-bold text-[#151b29]">Comprehensive Insurance Included</span>
            </li>
            <li className="flex items-center gap-4 group">
              <div className="bg-[#dbe1ff] p-2 rounded-lg group-hover:bg-[#004fcd] transition-colors">
                <MapPin className="text-[#004fcd] group-hover:text-white w-5 h-5" />
              </div>
              <span className="font-bold text-[#151b29]">Flexible Pick-up Locations</span>
            </li>
          </ul>

          {/* 2. THAY THẾ THẺ BUTTON BẰNG THẺ LINK TRỎ VỀ TRANG /services */}
          <Link 
            href="/services"
            className="inline-block bg-[#151b29] text-white py-4 px-10 rounded-xl font-bold hover:bg-[#004fcd] transition-all shadow-lg active:scale-95 text-center"
          >
            Learn More About Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;