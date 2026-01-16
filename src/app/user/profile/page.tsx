// "use client";
// import React, { useEffect, useState } from 'react';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';
// import { useRouter } from 'next/navigation';
// import Link from 'next/link';

// export default function ProfilePage() {
//     const router = useRouter();
//     const [user, setUser] = useState<any>(null);

//     useEffect(() => {
//         const savedUser = JSON.parse(localStorage.getItem('user') || 'null');
//         const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

//         if (!isLoggedIn || !savedUser) {
//             router.push('/auth/login');
//         } else {
//             setUser(savedUser);
//         }
//     }, [router]);

//     const handleSignOut = () => {
//         localStorage.removeItem('isLoggedIn');
//         window.location.href = '/';
//     };

//     if (!user) return null;

//     return (
//         <div className="min-h-screen bg-[#f8f8f8] font-serif">
//             <Header />
//             <div className="max-w-6xl mx-auto px-6 pt-40 pb-20 grid md:grid-cols-[250px_1fr] gap-12">
//                 {/* Sidebar */}
//                 <aside className="space-y-8">
//                     <div className="text-center p-8 bg-white border border-gray-100 shadow-sm">
//                         <div className="w-20 h-20 bg-[#004d4d] rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl italic">
//                             {user.name.charAt(0)}
//                         </div>
//                         <h3 className="font-light">{user.name}</h3>
//                         <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-2">Loyalty Member</p>
//                     </div>
//                     <nav className="flex flex-col gap-2 text-[10px] uppercase tracking-widest text-gray-500">
//                         <button className="text-left py-3 px-4 bg-white border border-gray-100 text-[#004d4d] font-bold">My Bookings</button>
//                         <button className="text-left py-3 px-4 hover:bg-white transition-colors">Personal Details</button>
//                         <button onClick={handleSignOut} className="text-left py-3 px-4 hover:bg-white transition-colors text-red-400">Sign Out</button>
//                     </nav>
//                 </aside>

//                 {/* Main Content */}
//                 <main className="space-y-8">
//                     <div className="bg-white p-10 border border-gray-100 space-y-6">
//                         <h2 className="text-2xl italic font-light">Recent Reservations</h2>
//                         <div className="border border-gray-100 p-6 flex justify-between items-center italic text-sm text-gray-500">
//                             <p>You have no upcoming reservations.</p>
//                             <Link href="/rooms" className="text-[#004d4d] underline text-[10px] uppercase tracking-widest font-bold">Book Now</Link>
//                         </div>
//                     </div>

//                     <div className="grid md:grid-cols-2 gap-8">
//                         <div className="bg-white p-10 border border-gray-100 space-y-4 shadow-sm">
//                             <h3 className="text-[11px] uppercase tracking-widest font-bold text-gray-400">Total Spent</h3>
//                             <p className="text-3xl font-light text-[#1a2a2a]">$0.00</p>
//                         </div>
//                         <div className="bg-white p-10 border border-gray-100 space-y-4 shadow-sm">
//                             <h3 className="text-[11px] uppercase tracking-widest font-bold text-gray-400">Loyalty Points</h3>
//                             <p className="text-3xl font-light text-[#004d4d]">150 pts</p>
//                         </div>
//                     </div>
//                 </main>
//             </div>
//             <Footer />
//         </div>
//     );
// }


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