// components/AboutCreativeSection.tsx
import Image from 'next/image';

const AboutCreativeSection = () => {
    return (
        <section className="bg-white py-24">
            <div className="max-w-6xl mx-auto px-4">
                {/* TITLE */}
                <div className="max-w-3xl mx-auto text-center mb-20">
                    <h2 className="text-3xl md:text-4xl font-serif text-gray-900 leading-tight">
                        The company’s <em className="italic">creative force</em>
                        <br />
                        and acclaimed 5-star luxury
                    </h2>
                    <p className="mt-6 text-sm text-gray-500 leading-relaxed">
                        Service continued with the creation and opening of La
                        Granja in Menorca, The Machrie Hotel and Golf Links, only
                        in Scotland, Campbell Gray Hotels also renovated and
                        reopened the Valetta ‘Grand Dame’, the Phoenicia Hotel
                        in Malta and the Alex on Lake Zurich in Switzerland.
                    </p>
                </div>

                {/* CONTENT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    {/* IMAGE */}
                    <div className="w-full">
                        <Image
                            src="/Creative.jpg" // image-ээ энд солиорой
                            alt="Luxury detail"
                            width={700}
                            height={900}
                            className="w-full h-auto object-cover"
                        />
                    </div>

                    {/* TEXT */}
                    <div className="space-y-6 text-sm text-gray-600 leading-relaxed">
                        <p>
                            Our legacy includes award-winning designs as well as
                            industry-recognised luxury service with a legacy of
                            properties being admitted into Leading Hotels of
                            the World from inception, and our heritage includes
                            the iconic One Aldwych Hotel in London.
                        </p>

                        <p>
                            Turning the passion into a successful hospitality
                            vision required structure and commitment. And this
                            is how Campbell Gray Hotels came to be a management
                            company creating and operating distinctive luxury
                            individual hotels and residences around the world.
                        </p>

                        <p>
                            Our executive team gathers expertise with
                            exceptional experience in the hospitality
                            industry worldwide. In addition to being able to
                            utilise essential resources from our affiliate
                            companies, they share the intellectual passion and
                            the individual vision to attain success.
                        </p>

                        <p>
                            When the world was brought to a standstill, we took
                            our time to reinvent ourselves, redefine our
                            purpose, rethink our philosophy and set out
                            strategies to reset the group’s values, focusing
                            our brand and developing our business to meet the
                            new hospitality era.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutCreativeSection;
