'use client'

import { useState } from 'react'
import Image from 'next/image'

const brands = [
    {
        key: 'hotels',
        label: 'CAMPBELL GRAY\nHOTELS & RESORTS',
        title: 'Campbell Gray Hotels & Resorts',
        description:
            'Campbell GRAY Hotels is an international hotel management company focused on creating and operating highly individual hotels in Europe, the Middle East and Africa. There is a very clear philosophy in the company and that is to, always operate to the highest levels of integrity, to achieve commercial success and to take great care of its people. Campbell Gray Hotels is extremely particular about design and the team is involved in every aspect of the creation, philosophy and concept of each hotel. When it comes to our service levels in-house, our modern Butler service extols the discretion and detail-focused expression of the traditional ‘valet’',
        image: '/Brands1.avif',
        button: 'Discover our latest hotel projects here',
    },
    {
        key: 'living',
        label: 'CAMPBELL GRAY\nLIVING',
        title: 'Campbell Gray Living',
        description:
            'Campbell Gray Hotels provides development partners with a tremendous opportunity to create value through branded residences. Private residences offer the capacity to generate significant brand premiums by offering residents the ability to enjoy hotel standard services in the comfort of their own home Marketing support and sales advisory as well as comprehensive, residential owner benefits further extends the competitive advantage enjoyed by our residential development partners. Our award-winning Campbell Gray Living Private Residence in Amman, Jordan is the cornerstone of this concept.',
        image: '/Brands2.jpg',
        button: 'Discover our latest hotel projects here',
    },
    {
        key: 'restaurants',
        label: 'CAMPBELL GRAY\nRESTAURANTS',
        title: 'Campbell Gray Restaurants',
        description:
            'We are mad about food and believe restaurants and bars are integral to the success of our hotels, and it’s this expertise that we use to develop dining concepts for our partners. We create concepts to stimulate the senses; to savour, enjoy and celebrate. We are guided by the bustling city lifestyle and the vitality of the seashores and spaces that evoke emotions or feelings of conviviality. Seasonality, freshness and local flavours are fundamental inspirations to our menus’ composition, which are curated by technical culinary experts. We create concepts that complete our hotels modus vivendi and take the hotel restaurant service experience to the high street. At Campbell Gray Restaurants, our team made up of F&B specialists, chefs, mixologists, and creatives create authentic, forward-thinking, and culturally bound food and beverage signature destinations, from conception through to opening. Everything matters!',
        image: '/Brands3.jpg',
        button: 'Discover our latest hotel projects here',
    },
    {
        key: 'spa',
        label: 'PUREGRAY\nSPAS & WELLNESS',
        title: 'Puregray Wellness',
        description:
            'At Campbell Gray Hotels we believe today’s traveller is even more than ever, in-tune with their wellbeing. We created PUREGRAY as an antidote that is not defined by the four walls of a spa or gym. It is part of the hotel’s DNA. PUREGRAY offers a holistic approach to services and provides body treatments, meditation classes, nutritional guidance, exercise groups and personal one on one experiences. PUREGRAY is built around 5 pillars: Mindset, Nutrition, Activity, Rejuvenation and Sustainability, that percolates in every aspect of an hotel experience from the spa and gym, all the way to the bathroom amenities in our rooms and our food and beverage offering.',
        image: '/Brands4.webp',
        button: 'Discover our latest hotel projects here',
    },
]

export default function BrandsSection() {
    const [active, setActive] = useState(brands[0])

    return (
        <section className="max-w-7xl mx-auto px-6 py-24">
            {/* Heading */}
            <h2 className="text-center font-serif text-3xl md:text-4xl mb-16">
                Sophisticated, intuitive, our service is
                <br />
                designed to make you feel unique
            </h2>

            {/* Tabs */}
            <div className="flex justify-center gap-10 border-b mb-16 text-xs tracking-widest">
                {brands.map((brand) => (
                    <button
                        key={brand.key}
                        onClick={() => setActive(brand)}
                        className={`pb-4 whitespace-pre-line text-center transition-all duration-300
              ${active.key === brand.key
                                ? 'border-b-2 border-black text-black'
                                : 'text-gray-400 hover:text-black'
                            }`}
                    >
                        {brand.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="grid md:grid-cols-2 gap-16 items-center">
                {/* Image */}
                <div className="relative w-full h-[420px] overflow-hidden rounded-sm">
                    <Image
                        key={active.image}
                        src={active.image}
                        alt={active.title}
                        fill
                        className="object-cover transition-opacity duration-500"
                    />
                </div>

                {/* Text */}
                <div className="animate-fade">
                    <h3 className="font-serif text-3xl mb-6">
                        {active.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-8">
                        {active.description}
                    </p>

                    <button className="bg-teal-800 text-white px-6 py-3 rounded-full text-sm hover:bg-teal-900 transition">
                        {active.button}
                    </button>
                </div>
            </div>
        </section>
    )
}
