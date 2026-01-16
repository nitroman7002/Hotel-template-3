// "use client";
// import React from 'react';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';
// import Link from 'next/link';

// export default function LoginPage() {
//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         // Энд нэвтрэх логик орно
//         alert("Нэвтрэх хэсэг түр туршилтын горимд байна.");
//     };

//     return (
//         <div className="min-h-screen bg-white font-serif">
//             <Header />
//             <main className="pt-40 pb-20 px-6 flex justify-center">
//                 <div className="max-w-md w-full space-y-12 bg-[#fcfcfc] p-12 border border-gray-100 shadow-sm">
//                     <div className="text-center space-y-4">
//                         <h1 className="text-4xl italic font-light text-[#1a2a2a]">Welcome Back</h1>
//                         <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Please sign in to your account</p>
//                     </div>

//                     <form className="space-y-6" onSubmit={handleSubmit}>
//                         <div className="space-y-1">
//                             <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
//                             <input
//                                 type="email"
//                                 required
//                                 className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors italic"
//                                 placeholder="email@example.com"
//                             />
//                         </div>
//                         <div className="space-y-1">
//                             <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Password</label>
//                             <input
//                                 type="password"
//                                 required
//                                 className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors font-sans"
//                                 placeholder="••••••••"
//                             />
//                         </div>

//                         <button className="w-full bg-[#1a2a2a] text-white py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-[#004d4d] transition-all mt-6 shadow-lg active:scale-95">
//                             Sign In
//                         </button>
//                     </form>

//                     <div className="text-center space-y-4">
//                         <p className="text-[10px] text-gray-400 uppercase tracking-widest">
//                             Don't have an account? <Link href="/auth/register" className="text-[#004d4d] font-bold border-b border-[#004d4d]">Register</Link>
//                         </p>
//                     </div>
//                 </div>
//             </main>
//             <Footer />
//         </div>
//     );
// }


"use client";
import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // 1. Хадгалсан хэрэглэгчийг шалгах
        const savedUser = JSON.parse(localStorage.getItem('user') || 'null');

        if (!savedUser) {
            alert("Бүртгэлтэй хэрэглэгч олдсонгүй.");
            window.location.href = '/auth/register';
            return;
        }

        if (savedUser.email === email && savedUser.password === password) {
            // 2. Нэвтэрсэн төлөвийг хадгалах
            localStorage.setItem('isLoggedIn', 'true');
            alert(`Тавтай морил, ${savedUser.name}!`);

            // 3. ЧУХАЛ: router.push биш window.location ашиглавал Header шууд шинэчлэгдэнэ
            window.location.href = '/rooms';
        } else {
            alert("Имэйл эсвэл нууц үг буруу байна!");
        }
    };

    return (
        <div className="min-h-screen bg-white font-serif">
            <Header />
            <main className="pt-40 pb-20 px-6 flex justify-center">
                <div className="max-w-md w-full space-y-12 bg-[#fcfcfc] p-12 border border-gray-100 shadow-sm">
                    <div className="text-center space-y-4">
                        <h1 className="text-4xl italic font-light text-[#1a2a2a]">Welcome Back</h1>
                        <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400">Please sign in to your account</p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors italic text-sm"
                                placeholder="email@example.com"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 ml-1">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b border-gray-200 py-3 px-1 bg-transparent focus:border-[#004d4d] outline-none transition-colors font-sans text-sm"
                                placeholder="••••••••"
                            />
                        </div>

                        <button type="submit" className="w-full bg-[#1a2a2a] text-white py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-[#004d4d] transition-all mt-6 shadow-lg active:scale-95">
                            Sign In
                        </button>
                    </form>

                    <div className="text-center space-y-4">
                        <p className="text-[10px] text-gray-400 uppercase tracking-widest">
                            Don't have an account? <Link href="/auth/register" className="text-[#004d4d] font-bold border-b border-[#004d4d]">Register Now</Link>
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}