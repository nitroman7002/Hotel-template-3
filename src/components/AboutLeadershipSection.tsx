import Image from "next/image";
import { Facebook, Linkedin, Twitter } from "lucide-react";

export default function CreativeLeadSection() {
    return (
        <section className="w-full bg-white py-24">
            <div className="max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="font-serif text-4xl md:text-5xl mb-6">
                        Our Creative <em className="italic">Lead</em>
                    </h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        To be the best, you must have the best and the experience at Campbell
                        Gray is all about how service and attention to detail matter above
                        all. We work without compromise, whether it’s on quality, materials,
                        technology or people, and that starts with our leadership.
                    </p>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
                    {/* Image */}
                    <div className="flex justify-center">
                        <div className="relative w-[340px] h-[460px]">
                            <Image
                                src="/Leader.jpg"
                                alt="Saad Audeh"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* Text */}
                    <div>
                        <h3 className="font-serif text-3xl mb-1">Saad Audeh</h3>
                        <p className="uppercase text-xs tracking-widest text-gray-500 mb-6">
                            Chairman
                        </p>

                        <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
                            <p>
                                Saad Audeh, founder of SIA Holding, acquired Campbell Gray Hotels
                                in 2015 to expand and diversify the family business by investing
                                in the luxury hospitality sector.
                            </p>

                            <p>
                                Having formed his first business venture in 1990, his strong
                                business background and the variety of companies within the
                                group allowed for truly synergies and solid support for its
                                expansion strategy, which currently covers 11 countries across
                                Europe, the Middle East and Africa.
                            </p>

                            <p>
                                Since its acquisition, Campbell Gray Hotels has developed and
                                operated various luxury hotels in Europe and the Middle East,
                                with a current focus on upcoming markets such as Saudi Arabia,
                                Egypt and Africa, amongst others.
                            </p>

                            <p>
                                Under his tenure, Campbell Gray Hotels continues to expand with
                                a credentialled professional team of established hoteliers,
                                taking on new business opportunities and developing luxury
                                hotels and branded residential projects in exciting
                                destinations.
                            </p>
                        </div>

                        {/* Social */}
                        <div className="flex gap-4 mt-8">
                            <a
                                href="#"
                                className="w-8 h-8 border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition"
                            >
                                <Facebook size={14} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition"
                            >
                                <Linkedin size={14} />
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 border border-gray-300 flex items-center justify-center hover:bg-black hover:text-white transition"
                            >
                                <Twitter size={14} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
