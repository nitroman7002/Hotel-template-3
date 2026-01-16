// "use client";
// import React, { useEffect, useState, Suspense } from 'react';
// import { useSearchParams, useRouter } from 'next/navigation';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';

// function CheckoutContent() {
//     const router = useRouter();
//     const searchParams = useSearchParams();

//     // URL-аас мэдээллээ авах
//     const roomId = searchParams.get('roomId');
//     const checkIn = searchParams.get('checkIn');
//     const checkOut = searchParams.get('checkOut');
//     const nights = parseInt(searchParams.get('nights') || '1');

//     const [user, setUser] = useState<any>(null);
//     const [isProcessing, setIsProcessing] = useState(false);

//     const roomData: any = {
//         "classic-room": { name: "Classic Room", price: 250 },
//         "executive-suite": { name: "Executive Suite", price: 450 },
//         "presidential-suite": { name: "The Presidential Suite", price: 1200 }
//     };

//     useEffect(() => {
//         const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
//         setUser(savedUser);
//     }, []);

//     const selectedRoom = roomId ? roomData[roomId] : null;
//     const total = selectedRoom ? selectedRoom.price * nights : 0;

//     // ЗАХИАЛГА БАТАЛГААЖУУЛАХ ФУНКЦ
//     const handleComplete = () => {
//         setIsProcessing(true);

//         // Бага зэрэг хүлээлт үүсгээд (loading effect) амжилттай хуудас руу шилжинэ
//         setTimeout(() => {
//             router.push('/checkout/success');
//         }, 1500);
//     };

//     return (
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
//             {/* 1 & 2: Guest & Stay Details */}
//             <div className="lg:col-span-2 space-y-8">
//                 <div className="bg-[#fcfcfc] p-10 border border-gray-100 shadow-sm space-y-10">
//                     <section className="space-y-6">
//                         <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 border-b pb-4">1. Guest Information</h2>
//                         <div className="grid grid-cols-2 gap-8 italic text-xl">
//                             <div>
//                                 <p className="text-[9px] uppercase font-sans not-italic text-gray-300 tracking-widest mb-1">Full Name</p>
//                                 <p>{user?.name || "Guest"}</p>
//                             </div>
//                             <div>
//                                 <p className="text-[9px] uppercase font-sans not-italic text-gray-300 tracking-widest mb-1">Email Address</p>
//                                 <p className="text-lg text-gray-600">{user?.email}</p>
//                             </div>
//                         </div>
//                     </section>

//                     <section className="space-y-6">
//                         <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 border-b pb-4">2. Stay Details</h2>
//                         <div className="flex justify-between items-center italic text-xl">
//                             <div>
//                                 <p className="text-[9px] uppercase font-sans not-italic text-gray-300 tracking-widest mb-1">Check-in</p>
//                                 <p>{checkIn || "Not selected"}</p>
//                             </div>
//                             <div className="w-12 h-[1px] bg-gray-200"></div>
//                             <div>
//                                 <p className="text-[9px] uppercase font-sans not-italic text-gray-300 tracking-widest mb-1">Check-out</p>
//                                 <p>{checkOut || "Not selected"}</p>
//                             </div>
//                             <div className="text-right">
//                                 <p className="text-[9px] uppercase font-sans not-italic text-gray-300 tracking-widest mb-1">Duration</p>
//                                 <p>{nights} Night(s)</p>
//                             </div>
//                         </div>
//                     </section>
//                 </div>

//                 <button
//                     onClick={handleComplete}
//                     disabled={isProcessing}
//                     className="w-full bg-[#1a2a2a] text-white py-6 rounded-full text-[10px] uppercase tracking-[0.4em] hover:bg-[#004d4d] transition-all shadow-xl font-bold disabled:opacity-50"
//                 >
//                     {isProcessing ? "PROCESSING..." : `COMPLETE BOOKING — $${total}`}
//                 </button>
//             </div>

//             {/* Price Summary Sticky Card */}
//             <div className="bg-white p-8 border border-gray-100 space-y-6 lg:sticky lg:top-32 shadow-sm">
//                 <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 border-b pb-4">Reservation Summary</h2>
//                 <div className="space-y-4">
//                     <div className="flex justify-between">
//                         <span className="italic text-lg">{selectedRoom?.name}</span>
//                         <span>${selectedRoom?.price}</span>
//                     </div>
//                     <div className="flex justify-between text-gray-400 text-sm italic">
//                         <span>Nights</span>
//                         <span>x {nights}</span>
//                     </div>
//                     <div className="pt-6 border-t border-gray-100 flex justify-between items-center text-2xl italic font-light">
//                         <span>Total</span>
//                         <span className="text-[#004d4d] font-bold">${total}</span>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default function CheckoutPage() {
//     return (
//         <div className="min-h-screen bg-white font-serif">
//             <Header />
//             <main className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
//                 <Suspense fallback={<div className="py-20 text-center italic">Loading reservation...</div>}>
//                     <CheckoutContent />
//                 </Suspense>
//             </main>
//             <Footer />
//         </div>
//     );
// }


"use client";
import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CreditCard, Lock, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

function CheckoutContent() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const roomId = searchParams.get('roomId');
    const checkIn = searchParams.get('checkIn');
    const checkOut = searchParams.get('checkOut');
    const nights = parseInt(searchParams.get('nights') || '1');

    const [user, setUser] = useState<any>(null);
    const [isProcessing, setIsProcessing] = useState(false);

    // КАРТЫН МЭДЭЭЛЭЛ ХАДГАЛАХ STATE
    const [cardData, setCardData] = useState({ number: '', expiry: '', cvv: '' });

    const roomData: any = {
        "classic-room": { name: "Classic Room", price: 250 },
        "executive-suite": { name: "Executive Suite", price: 450 },
        "presidential-suite": { name: "The Presidential Suite", price: 1200 }
    };

    useEffect(() => {
        const savedUser = JSON.parse(localStorage.getItem('user') || '{}');
        setUser(savedUser);
    }, []);

    const selectedRoom = roomId ? roomData[roomId] : null;
    const total = selectedRoom ? selectedRoom.price * nights : 0;

    const handleComplete = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Төлбөр боловсруулж буй мэт хүлээлт
        setTimeout(() => {
            router.push('/checkout/success');
        }, 2000);
    };

    return (
        <form onSubmit={handleComplete} className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 space-y-8">
                <div className="bg-[#fcfcfc] p-10 border border-gray-100 shadow-sm space-y-12">

                    {/* 1. GUEST INFO */}
                    <section className="space-y-6">
                        <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 border-b pb-4">1. Guest Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 italic text-xl text-[#1a2a2a]">
                            <p><span className="text-[9px] uppercase font-sans not-italic text-gray-300 block mb-1">Full Name</span> {user?.name}</p>
                            <p><span className="text-[9px] uppercase font-sans not-italic text-gray-300 block mb-1">Email</span> {user?.email}</p>
                        </div>
                    </section>

                    {/* 2. STAY DETAILS */}
                    <section className="space-y-6 text-[#1a2a2a]">
                        <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 border-b pb-4">2. Stay Details</h2>
                        <div className="flex justify-between items-center italic text-xl">
                            <p>{checkIn}</p>
                            <div className="h-[1px] flex-grow mx-8 bg-gray-200"></div>
                            <p>{checkOut}</p>
                            <p className="ml-8 text-sm not-italic font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full">{nights} Nights</p>
                        </div>
                    </section>

                    {/* 3. PAYMENT METHOD (ШИНЭ ХЭСЭГ) */}
                    <section className="space-y-6">
                        <div className="flex justify-between items-center border-b pb-4">
                            <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400">3. Payment Method</h2>
                            <div className="flex gap-2">
                                <CreditCard size={16} className="text-gray-400" />
                                <ShieldCheck size={16} className="text-[#004d4d]" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-400">Card Number</label>
                                <input
                                    required type="text" placeholder="0000 0000 0000 0000" maxLength={19}
                                    className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-[#004d4d] font-mono tracking-widest text-sm"
                                    onChange={(e) => setCardData({ ...cardData, number: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-400">Expiry Date</label>
                                <input
                                    required type="text" placeholder="MM / YY" maxLength={5}
                                    className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-[#004d4d] text-sm"
                                    onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-widest text-gray-400">CVV</label>
                                <div className="relative">
                                    <input
                                        required type="password" placeholder="***" maxLength={3}
                                        className="w-full bg-white border border-gray-200 p-4 outline-none focus:border-[#004d4d] text-sm"
                                        onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                                    />
                                    <Lock size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-[#1a2a2a] text-white py-6 rounded-full text-[10px] uppercase tracking-[0.4em] hover:bg-[#004d4d] transition-all shadow-xl font-bold disabled:opacity-50 flex justify-center items-center gap-3"
                >
                    {isProcessing ? "SECURELY PROCESSING..." : `PAY & GUARANTEE RESERVATION — $${total}`}
                </button>
            </div>

            {/* Price Summary Sticky */}
            <div className="bg-white p-8 border border-gray-100 space-y-6 lg:sticky lg:top-32 shadow-sm">
                <h2 className="text-[10px] uppercase tracking-[0.4em] text-gray-400 border-b pb-4">Reservation Summary</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center italic text-xl">
                        <span>{selectedRoom?.name}</span>
                        <span>${selectedRoom?.price}</span>
                    </div>
                    <div className="flex justify-between text-gray-400 text-[11px] uppercase tracking-widest">
                        <span>Nights</span>
                        <span>x {nights}</span>
                    </div>
                    <div className="pt-6 border-t border-gray-200 flex justify-between items-center text-3xl italic font-light">
                        <span>Total</span>
                        <span className="text-[#004d4d] font-bold">${total}</span>
                    </div>
                </div>
            </div>
        </form>
    );
}

export default function CheckoutPage() {
    return (
        <div className="min-h-screen bg-white font-serif">
            <Header />
            <main className="pt-40 pb-20 px-6 max-w-7xl mx-auto">
                <Suspense fallback={<div>Loading...</div>}>
                    <CheckoutContent />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}