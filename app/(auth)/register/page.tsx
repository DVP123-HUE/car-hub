'use client';

import { signIn } from "next-auth/react";
import Link from 'next/link';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CarFront, KeyRound, ArrowLeft } from 'lucide-react'; 

export default function RegisterPage() {
    // States cho thông tin user
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    // States cho bước xác thực OTP
    const [isOtpStep, setIsOtpStep] = useState(false);
    const [otp, setOtp] = useState('');

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const router = useRouter();

    // HÀM 1: XỬ LÝ ĐĂNG KÝ (GỬI MAIL OTP)
    const handleRegisterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        if (!name || !email || !password) {
            setErrorMessage('Vui lòng điền đầy đủ thông tin!');
            return;
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        if (!passwordRegex.test(password)) {
            setErrorMessage('Mật khẩu phải có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt!');
            return;
        }

        setIsLoading(true);

        try {
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Đăng ký thất bại');
            }

            // ĐÃ SỬA: Chuyển sang màn hình nhập OTP thay vì qua trang login
            setSuccessMessage('Mã xác thực đã được gửi đến email của bạn!');
            setIsOtpStep(true); 

        } catch (error: any) {
            setErrorMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    // HÀM 2: XỬ LÝ XÁC NHẬN MÃ OTP
    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage('');
        setSuccessMessage('');

        if (!otp || otp.length !== 6) {
            setErrorMessage('Vui lòng nhập đủ 6 số OTP!');
            return;
        }

        setIsLoading(true);

        try {
            // Gọi API kiểm tra mã OTP (Chúng ta sẽ tạo API này ở bước sau)
            const res = await fetch('/api/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Mã xác thực không hợp lệ');
            }

            setSuccessMessage('Xác thực thành công! Đang chuyển đến đăng nhập...');
            
            setTimeout(() => {
                router.push('/login');
            }, 1500);

        } catch (error: any) {
            setErrorMessage(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-background min-h-screen flex flex-col font-body text-on-background">
            <main className="flex-grow grid lg:grid-cols-2 min-h-screen">
                
                {/* Cột trái: Hình ảnh (Giữ nguyên) */}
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
                            Start your <span className="text-primary-fixed">engine.</span>
                        </h1>
                        <p className="text-surface-variant text-body-lg font-light leading-relaxed mb-10 max-w-lg">
                            Create an account to unlock premium car rentals, list your own vehicles, and join our growing automotive community.
                        </p>
                        <div className="grid grid-cols-2 gap-8 border-t border-outline-variant/20 pt-10">
                            <div>
                                <div className="text-tertiary-fixed font-headline text-3xl font-bold mb-1">Fast</div>
                                <div className="text-surface-variant text-sm font-label uppercase tracking-wider">Verification</div>
                            </div>
                            <div>
                                <div className="text-tertiary-fixed font-headline text-3xl font-bold mb-1">Secure</div>
                                <div className="text-surface-variant text-sm font-label uppercase tracking-wider">Transactions</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cột phải: Form */}
                <section className="flex flex-col items-center justify-center p-6 sm:p-12 lg:p-24 bg-surface-bright relative">
                    <div className="w-full max-w-md">
                        
                        {/* Hiện thông báo dùng chung cho cả 2 màn hình */}
                        {errorMessage && (
                            <div className="mb-6 bg-error-container text-on-error-container p-4 rounded-xl text-sm font-medium border border-error/20">
                                {errorMessage}
                            </div>
                        )}
                        {successMessage && (
                            <div className="mb-6 bg-tertiary-container/20 text-tertiary p-4 rounded-xl text-sm font-medium border border-tertiary/20">
                                {successMessage}
                            </div>
                        )}

                        {/* KIỂM TRA BƯỚC: Nếu chưa sang bước OTP thì hiện Form Đăng ký */}
                        {!isOtpStep ? (
                            <>
                                <div className="lg:hidden mb-12 flex flex-col items-center">
                                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container rounded-xl flex items-center justify-center mb-4">
                                        <CarFront className="text-on-primary w-8 h-8" strokeWidth={2.5} />
                                    </div>
                                    <h2 className="text-on-background font-headline text-2xl font-bold">Car Hub</h2>
                                </div>

                                <div className="mb-10 text-center lg:text-left">
                                    <h2 className="text-on-background font-headline text-4xl font-bold tracking-tight mb-3">Create an account</h2>
                                    <p className="text-on-surface-variant text-body-md font-body">Join Car Hub to start your journey.</p>
                                </div>

                                <div className="space-y-4">
                                    <button 
                                        type="button"
                                        onClick={() => signIn('google', { callbackUrl: '/' })}
                                        className="w-full flex items-center justify-center gap-3 bg-surface-container-lowest text-on-surface font-label font-semibold py-4 px-6 rounded-lg border border-outline-variant/30 hover:bg-surface-container-low transition-all duration-200"
                                    >
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                        </svg>
                                        Sign up with Google
                                    </button>

                                    <div className="relative py-4">
                                        <div className="absolute inset-0 flex items-center">
                                            <div className="w-full border-t border-outline-variant/20"></div>
                                        </div>
                                        <div className="relative flex justify-center text-sm">
                                            <span className="px-4 bg-surface-bright text-on-surface-variant font-label">or register with email</span>
                                        </div>
                                    </div>

                                    <form className="space-y-6" onSubmit={handleRegisterSubmit}>
                                        <div>
                                            <label className="block text-sm font-label font-semibold text-on-surface mb-2" htmlFor="name">
                                                Full Name
                                            </label>
                                            <input 
                                                className="w-full bg-surface-container-low border-none rounded-lg py-4 px-4 outline-none focus:ring-2 focus:ring-primary/20 text-on-surface placeholder-on-surface-variant/50 transition-all" 
                                                id="name" 
                                                placeholder="John Doe" 
                                                type="text"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                            />
                                        </div>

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
                                            <label className="block text-sm font-label font-semibold text-on-surface mb-2" htmlFor="password">
                                                Password
                                            </label>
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
                                            {isLoading ? 'Creating account...' : 'Create Account'}
                                        </button>
                                    </form>
                                </div>

                                <div className="mt-10 text-center">
                                    <p className="text-on-surface-variant text-sm font-label">
                                        Already have an account? <Link className="text-primary font-bold hover:underline" href="/login">Sign in</Link>
                                    </p>
                                </div>
                            </>
                        ) : (
                            // MÀN HÌNH NHẬP OTP (BƯỚC 2)
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="mb-8 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                                        <KeyRound className="text-primary w-8 h-8" />
                                    </div>
                                    <h2 className="text-on-background font-headline text-3xl font-bold tracking-tight mb-3">Xác thực Email</h2>
                                    <p className="text-on-surface-variant text-body-md font-body">
                                        Chúng tôi đã gửi một mã gồm 6 chữ số đến <br/>
                                        <span className="font-bold text-on-background">{email}</span>
                                    </p>
                                </div>

                                <form onSubmit={handleVerifyOtp} className="space-y-6">
                                    <div>
                                        <input 
                                            className="w-full bg-surface-container-low border border-transparent rounded-xl py-5 px-4 outline-none focus:bg-surface-bright focus:border-primary/30 focus:ring-4 focus:ring-primary/10 text-on-surface text-center text-3xl tracking-[0.5em] font-bold font-mono transition-all" 
                                            placeholder="------" 
                                            type="text"
                                            maxLength={6}
                                            value={otp}
                                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} // Chỉ cho nhập số
                                        />
                                    </div>
                                    <button 
                                        className={`w-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-label font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/25 transition-all active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:opacity-90 hover:shadow-xl hover:shadow-primary/30'}`} 
                                        type="submit"
                                        disabled={isLoading || otp.length !== 6}
                                    >
                                        {isLoading ? 'Đang xác thực...' : 'Xác thực tài khoản'}
                                    </button>
                                </form>

                                <div className="mt-8 text-center space-y-4">
                                    <button 
                                        onClick={() => setIsOtpStep(false)}
                                        className="text-sm font-label font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-2 mx-auto"
                                    >
                                        <ArrowLeft className="w-4 h-4" />
                                        Sửa địa chỉ email
                                    </button>
                                </div>
                            </div>
                        )}

                        <p className="mt-10 text-center text-[10px] text-on-surface-variant/40 font-label tracking-tight">
                            By creating an account, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </div>
                </section>
            </main>
        </div>
    );
}