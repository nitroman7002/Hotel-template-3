// components/AboutPhilosophySection.tsx
const AboutPhilosophySection = () => {
    return (
        <section className="relative w-full bg-[#0E5A61] py-32 overflow-hidden">
            {/* subtle background texture / image (optional) */}
            <div
                className="absolute inset-0 opacity-10 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/images/philosophy-bg.jpg')",
                }}
            />

            {/* content */}
            <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
                <p className="text-white text-xl md:text-2xl leading-relaxed font-light tracking-wide">
                    Our journey continues, and with it our philosophy to create
                    iconic places to stay, dine, play and relax, developed into
                    Campbell Gray Hotels, a group with four pillars: Hotels and
                    Resorts, Branded Residences, Restaurants and Bars, and
                    Puregray Wellbeing.
                </p>
            </div>
        </section>
    );
};

export default AboutPhilosophySection;
