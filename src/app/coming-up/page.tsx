import Header from "@/components/Header";
import FooterSection from "@/components/Footer";
import HeroHeaderSection from "@/components/HeroHeaderSection";
import ComingUpMain from "@/components/ComingUpMain";

export default function Brands() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />

            <main>
                <HeroHeaderSection
                    title="Coming Up"
                    bgImage="/Brands.jpg"
                />
            </main>
            <ComingUpMain />

            <FooterSection />
        </div>
    );
}
