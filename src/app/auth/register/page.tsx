// "use client";
// import React from 'react';
// import Link from 'next/link';

// export default function RegisterPage() {
//     return (
//         <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center px-6 font-serif">
//             <div className="max-w-md w-full space-y-10 bg-white p-12 shadow-sm border border-gray-100 animate-in fade-in duration-700">
//                 <div className="text-center space-y-4">
//                     <h2 className="text-3xl italic font-light tracking-tight text-[#004d4d]">Create Account</h2>
//                     <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">Join the Campbell Gray lifestyle</p>
//                 </div>
//                 <form className="space-y-5">
//                     <div className="space-y-1">
//                         <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
//                         <input type="text" className="w-full border-b border-gray-100 py-3 px-1 focus:border-[#004d4d] outline-none transition-colors text-sm" placeholder="John Doe" />
//                     </div>
//                     <div className="space-y-1">
//                         <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
//                         <input type="email" className="w-full border-b border-gray-100 py-3 px-1 focus:border-[#004d4d] outline-none transition-colors text-sm" placeholder="email@example.com" />
//                     </div>
//                     <div className="space-y-1">
//                         <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Password</label>
//                         <input type="password" className="w-full border-b border-gray-100 py-3 px-1 focus:border-[#004d4d] outline-none transition-colors text-sm" placeholder="••••••••" />
//                     </div>
//                     <button className="w-full bg-[#1a2a2a] text-white py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-[#004d4d] transition-all mt-6 shadow-lg shadow-gray-100">
//                         Create Account
//                     </button>
//                 </form>
//                 <div className="text-center">
//                     <p className="text-[10px] text-gray-400 uppercase tracking-widest">
//                         Already have an account? <Link href="/auth/login" className="text-[#004d4d] font-bold border-b border-[#004d4d]">Login</Link>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// }

"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        // Хэрэглэгчийн мэдээллийг түр хадгалах (Local Storage ашиглаж турших)
        localStorage.setItem('user', JSON.stringify(formData));
        alert("Бүртгэл амжилттай! Одоо нэвтэрнэ үү.");
        router.push('/auth/login'); // Нэвтрэх хуудас руу шилжүүлнэ
    };

    return (
        <div className="min-h-screen bg-white font-serif">
            <Header />
            <main className="pt-40 pb-20 px-6 flex justify-center">
                <div className="max-w-md w-full space-y-12 bg-[#fcfcfc] p-12 border border-gray-100">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl italic font-light text-[#1a2a2a]">Join Us</h1>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Experience Bespoke Luxury</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleRegister}>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                            <input
                                type="text"
                                required
                                className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors italic"
                                placeholder="John Doe"
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                            <input
                                type="email"
                                required
                                className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors italic"
                                placeholder="email@example.com"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Password</label>
                            <input
                                type="password"
                                required
                                className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors font-sans"
                                placeholder="••••••••"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                        <button className="w-full bg-[#1a2a2a] text-white py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-[#004d4d] transition-all mt-6 shadow-lg">
                            Create Account
                        </button>
                    </form>

                    <div className="text-center">
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                            Already a member? <Link href="/auth/login" className="text-[#004d4d] font-bold border-b border-[#004d4d]">Login</Link>
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}