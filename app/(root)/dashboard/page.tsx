import React from 'react';
import { Search, Filter, Pencil, Trash2, MoreHorizontal } from 'lucide-react';

export default function DashboardHomePage() {
    // Dữ liệu mẫu cho danh sách xe của công ty
    const listings = [
        {
            id: 1,
            name: "Porsche 911 Carrera S",
            info: "2023 • Automatic • Sport",
            image: "https://images.unsplash.com/photo-1503376760367-158a14b0df14?w=200&q=80",
            status: "Active",
            statusColor: "bg-emerald-50 text-emerald-600",
            rate: "$450",
            availability: 75,
            progressColor: "bg-blue-600"
        },
        {
            id: 2,
            name: "Tesla Model S Plaid",
            info: "2022 • Electric • Luxury",
            image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=200&q=80",
            status: "Booked",
            statusColor: "bg-blue-50 text-blue-600",
            rate: "$320",
            availability: 100,
            progressColor: "bg-blue-800"
        },
        {
            id: 3,
            name: "Mercedes-Benz G 63",
            info: "2021 • Automatic • SUV",
            image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=200&q=80",
            status: "Offline",
            statusColor: "bg-gray-100 text-gray-500",
            rate: "$600",
            availability: 0,
            progressColor: "bg-gray-200"
        }
    ];

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex justify-between items-start">
                <div className="max-w-2xl">
                    <h1 className="text-[32px] font-bold text-gray-900 tracking-tight mb-3">Fleet Overview</h1>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Manage your vehicle portfolio, monitor active rental contracts, and<br/>optimize your listings for maximum performance.
                    </p>
                </div>
                <button className="bg-[#1D4ED8] hover:bg-blue-800 text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all shadow-sm">
                    <span className="text-lg font-light leading-none">+</span> Add New Listing
                </button>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Revenue */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <p className="text-gray-400 text-xs font-bold tracking-wider uppercase mb-3">Total Revenue</p>
                    <p className="text-3xl font-extrabold text-gray-900 tracking-tight">$12,450.00</p>
                    <p className="text-emerald-500 text-sm font-semibold mt-3 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                        +12.5% this month
                    </p>
                </div>

                {/* Active Bookings */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <p className="text-gray-400 text-xs font-bold tracking-wider uppercase mb-3">Active Bookings</p>
                    <p className="text-3xl font-extrabold text-gray-900 tracking-tight">8</p>
                    <p className="text-gray-500 text-sm mt-3 font-medium">Across 5 different vehicles</p>
                </div>

                {/* Average Rating */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <p className="text-gray-400 text-xs font-bold tracking-wider uppercase mb-3">Average Rating</p>
                    <div className="flex items-center gap-2">
                        <p className="text-3xl font-extrabold text-gray-900 tracking-tight">4.9</p>
                        <svg className="w-7 h-7 text-emerald-500 mb-1" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                    </div>
                    <p className="text-gray-500 text-sm mt-3 font-medium">From 124 customer reviews</p>
                </div>
            </div>

            {/* MY LISTINGS TABLE SECTION */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Table Header Controls */}
                <div className="p-8 flex items-center justify-between border-b border-gray-50">
                    <h3 className="text-xl font-bold text-gray-900">My Listings</h3>
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input 
                                type="text" 
                                placeholder="Search fleet..." 
                                className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none w-64"
                            />
                        </div>
                        <button className="p-2 text-gray-400 hover:text-gray-900 border border-gray-100 rounded-lg">
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Table Content */}
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.1em] border-b border-gray-50">
                            <th className="py-5 px-8">Vehicle</th>
                            <th className="py-5 px-8">Status</th>
                            <th className="py-5 px-8">Daily Rate</th>
                            <th className="py-5 px-8">Availability</th>
                            <th className="py-5 px-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {listings.map((car) => (
                            <tr key={car.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="py-6 px-8">
                                    <div className="flex items-center gap-4">
                                        <img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg shadow-sm" />
                                        <div>
                                            <p className="font-bold text-gray-900 text-sm mb-0.5">{car.name}</p>
                                            <p className="text-[11px] text-gray-400 font-medium">{car.info}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-6 px-8">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${car.statusColor}`}>
                                        {car.status}
                                    </span>
                                </td>
                                <td className="py-6 px-8 text-sm font-bold text-gray-700">
                                    {car.rate}<span className="text-gray-400 font-medium text-[11px]">/day</span>
                                </td>
                                <td className="py-6 px-8">
                                    <div className="flex items-center gap-3 w-40">
                                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full ${car.progressColor} rounded-full`} 
                                                style={{ width: `${car.availability}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-bold text-gray-400">{car.availability}%</span>
                                    </div>
                                </td>
                                <td className="py-6 px-8 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Table Footer / Pagination */}
                <div className="p-6 flex items-center justify-between border-t border-gray-50 bg-gray-50/30">
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Showing 3 of 12 listings
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="px-4 py-2 text-xs font-bold text-gray-400 border border-gray-200 rounded-lg hover:bg-white transition-all">Previous</button>
                        <button className="px-4 py-2 text-xs font-bold text-gray-900 border border-gray-200 bg-white rounded-lg shadow-sm">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}