import Image from 'next/image';

const IntroSection = () => {
    return (
        <section className="mx-auto max-w-7xl px-6 py-20">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">

                {/* TEXT */}
                <div className="flex flex-col justify-center text-center lg:text-left">
                    <h2 className="text-3xl md:text-4xl font-serif text-teal-700 mb-6">
                        At <span className="italic">Campbell Gray</span>
                    </h2>

                    <p className="text-base md:text-lg text-gray-800 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                        Individuality And Originality Are Hallmarks That Distinguish Our
                        Properties, Our Service And Our People
                    </p>

                    <div className="mx-auto lg:mx-0 h-px w-24 bg-gray-300 mb-8" />

                    <button className="mx-auto lg:mx-0 w-fit border border-gray-800 px-8 py-3 text-xs tracking-widest hover:bg-gray-900 hover:text-white transition">
                        ABOUT US
                    </button>
                </div>

                {/* IMAGE */}
                <div className="flex justify-center">
                    <div className="relative w-full max-w-sm aspect-[4/5]">
                        <Image
                            src="/abuja3.jpg"
                            alt="Campbell Gray Interior"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

            </div>
        </section>
    );
};

export default IntroSection;
