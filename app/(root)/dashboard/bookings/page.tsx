'use client';

import React, { useEffect, useState } from 'react';
import { History, Loader2, Search } from 'lucide-react';
import Link from 'next/link';
import UserSidebar from '@/components/dashboard/UserSidebar';

export default function MyRentalsPage() {
  const [rentals, setRentals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchMyRentals = async () => {
      try {
        const res = await fetch('/api/user/dashboard');
        const data = await res.json();
        
        if (res.ok) {
          setRentals(data.recentRentals || []);
        }
      } catch (error) {
        console.error("Lỗi lấy lịch sử thuê xe:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMyRentals();
  }, []);

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  // 2. LOGIC LỌC DANH SÁCH (Tìm theo tên xe hoặc mã Booking ID)
  const filteredRentals = rentals.filter((booking: any) => {
    const searchLower = searchTerm.toLowerCase();
    const carName = `${booking.car?.make} ${booking.car?.model}`.toLowerCase();
    const bookingId = booking.id.toLowerCase();
    const status = booking.status.toLowerCase();
    
    return carName.includes(searchLower) || 
           bookingId.includes(searchLower) ||
           status.includes(searchLower);
  });

  if (isLoading) {
  return (
    <div className="flex h-screen bg-[#f8f9fc]">
      <UserSidebar />

      <main className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Loader2 className="animate-spin text-blue-600 mb-4" size={40} />
          <p className="font-bold text-gray-500">
            Loading trip history...
          </p>
        </div>
      </main>
    </div>
  );
}

  return (
  <div className="flex h-screen bg-[#f8f9fc]">
    <UserSidebar />

    <main className="flex-1 overflow-y-auto">
      <div className="p-4 md:p-8 max-w-[1400px] mx-auto w-full">
        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-blue-100">
            <History size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">
              My Rentals
            </h1>
            <p className="text-gray-500 font-medium">
              History and status
            </p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
            <h3 className="font-bold text-gray-900 text-lg">
              Booking History
            </h3>

            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />

              <input
                type="text"
                placeholder="Find cars"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm w-64 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
          </div>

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
              {filteredRentals.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-20 text-center">
                    <p className="text-gray-400 font-medium text-lg mb-2">
                      No results found
                    </p>

                    {searchTerm === '' && (
                      <Link
                        href="/cars"
                        className="text-blue-600 font-bold hover:underline"
                      >
                        Discover cars now!
                      </Link>
                    )}
                  </td>
                </tr>
              ) : (
                filteredRentals.map((booking: any) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={
                            booking.car?.image ||
                            'https://placehold.co/100x60'
                          }
                          alt="Car"
                          className="w-16 h-10 object-cover rounded-lg bg-gray-100"
                        />

                        <div>
                          <p className="font-bold text-gray-900 text-sm">
                            {booking.car?.make} {booking.car?.model}
                          </p>

                          <p className="text-[10px] text-gray-500 font-medium mt-1">
                            {new Date(
                              booking.startDate
                            ).toLocaleDateString('vi-VN')}
                            {' - '}
                            {new Date(
                              booking.endDate
                            ).toLocaleDateString('vi-VN')}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-sm text-gray-500 font-medium">
                      #{booking.id.substring(0, 6).toUpperCase()}
                    </td>

                    <td className="py-4 px-6">
                      <span
                        className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${
                          booking.status === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-600'
                            : booking.status === 'CANCELLED'
                            ? 'bg-red-50 text-red-600'
                            : 'bg-amber-50 text-amber-600'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right font-bold text-gray-900">
                      {formatMoney(booking.totalPrice)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
);
  
}