'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Car, FileText, Settings } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Overview', href: '/dashboard', icon: LayoutGrid },
        { name: 'My Listings', href: '/dashboard/listings', icon: Car },
        { name: 'Bookings', href: '/dashboard/bookings', icon: FileText },
        { name: 'Settings', href: '/dashboard/settings', icon: Settings },
    ];

    return (
        <div className="flex min-h-screen bg-[#F9FAFB] font-sans text-gray-900">
            {/* SIDEBAR (Cột trái) */}
            {/* Dùng pt-24 để tránh bị Navbar gốc đè lên trên */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 left-0 z-10 pt-20">
                
                {/* User Info */}
                <div className="p-6 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <img src="https://api.dicebear.com/8.x/notionists-neutral/svg?seed=Felix" alt="User" className="w-12 h-12 rounded-full bg-gray-100" />
                        <div>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Welcome Back</p>
                            <p className="font-semibold text-sm leading-tight text-gray-800">Manage your<br/>vehicles</p>
                        </div>
                    </div>
                </div>
                
                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-1.5 mt-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        
                        return (
                            <Link 
                                key={item.name} 
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all ${
                                    isActive 
                                    ? 'bg-[#1D4ED8] text-white shadow-md' 
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* PRO Upgrade Card */}
                <div className="p-5 m-4 bg-[#1D4ED8] rounded-xl text-white text-center shadow-lg">
                    <p className="font-bold text-sm tracking-wide mb-1.5">PRO MEMBER</p>
                    <p className="text-xs text-blue-100 mb-4 leading-relaxed">You have 3 slots left for premium listings.</p>
                    <button className="w-full bg-white text-[#1D4ED8] font-bold text-xs py-2.5 rounded-lg uppercase tracking-wider hover:bg-gray-50 transition-colors">
                        Upgrade
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT (Phần bên phải) */}
            <div className="flex-1 flex flex-col pl-64 pt-8">
                <main className="p-10 flex-1 max-w-7xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}