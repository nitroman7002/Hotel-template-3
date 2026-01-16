"use client";
import React from 'react';

export default function RoomDetail({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-white font-serif">
            <div className="h-[70vh] relative">
                <img src="https://images.unsplash.com/photo-1591088398332-8a77d399e80c?auto=format&fit=crop&q=80" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/10"></div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-[1fr_350px] gap-20">
                <div className="space-y-10">
                    <div className="space-y-4">
                        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400">Accommodation / The Med</span>
                        <h1 className="text-5xl italic font-light">The Presidential Suite</h1>
                    </div>
                    <div className="text-gray-600 leading-8 italic space-y-6">
                        <p>Experience the epitome of luxury. Our Presidential Suite is a masterpiece of design, offering breathtaking views and unparalleled comfort.</p>
                        <p>Featuring bespoke furnishings and a private library, this suite is the antidote to the ordinary. Guests enjoy 24-hour butler service and exclusive access to the PureGray Spa facilities.</p>
                    </div>
                    <div className="pt-10 border-t border-gray-100">
                        <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold mb-6">Amenities</h3>
                        <ul className="grid grid-cols-2 gap-4 text-xs italic text-gray-500">
                            <li>• Private Terrace</li>
                            <li>• Personal Butler</li>
                            <li>• 24-hour Room Service</li>
                            <li>• Luxury Bathing Products</li>
                        </ul>
                    </div>
                </div>

                <aside>
                    <div className="border border-gray-100 p-10 space-y-8 sticky top-32">
                        <div className="text-center border-b pb-6">
                            <span className="text-3xl font-light">$1,200</span>
                            <span className="text-[9px] uppercase tracking-widest text-gray-400 ml-2">Per Night</span>
                        </div>
                        <button className="w-full bg-[#004d4d] text-white py-4 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold">
                            Check Availability
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
}