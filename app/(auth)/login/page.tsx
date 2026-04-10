'use client';

import { signIn } from "next-auth/react";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CarFront } from 'lucide-react';
import Link from 'next/link'; 

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // 1. Kiểm tra xem người dùng đã nhập đủ thông tin chưa
        if (!email || !password) {
            setErrorMessage('Vui lòng nhập đầy đủ Email và Mật khẩu!');
            return;
        }

        // 2. Bắt đầu loading và xóa lỗi cũ
        setIsLoading(true);
        setErrorMessage('');

        try {
            // 3. Gọi hàm signIn của NextAuth
            const result = await signIn('credentials', {
                email,          
                password,      
                redirect: false 
            });

            // 4. Xử lý kết quả trả về
            if (result?.error) {
                // ĐÃ SỬA: Lấy thông báo lỗi trực tiếp từ cấu hình NextAuth
                // (VD: "Tài khoản chưa xác thực...", "Mật khẩu không đúng...")
                setErrorMessage(result.error); 
            } else {
                // Đăng nhập thành công
                router.push('/');
                router.refresh(); 
            }
        } catch (error) {
            setErrorMessage('Có lỗi kết nối xảy ra. Vui lòng thử lại!');
        } finally {
            // 5. Kết thúc loading
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-background min-h-screen flex flex-col font-body text-on-background">
            <main className="flex-grow grid lg:grid-cols-2 min-h-screen">
                
                {/* Cột trái: Hình ảnh */}
                <section className="hidden lg:flex relative bg-on-background items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 opacity-40">
                        <img 
                            alt="Luxury car driving on coastal road" 
                            className="w-full h-full object-cover" 
                            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80" 
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-on-background via-transparent to-transparent"></div>
                    <div className="relative z-10 px-16 max-w-2xl">
                        <div className="mb-8 flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-container rounded-lg flex items-center justify-center">
                                <CarFront className="text-on-primary w-6 h-6" strokeWidth={2.5} />
                            </div>
                            <span className="text-on-primary font-headline text-2xl font-bold tracking-tight">Car Hub</span>
                        </div>
                        <h1 className="text-surface font-headline text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
                            Engineering your <span className="text-primary-fixed">perfect journey.</span>
                        </h1>
                        <p className="text-surface-variant text-body-lg font-light leading-relaxed mb-10 max-w-lg">
                            Join a community of enthusiasts and professionals. Manage your fleet, discover premium rentals, and experience the future of automotive management.
                        </p>
                        <div className="grid grid-cols-2 gap-8 border-t border-outline-variant/20 pt-10">
                            <div>
                                <div className="text-tertiary-fixed font-headline text-3xl font-bold mb-1">500+</div>
                                <div className="text-surface-variant text-sm font-label uppercase tracking-wider">Premium Models</div>
                            </div>
                            <div>
                                <div className="text-tertiary-fixed font-headline text-3xl font-bold mb-1">24/7</div>
                                <div className="text-surface-variant text-sm font-label uppercase tracking-wider">Concierge Support</div>
                            </div>
                        </div>
                    </div>
                    <div className="absolute bottom-10 right-10 text-on-primary/30 text-xs font-label flex items-center gap-2">
                        <span className="material-symbols-outlined text-sm">verified</span>
                        VELOCITY MOTION FRAMEWORK V2.4
                    </div>
                </section>

                {/* Cột phải: Form đăng nhập */}
                <section className="flex flex-col items-center justify-center p-6 sm:p-12 lg:p-24 bg-surface-bright">
                    <div className="w-full max-w-md">
                        
                        {/* Logo cho Mobile */}
                        <div className="lg:hidden mb-12 flex flex-col items-center">
                            <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center mb-4">
                                <CarFront className="text-on-primary w-8 h-8" strokeWidth={2.5} />
                            </div>
                            <h2 className="text-on-background font-headline text-2xl font-bold">Car Hub</h2>
                        </div>

                        <div className="mb-10 text-center lg:text-left">
                            <h2 className="text-on-background font-headline text-4xl font-bold tracking-tight mb-3">Welcome back</h2>
                            <p className="text-on-surface-variant text-body-md font-body">Sign in to access your dashboard and listings.</p>
                        </div>

                        <div className="space-y-4">
                            {/* Nút Đăng nhập Google */}
                            <button onClick={() => signIn('google', { callbackUrl: '/' })}
                            className="w-full flex items-center justify-center gap-3 bg-surface-container-lowest text-on-surface font-label font-semibold py-4 px-6 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low transition-all duration-200">
                                <svg className="w-5 h-5" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                </svg>
                                Sign in with Google
                            </button>

                            {/* Divider */}
                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-outline-variant/20"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-surface-bright text-on-surface-variant font-label">or sign in with email</span>
                                </div>
                            </div>

                            <form className="space-y-6" onSubmit={handleSubmit}>
                                {/* Hiển thị thông báo lỗi */}
                                {errorMessage && (
                                    <div className="bg-error-container text-on-error-container p-3 rounded-lg text-sm font-medium">
                                        {errorMessage}
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-label font-semibold text-on-surface mb-2" htmlFor="email">
                                        Email Address
                                    </label>
                                    <input 
                                        className="w-full bg-surface-container-low border-none rounded-lg py-4 px-4 outline-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-on-surface-variant/50 transition-all" 
                                        id="email" 
                                        placeholder="name@company.com" 
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="block text-sm font-label font-semibold text-on-surface" htmlFor="password">
                                            Password
                                        </label>
                                        <Link 
                                            href="/forgot-password" 
                                            className="text-sm font-label text-primary font-medium hover:underline"
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <input 
                                        className="w-full bg-surface-container-low border-none rounded-lg py-4 px-4 outline-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-on-surface-variant/50 transition-all" 
                                        id="password" 
                                        placeholder="••••••••" 
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                                <button 
                                    className={`w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-bold py-4 px-6 rounded-lg shadow-xl shadow-primary/20 transition-all active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90'}`} 
                                    type="submit"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Authenticating...' : 'Sign in to Account'}
                                </button>
                            </form>
                        </div>

                        <div className="mt-10 text-center">
                            <p className="text-on-surface-variant text-sm font-label">
                                Don't have an account? <Link className="text-primary font-bold hover:underline" href="/register">Create an account</Link>
                            </p>
                        </div>

                        {/* Footer links */}
                        <footer className="mt-20 flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2">
                            <a className="text-xs text-on-surface-variant/60 hover:text-primary transition-colors" href="#">Regional Terms</a>
                            <a className="text-xs text-on-surface-variant/60 hover:text-primary transition-colors" href="#">Privacy Policy</a>
                            <a className="text-xs text-on-surface-variant/60 hover:text-primary transition-colors" href="#">Contact Support</a>
                            <a className="text-xs text-on-surface-variant/60 hover:text-primary transition-colors" href="#">Locations</a>
                        </footer>
                        <p className="mt-6 text-center lg:text-left text-[10px] text-on-surface-variant/40 font-label tracking-tight">
                            © 2024 Car Hub Inc. All rights reserved.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}