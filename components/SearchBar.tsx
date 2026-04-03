'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Search } from 'lucide-react';

export default function SearchBar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Lấy giá trị tìm kiếm cũ từ URL nếu có
  const [query, setQuery] = useState(searchParams.get('query') || '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Tạo đối tượng URLSearchParams để quản lý query trên URL
    const params = new URLSearchParams(searchParams);
    
    if (query) {
      params.set('query', query);
    } else {
      params.delete('query');
    }

    // Đẩy cái query lên URL mà không load lại trang
    router.push(`/?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex items-center gap-2 bg-white p-2 rounded-2xl shadow-lg max-w-2xl mx-auto -mt-8 relative z-10 border border-gray-100">
      <div className="flex-1 flex items-center px-4 gap-3">
        <Search className="text-gray-400" size={20} />
        <input 
          type="text"
          placeholder="Search by brand or model (e.g. Porsche, Tesla...)"
          className="w-full outline-none text-sm py-2"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <button type="submit" className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all">
        Search
      </button>
    </form>
  );
}