import Image from "next/image";

type HeroHeaderSectionProps = {
    title: string;
    bgImage: string;
};

const HeroHeaderSection = ({ title, bgImage }: HeroHeaderSectionProps) => {
    return (
        <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden">
            {/* BG IMAGE */}
            <Image
                src={bgImage}
                alt={title}
                fill
                priority
                className="object-cover"
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-teal-900/70" />

            {/* CONTENT */}
            <div className="relative z-10 flex h-full items-center justify-center">
                <h1 className="font-serif text-4xl md:text-6xl text-white">
                    {title}
                </h1>
            </div>
        </section>
    );
};

export default HeroHeaderSection;
