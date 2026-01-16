import Header from "@/components/Header";
import FooterSection from "@/components/Footer";
import HeroHeaderSection from "@/components/HeroHeaderSection";
import BrandsSection from "@/components/BrandsSection";

export default function Brands() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />

            <main>
                <HeroHeaderSection
                    title="Brands"
                    bgImage="/Brands.jpg"
                />
                <BrandsSection />
            </main>

            <FooterSection />
        </div>
    );
}
