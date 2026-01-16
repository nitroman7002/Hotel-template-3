import Image from 'next/image';

const AboutSection = () => {
    return (
        <section className="mx-auto max-w-7xl px-6 py-24">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 items-center">

                {/* IMAGE */}
                <div className="flex justify-center">
                    <div className="relative w-full max-w-sm aspect-[3/4]">
                        <Image
                            src="/Living.jpg"
                            alt="About Campbell Gray"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* TEXT */}
                <div className="text-center lg:text-left">
                    <h2 className="text-3xl md:text-4xl font-serif text-teal-700 mb-8">
                        About <span className="italic">Campbell Gray</span>
                    </h2>

                    <div className="space-y-5 text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 text-sm md:text-base">
                        <p>
                            A British hospitality company specialised in creating, developing and operating
                            unique hotels, branded residences and restaurants.
                        </p>
                        <p>
                            Our four verticals illustrate our British design, love of art and local culture.
                        </p>
                        <p>
                            Individuality and originality are hallmarks that distinguish our people.
                        </p>
                        <p className="font-medium text-gray-800">
                            Everything Matters.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;
