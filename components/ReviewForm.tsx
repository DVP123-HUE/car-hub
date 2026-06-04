'use client';

import React, { useState } from 'react';

export default function ReviewForm({ carId }: { carId: string }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carId, rating, comment })
      });

      if (res.ok) {
        alert("🎉 Cảm ơn bạn đã đánh giá chiếc xe này!");
        setComment(""); // Xóa form sau khi gửi
      } else {
        alert("Có lỗi xảy ra, vui lòng thử lại!");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm mt-8">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Để lại đánh giá của bạn</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Chỗ chọn 5 Ngôi sao */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Chất lượng xe</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`material-symbols-outlined text-3xl transition-colors ${
                  star <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'
                }`}
                style={{ fontVariationSettings: star <= rating ? "'FILL' 1" : "'FILL' 0" }}
              >
                star
              </button>
            ))}
          </div>
        </div>

        {/* Chỗ nhập bình luận */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Trải nghiệm của bạn</label>
          <textarea
            required
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Xe chạy êm, chủ xe nhiệt tình..."
            className="w-full bg-gray-50 border border-gray-100 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          ></textarea>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-xl transition-colors"
        >
          {isSubmitting ? "Đang gửi..." : "Gửi Đánh Giá"}
        </button>
      </form>
    </div>
  );
}