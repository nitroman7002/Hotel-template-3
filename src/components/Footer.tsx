import Image from "next/image";
import Link from "next/link";
import {
    Menu,
    X,
    Linkedin,
    Instagram,
    Facebook,
    Twitter,
    Youtube,
} from 'lucide-react';

export default function FooterSection() {

    const socialLinks = [
        { icon: Linkedin, href: 'https://www.linkedin.com/company/campbellgray-hotels/' },
        { icon: Instagram, href: 'https://www.instagram.com/campbellgrayhotels/' },
        { icon: Facebook, href: 'https://www.facebook.com/CGHOTELS' },
        { icon: Twitter, href: 'https://x.com/i/flow/login?redirect_after_login=%2Fcg_hotels' },
        { icon: Youtube, href: 'https://www.youtube.com/channel/UCl9CXLrNG5RaubJaGcSYKBw' },
    ];
    return (
        <footer className="bg-black text-[#9ca3af]">
            {/* ================= CTA ================= */}
            <section className="relative h-[460px] w-full">
                <Image
                    src={"next.svg"}
                    alt="Explore Our Iconic Creations"
                    fill
                    priority
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/90" />

                <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
                    <h2 className="font-serif text-[42px] font-light tracking-wide text-white">
                        Explore Our Iconic Creations
                    </h2>

                    <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-gray-300">
                        Our goal is to achieve the very highest standards; we believe{" "}
                        <span className="italic">Everything Matters.</span>
                    </p>

                    <button className="mt-10 rounded-full bg-white px-12 py-2 text-[11px] font-semibold tracking-[0.25em] text-black hover:bg-gray-200 transition">
                        EXPLORE
                    </button>
                </div>
            </section>

            {/* ================= FOOTER ================= */}
            <section className="mx-auto max-w-7xl px-6 py-24">
                <div className="grid grid-cols-1 gap-16 md:grid-cols-4">
                    {/* LOGO + DESC */}
                    <div>
                        <Link href="/" className="inline-block">
                            <Image
                                src="/"
                                alt="Campbell Gray"
                                width={140}
                                height={40}
                                className="mb-6 opacity-90 hover:opacity-100 transition"
                            />
                        </Link>

                        <p className="text-[13px] leading-loose text-gray-400">
                            Campbell Gray Hotels is a British company specialised in creating,
                            developing and operating hotels, resorts, residences,
                            restaurants, bars, clubs and spas.
                        </p>
                    </div>

                    {/* London */}
                    <div>
                        <p className="mb-6 text-sm italic text-white">London</p>
                        <ul className="space-y-3 text-[13px] text-gray-400">
                            <li>Campbell Gray Hotels and Resorts</li>
                            <li>45 Pont Street</li>
                            <li>Knightsbridge London</li>
                        </ul>
                    </div>

                    {/* Dubai */}
                    <div>
                        <p className="mb-6 text-sm italic text-white">Dubai</p>
                        <ul className="space-y-3 text-[13px] text-gray-400">
                            <li>Campbell Gray Hotel and Resorts</li>
                            <li>Dubai Hills Business Park</li>
                            <li>Building 1, Office 406</li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <p className="mb-6 text-sm italic text-white">Connect with Us</p>
                        <div className="hidden lg:flex items-center space-x-5">
                            {socialLinks.map(({ icon: Icon, href }, idx) => (
                                <a
                                    key={idx}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-600 hover:text-amber-700 transition-colors"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>

                        <p className="mb-4 text-sm italic text-white">
                            Download Our App
                        </p>
                        <div className="flex gap-4 text-lg text-gray-400">
                            <span>AppStore</span>
                            <span>PlayStore</span>
                        </div>
                    </div>
                </div>

                <div className="my-16 h-px w-full bg-gray-800" />

                <div className="flex flex-col items-center justify-between gap-4 text-[11px] text-gray-500 md:flex-row">
                    <p>Campbell Gray Hotels & Resorts</p>
                    <p>Copyright © 2025 Campbell. All rights reserved.</p>
                </div>
            </section>
        </footer>
    );
}
