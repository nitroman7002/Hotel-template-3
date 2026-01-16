// components/Hero.tsx
// 'use client';

// import { ChevronRight, Star } from 'lucide-react';
// import { useState } from 'react';

// const Hero = () => {
//     const [checkIn, setCheckIn] = useState('');
//     const [checkOut, setCheckOut] = useState('');
//     const [guests, setGuests] = useState('2');

//     return (
//         <section className="relative h-screen max-h-[900px] overflow-hidden">
//             {/* Background Image */}
//             <div className="absolute inset-0">
//                 <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-black/20 z-10"></div>
//                 <img
//                     src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
//                     alt="Campbell Gray Hotel Luxury Suite"
//                     className="w-full h-full object-cover"
//                 />
//             </div>

//             {/* Hero Content */}
//             <div className="relative z-20 h-full flex items-center">
//                 <div className="container mx-auto px-4">
//                     <div className="max-w-2xl">
//                         <div className="flex items-center mb-6">
//                             <div className="flex">
//                                 {[...Array(5)].map((_, i) => (
//                                     <Star key={i} size={20} className="fill-amber-500 text-amber-500" />
//                                 ))}
//                             </div>
//                             <span className="ml-3 text-white text-lg font-light tracking-wider">
//                                 LUXURY HOTEL COLLECTION
//                             </span>
//                         </div>
//                         <h1 className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight">
//                             Experience <span className="text-amber-400">Elegance</span> &<br />
//                             Timeless Luxury
//                         </h1>
//                         <p className="text-xl text-white/90 mb-10 max-w-xl font-light">
//                             Discover the finest hotels in Europe's most captivating cities, where impeccable service meets sophisticated design.
//                         </p>
//                         <div className="flex flex-wrap gap-4">
//                             <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-medium flex items-center group transition-colors">
//                                 EXPLORE OUR HOTELS
//                                 <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
//                             </button>
//                             <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 text-lg font-medium border border-white/30 transition-colors">
//                                 VIEW EXPERIENCES
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Booking Widget */}
//             <div className="absolute bottom-0 left-0 right-0 z-30">
//                 <div className="container mx-auto px-4">
//                     <div className="bg-white rounded-t-2xl shadow-2xl p-6 md:p-8 max-w-6xl mx-auto">
//                         <h3 className="text-2xl font-serif text-gray-900 mb-6">Book Your Stay</h3>
//                         <form className="grid grid-cols-1 md:grid-cols-4 gap-4">
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Check-In
//                                 </label>
//                                 <input
//                                     type="date"
//                                     value={checkIn}
//                                     onChange={(e) => setCheckIn(e.target.value)}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Check-Out
//                                 </label>
//                                 <input
//                                     type="date"
//                                     value={checkOut}
//                                     onChange={(e) => setCheckOut(e.target.value)}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                                     Guests
//                                 </label>
//                                 <select
//                                     value={guests}
//                                     onChange={(e) => setGuests(e.target.value)}
//                                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
//                                 >
//                                     <option value="1">1 Guest</option>
//                                     <option value="2">2 Guests</option>
//                                     <option value="3">3 Guests</option>
//                                     <option value="4">4 Guests</option>
//                                     <option value="5+">5+ Guests</option>
//                                 </select>
//                             </div>
//                             <div className="flex items-end">
//                                 <button className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 rounded-lg text-lg font-medium transition-colors">
//                                     CHECK AVAILABILITY
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// 'use client';


const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* VIDEO BACKGROUND */}
            <video
                className="absolute inset-0 w-full h-full object-cover"
                src={"Video.mp4"}
                autoPlay
                muted
                loop
                playsInline
            />

            {/* DARK OVERLAY (luxury feel) */}
            <div className="absolute inset-0 bg-black/40" />

            {/* CONTENT */}
            <div className="relative z-10 flex h-full items-center justify-center">
                <h1 className="text-white text-4xl md:text-6xl font-serif tracking-wider">
                    EXPERIENCE LUXURY
                </h1>
            </div>
        </section>
    );
};

export default Hero;