// components/ContactSection.tsx
import Image from "next/image";

export default function ContactMain() {
    return (
        <section className="bg-white py-24">
            {/* NARROW CONTAINER */}
            <div className="mx-auto max-w-[1180px] px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">

                    {/* LEFT */}
                    <div>
                        <h2 className="font-serif text-[42px] mb-10 text-black">
                            Get in Touch
                        </h2>

                        {/* IMAGE – НАМХАН */}
                        <div className="relative w-full h-[420px] overflow-hidden">
                            <Image
                                src="/contact.jpg"
                                alt="Get in Touch"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>

                    {/* RIGHT – FORM (ИЛҮҮ ӨНДӨР) */}
                    <div className="bg-white shadow-[0_25px_80px_rgba(0,0,0,0.08)] p-16 min-h-[560px]">
                        <form className="space-y-10">

                            <input
                                placeholder="Your Name"
                                className="w-full border-b border-gray-300 pb-3 text-sm outline-none"
                            />

                            <input
                                placeholder="Your Email"
                                className="w-full border-b border-gray-300 pb-3 text-sm outline-none"
                            />

                            <input
                                placeholder="Subject"
                                className="w-full border-b border-gray-300 pb-3 text-sm outline-none"
                            />

                            <textarea
                                placeholder="Message"
                                rows={4}
                                className="w-full resize-none border-b border-gray-300 pb-3 text-sm outline-none"
                            />

                            <button
                                type="submit"
                                className="mt-12 w-full rounded-full bg-[#2f3945] py-4 text-[11px] tracking-[0.35em] font-semibold text-white"
                            >
                                GO
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
