'use client';

import { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';

export default function SaveCarButton({ 
  carId, 
  initialSaved = false 
}: { 
  carId: string, 
  initialSaved?: boolean 
}) {
  const [isSaved, setIsSaved] = useState(initialSaved);
  const [isLoading, setIsLoading] = useState(false);

  // Lắng nghe dữ liệu từ API danh sách xe truyền xuống để đổi màu tim lúc F5
  useEffect(() => {
    setIsSaved(initialSaved);
  }, [initialSaved]);

  const toggleSave = async (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation(); 
    
    setIsLoading(true);
    try {
      const res = await fetch('/api/user/saved-cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carId })
      });
      
      const data = await res.json();
      
      if (res.ok) {
        setIsSaved(data.isSaved);
      } else {
        alert(data.error || "Vui lòng đăng nhập để lưu xe!");
      }
    } catch (error) {
      console.error("Lỗi khi lưu xe:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={toggleSave}
      disabled={isLoading}
      className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm backdrop-blur-md z-20 ${
        isSaved 
          ? 'bg-red-50 text-red-500 scale-105 shadow-red-200/50' 
          : 'bg-white/90 text-gray-400 hover:text-red-500 hover:bg-white hover:scale-110'
      }`}
    >
      {isLoading ? (
        <Loader2 size={16} className="animate-spin text-gray-300" />
      ) : (
        <Heart size={18} className={isSaved ? 'fill-current' : ''} />
      )}
    </button>
  );
}