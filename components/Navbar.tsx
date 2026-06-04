'use client'; 

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Bell, User } from 'lucide-react';

const Navbar = () => {
  const { data: session, status } = useSession();
  
  // 1. TẠO BIẾN ĐỂ KIỂM TRA ROLE (Sử dụng chung cho cả Dashboard và Profile)
  const userRole = (session?.user as any)?.role?.toUpperCase();
  const [avatar, setAvatar] = useState<string | null>(null);

  useEffect(() => {
    const savedAvatar = localStorage.getItem('carhub_user_avatar');
    if (savedAvatar) {
      setAvatar(savedAvatar);
    } else if (session?.user?.image) {
      setAvatar(session.user.image);
    }
  }, [session]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#faf8ff] border-b border-[#dde2f6]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-4 flex items-center justify-between">
        
        {/* ----- BÊN TRÁI: LOGO & MENU ----- */}
        <div className="flex items-center gap-10">
          <Link href="/" className="font-headline text-2xl font-bold tracking-tight text-[#2B4CDB]">
            Car Hub
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {/* 2. LOGIC DASHBOARD DYNAMIC */}
            <Link 
              href={userRole === 'ADMIN' ? '/admin/dashboard' : '/dashboard'} 
              className="text-[15px] font-semibold text-[#4b5563] hover:text-[#2B4CDB] transition-colors"
            >
              Dashboard
            </Link>
          </nav>
        </div>

        {/* ----- BÊN PHẢI: USER & XÁC THỰC ----- */}
        <div className="flex items-center gap-6">
          {status === 'loading' ? (
            <div className="w-10 h-10 bg-gray-200 animate-pulse rounded-full"></div>
          ) : session ? (
            <>
              
              <div className="relative group cursor-pointer">
                <div className="w-10 h-10 rounded-full border-2 border-[#fed7aa] overflow-hidden bg-[#fed7aa] flex items-center justify-center shadow-sm">
                  {avatar ? (
                    <img src={avatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-6 h-6 text-white" />
                  )}
                </div>

                {/* Dropdown Menu */}
                <div className="absolute right-0 mt-3 w-44 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 flex flex-col overflow-hidden z-[60]">
                   <div className="px-4 py-3 text-[13px] text-gray-500 border-b border-gray-50 disabled font-medium truncate bg-gray-50/50">
                     {session.user?.email}
                   </div>
                   
                   <Link 
                     href={userRole === 'ADMIN' ? '/admin/profile' : '/profile'} 
                     className="px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 transition-colors font-medium"
                   >
                     My Profile
                   </Link>
                   
                   <button 
                     onClick={() => {
                       localStorage.removeItem('carhub_user_avatar');
                       localStorage.removeItem('carhub_user_profile');
                       signOut({ callbackUrl: '/' });
                     }}
                     className="px-4 py-3 text-sm text-red-600 hover:bg-red-50 text-left transition-colors font-bold border-t border-gray-100 w-full"
                   >
                     Log out
                   </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <Link href="/login" className="text-[15px] font-semibold text-[#4b5563] hover:text-[#2B4CDB] transition-colors">
                Log in
              </Link>
              <Link href="/register" className="bg-[#2B4CDB] text-white px-6 py-2.5 rounded-full text-[15px] font-bold hover:bg-[#2B4CDB]/90 transition-all shadow-md">
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;