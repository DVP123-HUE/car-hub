'use client';

import React, { useState } from 'react';
import { Verified, Search, CarFront } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

const Hero = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    // 1. Tạo state để giữ giá trị người dùng nhập
    const [make, setMake] = useState(searchParams.get('make') || '');
    const [model, setModel] = useState(searchParams.get('model') || '');

    // 2. Hàm xử lý tìm kiếm
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        
        const params = new URLSearchParams(searchParams.toString());
        
        if (make) params.set('make', make);
        else params.delete('make');
        
        if (model) params.set('model', model);
        else params.delete('model');

        // Đẩy query lên URL (Ví dụ: /?make=porsche&model=911)
        router.push(`/?${params.toString()}`, { scroll: false });
        router.refresh();
    };

    return (
        <section className="relative w-full overflow-hidden bg-[#faf8ff]">
            <div className="flex xl:flex-row flex-col gap-5 relative z-0 max-w-[1440px] mx-auto min-h-screen">
                
                {/* Cột trái: Nội dung & Search Bar */}
                <div className="flex-1 pt-36 px-6 sm:px-16 flex flex-col justify-center z-10">
                    <span className="text-[#0754d6] font-bold text-xs tracking-[0.3em] uppercase mb-4 opacity-60">
                        Premium Fleet 2026
                    </span>
                    
                    <h1 className="2xl:text-[84px] sm:text-[72px] text-[56px] font-extrabold font-headline text-[#151b29] leading-[1.0] tracking-tight">
                        The <span className="text-[#0754d6]">Perfect</span> <br /> Drive Awaits.
                    </h1>

                    <p className="text-[20px] text-[#424656] font-normal mt-6 font-body leading-relaxed max-w-lg opacity-80">
                        Experience precision engineering and luxury comfort. Explore our curated selection of high-performance vehicles.
                    </p>

                    {/* 3. Search Bar: Bọc trong thẻ <form> và thêm onSubmit */}
                    <form 
                        onSubmit={handleSearch}
                        className="flex items-center bg-white shadow-2xl shadow-gray-200/50 rounded-xl p-2 mt-12 w-full max-w-2xl border border-gray-100"
                    >
                        <div className="flex-1 flex items-center px-4 gap-3 border-r border-gray-100">
                            <Search className="text-gray-400 w-5 h-5" />
                            <input 
                                type="text" 
                                placeholder="Make or Brand (e.g. Porsche)" 
                                className="w-full outline-none text-sm font-medium text-[#151b29]" 
                                value={make}
                                onChange={(e) => setMake(e.target.value)}
                            />
                        </div>
                        <div className="flex-1 flex items-center px-4 gap-3">
                            <CarFront className="text-gray-400 w-5 h-5" />
                            <input 
                                type="text" 
                                placeholder="Model (e.g. 911)" 
                                className="w-full outline-none text-sm font-medium text-[#151b29]" 
                                value={model}
                                onChange={(e) => setModel(e.target.value)}
                            />
                        </div>
                        <button 
                            type="submit" 
                            className="bg-[#0754d6] text-white p-4 rounded-lg hover:bg-[#0542ac] transition-all active:scale-95"
                        >
                            <Search className="w-5 h-5" />
                        </button>
                    </form>
                </div>

                {/* Cột phải: Giữ nguyên giao diện đẹp của bạn */}
                <div className="xl:flex-[1.5] flex justify-end items-center w-full relative h-[500px] xl:h-auto">
                    <div className="relative w-full h-full z-20 flex items-center justify-center p-4">
                        <img 
                            src="https://platform.cstatic-images.com/in/v2/stock_photos/d7f4a77c-4557-470f-b6c8-353514cd2012/b5bdac15-d842-4cd3-ad24-b3961d84258c.png" 
                            alt="Porsche" 
                            className="object-contain max-w-full max-h-full drop-shadow-[0_25px_25px_rgba(0,0,0,0.15)]" 
                        />
                    </div>
                    
                    <div 
                        className="absolute xl:-top-24 xl:-right-1/2 -right-1/4 bg-repeat-round -z-10 w-[150%] xl:h-screen h-[590px]"
                        style={{ 
                            backgroundImage: "url('https://raw.githubusercontent.com/adrianhajdin/project_next13_car_showcase/main/public/hero-bg.png')" 
                        }}
                    ></div>
                    
                    <div className="absolute bottom-12 right-12 text-[#151b29]/40 text-[10px] font-bold tracking-[0.2em] flex items-center gap-2 z-30">
                        <Verified className="text-[#0754d6] w-4 h-4" />
                        VELOCITY MOTION FRAMEWORK
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;