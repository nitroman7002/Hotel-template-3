  // app/page.tsx
  import Header from '@/components/Header';
  import Hero from '@/components/Hero';
  import IntroSection from '@/components/IntroSection';
  import AboutSection from '@/components/AboutSection';
  import OurMarquesSection from '@/components/OurMarqueSection';
  import BrandsGridSection from '@/components/BrandsGridSection';
  import ComingUpSection from '@/components/ComingUpSection';
  import ContactSection from '@/components/ContactSection';
  import Footer from '@/components/Footer';

  export default function Home() {
    return (
      <div className="min-h-screen bg-white font-sans">
        <Header />
        <main>
          <Hero />
          <IntroSection />
          <AboutSection />
          <OurMarquesSection />
          <BrandsGridSection />
          <ComingUpSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    );
  }