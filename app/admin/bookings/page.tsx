'use client';

import React, { useEffect, useState } from 'react';
import { Calendar, User, Tag, CheckCircle, XCircle, Clock, Hash, DollarSign } from 'lucide-react';

export default function BookingManagementPage() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/dashboard/bookings'); 
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (error) {
      console.error("Lỗi lấy danh sách đặt xe:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    if(!window.confirm(`Xác nhận đổi trạng thái sang ${newStatus}?`)) return;
    
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) fetchBookings(); 
    } catch (error) {
      alert("Không thể cập nhật trạng thái!");
    }
  };

  return (
    <main className="p-6 md:p-10 bg-[#f8f9fc] min-h-screen">
      <div className="max-w-[1400px] mx-auto space-y-8 pb-10">
        
        <div>
          <h1 className="text-[32px] font-bold text-gray-900 tracking-tight mb-2">Reservations</h1>
          <p className="text-gray-500 text-sm">Track and manage customer rental schedules and payments.</p>
        </div>

        {/* TABLE BOX */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-gray-50 flex justify-between items-center">
            <h3 className="font-bold text-gray-900 text-lg">Active Bookings</h3>
            <span className="bg-blue-50 text-blue-700 text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
              Total: {bookings.length}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 text-[11px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">
                  <th className="py-5 px-8">Customer & Vehicle</th>
                  <th className="py-5 px-8">Rental Period</th>
                  <th className="py-5 px-8">Pricing</th>
                  <th className="py-5 px-8">Status</th>
                  <th className="py-5 px-8 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-gray-400 font-medium">
                      <div className="flex flex-col items-center gap-2">
                          <Clock className="animate-spin text-blue-500" size={24} />
                          Scanning reservations...
                      </div>
                    </td>
                  </tr>
                ) : bookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-20 text-center text-gray-400">No bookings found in the system.</td>
                  </tr>
                ) : (
                  bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-gray-50/50 transition-all group">
                      <td className="py-6 px-8">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <User size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{b.customerName}</p>
                            <p className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                              <Tag size={12}/> {b.car?.make} {b.car?.model}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 px-8">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-gray-700 flex items-center gap-2">
                              <Calendar size={13} className="text-blue-500"/> {new Date(b.startDate).toLocaleDateString('en-GB')}
                          </p>
                          <p className="text-[10px] text-gray-400 font-medium ml-5">to {new Date(b.endDate).toLocaleDateString('en-GB')}</p>
                        </div>
                      </td>
                      <td className="py-6 px-8">
                        <p className="font-black text-gray-900 text-sm">${b.totalPrice?.toLocaleString()}</p>
                        <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-tight">Paid via Card</p>
                      </td>
                      <td className="py-6 px-8">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${
                          b.status === 'CONFIRMED' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 
                          b.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 
                          'bg-red-50 text-red-600 border border-red-100'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-6 px-8 text-right">
                        {b.status === 'CONFIRMED' ? (
                          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => updateStatus(b.id, 'COMPLETED')} 
                              title="Mark as Completed"
                              className="p-2 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg border border-emerald-100 transition-all"
                            >
                              <CheckCircle size={16}/>
                            </button>
                            <button 
                              onClick={() => updateStatus(b.id, 'CANCELLED')} 
                              title="Cancel Booking"
                              className="p-2 text-red-600 hover:bg-red-600 hover:text-white rounded-lg border border-red-100 transition-all"
                            >
                              <XCircle size={16}/>
                            </button>
                          </div>
                        ) : (
                          <span className="text-[10px] font-bold text-gray-300 uppercase italic">No actions</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}