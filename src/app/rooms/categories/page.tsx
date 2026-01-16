"use client";
import React from 'react';
import Link from 'next/link';

const categories = [
    { name: "Classic Collection", count: "12 Rooms", desc: "Timeless elegance for the modern traveler.", img: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80" },
    { name: "Signature Suites", count: "5 Suites", desc: "Bespoke design with unparalleled views.", img: "https://images.unsplash.com/photo-1582719478250-c89cae4df85b?auto=format&fit=crop&q=80" },
    { name: "The Residences", count: "8 Villas", desc: "A home away from home, fully serviced.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" }
];

export default function RoomCategories() {
    return (
        <div className="min-h-screen bg-white pt-32 pb-20 font-serif px-6">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl italic font-light mb-16 border-b pb-8">Our Collections</h1>
                <div className="grid md:grid-cols-3 gap-10">
                    {categories.map((cat, i) => (
                        <Link href="/rooms" key={i} className="group block space-y-6">
                            <div className="aspect-[3/4] overflow-hidden bg-gray-100">
                                <img src={cat.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
                            </div>
                            <div className="space-y-2">
                                <p className="text-[10px] uppercase tracking-widest text-gray-400">{cat.count}</p>
                                <h3 className="text-2xl italic font-light">{cat.name}</h3>
                                <p className="text-sm text-gray-500 italic">{cat.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}