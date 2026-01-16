import Image from 'next/image';

const OurMarquesSection = () => {
    return (
        <section className="flex flex-col lg:flex-row min-h-[520px]">

            {/* LEFT IMAGE */}
            <div className="relative hidden lg:block lg:w-1/3">
                <Image src="/pool.jpg" alt="Wellness" fill className="object-cover" />
            </div>

            {/* CENTER */}
            <div className="w-full lg:w-1/3 bg-teal-900 flex items-center justify-center px-6 py-20">
                <div className="text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-serif mb-10">
                        Our Marques
                    </h2>

                    <ul className="space-y-6 text-xs md:text-sm tracking-widest">
                        <li>CAMPBELL GRAY HOTELS & RESORTS</li>
                        <li>CAMPBELL GRAY LIVING</li>
                        <li>CAMPBELL GRAY RESTAURANTS</li>
                        <li>PUREGRAY WELLNESS</li>
                    </ul>
                </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative hidden lg:block lg:w-1/3">
                <Image src="/chef.jpg" alt="Restaurants" fill className="object-cover" />
            </div>

        </section>
    );
};

export default OurMarquesSection;
