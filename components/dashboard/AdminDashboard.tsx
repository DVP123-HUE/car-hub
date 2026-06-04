'use client';

import React, { useEffect, useState } from 'react';
import { Search, Pencil, Trash2, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminDashboard() {
    const router = useRouter();
    
    const [listings, setListings] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState(""); 
    const [stats, setStats] = useState({ totalRevenue: 0, activeBookings: 0, avgRating: "0.0" });
    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const listingsRes = await fetch('/api/cars');
            if (listingsRes.ok) {
                const listingsData = await listingsRes.json();
                setListings(listingsData);
            }

            try {
                const statsRes = await fetch('/api/dashboard/stats');
                if (statsRes.ok) {
                    const statsData = await statsRes.json();
                    setStats(statsData);
                }
            } catch (statsError) {
                console.warn("Chưa có API Thống kê.");
            }
        } catch (error) {
            console.error("Lỗi lấy data Dashboard:", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredListings = listings.filter((car) => {
        const searchStr = searchTerm.toLowerCase();
        const carMake = (car.make || "").toLowerCase();
        const carModel = (car.model || "").toLowerCase();
        
        return carMake.includes(searchStr) || carModel.includes(searchStr);
    });

    const handleDelete = async (id: string) => {
        if (!window.confirm("Bạn có chắc chắn muốn xóa con xe này?")) return;
        try {
            const res = await fetch(`/api/cars/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setListings(listings.filter(car => car.id !== id));
                alert("Đã xóa xe thành công!");
            } else {
                alert("Lỗi khi xóa xe!");
            }
        } catch (error) {
            console.error("Lỗi xóa xe:", error);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
    };

    const getStatusStyles = (status: string) => {
        switch (status) {
            case 'AVAILABLE': return "bg-emerald-50 text-emerald-600";
            case 'RENTED': return "bg-blue-50 text-blue-600";
            case 'MAINTENANCE': return "bg-gray-100 text-gray-500";
            default: return "bg-gray-100 text-gray-500";
        }
    };

    return (
        <div className="w-full">
            <div className="space-y-10 pb-20 max-w-[1400px] mx-auto w-full">
                {/* Header & Stats */}
                <div className="flex justify-between items-start">
                    <div>
                        <h1 className="text-[32px] font-bold text-gray-900 tracking-tight mb-3">Fleet Overview</h1>
                        <p className="text-gray-500 text-sm">Manage your vehicle portfolio and optimize your listings.</p>
                    </div>
                    <button 
                        onClick={() => router.push('/admin/add-car')} 
                        className="bg-[#1D4ED8] hover:bg-blue-800 text-white px-5 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 shadow-lg shadow-blue-200 transition-all"
                    >
                        <Plus className="w-4 h-4" /> Add New Listing
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-gray-400 text-xs font-bold uppercase mb-3">Total Revenue</p>
                        <p className="text-3xl font-extrabold text-gray-900">{formatCurrency(stats.totalRevenue)}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-gray-400 text-xs font-bold uppercase mb-3">Active Bookings</p>
                        <p className="text-3xl font-extrabold text-gray-900">{stats.activeBookings}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <p className="text-gray-400 text-xs font-bold uppercase mb-3">Average Rating</p>
                        <p className="text-3xl font-extrabold text-gray-900">{stats.avgRating} <span className="text-emerald-500">★</span></p>
                    </div>
                </div>

                {/* LISTINGS TABLE */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-8 flex items-center justify-between border-b border-gray-50">
                        <h3 className="text-xl font-bold text-gray-900">My Listings</h3>
                        
                        <div className="relative">
                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input 
                                type="text" 
                                placeholder="Search by make or model..." 
                                value={searchTerm} 
                                onChange={(e) => setSearchTerm(e.target.value)} 
                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm w-64 focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[11px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-50">
                                    <th className="py-5 px-8">Vehicle</th>
                                    <th className="py-5 px-8">Status</th>
                                    <th className="py-5 px-8">Daily Rate</th>
                                    <th className="py-5 px-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {isLoading ? (
                                    <tr><td colSpan={4} className="py-10 text-center text-gray-400">Loading fleet...</td></tr>
                                ) : filteredListings.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-10 text-center text-gray-400">
                                            No cars match your search "{searchTerm}".
                                        </td>
                                    </tr>
                                ) : (
                                    filteredListings.map((car) => (
                                        <tr key={car.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-6 px-8">
                                                <div className="flex items-center gap-4">
                                                    <img src={car.image || "https://placehold.co/150x100?text=No+Image"} alt={car.model} className="w-16 h-12 object-cover rounded-lg shadow-sm" />
                                                    <div>
                                                        <p className="font-bold text-gray-900 text-sm">{car.make} {car.model}</p>
                                                        <p className="text-[11px] text-gray-400">{car.year} • {car.category}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-6 px-8">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${getStatusStyles(car.status)}`}>
                                                    {car.status}
                                                </span>
                                            </td>
                                            <td className="py-6 px-8 text-sm font-bold text-gray-700">
                                                ${car.price}<span className="text-gray-400 font-medium text-[11px]">/day</span>
                                            </td>
                                            <td className="py-6 px-8 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link 
                                                        href={`/admin/edit-car/${car.id}`}
                                                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    >
                                                        <Pencil className="w-4 h-4" />
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(car.id)}
                                                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}