"use client";
import React from 'react';

export default function PostDetail({ params }: { params: { slug: string } }) {
    return (
        <article className="min-h-screen bg-white font-serif">
            {/* Hero Image */}
            <div className="h-[60vh] bg-gray-100 relative">
                <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="Post Cover" />
                <div className="absolute inset-0 bg-black/20 flex items-end p-20">
                    <div className="max-w-4xl text-white space-y-4">
                        <span className="text-[10px] uppercase tracking-[0.4em] font-sans">Experiences / 2026</span>
                        <h1 className="text-5xl italic font-light leading-tight">A New Era of Luxury in the Heart of the Mediterranean</h1>
                    </div>
                </div>
            </div>

            <div className="max-w-3xl mx-auto py-20 px-6">
                <div className="flex gap-10 items-start mb-16 border-b pb-10">
                    <div className="space-y-2">
                        <p className="text-[9px] uppercase tracking-widest text-gray-400">Published</p>
                        <p className="text-sm italic">January 14, 2026</p>
                    </div>
                    <div className="space-y-2">
                        <p className="text-[9px] uppercase tracking-widest text-gray-400">Author</p>
                        <p className="text-sm italic">Campbell Gray Hotels</p>
                    </div>
                </div>

                <div className="text-[15px] leading-9 text-gray-700 space-y-8 italic first-letter:text-5xl first-letter:font-light first-letter:mr-3 first-letter:float-left first-letter:text-[#004d4d]">
                    <p>
                        At Campbell Gray Hotels, we believe that luxury is not just about opulent surroundings; it is about the feeling of being uniquely cared for. Our latest project on the North Coast of Egypt reflects this philosophy in every detail...
                    </p>
                    <blockquote className="border-l-2 border-[#004d4d] pl-8 my-12 text-2xl font-light text-[#004d4d]">
                        "We create spaces that are built to last, an antidote to the cookie-cutter approach."
                    </blockquote>
                    <p>
                        Following the vision of our master planning team, the new residences will offer seamless integration with hotel services, providing owners with a truly bespoke lifestyle.
                    </p>
                </div>
            </div>
        </article>
    );
}