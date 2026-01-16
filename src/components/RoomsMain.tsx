// "use client";
// import React from 'react';
// import Link from 'next/link';

// const roomsData = [
//     {
//         id: "classic-room",
//         name: "Classic Room",
//         category: "The Med - North Coast",
//         price: "250",
//         image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80",
//         features: ["35 SQM", "Garden View", "King Bed"]
//     },
//     {
//         id: "executive-suite",
//         name: "Executive Suite",
//         category: "The Med - North Coast",
//         price: "450",
//         image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80",
//         features: ["65 SQM", "Lagoon View", "Separate Lounge"]
//     },
//     {
//         id: "presidential-suite",
//         name: "The Presidential Suite",
//         category: "The Med - North Coast",
//         price: "1200",
//         image: "https://images.unsplash.com/photo-1591088398332-8a77d399e80c?auto=format&fit=crop&q=80",
//         features: ["120 SQM", "Private Terrace", "Butler Service"]
//     }
// ];

// export default function RoomsMain() {
//     return (
//         <section className="py-24 bg-white font-serif">
//             <div className="max-w-7xl mx-auto px-6">
//                 <div className="grid gap-20">
//                     {roomsData.map((room, index) => (
//                         <div
//                             key={room.id}
//                             className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center group`}
//                         >
//                             {/* Image Box */}
//                             <div className="w-full md:w-3/5 aspect-[16/10] overflow-hidden bg-gray-100">
//                                 <img
//                                     src={room.image}
//                                     alt={room.name}
//                                     className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
//                                 />
//                             </div>

//                             {/* Text Box */}
//                             <div className="w-full md:w-2/5 space-y-6">
//                                 <div className="space-y-2">
//                                     <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-sans">{room.category}</p>
//                                     <h2 className="text-4xl italic font-light">{room.name}</h2>
//                                 </div>

//                                 <ul className="flex gap-4 text-[10px] uppercase tracking-widest text-gray-500 border-y py-4 border-gray-100">
//                                     {room.features.map(f => <li key={f}>{f}</li>)}
//                                 </ul>

//                                 <div className="flex items-center justify-between pt-4">
//                                     <div>
//                                         <span className="text-2xl font-light">${room.price}</span>
//                                         <span className="text-[9px] uppercase tracking-widest text-gray-400 ml-2">/ Night</span>
//                                     </div>
//                                     <Link href={`/rooms/${room.id}`}>
//                                         <button className="px-8 py-3 border border-black rounded-full text-[9px] uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
//                                             View Detail
//                                         </button>
//                                     </Link>
//                                 </div>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

"use client";
import React from 'react';
import Link from 'next/link';

// Датаг id-тай нь цуг бэлдлээ
const roomsData = [
    {
        id: "classic-room",
        name: "Classic Room",
        size: "35 SQM",
        price: "250",
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80",
        description: "Elegant and understated, our classic rooms offer a peaceful sanctuary with views over the city or the gardens."
    },
    {
        id: "executive-suite",
        name: "Executive Suite",
        size: "65 SQM",
        price: "450",
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80",
        description: "Expansive living spaces designed for both relaxation and productivity, featuring floor-to-ceiling windows."
    }
];

export default function RoomsMain() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20 font-serif">
            <div className="space-y-24">
                {roomsData.map((room) => (
                    <div key={room.id} className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                            <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <span className="text-[10px] uppercase tracking-widest text-gray-400">{room.size}</span>
                                <h2 className="text-3xl italic font-light">{room.name}</h2>
                            </div>
                            <p className="text-sm text-gray-600 italic leading-relaxed">{room.description}</p>
                            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                                <p className="text-lg">From ${room.price} <span className="text-[9px] text-gray-400 uppercase">/ Night</span></p>

                                {/* ЭНД Link-ийг зөв холбосон */}
                                <Link href={`/rooms/${room.id}`}>
                                    <button className="px-10 py-3 border border-gray-300 rounded-full text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                                        View Details
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}