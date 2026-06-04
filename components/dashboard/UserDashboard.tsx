'use client';

import React, { useState, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import Link from 'next/link';
// 1. GỌI LẠI ĐÚNG CÁI SIDEBAR XỊN CỦA ÔNG VÀO ĐÂY
import UserSidebar from './UserSidebar'; 

export default function UserDashboard() {
  // STATE LƯU DỮ LIỆU
  const [data, setData] = useState({
    stats: { totalSpent: 0, activeBookings: 0, savedCount: 0 },
    recentRentals: [],
    savedVehicles: [],
    recommended: []
  });
  const [isLoading, setIsLoading] = useState(true);

  // STATE CHO THANH TÌM KIẾM
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await fetch('/api/user/dashboard');
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (error) {
        console.error("Lỗi lấy dữ liệu dashboard:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  // LOGIC LỌC TÌM KIẾM
  const filteredRentals = data.recentRentals.filter((booking: any) => {
    const searchStr = searchTerm.toLowerCase();
    const carMake = (booking.car?.make || "").toLowerCase();
    const carModel = (booking.car?.model || "").toLowerCase();
    return carMake.includes(searchStr) || carModel.includes(searchStr);
  });

  return (
    <div className="flex h-[calc(100vh-76px)] w-full overflow-hidden bg-[#f8f9fc]">
      
      {/* 2. TRẢ LẠI CHIẾC SIDEBAR QUEN THUỘC CỦA ÔNG */}
      <UserSidebar />

      <main className="flex-1 overflow-y-auto relative">
        {isLoading && (
            <div className="absolute inset-0 bg-[#f8f9fc]/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
              <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
              <p className="font-bold text-gray-500">Đang đồng bộ dữ liệu...</p>
            </div>
        )}

        <header className="bg-white/50 backdrop-blur-md sticky top-0 z-10 px-8 py-5 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Activity Dashboard</h1>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              {/* THANH TÌM KIẾM ĐÃ HOẠT ĐỘNG */}
              <input 
                type="text" 
                placeholder="Search rentals..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 bg-white border border-gray-100 rounded-full text-sm w-72 focus:outline-none focus:border-blue-500 transition-all shadow-sm"
              />
            </div>
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-[1400px] mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Total Spent" value={formatMoney(data.stats.totalSpent)} subtitle="All time rentals" subtitleColor="text-emerald-500" active />
            <StatCard title="Active Bookings" value={data.stats.activeBookings < 10 ? `0${data.stats.activeBookings}` : data.stats.activeBookings} subtitle="Currently processing" subtitleColor="text-gray-400" />
            <StatCard title="Saved Vehicles" value={data.stats.savedCount < 10 ? `0${data.stats.savedCount}` : data.stats.savedCount} subtitle="In your wishlist" subtitleColor="text-gray-400" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-end mb-2">
                <h2 className="text-lg font-bold text-gray-900">Recent Rentals</h2>
                <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-50/50">
                    <tr className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      <th className="py-4 px-6">Vehicle</th>
                      <th className="py-4 px-6">Booking ID</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {/* BẢNG DỮ LIỆU ĐÃ ĐƯỢC LỌC */}
                    {isLoading ? (
                      <tr><td colSpan={4} className="py-10 text-center text-gray-400 font-medium">Đang tải...</td></tr>
                    ) : filteredRentals.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-10 text-center text-gray-400 font-medium">
                          {searchTerm ? `Không tìm thấy chuyến đi nào với từ khóa "${searchTerm}".` : "Chưa có chuyến đi nào."}
                        </td>
                      </tr>
                    ) : (
                      filteredRentals.map((booking: any) => (
                        <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-4">
                              <img src={booking.car?.image || "https://placehold.co/150x100?text=No+Image"} alt="Car" className="w-16 h-10 object-cover rounded-lg bg-gray-100 shadow-sm" />
                              <p className="font-bold text-gray-900 text-sm">{booking.car?.make} {booking.car?.model}</p>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-sm text-gray-500">#{booking.id.substring(0,6).toUpperCase()}</td>
                          <td className="py-4 px-6 uppercase text-[10px] font-black">{booking.status}</td>
                          <td className="py-4 px-6 text-right font-bold text-gray-900">{formatMoney(booking.totalPrice)}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
                <h2 className="text-lg font-bold text-gray-900">Saved Vehicles</h2>
                {data.savedVehicles.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center text-gray-400 font-medium">Trống</div>
                ) : (
                  data.savedVehicles.slice(0,2).map((car: any) => (
                    <div key={car.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                      <h4 className="font-bold text-gray-900">{car.make} {car.model}</h4>
                      <Link href={`/cars/${car.id}`} className="text-blue-600 text-xs font-bold mt-2 block uppercase">View Detail</Link>
                    </div>
                  ))
                )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, subtitle, subtitleColor, active = false }: any) {
  return (
    <div className={`p-6 rounded-2xl border ${active ? 'border-blue-200 bg-white shadow-lg shadow-blue-50' : 'border-gray-100 bg-white'}`}>
      <p className="text-gray-400 text-xs font-bold uppercase mb-3">{title}</p>
      <p className="text-3xl font-extrabold text-gray-900 mb-2">{value}</p>
      <p className={`text-[11px] font-bold ${subtitleColor}`}>{subtitle}</p>
    </div>
  );
}