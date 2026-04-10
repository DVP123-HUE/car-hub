import React from 'react';
import { Heart } from 'lucide-react';

export default function UserDashboardPage() {
    // Dữ liệu mẫu cho phần "Recommended for you"
    const recommendedCars = [
      {
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500&q=80",
        title: "Tesla Model S Plaid",
        subtitle: "2024 • 150 miles",
        price: "$105,000",
        badge: { text: "Electric", color: "bg-indigo-600" }
      },
      {
        image: "https://images.unsplash.com/photo-1520031441872-265e4ff70366?w=500&q=80",
        title: "Mercedes G63 AMG",
        subtitle: "2023 • 3,200 miles",
        price: "$179,500",
        badge: { text: "New Arrival", color: "bg-teal-500" }
      },
      {
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?w=500&q=80",
        title: "Lexus LC 500",
        subtitle: "2024 • 800 miles",
        price: "$98,400",
      },
      {
        image: "https://images.unsplash.com/photo-1588127333419-b9d758c08b5f?w=500&q=80",
        title: "Chevrolet Corvette Z06",
        subtitle: "2023 • 1,500 miles",
        price: "$112,000",
        badge: { text: "Hot Deal", color: "bg-red-500" }
      },
    ];

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            
            {/* STAT CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-indigo-600 rounded-l-2xl"></div>
                    <p className="text-gray-500 text-sm font-medium mb-2">Total Spent</p>
                    <p className="text-3xl font-extrabold text-gray-900">$142,500.00</p>
                    <p className="text-emerald-500 text-xs font-bold mt-3 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                        +12% from last year
                    </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-400 rounded-l-2xl"></div>
                    <p className="text-gray-500 text-sm font-medium mb-2">Active Orders</p>
                    <p className="text-3xl font-extrabold text-gray-900">02</p>
                    <p className="text-gray-400 text-xs font-medium mt-3">Next delivery: Oct 24th</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-gray-300 rounded-l-2xl"></div>
                    <p className="text-gray-500 text-sm font-medium mb-2">Saved Vehicles</p>
                    <p className="text-3xl font-extrabold text-gray-900">18</p>
                    <p className="text-gray-400 text-xs font-medium mt-3">4 with price drops</p>
                </div>
            </div>

            {/* MIDDLE SECTION: ORDERS & SAVED CARS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Recent Orders */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg text-gray-900">Recent Orders</h3>
                        <button className="text-indigo-600 font-semibold text-sm hover:underline">View All</button>
                    </div>
                    
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-50 text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    <th className="py-4 px-6">Vehicle</th>
                                    <th className="py-4 px-6">Order ID</th>
                                    <th className="py-4 px-6">Status</th>
                                    <th className="py-4 px-6 text-right">Price</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50 text-sm">
                                <tr className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-6 flex items-center gap-4">
                                        <img src="https://xehay.vn/uploads/images/2024/4/02/xehay-BMW-110423-14.jpg" alt="BMW" className="w-16 h-10 object-cover rounded-md" />
                                        <div>
                                            <p className="font-bold text-gray-900">2024 BMW M4</p>
                                            <p className="text-gray-500 text-xs">Competition</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-gray-500">#VL-90822</td>
                                    <td className="py-4 px-6">
                                        <span className="bg-teal-50 text-teal-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Delivered</span>
                                    </td>
                                    <td className="py-4 px-6 text-right font-bold text-gray-900">$82,700</td>
                                </tr>
                                <tr className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-6 flex items-center gap-4">
                                        <img src="https://images.unsplash.com/photo-1503376760367-158a14b0df14?w=100&q=80" alt="Porsche" className="w-16 h-10 object-cover rounded-md" />
                                        <div>
                                            <p className="font-bold text-gray-900">2023 Porsche 911 GT3</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-gray-500">#VL-88219</td>
                                    <td className="py-4 px-6">
                                        <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">In Transit</span>
                                    </td>
                                    <td className="py-4 px-6 text-right font-bold text-gray-900">$161,200</td>
                                </tr>
                                <tr className="hover:bg-gray-50/50 transition-colors">
                                    <td className="py-4 px-6 flex items-center gap-4">
                                        <img src="https://images.unsplash.com/photo-1606016159991-efaceb4a5d89?w=100&q=80" alt="Range Rover" className="w-16 h-10 object-cover rounded-md" />
                                        <div>
                                            <p className="font-bold text-gray-900">2024 Range Rover HSE</p>
                                        </div>
                                    </td>
                                    <td className="py-4 px-6 text-gray-500">#VL-87112</td>
                                    <td className="py-4 px-6">
                                        <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Completed</span>
                                    </td>
                                    <td className="py-4 px-6 text-right font-bold text-gray-900">$124,500</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Saved Vehicles */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg text-gray-900">Saved Vehicles</h3>
                        <button className="text-indigo-600 font-semibold text-sm hover:underline">Edit List</button>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                            <div className="relative mb-3 rounded-xl overflow-hidden h-32">
                                <img src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=400&q=80" alt="Audi" className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer">
                                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                                </div>
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="font-bold text-gray-900">Audi RS7 Performance</p>
                                    <p className="text-xs text-gray-400">2024 • 1,200 miles</p>
                                </div>
                                <p className="font-bold text-indigo-700">$114,900</p>
                            </div>
                            <button className="w-full bg-indigo-50 text-indigo-700 font-bold text-sm py-2.5 rounded-xl hover:bg-indigo-100 transition-colors">
                                View Detail
                            </button>
                        </div>

                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                            <div className="relative mb-3 rounded-xl overflow-hidden h-32">
                                <img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400&q=80" alt="Ferrari" className="w-full h-full object-cover" />
                                <div className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md cursor-pointer">
                                    <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                                </div>
                                <span className="absolute bottom-2 left-2 bg-emerald-500 text-white text-[10px] font-bold uppercase px-2 py-1 rounded">Price Drop</span>
                            </div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="font-bold text-gray-900">Ferrari Roma V8</p>
                                    <p className="text-xs text-gray-400">2023 • 4,500 miles</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-indigo-700">$242,000</p>
                                    <p className="text-[10px] text-gray-400 line-through">$255,000</p>
                                </div>
                            </div>
                            <button className="w-full bg-indigo-50 text-indigo-700 font-bold text-sm py-2.5 rounded-xl hover:bg-indigo-100 transition-colors">
                                View Detail
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* RECOMMENDED FOR YOU SECTION (MỚI THÊM ĐỂ GIỐNG ẢNH MẪU) */}
            <div className="pt-6">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-gray-900">Recommended for you</h3>
                    <button className="text-indigo-600 font-semibold text-sm hover:underline">View All</button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {recommendedCars.map((car, index) => (
                        <div key={index} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden group hover:shadow-md transition-all cursor-pointer flex flex-col">
                            <div className="relative h-40 overflow-hidden">
                                <img src={car.image} alt={car.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                                    <Heart className="w-4 h-4" />
                                </div>
                                {car.badge && (
                                    <span className={`absolute bottom-3 left-3 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded ${car.badge.color}`}>
                                        {car.badge.text}
                                    </span>
                                )}
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h4 className="font-bold text-gray-900 mb-1">{car.title}</h4>
                                <p className="text-xs text-gray-500 mb-4">{car.subtitle}</p>
                                <div className="flex items-center justify-between mt-auto">
                                    <p className="font-black text-lg text-indigo-700">{car.price}</p>
                                    <span className="text-sm font-bold text-gray-900 hover:text-indigo-600 transition-colors">Details →</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* FOOTER AREA */}
            <div className="pt-10 pb-6 text-center border-t border-gray-200/60 mt-10">
                <h4 className="font-black text-gray-800 tracking-widest uppercase mb-4 text-lg">CAR HUB</h4>
                <div className="flex items-center justify-center gap-6 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
                    <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-gray-900 transition-colors">Cookie Settings</a>
                    <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
                </div>
                <p className="text-[10px] text-gray-400 font-medium tracking-wide">© 2026 CAR HUB MOTORS. ENGINEERED FOR PRECISION.</p>
            </div>

        </div>
    );
}