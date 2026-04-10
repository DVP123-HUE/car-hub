'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Car, Heart, Inbox, Settings, HelpCircle, LogOut, Search, Bell } from 'lucide-react';

export default function UserAccountLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const menuItems = [
        { name: 'Dashboard', href: '/account', icon: LayoutDashboard },
        { name: 'My Orders', href: '/account/orders', icon: Car },
        { name: 'Saved Cars', href: '/account/saved', icon: Heart },
        { name: 'Inbox', href: '/account/inbox', icon: Inbox },
        { name: 'Settings', href: '/account/settings', icon: Settings },
    ];

    return (
        <div className="flex min-h-screen bg-white font-sans text-gray-900">
            {/* SIDEBAR */}
            <aside className="w-64 bg-white border-r border-gray-100 flex flex-col fixed inset-y-0 left-0 z-20">
                {/* Logo */}
                <div className="p-6 pb-8">
                    <Link href="/" className="text-2xl font-black text-indigo-700 tracking-tight">
                        CAR HUB
                    </Link>
                </div>

                {/* User Info */}
                <div className="px-6 mb-8 flex items-center gap-3">
                    <img src="https://api.dicebear.com/8.x/avataaars/svg?seed=Bao" alt="User" className="w-11 h-11 rounded-full bg-gray-100" />
                    <div>
                        <p className="font-bold text-sm text-gray-900">Hoàng Bảo 🐝</p>
                        <p className="text-xs text-gray-500 font-medium">Premium Member</p>
                    </div>
                </div>
                
                {/* Main Menu */}
                <nav className="flex-1 px-4 space-y-1">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Link 
                                key={item.name} 
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all ${
                                    isActive 
                                    ? 'bg-indigo-50 text-indigo-700' 
                                    : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                            >
                                <Icon className="w-5 h-5" />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                {/* Bottom Menu */}
                <div className="p-4 space-y-1 border-t border-gray-100">
                    <Link href="/support" className="flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-gray-500 hover:bg-gray-50 transition-all">
                        <HelpCircle className="w-5 h-5" />
                        Support
                    </Link>
                    <button className="flex items-center w-full gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-gray-500 hover:bg-gray-50 transition-all">
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex flex-col pl-64">
                {/* HEADER */}
                <header className="h-20 bg-white flex items-center justify-between px-10 sticky top-0 z-10 border-b border-gray-50">
                    <h2 className="font-bold text-lg text-gray-900">Activity Dashboard</h2>
                    
                    <div className="flex items-center gap-6">
                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input 
                                type="text" 
                                placeholder="Search orders or vehicles..." 
                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-64"
                            />
                        </div>
                        <div className="flex items-center gap-4 text-gray-400">
                            <Bell className="w-5 h-5 hover:text-gray-900 cursor-pointer transition-colors" />
                            <Heart className="w-5 h-5 hover:text-gray-900 cursor-pointer transition-colors" />
                        </div>
                    </div>
                </header>

                {/* PAGE CONTENT */}
                <main className="p-10 flex-1 bg-[#FAFAFB]">
                    {children}
                </main>
            </div>
        </div>
    );
}