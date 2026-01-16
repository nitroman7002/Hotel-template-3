import Header from "@/components/Header";
import FooterSection from "@/components/Footer";
import HeroHeaderSection from "@/components/HeroHeaderSection";
import DevelopWithUs from "@/components/DevelopWithUs";

export default function Brands() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />

            <main>
                <HeroHeaderSection
                    title="Develop with us"
                    bgImage="/Brands.jpg"
                />
            </main>

            <DevelopWithUs />

            <FooterSection />
        </div>
    );
}
