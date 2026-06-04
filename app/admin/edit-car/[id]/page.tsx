'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Upload, X, Loader2 } from 'lucide-react';

export default function EditCarPage() {
  const router = useRouter();
  const params = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true); // Trạng thái đang tải data cũ
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    make: '', model: '', year: 2024, price: '',
    fuel: 'Petrol', transmission: 'Automatic', seats: 4,
    category: 'Sedan', mileage: 0, image: '', description: ''
  });

  // ==========================================
  // 1. TỰ ĐỘNG NẠP DỮ LIỆU CŨ VÀO FORM
  // ==========================================
  useEffect(() => {
    const fetchCarData = async () => {
      try {
        const res = await fetch(`/api/cars/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setFormData(data); // Đổ data vào State
          setImagePreview(data.image); // Hiện ảnh cũ lên
        } else {
          alert("Không tìm thấy dữ liệu xe này!");
          router.push('/dashboard');
        }
      } catch (error) {
        console.error("Lỗi tải data:", error);
      } finally {
        setIsFetching(false);
      }
    };
    
    if (params.id) fetchCarData();
  }, [params.id, router]);

  // ==========================================
  // 2. XỬ LÝ UPLOAD ẢNH MỚI (NẾU MUỐN ĐỔI ẢNH)
  // ==========================================
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImagePreview(URL.createObjectURL(file));
    setIsLoading(true);
    
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: data,
      });
      const result = await res.json();
      if (res.ok) setFormData(prev => ({ ...prev, image: result.url }));
    } catch (error) {
      console.error(error);
      alert("Lỗi upload ảnh!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // ==========================================
  // 3. LƯU THÔNG TIN MỚI (PUT)
  // ==========================================
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.image) return alert("Vui lòng đảm bảo xe có ảnh!");

    setIsLoading(true);
    try {
      // Gọi API PUT thay vì POST
      const res = await fetch(`/api/cars/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Đã cập nhật thông tin xe thành công!");
        router.push('/dashboard');
        router.refresh(); // Ép trang ngoài cập nhật data mới
      } else {
        alert("Có lỗi xảy ra khi cập nhật.");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    setFormData(prev => ({ ...prev, image: '' }));
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Hiển thị vòng xoay đang tải nếu chưa load xong data cũ
  if (isFetching) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-20 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <button onClick={() => router.back()} className="text-gray-400 hover:text-gray-900 mb-2 flex items-center gap-2 text-sm font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Fleet
          </button>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Edit Listing: {formData.make} {formData.model}</h1>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* PHẦN CHỌN ẢNH TỪ MÁY */}
          <div className="space-y-3">
            <label className="block text-sm font-bold text-gray-700">Vehicle Image</label>
            <div className="relative">
              {imagePreview ? (
                <div className="relative w-full h-80 rounded-2xl overflow-hidden group border border-gray-100 shadow-inner">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button type="button" onClick={removeImage} className="bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-3 rounded-full">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              ) : (
                <div onClick={() => fileInputRef.current?.click()} className="w-full h-64 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 cursor-pointer transition-all">
                  <div className="p-4 bg-white rounded-full shadow-sm mb-4">
                    <Upload className="w-8 h-8 text-blue-600" />
                  </div>
                  <p className="text-sm font-bold text-gray-700">Click to upload new photo</p>
                </div>
              )}
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
            </div>
          </div>

          {/* CÁC TRƯỜNG DỮ LIỆU KHÁC */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Make</label>
              <input required name="make" value={formData.make} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Model</label>
              <input required name="model" value={formData.model} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Year</label>
              <input required type="number" name="year" value={formData.year} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Daily Rate ($)</label>
              <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Sport">Sport</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Transmission</label>
              <select name="transmission" value={formData.transmission} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Fuel Type</label>
              <select name="fuel" value={formData.fuel} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none">
                <option value="Petrol">Petrol</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-bold text-gray-700">Seats</label>
              <input required type="number" name="seats" value={formData.seats} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-bold text-gray-700">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
          </div>

          <div className="pt-6 border-t border-gray-50 flex justify-end">
            <button disabled={isLoading} type="submit" className="bg-amber-600 hover:bg-amber-700 disabled:bg-gray-400 text-white px-10 py-4 rounded-2xl font-bold flex items-center gap-3 transition-all shadow-lg shadow-amber-200">
              {isLoading ? 'Updating...' : <><Save className="w-5 h-5" /> Update Changes</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}