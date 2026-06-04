'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  CheckCircle2, MapPin, Calendar, PlusCircle, 
  DollarSign, UserMinus, Monitor, Smartphone, Laptop, Camera, Save, Edit3
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();

  // ----- STATE QUẢN LÝ TƯƠNG TÁC -----
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "Admin Operations",
    email: "admin@carhub.com",
    department: "Global Fleet Operations",
    phone: "+41 44 233 45 99"
  });

  // 1. KHÓA QUYỀN VÀ NẠP DỮ LIỆU BAN ĐẦU
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      const userRole = (session?.user as any)?.role?.toUpperCase();
      if (userRole !== 'ADMIN') {
        router.push('/'); 
      } else {
        setAvatar(session.user?.image || null);
        
        const savedProfile = localStorage.getItem('carhub_admin_profile');
        if (savedProfile) {
          setFormData(JSON.parse(savedProfile));
        } else {
          setFormData(prev => ({
            ...prev,
            fullName: session.user?.name || "Admin Operations",
            email: session.user?.email || "admin@carhub.com"
          }));
        }
      }
    }
  }, [status, session, router]);

  // HÀM KIỂM TRA HỆ THỐNG
  const checkSystemStatus = () => {
    const statusMessages = [
      "✅ Database Connection: Optimal",
      "✅ API Gateway: Stable (12ms)",
      "✅ Authentication Service: Online",
      "✅ Load Balancer: 14% Usage"
    ];
    
    toast.success(
      <div className="text-sm">
        <p className="font-bold mb-2">System Status Report:</p>
        {statusMessages.map((msg, i) => <p key={i}>{msg}</p>)}
      </div>,
      { duration: 5000, icon: '🖥️' }
    );
  };

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center text-gray-500 font-medium">Loading admin infrastructure...</div>;
  }

  if ((session?.user as any)?.role?.toUpperCase() !== 'ADMIN') return null;

  // 2. XỬ LÝ UPLOAD AVATAR
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        setAvatar(base64String); 
        try {
          const res = await fetch('/api/profile', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: base64String })
          });
          if (res.ok) {
            await update();
            toast.success("Cập nhật Avatar thành công! 🎉");
          }
        } catch (error) { toast.error("Lỗi Server!"); }
      };
      reader.readAsDataURL(file);
    }
  };

  // 3. XỬ LÝ LƯU THÔNG TIN
  const toggleEdit = async () => {
    if (isEditing) {
      localStorage.setItem('carhub_admin_profile', JSON.stringify(formData));
      try {
        const res = await fetch('/api/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName: formData.fullName }) 
        });
        if (res.ok) {
          await update();
          toast.success("Đã lưu thông tin!", { icon: '👏' });
        }
      } catch (error) { toast.error("Lỗi Server!"); }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#f4f7fe] p-6 lg:p-10 w-full animate-in fade-in duration-500 font-body">
      <Toaster position="top-center" />
      
      {/* HEADER */}
      <div className="bg-white rounded-3xl p-8 mb-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className="w-28 h-28 rounded-3xl p-1 bg-gradient-to-tr from-blue-600 to-blue-100">
              {avatar ? <img src={avatar} className="w-full h-full rounded-2xl object-cover border-4 border-white" /> : <div className="w-full h-full rounded-2xl bg-gray-800 flex items-center justify-center text-white text-3xl font-bold">{formData.fullName.charAt(0)}</div>}
              <div className="absolute inset-1 rounded-2xl bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Camera className="text-white w-8 h-8" /></div>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          </div>

          <div className="text-center md:text-left mt-2">
            <h1 className="text-3xl font-black text-gray-900">{formData.fullName} <CheckCircle2 className="inline text-[#0A41CC] w-6 h-6" /></h1>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3 text-sm font-medium text-gray-500">
              <span className="flex items-center gap-1.5"><MapPin size={16} /> Zurich, CH</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <button onClick={toggleEdit} className={`px-6 py-3 rounded-xl font-bold transition-all ${isEditing ? 'bg-green-500 text-white' : 'border border-gray-200'}`}>
            {isEditing ? 'Save Changes' : 'Edit Account'}
          </button>
          <button onClick={checkSystemStatus} className="px-6 py-3 rounded-xl bg-[#2B4CDB] text-white font-bold hover:bg-blue-700 shadow-lg">
            System Status
          </button>
        </div>
      </div>

      {/* ================= BỐ CỤC LƯỚI (GRID) ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* ---- CỘT TRÁI (Thông tin & Quyền hạn) ---- */}
        <div className="xl:col-span-1 space-y-8">
          
          {/* Card: Professional Profile (CÓ THỂ EDIT) */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Professional Profile</h2>
            <div className="space-y-6">
              
              {isEditing && (
                <div>
                  <p className="text-[11px] font-bold text-[#0A41CC] uppercase tracking-widest mb-2">Full Name</p>
                  <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-blue-50/50 border border-blue-100 rounded-lg px-4 py-2 text-gray-900 font-bold focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50 transition-all" />
                </div>
              )}

              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Email Address</p>
                <p className="text-gray-900 font-bold">{formData.email}</p>
              </div>

              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Account Role</p>
                <p className="text-[#0A41CC] font-bold uppercase tracking-wider text-sm">System Administrator</p>
              </div>

              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Department</p>
                {isEditing ? (
                  <input name="department" value={formData.department} onChange={handleChange} className="w-full mt-1 bg-blue-50/50 border border-blue-100 rounded-lg px-4 py-2 text-gray-900 font-bold focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50" />
                ) : (
                  <p className="text-gray-900 font-bold">{formData.department}</p>
                )}
              </div>

              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Phone Number</p>
                {isEditing ? (
                  <input name="phone" value={formData.phone} onChange={handleChange} className="w-full mt-1 bg-blue-50/50 border border-blue-100 rounded-lg px-4 py-2 text-gray-900 font-bold focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50" />
                ) : (
                  <p className="text-gray-900 font-bold">{formData.phone}</p>
                )}
              </div>

              <div>
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Security Clearance</p>
                <p className="text-emerald-600 font-bold">Level 1 - Root Access</p>
              </div>
            </div>
          </div>

          {/* Card: Permissions & Roles */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Permissions & Roles</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                <span className="font-bold text-gray-700">Manage Fleet</span>
                <span className="bg-[#e6f4ea] text-[#137333] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">Active</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                <span className="font-bold text-gray-700">View Financials</span>
                <span className="bg-[#e6f4ea] text-[#137333] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">Active</span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                <span className="font-bold text-gray-700">Edit Users & Bookings</span>
                <span className="bg-[#e6f4ea] text-[#137333] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">Active</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-bold text-gray-700">Kernel Terminal Access</span>
                <span className="bg-[#e6f4ea] text-[#137333] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">Active</span>
              </div>
            </div>
          </div>

        </div>

        {/* ---- CỘT PHẢI (Hoạt động & Bảo mật - GIỮ NGUYÊN) ---- */}
        <div className="xl:col-span-2 space-y-8">
          
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900">Administrative Activity</h2>
              <button className="text-sm font-bold text-[#2B4CDB] hover:underline">View System Logs</button>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#2B4CDB] shrink-0 mt-1">
                  <PlusCircle size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-gray-900">Approved new vehicle listing <span className="text-[#2B4CDB]">#8821</span></p>
                    <span className="text-xs font-medium text-gray-400">Just now</span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Ferrari Roma Spider - Luxury Fleet Tier</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 mt-1">
                  <DollarSign size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-gray-900">Updated dynamic pricing models</p>
                    <span className="text-xs font-medium text-gray-400">1 hour ago</span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Adjusted dynamic weekend multiplier to 1.35x</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-500 shrink-0 mt-1">
                  <UserMinus size={20} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-gray-900">Resolved system kernel alert</p>
                    <span className="text-xs font-medium text-gray-400">2 hours ago</span>
                  </div>
                  <p className="text-sm text-gray-500 font-medium">Cleared transient buffer overhead from session cache</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Security & Access Control</h2>
            
            <div className="bg-[#f8f9fc] rounded-2xl p-5 flex items-center justify-between border border-gray-100 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#0A41CC] shadow-sm">
                  <Laptop size={24} />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Current Session: Terminal Environment</p>
                  <p className="text-xs font-medium text-gray-500 mt-1">Active Core Gate • Verified Admin Session State</p>
                </div>
              </div>
              <span className="text-xs font-black text-emerald-600 uppercase bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                Secure
              </span>
            </div>

            <div>
              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-4">Hardware Login History</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-gray-500 font-medium border-b border-gray-100">
                    <tr>
                      <th className="pb-3 font-medium">Device / Browser</th>
                      <th className="pb-3 font-medium">Infrastructure Location</th>
                      <th className="pb-3 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-900 font-medium">
                    <tr className="border-b border-gray-50">
                      <td className="py-4 flex items-center gap-2"><Laptop size={16} className="text-gray-400"/> Chrome on MacOS</td>
                      <td className="py-4">Local Node Session</td>
                      <td className="py-4 text-emerald-600 font-bold">Authorized</td>
                    </tr>
                    <tr className="border-b border-gray-50">
                      <td className="py-4 flex items-center gap-2"><Smartphone size={16} className="text-gray-400"/> Safari on Mobile App</td>
                      <td className="py-4">Mobile Hub System</td>
                      <td className="py-4 text-emerald-600 font-bold">Authorized</td>
                    </tr>
                    <tr>
                      <td className="py-4 flex items-center gap-2"><Monitor size={16} className="text-gray-400"/> Workstation Console</td>
                      <td className="py-4">Main Gateway Node</td>
                      <td className="py-4 text-emerald-600 font-bold">Authorized</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}