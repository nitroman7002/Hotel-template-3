"use client";
import React from 'react';

const projects = [
    {
        title: "The Gray Beach Hotel and Residences",
        location: "the med - North Coast, Egypt",
        description: "A boutique hotel set on a lagoon just behind the beach, each room is situated around the lacustrine lagoon as are the luxury The Gray Residences which all benefit from the hotel services. Together with the hotel restaurant and bar there is a beach club and a spa, combining the treasures of the Mediterranean Sea and Egypt's all-encompassing hospitality. Behind The Gray Beach Hotel there are two luxurious villas in the Mediterranean Village, all branded as The Gray Residences and enjoying five-star hotel services in the comfort of your own home.",
        image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80",
    },
    {
        title: "The Gray Villas",
        location: "the med - North Coast, Egypt",
        description: "Following the success of The Gray Residences, The Gray Lagoon Residences were launched with artificially designed homes offering a vibrant lifestyle all serviced by Campbell Gray Hotels.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    },
    {
        title: "The Gray Laguna",
        location: "the med - North Coast, Egypt",
        description: "The Gray Laguna homes are vibrant in colour and personality offering you lagoonfront villas, lofts, and townhouses, with quintessentially British-style service as only Campbell Gray Hotels can offer.",
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4df85b?auto=format&fit=crop&q=80",
    },
    {
        title: "The Gray Residences, Hills of One",
        location: "New Zayed City, Cairo, Egypt",
        description: "Meticulously crafted with an unwavering focus on design, The Gray Residences will offer a refined living experience all serviced by Campbell Gray Hotels.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80",
    },
    {
        title: "The Gray, Kings Polo",
        location: "West Cairo, Egypt",
        description: "A luxury boutique hotel, situated in the home of Polo in Cairo, the facilities will include a clubhouse, a polo academy and an academy along with a host of other leisure activities, as well as a health and wellness spa.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80",
    },
    {
        title: "The Gray Residences, Abuja",
        location: "Abuja, Nigeria",
        description: "Nestled in Abuja's botanical gardens, it’s a boutique hotel with adjoining private residences, with a restaurant and spa that will open in 2024, bringing Campbell Gray’s hospitality to Nigeria's capital.",
        image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80",
    }
];

export default function ComingUp() {
    return (
        <div className="min-h-screen bg-white font-serif selection:bg-[#004d4d] selection:text-white">
            {/* --- Intro Title --- */}
            <div className="max-w-4xl mx-auto text-center py-20 px-6 animate-in fade-in duration-1000">
                <h1 className="text-3xl md:text-4xl italic font-light leading-snug">
                    <span className="font-bold not-italic">Sophisticated,</span> intuitive, our service is designed to make you feel unique
                </h1>
                <div className="w-24 h-[1px] bg-gray-200 mx-auto mt-12"></div>
            </div>

            {/* --- Projects List --- */}
            <main className="max-w-6xl mx-auto px-6 pb-32 space-y-24">
                {projects.map((project, index) => (
                    <div key={index} className="grid md:grid-cols-2 gap-12 items-start group">
                        {/* Project Image */}
                        <div className="aspect-[16/10] overflow-hidden bg-gray-100 shadow-sm transition-all duration-700 group-hover:shadow-md">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                            />
                        </div>

                        {/* Project Info */}
                        <div className="space-y-5 pt-2">
                            <h2 className="text-2xl font-light tracking-wide text-gray-900">{project.title}</h2>
                            <p className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-sans">{project.location}</p>
                            <div className="w-16 h-[1px] bg-[#004d4d]"></div>
                            <p className="text-[14px] leading-relaxed text-gray-600 italic">
                                {project.description}
                            </p>

                            <div className="pt-8 flex flex-col sm:flex-row sm:items-center gap-6">
                                {/* Зууван, нэг мөрөнд багтсан товчлуур */}
                                <button className="whitespace-nowrap bg-[#1a2a2a] text-white text-[9px] tracking-[0.2em] uppercase px-8 py-3.5 rounded-full hover:bg-[#004d4d] transition-all duration-300 shadow-sm active:scale-95">
                                    Residential Enquiries
                                </button>
                                <a href="#" className="text-[9px] tracking-[0.15em] uppercase text-gray-400 border-b border-transparent hover:border-gray-400 transition-all font-sans">
                                    External link to real estate developer website
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}