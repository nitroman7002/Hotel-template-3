"use client";
import React, { useEffect, useState } from 'react';
import Header from '@/components/Header'; // Header-ийн зам зөв эсэхийг шалгаарай
import Footer from '@/components/Footer';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProfilePage() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        // LocalStorage-аас шалгах
        const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

        if (!isLoggedIn || !savedUser) {
            router.push('/auth/login'); // Нэвтрээгүй бол Login руу
        } else {
            setUser(savedUser);
        }
    }, [router]);

    const handleSignOut = () => {
        localStorage.removeItem('isLoggedIn');
        window.location.href = '/';
    };

    if (!user) return <div className="pt-40 text-center italic">Loading profile...</div>;

    return (
        <div className="min-h-screen bg-[#f8f8f8] font-serif">
            <Header />
            <div className="max-w-6xl mx-auto px-6 pt-48 pb-20 grid md:grid-cols-[250px_1fr] gap-12">
                {/* SIDEBAR */}
                <aside className="space-y-8">
                    <div className="text-center p-8 bg-white border border-gray-100 shadow-sm">
                        <div className="w-20 h-20 bg-[#004d4d] rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl italic">
                            {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <h3 className="font-light">{user.name}</h3>
                        <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-2">Loyalty Member</p>
                    </div>

                    <nav className="flex flex-col gap-2 text-[10px] uppercase tracking-widest text-gray-500 font-sans">
                        <button className="text-left py-4 px-6 bg-[#1a2a2a] text-white font-bold shadow-md">My Bookings</button>
                        <button className="text-left py-4 px-6 bg-white hover:bg-gray-50 transition-colors border border-gray-100">Personal Details</button>
                        <button onClick={handleSignOut} className="text-left py-4 px-6 text-red-500 font-bold hover:bg-red-50 transition-colors">Sign Out</button>
                    </nav>
                </aside>

                {/* MAIN CONTENT */}
                <main className="space-y-8">
                    <div className="bg-white p-10 border border-gray-100 shadow-sm">
                        <h2 className="text-2xl italic font-light mb-8">Your Recent Stays</h2>
                        <div className="border border-dashed border-gray-200 p-12 text-center">
                            <p className="text-gray-400 italic mb-6 text-sm">You haven't made any reservations yet.</p>
                            <Link href="/rooms" className="inline-block bg-[#004d4d] text-white px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold">
                                Discover Our Rooms
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
}