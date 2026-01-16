import Header from "@/components/Header";
import FooterSection from "@/components/Footer";
import HeroHeaderSection from "@/components/HeroHeaderSection";
import ContactMain from "@/components/ContactMain";

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-white">
            <Header />

            <main>
                <HeroHeaderSection
                    title="Contact"
                    bgImage="/Brands.jpg"
                />
                <ContactMain />

            </main>

            <FooterSection />
        </div>
    );
}
