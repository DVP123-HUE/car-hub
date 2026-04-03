'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { CarFront } from 'lucide-react';

// Tách Form ra một Component riêng để bọc Suspense (Chuẩn của Next.js 14 khi dùng useSearchParams)
function ResetPasswordForm() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token'); // Lấy mã token từ trên thanh URL xuống

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!token) {
            setError('Liên kết không hợp lệ hoặc đã thiếu mã xác nhận.');
            return;
        }

        if (!password || !confirmPassword) {
            setError('Vui lòng điền đầy đủ mật khẩu mới!');
            return;
        }

        if (password !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp!');
            return;
        }

        // Validate mật khẩu mạnh y hệt lúc đăng ký
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            setError('Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!');
            return;
        }

        setIsLoading(true);

        try {
            // Gọi API đổi mật khẩu (Sẽ tạo ở bước sau)
            const res = await fetch('/api/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Có lỗi xảy ra, vui lòng thử lại!');
            }

            setMessage('Đặt lại mật khẩu thành công! Đang chuyển hướng đến trang đăng nhập...');
            
            // Đợi 2 giây cho user đọc chữ rồi mới đẩy về trang Login
            setTimeout(() => {
                router.push('/login');
            }, 2000);
            
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
                <div className="bg-error-container text-on-error-container p-4 rounded-xl text-sm font-medium border border-error/20">
                    {error}
                </div>
            )}
            {message && (
                <div className="bg-tertiary-container/20 text-tertiary p-4 rounded-xl text-sm font-medium border border-tertiary/20">
                    {message}
                </div>
            )}
            
            <div>
                <label className="block text-sm font-label font-semibold text-on-surface mb-2" htmlFor="password">
                    Mật khẩu mới
                </label>
                <input 
                    className="w-full bg-surface-container-low border border-transparent rounded-xl py-4 px-4 outline-none focus:bg-surface-bright focus:border-primary/30 focus:ring-4 focus:ring-primary/10 text-on-surface transition-all" 
                    id="password" 
                    placeholder="••••••••" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <div>
                <label className="block text-sm font-label font-semibold text-on-surface mb-2" htmlFor="confirmPassword">
                    Xác nhận mật khẩu mới
                </label>
                <input 
                    className="w-full bg-surface-container-low border border-transparent rounded-xl py-4 px-4 outline-none focus:bg-surface-bright focus:border-primary/30 focus:ring-4 focus:ring-primary/10 text-on-surface transition-all" 
                    id="confirmPassword" 
                    placeholder="••••••••" 
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />
            </div>

            <button 
                className={`w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90 hover:shadow-xl hover:shadow-primary/30'}`} 
                type="submit"
                disabled={isLoading}
            >
                {isLoading ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
            </button>
        </form>
    );
}

export default function ResetPasswordPage() {
    return (
        <div className="bg-background min-h-screen flex flex-col items-center justify-center font-body p-6">
            <div className="w-full max-w-md bg-surface-bright p-8 sm:p-10 rounded-2xl shadow-xl border border-outline-variant/20">
                
                <div className="flex flex-col items-center text-center mb-8">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center mb-6">
                        <CarFront className="text-on-primary w-8 h-8" strokeWidth={2.5} />
                    </div>
                    <h1 className="text-on-background font-headline text-3xl font-bold tracking-tight mb-2">Tạo Mật Khẩu Mới</h1>
                    <p className="text-on-surface-variant text-sm">
                        Vui lòng nhập mật khẩu mới cho tài khoản của bạn.
                    </p>
                </div>

                {/* Phải bọc trong Suspense để Next.js không báo lỗi Hydration khi dùng useSearchParams */}
                <Suspense fallback={<div className="text-center text-sm animate-pulse text-primary">Đang tải biểu mẫu...</div>}>
                    <ResetPasswordForm />
                </Suspense>

                <div className="mt-8 text-center">
                    <Link href="/login" className="text-sm font-label font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                        Trở lại đăng nhập
                    </Link>
                </div>
            </div>
        </div>
    );
}