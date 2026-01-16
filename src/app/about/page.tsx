import AboutHeroSection from "@/components/AboutHeroSection";
import AboutImageSection from "@/components/AboutImageSection";
import AboutCreativeSection from "@/components/AboutCreativeSection";
import AboutPhilosophySection from "@/components/AboutPhilosophySection.tsx";
import AboutTimelineSection from "@/components/AboutTimelineSection";
import JourneyGallerySection from "@/components/JourneyGallerySection";
import AboutLeadershipSection from "@/components/AboutLeadershipSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Header />
            <main>
                <AboutHeroSection />
                <AboutImageSection />
                <AboutCreativeSection />
                <AboutPhilosophySection />
                <AboutTimelineSection />
                <JourneyGallerySection />
                <AboutLeadershipSection />
            </main>
            <Footer />
        </div>
    );
}


