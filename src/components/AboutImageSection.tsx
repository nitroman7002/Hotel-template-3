// components/AboutImageSection.tsx
import Image from 'next/image';

const AboutImageSection = () => {
    return (
        <section className="relative -mt-40 z-20">
            <div className="max-w-6xl mx-auto px-4">
                <div className="overflow-hidden shadow-2xl bg-white">
                    <Image
                        src="/AboutZurag.avif"
                        alt="Campbell Gray Interior"
                        width={1400}
                        height={900}
                        className="w-full h-auto object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
};

export default AboutImageSection;
