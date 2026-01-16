"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Calendar, Mail, Home } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SuccessPage() {
    const [bookingRef, setBookingRef] = useState('');

    useEffect(() => {
        // Захиалгын дугаар санамсаргүйгээр үүсгэх (Жишээ нь: CGH-8293)
        const ref = 'CGH-' + Math.floor(1000 + Math.random() * 9000);
        setBookingRef(ref);
    }, []);

    return (
        <div className="min-h-screen bg-white font-serif">
            <Header />
            <main className="pt-48 pb-24 px-6 max-w-3xl mx-auto text-center">
                <div className="flex justify-center mb-8 text-[#004d4d]">
                    <CheckCircle2 size={80} strokeWidth={1} />
                </div>

                <h1 className="text-5xl italic font-light text-[#1a2a2a] mb-6">Reservation Confirmed</h1>

                <p className="text-gray-500 text-lg mb-12 leading-relaxed">
                    Thank you for choosing Campbell Gray Hotels. Your luxury sanctuary is prepared and awaiting your arrival.
                </p>

                <div className="bg-[#fcfcfc] border border-gray-100 p-10 rounded-sm mb-12 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                    <div className="space-y-2">
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-sans">Booking Reference</p>
                        <p className="text-2xl font-light italic">{bookingRef}</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-sans">Status</p>
                        <p className="text-2xl font-light italic text-[#004d4d]">Guaranteed</p>
                    </div>
                </div>

                <div className="space-y-6 mb-16">
                    <div className="flex items-center justify-center gap-4 text-gray-600">
                        <Mail size={18} className="text-[#004d4d]" />
                        <span className="italic">A confirmation email has been sent to your inbox.</span>
                    </div>
                    <div className="flex items-center justify-center gap-4 text-gray-600">
                        <Calendar size={18} className="text-[#004d4d]" />
                        <span className="italic">Add this reservation to your digital calendar.</span>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 justify-center">
                    <Link href="/" className="bg-[#1a2a2a] text-white px-10 py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-[#004d4d] transition-all flex items-center justify-center gap-2">
                        <Home size={14} /> Back to Home
                    </Link>
                    <Link href="/rooms" className="border border-gray-200 text-gray-800 px-10 py-4 rounded-full text-[10px] uppercase tracking-[0.3em] hover:bg-gray-50 transition-all">
                        Explore More Rooms
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
}