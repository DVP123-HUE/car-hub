'use client';

import React, { useEffect, useState } from 'react';
import { LayoutDashboard, History, Heart, HelpCircle, LogOut } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation'; 

export default function UserSidebar() {
  const { data: session } = useSession();
  const pathname = usePathname(); 
  
  // 1. STATE QUẢN LÝ AVATAR VÀ TÊN
  const [avatar, setAvatar] = useState("");
  const [userName, setUserName] = useState("");

  // 2. LẤY DỮ LIỆU TỪ LOCAL STORAGE (ĐỒNG BỘ VỚI PROFILE PAGE)
  useEffect(() => {
    const savedAvatar = localStorage.getItem('carhub_user_avatar');
    setAvatar(savedAvatar || session?.user?.image || "https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff");

    const savedProfile = localStorage.getItem('carhub_user_profile');
    if (savedProfile) {
      setUserName(JSON.parse(savedProfile).fullName);
    } else {
      setUserName(session?.user?.name || "Khách Hàng");
    }
  }, [session]);
  
  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col hidden md:flex shrink-0 h-screen sticky top-0">
      <div className="p-6 border-b border-gray-50 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-100 bg-gray-100">
          {/* ĐÃ ĐỔI SANG DÙNG STATE AVATAR */}
          <img 
            src={avatar || "https://ui-avatars.com/api/?name=User"} 
            alt="Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          {/* ĐÃ ĐỔI SANG DÙNG STATE TÊN */}
          <h3 className="font-bold text-gray-900 text-sm truncate w-36">{userName}</h3>
          <p className="text-[11px] text-gray-500 font-medium">Premium Member</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" href="/dashboard" active={pathname === '/dashboard'} />
        <NavItem icon={<History size={18} />} label="My Rentals" href="/dashboard/bookings" active={pathname === '/dashboard/bookings'} />
        <NavItem icon={<Heart size={18} />} label="Saved Cars" href="/dashboard/saved" active={pathname === '/dashboard/saved'} />
      </nav>

      <div className="p-4 space-y-1 border-t border-gray-50">
        <NavItem icon={<HelpCircle size={18} />} label="Support" href="/support" />
        
        {/* ĐÃ SỬA NÚT LOG OUT Ở ĐÂY */}
        <button 
          onClick={() => {
            // 1. DỌN DẸP SẠCH SẼ TRƯỚC KHI ĐI
            localStorage.removeItem('carhub_user_avatar');
            localStorage.removeItem('carhub_user_profile');
            // 2. ĐĂNG XUẤT VỀ TRANG CHỦ
            signOut({ callbackUrl: '/' });
          }}
          className="w-full flex items-center gap-3 px-4 py-3 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors font-medium text-sm"
        >
          <LogOut size={18} />
          Log out
        </button>

      </div>
    </aside>
  );
}

function NavItem({ icon, label, href, active = false }: { icon: React.ReactNode, label: string, href: string, active?: boolean }) {
  return (
    <Link href={href} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm ${
      active 
        ? "bg-blue-50/80 text-blue-700 font-bold border border-blue-100/50" 
        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
    }`}>
      <span className={active ? "text-blue-600" : "text-gray-400"}>{icon}</span>
      {label}
    </Link>
  );
}