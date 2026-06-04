'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { TrendingUp, Heart, Camera, BadgeCheck, Save, Edit3 } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);

  // State quản lý thông tin chữ
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "+84 123 456 789",
    location: "Hanoi, Vietnam",
    address: "42 Precision Lane, Automotive District"
  });

  // State quản lý ảnh
  const [avatar, setAvatar] = useState<string | null>(null);

  const [stats, setStats] = useState({
    totalBookings: 0,
    favoriteCars: 0,
    memberSince: "..."
  });
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  // Tải dữ liệu
  useEffect(() => {
    const savedData = localStorage.getItem('carhub_user_profile');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    } else if (session?.user) {
      setFormData(prev => ({
        ...prev,
        fullName: session.user?.name || "Phương Dương Văn",
        email: session.user?.email || "dvpthptnh@gmail.com"
      }));
    }

    const savedAvatar = localStorage.getItem('carhub_user_avatar');
    if (savedAvatar) {
      setAvatar(savedAvatar);
    } else if (session?.user?.image) {
      setAvatar(session.user.image);
    }
  }, [session]);

  useEffect(() => {
    if (session?.user) {
      fetch('/api/user/stats')
        .then(res => res.json())
        .then(data => {
          if (!data.error) {
            setStats({
              totalBookings: data.totalBookings,
              favoriteCars: data.favoriteCars,
              memberSince: data.memberSince
            });
          }
        })
        .catch(err => console.error("Lỗi fetch stats:", err))
        .finally(() => setIsLoadingStats(false));
    }
  }, [session]);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated') {
      const userRole = (session?.user as any)?.role?.toUpperCase(); 
      if (userRole === 'admin') {
        router.push('/admin/profile'); 
      }
    }
  }, [status, session, router]);

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Đang tải hồ sơ...</div>;
  }

  if ((session?.user as any)?.role === 'admin') return null;

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error("Vui lòng chọn file hình ảnh hợp lệ!");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        
        // 1. Cập nhật UI ngay lập tức
        setAvatar(base64String); 
        localStorage.setItem('carhub_user_avatar', base64String); 
        
        // 2. Cập nhật NextAuth Session
        if (update) {
          await update({
            ...session,
            user: { ...session?.user, image: base64String }
          });
        }
        
        // 3. ĐẨY LÊN DATABASE QUA API
        try {
          const res = await fetch('/api/profile', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ image: base64String })
          });
          
          if (res.ok) {
            toast.success("Avatar updated successfully! 🎉");
            window.location.reload(); // Ép Navbar & Sidebar tải lại ảnh
          } else {
            toast.error("Lỗi khi lưu vào Database!");
          }
        } catch (error) {
          console.error(error);
          toast.error("Lỗi kết nối Server!");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleEdit = async () => {
    if (isEditing) {
      // 1. Lưu UI tạm thời (những trường chưa có trong DB như Phone, Address)
      localStorage.setItem('carhub_user_profile', JSON.stringify(formData));
      
      // 2. Cập nhật NextAuth Session nếu đổi Tên
      if (update && session?.user?.name !== formData.fullName) {
        await update({
          ...session,
          user: { ...session?.user, name: formData.fullName }
        });
      }
      
      // 3. ĐẨY TÊN MỚI LÊN DATABASE QUA API
      try {
        const res = await fetch('/api/profile', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fullName: formData.fullName }) 
        });
        
        if (res.ok) {
          toast.success("Information saved successfully!", { icon: '👏' });
        } else {
          toast.error("Lỗi khi lưu vào Database!");
        }
      } catch (error) {
        console.error(error);
        toast.error("Lỗi kết nối Server!");
      }

      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-[1000px] mx-auto p-6 mt-10 w-full mb-20 animate-in fade-in duration-500">
      <Toaster position="top-center" reverseOrder={false} />

      {/* ================= PHẦN 1: HEADER ================= */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex items-center gap-6">
          
          {/* KHỐI HIỂN THỊ AVATAR THẬT */}
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-3xl bg-[#1e293b] shadow-lg flex-shrink-0">
            {avatar ? (
              <img src={avatar} alt="Avatar" className="w-full h-full object-cover rounded-3xl" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white text-4xl font-bold bg-gradient-to-br from-gray-700 to-gray-900 rounded-3xl">
                {formData.fullName.charAt(0)}
              </div>
            )}
            
            <button 
              onClick={handleCameraClick}
              className="absolute -bottom-2 -right-2 bg-[#2B4CDB] text-white p-2.5 rounded-xl shadow-md hover:scale-110 hover:bg-blue-700 transition-all active:scale-95 z-10"
            >
              <Camera size={16} />
            </button>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
          </div>

          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-extrabold text-gray-900">{formData.fullName}</h1>
              <span className="flex items-center gap-1 bg-[#e0f2fe] text-[#0369a1] px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider">
                <BadgeCheck size={12} fill="currentColor" className="text-[#0369a1]" /> Premium Member
              </span>
            </div>
            <p className="text-gray-500 font-medium mt-1 text-sm">
              Precision Fleet Enthusiast since Jan {stats.memberSince}
            </p>
          </div>
        </div>

        <div className="w-full md:w-auto">
          <button 
            onClick={toggleEdit}
            className={`w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3 font-bold rounded-xl transition-all shadow-lg text-sm active:scale-95 ${
              isEditing ? 'bg-green-500 text-white hover:bg-green-600 shadow-green-500/30' : 'bg-[#2B4CDB] text-white hover:bg-blue-700 shadow-blue-500/30'
            }`}
          >
            {isEditing ? <><Save size={18} /> Save Changes</> : <><Edit3 size={18} /> Edit Profile</>}
          </button>
        </div>
      </div>

      {/* ================= PHẦN 2: 3 THẺ CHỈ SỐ ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white rounded-[24px] p-8 shadow-sm border border-gray-100/80 flex flex-col justify-center transition-transform hover:-translate-y-1">
          <h3 className="text-[#2B4CDB] text-xs font-bold tracking-widest uppercase mb-2">Total Bookings</h3>
          <div className="flex items-center gap-3">
            {isLoadingStats ? (
              <div className="h-12 w-16 bg-gray-200 animate-pulse rounded-lg"></div>
            ) : (
              <span className="text-5xl font-black text-gray-900">
                {stats.totalBookings < 10 ? `0${stats.totalBookings}` : stats.totalBookings}
              </span>
            )}
            <TrendingUp size={24} strokeWidth={3} className="text-teal-500 mb-2" />
          </div>
        </div>

        <div className="bg-white rounded-[24px] p-8 shadow-sm border border-gray-100/80 flex flex-col justify-center transition-transform hover:-translate-y-1">
          <h3 className="text-[#2B4CDB] text-xs font-bold tracking-widest uppercase mb-2">Favorite Cars</h3>
          <div className="flex items-center gap-3">
            {isLoadingStats ? (
               <div className="h-12 w-16 bg-gray-200 animate-pulse rounded-lg"></div>
            ) : (
              <span className="text-5xl font-black text-gray-900">
                {stats.favoriteCars < 10 ? `0${stats.favoriteCars}` : stats.favoriteCars}
              </span>
            )}
            <Heart size={24} strokeWidth={3} className="text-[#2B4CDB] mb-2" />
          </div>
        </div>

        <div className="bg-[#0A41CC] rounded-[24px] p-8 shadow-xl shadow-blue-600/20 flex flex-col justify-center text-white transition-transform hover:-translate-y-1">
          <h3 className="text-blue-100 text-xs font-bold tracking-widest uppercase mb-2">Member Since</h3>
          <div className="flex items-center">
             {isLoadingStats ? (
               <div className="h-12 w-24 bg-blue-400/50 animate-pulse rounded-lg"></div>
            ) : (
              <span className="text-5xl font-black">{stats.memberSince}</span>
            )}
          </div>
        </div>
      </div>

      {/* ================= PHẦN 3: THÔNG TIN CÁ NHÂN ================= */}
      <div>
        <div className="flex items-center gap-4 mb-8">
          <div className="w-8 h-1 bg-[#2B4CDB] rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
        </div>

        <div className="bg-white rounded-[24px] p-8 shadow-sm border border-gray-100/80">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-12">
            <div>
              <label className="block text-[11px] font-bold text-[#2B4CDB] uppercase tracking-widest mb-2">Full Name</label>
              {isEditing ? (
                <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50 transition-all" />
              ) : (
                <div className="text-gray-900 font-medium text-lg px-4 py-2 -ml-4">{formData.fullName}</div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#2B4CDB] uppercase tracking-widest mb-2">Email Address</label>
              {isEditing ? (
                <input name="email" value={formData.email} disabled className="w-full bg-gray-100 border border-gray-200 rounded-lg px-4 py-2 text-gray-500 font-medium text-lg cursor-not-allowed" />
              ) : (
                <div className="text-gray-900 font-medium text-lg px-4 py-2 -ml-4">{formData.email}</div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#2B4CDB] uppercase tracking-widest mb-2">Phone Number</label>
              {isEditing ? (
                <input name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50 transition-all" />
              ) : (
                <div className="text-gray-900 font-medium text-lg px-4 py-2 -ml-4">{formData.phone}</div>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#2B4CDB] uppercase tracking-widest mb-2">Location</label>
              {isEditing ? (
                <input name="location" value={formData.location} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50 transition-all" />
              ) : (
                <div className="text-gray-900 font-medium text-lg px-4 py-2 -ml-4">{formData.location}</div>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-[#2B4CDB] uppercase tracking-widest mb-2">Home Address</label>
              {isEditing ? (
                <input name="address" value={formData.address} onChange={handleChange} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-gray-900 font-medium text-lg focus:outline-none focus:ring-2 focus:ring-[#2B4CDB]/50 transition-all" />
              ) : (
                <div className="text-gray-900 font-medium text-lg px-4 py-2 -ml-4">{formData.address}</div>
              )}
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}