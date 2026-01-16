// components/AboutHero.tsx
'use client';

const AboutHeroSection = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* BACKGROUND VIDEO / IMAGE */}
            <video
                className="absolute inset-0 h-full w-full object-cover"
                src="Video.mp4" // эсвэл image тавьж болно
                autoPlay
                muted
                loop
                playsInline
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-black/50" />

            {/* CONTENT */}
            <div className="relative z-10 flex h-full items-center justify-center text-center px-4">
                <div className="max-w-3xl">
                    <h1 className="text-white text-4xl md:text-6xl font-serif mb-6">
                        About Us
                    </h1>
                    <p className="text-white/80 text-sm md:text-base leading-relaxed">
                        It all started in 1996, when Gordon Campbell Gray created One Aldwych
                        in London, one of the first contemporary boutique hotels in the capital.
                        <br /><br />
                        Today, Campbell Gray Hotels continue to create award-winning destinations,
                        blending modern design with refined British hospitality.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutHeroSection;
