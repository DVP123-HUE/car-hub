"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
// Đã xóa import Sidebar thừa ở đây

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();

  // --- STATE QUẢN LÝ DỮ LIỆU ---
  const [car, setCar] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);

  // State cho Form
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    licenseNo: "",
    startDate: "",
    endDate: "",
  });

  // State cho Gói bảo hiểm (Mặc định chọn Premium)
  const [protectionPlan, setProtectionPlan] = useState({
    name: "Premium",
    price: 24.99,
  });

  // --- 1. LẤY DATA XE TỪ DATABASE ---
  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await fetch(`/api/cars/${params.id}`);
        if (res.ok) {
          setCar(await res.json());
        }
      } catch (error) {
        console.error("Lỗi tải xe:", error);
      } finally {
        setIsLoading(false);
      }
    };
    if (params.id) fetchCar();
  }, [params.id]);

  // --- 2. TÍNH TOÁN GIÁ TIỀN TỰ ĐỘNG ---
  const calculateDays = () => {
    if (!formData.startDate || !formData.endDate) return 0;
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const diffTime = end.getTime() - start.getTime();
    
    // Nếu ngày trả trước ngày nhận -> trả về 0
    if (diffTime < 0) return 0;
    
    // Cùng 1 ngày (diffTime = 0) hoặc lớn hơn thì tối thiểu tính là 1 ngày
    const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return Math.max(1, days); 
  };

  const days = calculateDays();
  const carTotal = car ? car.price * days : 0;
  const protectionTotal = protectionPlan.price === 0 ? 0 : protectionPlan.price * days;
  const airportFee = 32.00;
  
  // Giả sử VAT 12%
  const subTotal = carTotal + protectionTotal + airportFee;
  const vat = days > 0 ? subTotal * 0.12 : 0;
  const grandTotal = days > 0 ? subTotal + vat : 0;

  // --- 3. XỬ LÝ ĐẶT XE ---
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (days <= 0) return alert("Ngày trả xe phải sau ngày nhận!");
    if (!formData.customerName || !formData.customerPhone) return alert("Vui lòng điền đủ thông tin tài xế!");

    setIsBooking(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          carId: car.id,
          customerName: formData.customerName,
          customerPhone: formData.customerPhone,
          startDate: formData.startDate,
          endDate: formData.endDate,
          totalPrice: grandTotal, 
        })
      });

      const data = await res.json();

      // ĐÃ SỬA: Bắt URL Stripe và chuyển hướng khách hàng sang đó
      if (res.ok && data.url) {
        window.location.href = data.url; 
      } else {
        alert(`Lỗi: ${data.message || "Không thể tạo phiên thanh toán."}`);
      }
    } catch (error) {
      console.error(error);
      alert("Hệ thống đang bận, thử lại sau!");
    } finally {
      setIsBooking(false);
    }
  };

  if (isLoading) return <div className="min-h-screen flex items-center justify-center font-bold text-slate-500">Loading checkout details...</div>;
  if (!car) return <div className="min-h-screen flex items-center justify-center font-bold text-red-500">Không tìm thấy xe.</div>;

  return (
    <div className="min-h-screen pb-20 font-sans bg-[#faf8ff]">
      {/* 1. Thanh tiến trình (Steppers) */}
      <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-center gap-4 md:gap-8 border-b border-slate-100 mb-10 bg-white/50 backdrop-blur-md">
        <Step number={1} label="Vehicle Details" active />
        <div className="w-10 md:w-20 h-[1px] bg-slate-200"></div>
        <Step number={2} label="Protection" active />
        <div className="w-10 md:w-20 h-[1px] bg-slate-200"></div>
        <Step number={3} label="Payment" active />
      </div>

      <main className="max-w-7xl mx-auto px-6">
        <form onSubmit={handleCheckout} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* CỘT TRÁI: FORM THÔNG TIN */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Section 1: Rental Period */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#004fcd] text-3xl">event_note</span>
                <h2 className="text-2xl font-black text-[#151b29]">Rental Period</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DateBox 
                  label="Pick-up" 
                  value={formData.startDate} 
                  onChange={(e: any) => setFormData({...formData, startDate: e.target.value})} 
                />
                <DateBox 
                  label="Drop-off" 
                  value={formData.endDate} 
                  onChange={(e: any) => setFormData({...formData, endDate: e.target.value})} 
                />
              </div>
            </section>

            {/* Section 2: Select Protection Plan */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#004fcd] text-3xl">shield</span>
                <h2 className="text-2xl font-black text-[#151b29]">Select Protection Plan</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <PlanCard 
                  title="Basic" desc="Essential coverage for peace of mind." price="Included" 
                  features={["Collision Damage", "Theft Protection"]}
                  active={protectionPlan.name === "Basic"}
                  onClick={() => setProtectionPlan({ name: "Basic", price: 0 })}
                />
                <PlanCard 
                  title="Premium" desc="Zero excess & full glass/tire coverage." price="$24.99/day" 
                  features={["Zero Deductible", "Personal Accident", "Roadside Plus"]}
                  active={protectionPlan.name === "Premium"}
                  onClick={() => setProtectionPlan({ name: "Premium", price: 24.99 })}
                />
                <PlanCard 
                  title="Executive" desc="White-glove service and total immunity." price="$45.00/day" 
                  features={["All Premium Features", "Interior Damage"]}
                  active={protectionPlan.name === "Executive"}
                  onClick={() => setProtectionPlan({ name: "Executive", price: 45.00 })}
                />
              </div>
            </section>

            {/* Section 3: Driver Details */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[#004fcd] text-3xl">person</span>
                <h2 className="text-2xl font-black text-[#151b29]">Driver Details</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8 bg-white p-8 md:p-10 rounded-[32px] border border-slate-100 shadow-sm">
                <Input label="Full Name" placeholder="John Doe" value={formData.customerName} onChange={(e: any) => setFormData({...formData, customerName: e.target.value})} required />
                <Input label="Email Address" placeholder="john@example.com" type="email" value={formData.customerEmail} onChange={(e: any) => setFormData({...formData, customerEmail: e.target.value})} required />
                <Input label="Phone Number" placeholder="+1 (555) 000-0000" type="tel" value={formData.customerPhone} onChange={(e: any) => setFormData({...formData, customerPhone: e.target.value})} required />
                <Input label="Driver's License No." placeholder="ABC123456" value={formData.licenseNo} onChange={(e: any) => setFormData({...formData, licenseNo: e.target.value})} />
              </div>
            </section>
          </div>

          {/* CỘT PHẢI: SIDEBAR THANH TOÁN */}
          <aside className="lg:col-span-4 sticky top-28 space-y-6">
            <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-2xl shadow-blue-900/5">
              
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img 
                  src={car.image || "https://placehold.co/600x400?text=Car+Image"} 
                  alt={car.model} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
                <div className="absolute bottom-5 left-6 text-white">
                  <h3 className="font-bold text-xl leading-tight">{car.make} {car.model}</h3>
                  <p className="text-[10px] opacity-70 uppercase tracking-widest font-bold">{car.fuel || "Gasoline"} • {car.year} • {car.category || "Luxury"}</p>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-4 text-sm text-slate-500 font-medium">
                  <PriceRow label={`Daily Rate ($${car.price} × ${days || 0} days)`} value={`$${carTotal.toFixed(2)}`} />
                  <PriceRow label={`${protectionPlan.name} Protection`} value={protectionTotal === 0 ? "Included" : `$${protectionTotal.toFixed(2)}`} />
                  <PriceRow label="Airport Recovery Fee" value={`$${airportFee.toFixed(2)}`} />
                  <PriceRow label="VAT (12%)" value={`$${vat.toFixed(2)}`} />
                </div>

                <div className="pt-6 border-t border-slate-100 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Price</p>
                    <p className="text-4xl font-black text-[#004fcd] tracking-tighter">${grandTotal.toFixed(2)}</p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-50 text-green-700 px-3 py-1.5 rounded-full uppercase">Fully Refundable</span>
                </div>

                <div className="space-y-3">
                  <button 
                    type="submit"
                    disabled={isBooking || days <= 0}
                    className="w-full py-5 bg-[#004fcd] text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 disabled:bg-slate-300 disabled:shadow-none transition-all flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    {isBooking ? "Processing..." : "Confirm & Pay"}
                    {!isBooking && <span className="material-symbols-outlined text-base group-hover:translate-x-1 transition-transform">arrow_forward</span>}
                  </button>
                  <p className="text-[10px] text-center text-slate-400 px-4 leading-relaxed font-medium">
                    By clicking continue, you agree to our Terms of Service and Rental Agreement.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#f0f4ff] p-5 rounded-[24px] flex items-center gap-4 border border-[#e0e7ff]">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#004fcd] shadow-sm">
                <span className="material-symbols-outlined text-2xl">headset_mic</span>
              </div>
              <div>
                <p className="text-sm font-bold text-[#151b29]">Need help with your booking?</p>
                <p className="text-xs text-slate-500 font-medium">Contact our concierge 24/7</p>
              </div>
            </div>
          </aside>
        </form>
      </main>
    </div>
  );
}

// --- HELPER COMPONENTS ---
function Step({ number, label, active = false }: any) {
  return (
    <div className={`flex items-center gap-3 ${active ? "opacity-100" : "opacity-30"}`}>
      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${active ? "bg-[#004fcd] text-white shadow-md shadow-blue-200" : "bg-slate-200 text-slate-500"}`}>{number}</span>
      <span className="text-sm font-black text-slate-900 hidden md:inline">{label}</span>
    </div>
  );
}

function DateBox({ label, value, onChange }: any) {
  return (
    <div className="bg-white p-6 rounded-[28px] border border-slate-100 shadow-sm focus-within:border-[#004fcd] focus-within:ring-2 focus-within:ring-blue-100 transition-all cursor-pointer">
      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</label>
      <input 
        type="date" 
        value={value}
        onChange={onChange}
        required
        className="w-full font-black text-lg text-slate-900 outline-none bg-transparent cursor-pointer"
      />
    </div>
  );
}

function PlanCard({ title, desc, price, features, active = false, onClick }: any) {
  return (
    <div onClick={onClick} className={`p-7 rounded-[32px] border-2 transition-all flex flex-col h-full relative cursor-pointer ${active ? "border-[#004fcd] bg-white shadow-xl scale-[1.02] z-10" : "border-slate-100 opacity-60 hover:opacity-100"}`}>
      {active && <span className="absolute -top-3 left-6 bg-[#004fcd] text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Recommended</span>}
      <div className="flex-grow">
        <h4 className="font-black text-xl text-slate-900 mb-2">{title}</h4>
        <p className="text-[11px] text-slate-500 leading-relaxed font-medium mb-5">{desc}</p>
        <ul className="space-y-3 mb-8">
          {features.map((f: string, i: number) => (
            <li key={i} className="flex items-center gap-2 text-[11px] font-bold text-slate-700">
              <span className="material-symbols-outlined text-green-500 text-[16px] fill-1">check_circle</span> {f}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex justify-between items-center pt-5 border-t border-slate-50">
        <p className="text-[#004fcd] font-black text-sm">{price}</p>
        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${active ? "border-[#004fcd] bg-[#004fcd]" : "border-slate-200"}`}>
          {active && <span className="material-symbols-outlined text-white text-[10px] font-bold">check</span>}
        </div>
      </div>
    </div>
  );
}

function Input({ label, placeholder, type = "text", value, onChange, required = false }: any) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">{label}</label>
      <input 
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        // ĐÃ SỬA: Thay p-4.5 thành p-4
        className="w-full bg-[#f6f8ff] border-none rounded-2xl p-4 text-sm font-bold text-slate-900 placeholder:text-slate-300 focus:ring-2 focus:ring-[#004fcd]/20 transition-all outline-none"
      />
    </div>
  );
}

function PriceRow({ label, value }: any) {
  return (
    <div className="flex justify-between items-center">
      <span className="font-medium text-slate-500">{label}</span>
      <span className="text-slate-900 font-bold">{value}</span>
    </div>
  );
}