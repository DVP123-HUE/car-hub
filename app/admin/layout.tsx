'use client'; 

import React from "react";
import Sidebar from "@/components/dashboard/Sidebar"; 
import { usePathname } from "next/navigation";
import AuthProvider from "@/components/AuthProvider"; 
import Navbar from "@/components/Navbar"; // Lôi cổ Navbar về lại

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isProfilePage = pathname === '/admin/profile';

  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen bg-[#f8f9fc]">
        
        {/* 1. Navbar ở trên cùng */}
        <Navbar />

        {/* 2. Vùng chứa Sidebar và Main Content */}
        {/* pt-[80px] để đẩy toàn bộ nội dung xuống dưới Navbar (tránh bị che mất) */}
        <div className="flex flex-1 pt-[80px]"> 
          
          {/* 3. Sidebar */}
          {!isProfilePage && (
            // Dùng sticky top-[80px] để Sidebar trượt dọc theo nhưng không đâm xuyên qua Navbar
            <div className="w-64 shrink-0 h-[calc(100vh-80px)] sticky top-[80px] overflow-y-auto">
              <Sidebar />
            </div>
          )}

          {/* 4. Main Content (Dashboard, Add Car...) */}
          <main className="flex-1 overflow-x-hidden p-8">
            {children}
          </main>
          
        </div>
      </div>
    </AuthProvider>
  );
}