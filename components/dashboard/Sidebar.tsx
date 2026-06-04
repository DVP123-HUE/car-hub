'use client';

import React from 'react';
import Link from 'next/link';
import { LayoutGrid, CalendarCheck, ShieldCheck } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex-col hidden md:flex h-full shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      {/* Header Sidebar - Giao diện chuyên nghiệp, bỏ Emoji */}
      <div className="p-6 border-b border-gray-50 flex items-center gap-3">
         <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shadow-inner">
            <ShieldCheck size={22} strokeWidth={2.5} />
         </div>
         <div>
            <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Admin Panel</p>
            <h3 className="font-bold text-gray-900 text-sm leading-tight mt-0.5">Car Hub System</h3>
         </div>
      </div>

      {/* Menu Links */}
      <nav className="flex-1 p-5 space-y-2">
        {/* ĐÃ SỬA LỖI 404: href="/admin/dashboard" */}
        <Link 
            href="/admin/dashboard" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-semibold text-sm ${
                pathname.includes('/admin/dashboard') 
                ? 'bg-[#2B4CDB] text-white shadow-lg shadow-blue-200/50' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-[#2B4CDB]'
            }`}
        >
          <LayoutGrid size={18} strokeWidth={pathname.includes('/admin/dashboard') ? 2.5 : 2} />
          Overview
        </Link>
        
        <Link 
            href="/admin/bookings" 
            className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all font-semibold text-sm ${
                pathname.includes('/admin/bookings') 
                ? 'bg-[#2B4CDB] text-white shadow-lg shadow-blue-200/50' 
                : 'text-gray-500 hover:bg-gray-50 hover:text-[#2B4CDB]'
            }`}
        >
          <CalendarCheck size={18} strokeWidth={pathname.includes('/admin/bookings') ? 2.5 : 2} />
          Bookings
        </Link>
        
      </nav>
    </aside>
  );
}