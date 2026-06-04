'use client';

import React, { useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CheckCircle2, Home, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('booking_id');
  const router = useRouter();
  
  // Dùng useRef để tránh việc React Strict Mode gọi API 2 lần
  const hasConfirmed = useRef(false);

  useEffect(() => {
    // 1. GỌI API CHỐT ĐƠN (Đổi PENDING -> COMPLETED)
    const confirmPayment = async () => {
      if (bookingId && !hasConfirmed.current) {
        hasConfirmed.current = true; // Đánh dấu là đã gọi để không gọi lại
        try {
          await fetch('/api/bookings/confirm', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bookingId })
          });
          console.log("Đã cập nhật trạng thái đơn hàng thành công!");
        } catch (error) {
          console.error("Lỗi cập nhật trạng thái đơn hàng:", error);
        }
      }
    };

    confirmPayment();

    // 2. Tự động chuyển về Dashboard sau 10 giây
    const timer = setTimeout(() => {
      router.push('/dashboard');
    }, 10000);
    
    return () => clearTimeout(timer);
  }, [bookingId, router]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-white rounded-[40px] p-10 shadow-2xl shadow-blue-900/5 text-center border border-gray-50">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
          <CheckCircle2 className="text-emerald-500" size={44} />
        </div>
        
        <h1 className="text-3xl font-black text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Chúc mừng Phương! Giao dịch của ông đã hoàn tất. Mã đơn hàng của ông là <span className="font-bold text-gray-900">#{bookingId?.substring(0, 8).toUpperCase()}</span>.
        </p>

        <div className="space-y-4">
          <Link href="/dashboard" className="block w-full py-4 bg-[#004fcd] text-white font-bold rounded-2xl hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
            <Calendar size={18} /> Go to My Rentals
          </Link>
          <Link href="/" className="block w-full py-4 bg-gray-50 text-gray-900 font-bold rounded-2xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2">
            <Home size={18} /> Back to Home
          </Link>
        </div>
        
        <p className="mt-8 text-[10px] text-gray-400 font-medium uppercase tracking-widest">
          Redirecting to dashboard in 10s...
        </p>
      </div>
    </div>
  );
}