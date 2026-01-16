// "use client";
// import React from 'react';
// import Header from '@/components/Header';
// import Footer from '@/components/Footer';

// const roomCategories = [
//     {
//         name: "Classic Room",
//         size: "35 sqm",
//         description: "Elegant and understated, our classic rooms offer a peaceful sanctuary with views over the city or the gardens.",
//         price: "From $250",
//         image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80"
//     },
//     {
//         name: "Executive Suite",
//         size: "65 sqm",
//         description: "Expansive living spaces designed for both relaxation and productivity, featuring floor-to-ceiling windows.",
//         price: "From $450",
//         image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80"
//     },
//     {
//         name: "The Presidential Suite",
//         size: "120 sqm",
//         description: "The ultimate in luxury, with a private terrace, dedicated butler service, and bespoke British furnishings.",
//         price: "From $1,200",
//         image: "https://images.unsplash.com/photo-1591088398332-8a77d399e80c?auto=format&fit=crop&q=80"
//     }
// ];

// export default function RoomsPage() {
//     return (
//         <>
//             <Header />
//             <div className="bg-white min-h-screen pt-20 font-serif">
//                 <div className="max-w-7xl mx-auto px-6">
//                     <div className="text-center mb-20 space-y-6">
//                         <h1 className="text-5xl italic font-light">Rooms & Suites</h1>
//                         <p className="max-w-2xl mx-auto text-gray-500 text-sm leading-relaxed italic">
//                             Each space is designed with an eye for detail and a focus on comfort, blending British elegance with local charm.
//                         </p>
//                     </div>

//                     <div className="grid gap-24 pb-32">
//                         {roomCategories.map((room, i) => (
//                             <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}>
//                                 <div className="w-full md:w-3/5 aspect-[16/10] overflow-hidden shadow-sm">
//                                     <img src={room.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
//                                 </div>
//                                 <div className="w-full md:w-2/5 space-y-6">
//                                     <div className="space-y-2">
//                                         <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">{room.size}</span>
//                                         <h2 className="text-3xl font-light italic">{room.name}</h2>
//                                     </div>
//                                     <p className="text-sm text-gray-600 leading-relaxed italic">{room.description}</p>
//                                     <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
//                                         <span className="text-lg font-light">{room.price} <span className="text-[10px] uppercase text-gray-400">/ Night</span></span>
//                                         <button className="border border-black px-8 py-3 text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all rounded-full">
//                                             View Details
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </div>
//             <Footer />
//         </>
//     );
// }

"use client";
import React from 'react';
import Link from 'next/link'; // 1. Link-ийг заавал import хийнэ
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const roomCategories = [
    {
        id: "classic-room", // 2. ID нэмсэн
        name: "Classic Room",
        size: "35 sqm",
        description: "Elegant and understated, our classic rooms offer a peaceful sanctuary with views over the city or the gardens.",
        price: "From $250",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80"
    },
    {
        id: "executive-suite", // 2. ID нэмсэн
        name: "Executive Suite",
        size: "65 sqm",
        description: "Expansive living spaces designed for both relaxation and productivity, featuring floor-to-ceiling windows.",
        price: "From $450",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80"
    },
    {
        id: "presidential-suite", // 2. ID нэмсэн
        name: "The Presidential Suite",
        size: "120 sqm",
        description: "The ultimate in luxury, with a private terrace, dedicated butler service, and bespoke British furnishings.",
        price: "From $1,200",
        image: "https://images.unsplash.com/photo-1591088398332-8a77d399e80c?auto=format&fit=crop&q=80"
    }
];

export default function RoomsPage() {
    return (
        <>
            <Header />
            <div className="bg-white min-h-screen pt-20 font-serif">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 space-y-6">
                        <h1 className="text-5xl italic font-light">Rooms & Suites</h1>
                        <p className="max-w-2xl mx-auto text-gray-500 text-sm leading-relaxed italic">
                            Each space is designed with an eye for detail and a focus on comfort, blending British elegance with local charm.
                        </p>
                    </div>

                    <div className="grid gap-24 pb-32">
                        {roomCategories.map((room, i) => (
                            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}>
                                <div className="w-full md:w-3/5 aspect-[16/10] overflow-hidden shadow-sm">
                                    <img src={room.image} className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" />
                                </div>
                                <div className="w-full md:w-2/5 space-y-6">
                                    <div className="space-y-2">
                                        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400">{room.size}</span>
                                        <h2 className="text-3xl font-light italic">{room.name}</h2>
                                    </div>
                                    <p className="text-sm text-gray-600 leading-relaxed italic">{room.description}</p>
                                    <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                                        <span className="text-lg font-light">{room.price} <span className="text-[10px] uppercase text-gray-400">/ Night</span></span>

                                        {/* 3. Button-ийг Link-ээр ороосон */}
                                        <Link href={`/rooms/${room.id}`}>
                                            <button className="border border-black px-8 py-3 text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all rounded-full">
                                                View Details
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}