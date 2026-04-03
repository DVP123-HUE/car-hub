'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CarFront } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!email) {
            setError('Vui lòng nhập địa chỉ email!');
            return;
        }

        setIsLoading(true);

        try {
            // Gọi API gửi email reset mật khẩu (Chúng ta sẽ tạo API này sau)
            const res = await fetch('/api/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });

            const textData = await res.text();
            
            console.log("Server trả về nguyên văn:", textData);

            if (!res.ok) {
                throw new Error(`Lỗi Server (${res.status}): ${textData.substring(0, 100)}...`);
            }

            const data = JSON.parse(textData);

            setMessage('Nếu email tồn tại trong hệ thống, chúng tôi đã gửi cho bạn một liên kết để đặt lại mật khẩu. Vui lòng kiểm tra hộp thư đến (và cả thư rác).');
            setEmail(''); // Xóa form
            
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-background min-h-screen flex flex-col items-center justify-center font-body p-6">
            <div className="w-full max-w-md bg-surface-bright p-8 sm:p-10 rounded-2xl shadow-xl border border-outline-variant/20">
                
                {/* Header */}
                <div className="flex flex-col items-center text-center mb-8">
                    <Link href="/" className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center mb-6 hover:scale-105 transition-transform">
                        <CarFront className="text-on-primary w-8 h-8" strokeWidth={2.5} />
                    </Link>
                    <h1 className="text-on-background font-headline text-3xl font-bold tracking-tight mb-2">Reset Password</h1>
                    <p className="text-on-surface-variant text-sm">
                        Nhập email của bạn và chúng tôi sẽ gửi cho bạn một liên kết để lấy lại quyền truy cập.
                    </p>
                </div>

                {/* Thông báo */}
                {error && (
                    <div className="mb-6 bg-error-container text-on-error-container p-4 rounded-xl text-sm font-medium border border-error/20">
                        {error}
                    </div>
                )}
                {message && (
                    <div className="mb-6 bg-tertiary-container/20 text-tertiary p-4 rounded-xl text-sm font-medium border border-tertiary/20 leading-relaxed">
                        {message}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-label font-semibold text-on-surface mb-2" htmlFor="email">
                            Email Address
                        </label>
                        <input 
                            className="w-full bg-surface-container-low border border-transparent rounded-xl py-4 px-4 outline-none focus:bg-surface-bright focus:border-primary/30 focus:ring-4 focus:ring-primary/10 text-on-surface transition-all" 
                            id="email" 
                            placeholder="name@company.com" 
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <button 
                        className={`w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90 hover:shadow-xl hover:shadow-primary/30'}`} 
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Đang gửi yêu cầu...' : 'Gửi liên kết đặt lại'}
                    </button>
                </form>

                {/* Trở về đăng nhập */}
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