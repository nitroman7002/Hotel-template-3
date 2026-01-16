import Image from "next/image";

export default function JourneyGallerySection() {
    return (
        <section className="bg-[#0f5f6a] py-28">
            {/* Title */}
            <h2 className="text-center text-4xl font-light text-white mb-20">
                The Journey So Far
            </h2>

            {/* Images */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
                <div className="relative h-[420px]">
                    <Image
                        src="/Journey1.jpg"
                        alt="Journey image 1"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="relative h-[420px]">
                    <Image
                        src="/Journey2.jpg"
                        alt="Journey image 2"
                        fill
                        className="object-cover"
                    />
                </div>

                <div className="relative h-[420px]">
                    <Image
                        src="/Journey3.jpg"
                        alt="Journey image 3"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>

            {/* Button */}
            <div className="flex justify-center mt-20">
                <button className="px-8 py-3 rounded-full bg-[#2c3e4a] text-white text-xs tracking-widest hover:bg-[#24333d] transition">
                    FOR MORE, VIEW OUR BRAND BOOK
                </button>
            </div>
        </section>
    );
}
