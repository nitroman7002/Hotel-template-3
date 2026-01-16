"use client";
import React, { useState } from 'react';

export default function DevelopWithUs() {
    const [activeTab, setActiveTab] = useState('HOTELS');

    return (
        <div className="min-h-screen bg-white text-[#333] font-serif selection:bg-[#004d4d] selection:text-white">
            {/* --- INTRO SECTION --- */}
            <section className="max-w-4xl mx-auto px-6 py-20 text-center border-b border-gray-100">
                <p className="text-[17px] leading-relaxed italic text-gray-700 mb-10 max-w-3xl mx-auto">
                    "Campbell Gray sets a mark for its great service, quirky room types, design style, and individuality,
                    highly knowledgeable staff who are constantly working hard to deliver on the promise
                    <span className="font-bold not-italic ml-1">“It’s all about the service”</span>"
                </p>
                <div className="space-y-2 border-t pt-10 inline-block mx-auto">
                    <p className="text-[9px] tracking-[0.3em] text-gray-400 uppercase">In Partnership With</p>
                    <div className="flex flex-col items-center">
                        <span className="text-3xl font-black tracking-tighter text-[#002b5c]">VALOR</span>
                        <span className="text-[8px] tracking-[0.5em] text-gray-400 uppercase">Hospitality Partners</span>
                    </div>
                </div>
            </section>

            {/* --- TAB NAVIGATION --- */}
            <div className="sticky top-0 bg-white z-50 py-10">
                <div className="flex flex-wrap justify-center gap-3 px-4">
                    {[
                        { id: 'HOTELS', label: 'CAMPBELL GRAY HOTELS & RESORTS' },
                        { id: 'LIVING', label: 'CAMPBELL GRAY LIVING' },
                        { id: 'RESTAURANTS', label: 'CAMPBELL GRAY RESTAURANTS' },
                        { id: 'WELLNESS', label: 'PUREGRAY SPAS & WELLNESS' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-6 py-2 border text-[9px] tracking-[0.15em] transition-all duration-300 ${activeTab === tab.id
                                ? 'bg-[#004d4d] text-white border-[#004d4d]'
                                : 'text-gray-400 border-gray-200 hover:border-gray-800'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* --- MAIN CONTENT AREA --- */}
            <main className="max-w-6xl mx-auto px-6 pb-32">
                {activeTab === 'HOTELS' && <HotelsSection />}
                {activeTab === 'LIVING' && <LivingSection />}
                {activeTab === 'RESTAURANTS' && <RestaurantsSection />}
                {activeTab === 'WELLNESS' && <WellnessSection />}
            </main>
        </div>
    );
}

/* ---------------- TAB COMPONENTS ---------------- */

function HotelsSection() {
    return (
        <div className="space-y-24 animate-in fade-in duration-700">
            {/* 1. What We Do */}
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div className="space-y-6">
                    <h2 className="text-3xl italic font-light">What We Do</h2>
                    <div className="text-[13px] leading-7 text-gray-600 space-y-4">
                        <p>Campbell Gray Hotels offers bespoke hotel management services for both short and long-term management for branded, residential and stand-alone projects.</p>
                        <p>We are committed to being engaged in the development process from day one—creating the property's identity, influenced by our philosophies and concepts throughout the project.</p>
                        <p>We believe in creating things that are built to last and quite simply, we are the antidote to other cookie cutter hotel companies.</p>
                        <p>While there is no rigid template for a Campbell Gray Hotel, we take pride in selectively choosing projects which we believe can become the best in their market, blending an air of Britishness in design and service models, while integrating the hospitality ethos of each market we work in.</p>
                        <p>Importantly, we base ourselves on an excellent owner relationship where there is a meeting of minds, and shared passion and vision.</p>
                        <div className="pt-4">
                            <p className="font-bold text-gray-800 mb-2">Our involvement covers the following stages of an hotel’s creation:</p>
                            <ul className="list-disc pl-5 space-y-1 text-gray-500">
                                <li>Planning and Concept Creation</li>
                                <li>Development</li>
                                <li>Pre-opening</li>
                                <li>Operating</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div className="bg-gray-100 h-[500px]">
                    <img src="/whatwedo.jpg" alt="Interior" className="w-full h-full object-cover shadow-sm" />
                </div>
            </div>

            {/* 2. Development / Technical Services */}
            <div className="grid md:grid-cols-2 gap-16 items-start">
                <div className="bg-gray-100 h-[450px]">
                    <img src="/development.jpg" alt="Technical" className="w-full h-full object-cover shadow-sm" />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl italic font-light">Development / Technical Services</h2>
                    <div className="text-[13px] leading-7 text-gray-600">
                        <p>Our team has been brought together from some of the world's most established and innovative hotel and real estate backgrounds. Our collective experience in interior design and review all aspects of a project with the owner and appointed consultants including architects, interior designers, engineers and other specialists. To assist we provide, where required, the following:</p>
                        <ul className="mt-4 space-y-3 list-disc pl-4 italic text-gray-500">
                            <li>Project Vision, philosophy and master planning</li>
                            <li>Financial Forecasts and budgeting</li>
                            <li>Operational brief including service requirements, operating equipment and IT system requirements</li>
                            <li>Concept briefs and interior design input, lighting and landscape brief, detailing & art sourcing</li>
                            <li>Pre-opening plans and critical paths, including budgeting, staffing and training, business planning, public relations and marketing.</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* 3. Management 4-Cards Section */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-gray-100 p-10 space-y-4 bg-[#fafafa]">
                    <h3 className="font-bold text-[11px] uppercase tracking-[0.2em] border-b pb-3 text-[#333]">Management</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed italic">
                        Integrity is the foundation stone behind the management of the hotels in our care. We have, over many years, developed our policies and service standards to reflect the high levels we seek to achieve; all according to our industry’s best practice, staff training and guest service:
                    </p>
                </div>
                <div className="border border-gray-100 p-10 space-y-4 bg-[#fafafa]">
                    <h3 className="font-bold text-[11px] uppercase tracking-[0.2em] border-b pb-3 text-[#333]">CGH Policies & Procedures</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed italic">
                        Each of our hotels receives a complete set of our company s operating policies and procedures. These are for all departments and reviewed for each destination to ensure they meet legal and labour requirements.
                    </p>
                </div>
                <div className="border border-gray-100 p-10 space-y-4 bg-[#fafafa]">
                    <h3 className="font-bold text-[11px] uppercase tracking-[0.2em] border-b pb-3 text-[#333]">It's All About Service (IAAS)</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed italic">
                        All departments have their own complete training manual for all roles and responsibilities, both internal and guest service.
                    </p>
                </div>
                <div className="border border-gray-100 p-10 space-y-4 bg-[#fafafa]">
                    <h3 className="font-bold text-[11px] uppercase tracking-[0.2em] border-b pb-3 text-[#333]">How To Do Its (HTDIS)</h3>
                    <p className="text-[12px] text-gray-500 leading-relaxed italic">
                        Our guest focused training that delivers natural consistency.
                    </p>
                </div>
            </div>

            {/* 4. Developer Benefits */}
            <div className="pt-16 border-t border-gray-100">
                <div className="grid md:grid-cols-2 gap-16 items-start">
                    <div className="bg-gray-100 h-[580px]">
                        <img src="/benefits.jpg" alt="Developer Benefits" className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-8">
                        <h2 className="text-3xl italic font-light">Developer Benefits</h2>
                        <ul className="text-[11px] text-gray-500 space-y-4 uppercase tracking-tight">
                            {[
                                "Price premium relative to competitor from brand benefits, hotel services, product confidence, and long-term management agreements",
                                "Faster sales velocity",
                                "Lower sales / marketing costs",
                                "Enhanced hotel economics",
                                "Lower cost from sale of real estate",
                                "Higher OOD revenue (F&B, spa, etc.)",
                                "Bottom line uplift via HOA allocations",
                                "Integrated marketing support and sales advisory",
                                "Enhanced lead generation",
                                "Comprehensive benefits",
                                "Technical and pre-opening guidance",
                                "Management and HOA expertise",
                                "Integrated hotel systems & programs"
                            ].map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-3 border-b border-gray-50 pb-2">
                                    <span className="w-1 h-1 bg-[#004d4d] rounded-full mt-1.5 flex-shrink-0" />
                                    <span>{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* 5. Hotel & Residences Integration */}
            <div className="pt-16">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h2 className="text-3xl italic font-light">Hotel & Residences Integration</h2>
                        <div className="text-[13px] leading-8 text-gray-600 space-y-6 italic">
                            <p>Integration facilitates: an enhanced service extended to residents that includes in-residence dining & catering, private chefs, concierge service, private transportation, and more.</p>
                            <p>Residents possess the ability to charge resort expenses to a personal account, reinforcing the exclusivity and the convenience of creating seamless experiences throughout.</p>
                            <p>Hotel economics & scale are enhanced with operating expenses allocated to residential P&L thanks to shared staffing and direct operating expenses.</p>
                            <p>Residents generate ancillary revenues improving profitability.</p>
                        </div>
                    </div>
                    <div className="bg-gray-100 h-[400px]">
                        <img src="/integration.jpg" alt="Integration" className="w-full h-full object-cover shadow-sm" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function LivingSection() {
    const cards = [
        {
            title: "Superior Value Proposition",
            items: ["Benefits to Residence Owners", "Emotional appeal", "Trust & Confidence", "Privacy", "Exclusive invitation to join DISCOVERY loyalty programme", "Luxury", "Prestige", "24/7 serviced hotel services", "Integration with hotel facilities", "Design & Innovation", "Asset protection", "Brand resource differentiation", "Professionally managed by branded operator"]
        },
        {
            title: "Core Services",
            items: ["Residence concierge", "Doorman & valet", "Security", "Common areas", "Clubhouse / residence lounge staff", "Common area maintenance, utilities and housekeeping", "Replacement and capital reserves", "Administration", "Property insurance"]
        },
        {
            title: "A La Carte Services",
            items: ["Residence catering", "Personal chef", "Shopping services", "Personal assistant", "Childcare", "Dry cleaning & laundry", "Private transportation", "In-residence housekeeping", "In-residence maintenance"]
        }
    ];

    return (
        <div className="grid md:grid-cols-3 gap-8 animate-in slide-in-from-bottom-4 duration-700">
            {cards.map((card, i) => (
                <div key={i} className="border border-gray-200 p-10 flex flex-col bg-white">
                    <h3 className="text-xl italic font-light text-center border-b pb-6 mb-6 h-16 flex items-center justify-center">
                        {card.title}
                    </h3>
                    <ul className="space-y-4">
                        {card.items.map((item, j) => (
                            <li key={j} className="text-[11px] text-gray-500 flex items-start gap-2">
                                <span className="mt-1.5 w-1 h-1 bg-gray-300 rounded-full flex-shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

function RestaurantsSection() {
    const steps = [
        {
            title: "Define",
            desc: "From a road side cafe concept to a fine dining restaurant, Campbell Gray Restaurants understands what it takes to provide turn-key solutions for food and beverage outlets. Items that stimulate the senses, evoke emotions and deliver on the promise of a complete culinary experience."
        },
        {
            title: "Design",
            desc: "Our team of interior, engineering, culinary, experience experts and consultants will take your and create a narrative that appeals to the palette, creates a legacy for the owners, and encourages strong communication amongst the core members you're looking to attract, driving your reputation and enhancing your service levels."
        },
        {
            title: "Deliver",
            desc: "While we work to develop your concept, and progress is being made in the background we'll define your USPs and draft a narrative that will be shared with stakeholders, customers, the media and regulatory authorities."
        }
    ];

    return (
        <div className="grid md:grid-cols-3 gap-8 animate-in zoom-in-95 duration-700">
            {steps.map((step, i) => (
                <div key={i} className="border p-10 space-y-6 flex flex-col items-center text-center bg-white">
                    <h3 className="text-2xl italic font-light border-b border-black w-full pb-4">{step.title}</h3>
                    <p className="text-[12px] leading-relaxed text-gray-500 italic">
                        {step.desc}
                    </p>
                </div>
            ))}
        </div>
    );
}

function WellnessSection() {
    return (
        <div className="grid md:grid-cols-2 gap-16 items-center animate-in fade-in duration-1000">
            <div className="space-y-8">
                <h2 className="text-4xl italic font-light text-[#004d4d]">Health & Wellbeing</h2>
                <div className="text-[14px] leading-8 text-gray-600 italic space-y-6">
                    <p>At Campbell Gray Hotels we believe today's traveler is even more in tune with their well-being.</p>
                    <p>We created PUREGRAY as an attitude that is not defined by the four walls of a spa or gym. It is part of the hotel's DNA. PUREGRAY offers an holistic approach to services and provides leading treatments, mindfulness classes, exercise groups and personal one on one experiences.</p>
                    <p>PUREGRAY extends to in-room self-practice and exercise as well as outdoor and explore, running, cycling, hiking and swimming. We also understand that treating your body correctly feeds your mind and soul - Our approach to health also lives in our balanced menus and accommodating our guest's preferences.</p>
                </div>
            </div>
            <div className="h-[600px] shadow-2xl overflow-hidden">
                <img
                    src="/wellness.jpg"
                    alt="Spa and Wellness"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
}