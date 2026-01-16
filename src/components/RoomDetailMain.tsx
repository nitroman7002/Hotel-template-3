"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const roomData: Record<string, any> = {
    "classic-room": { name: "Classic Room", price: 250, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80" },
    "executive-suite": { name: "Executive Suite", price: 450, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80" },
    "presidential-suite": { name: "The Presidential Suite", price: 1200, image: "https://images.unsplash.com/photo-1591088398332-8a77d399e80c?auto=format&fit=crop&q=80" }
};

export default function RoomDetailMain({ id }: { id: string }) {
    const router = useRouter();
    const room = roomData[id];

    // Огнооны анхны утгууд
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState(tomorrow);
    const [nights, setNights] = useState(1);

    // Огноо өөрчлөгдөх бүрт хоногийг бодох
    useEffect(() => {
        const start = new Date(checkIn);
        const end = new Date(checkOut);
        const diffTime = end.getTime() - start.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setNights(diffDays > 0 ? diffDays : 0);
    }, [checkIn, checkOut]);

    const handleConfirmBooking = () => {
        if (nights <= 0) {
            alert("Check-out date must be after Check-in date!");
            return;
        }
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (isLoggedIn) {
            router.push(`/checkout?roomId=${id}&checkIn=${checkIn}&checkOut=${checkOut}&nights=${nights}`);
        } else {
            router.push('/auth/login');
        }
    };

    if (!room) return <div className="py-20 text-center">Room not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-6 py-20 font-serif">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="aspect-[4/5] overflow-hidden bg-gray-100 shadow-sm">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex flex-col space-y-10">
                    <h1 className="text-5xl italic font-light text-[#1a2a2a]">{room.name}</h1>

                    {/* DATE PICKER SECTION */}
                    <div className="grid grid-cols-2 gap-4 p-8 bg-[#fcfcfc] border border-gray-100 rounded-sm">
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 block font-sans">Check-in</label>
                            <input
                                type="date" min={today} value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                className="w-full bg-transparent border-b border-gray-200 py-2 outline-none focus:border-[#004d4d] italic text-sm"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase tracking-widest text-gray-400 block font-sans">Check-out</label>
                            <input
                                type="date" min={checkIn} value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className="w-full bg-transparent border-b border-gray-200 py-2 outline-none focus:border-[#004d4d] italic text-sm"
                            />
                        </div>
                    </div>

                    <div className="pt-10 border-t border-gray-100 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="text-3xl font-light text-[#004d4d]">${room.price * nights}</span>
                            <span className="text-[9px] uppercase tracking-widest text-gray-400">Total for {nights} Night(s)</span>
                        </div>
                        <button onClick={handleConfirmBooking} className="bg-[#1a2a2a] text-white px-10 py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-[#004d4d] transition-all shadow-lg">
                            Confirm Booking
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}