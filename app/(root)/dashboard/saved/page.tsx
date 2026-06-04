'use client';

import React, { useEffect, useState } from 'react';
import CarCard from '@/components/CarCard';
import { Heart, Loader2 } from 'lucide-react';
import UserSidebar from '@/components/dashboard/UserSidebar';

export default function SavedCarsPage() {
  const [savedCars, setSavedCars] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSavedCars = async () => {
      try {
        // Gọi API Dashboard để lấy danh sách xe đã lưu
        const res = await fetch('/api/user/dashboard');
        const data = await res.json();
        
        if (res.ok) {
          // Lấy đúng mảng savedVehicles từ API trả về
          setSavedCars(data.savedVehicles || []);
        }
      } catch (error) {
        console.error("Lỗi tải danh sách xe đã lưu:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSavedCars();
  }, []);

if (isLoading) {
  return (
    <div className="flex h-screen bg-[#f8f9fc]">
      <UserSidebar />

      <main className="flex-1 flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={40} />
      </main>
    </div>
  );
} 

  return (
  <div className="flex h-screen bg-[#f8f9fc]">
    <UserSidebar />

    <main className="flex-1 overflow-y-auto">
      <div className="p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-red-500 shadow-sm border border-red-100">
            <Heart size={28} fill="currentColor" />
          </div>

          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Saved Vehicles
            </h1>

            <p className="text-slate-500 font-medium">
              List of cars you've liked
            </p>
          </div>
        </div>

        {/* Grid hiển thị xe */}
        {savedCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedCars.map((car: any) => (
              <CarCard
                key={car.id}
                car={{ ...car, isSaved: true }}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[40px] p-20 text-center border border-slate-100 shadow-sm">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-slate-200" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">
              No cars yet!
            </h3>

            <p className="text-slate-400 max-w-xs mx-auto">
             You haven't saved any cars yet. Please go back to the homepage and choose a "warhorse" that suits you
            </p>
          </div>
        )}
      </div>
    </main>
  </div>
);
}