import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AiChat from "@/components/layout/AiChat";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import WorkSection from "@/components/sections/WorkSection";
import StackSection from "@/components/sections/StackSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-surface text-ink selection:bg-accent selection:text-white overflow-x-clip">
      {/* Subtle warm paper grain */}
      <div className="noise-bg" />

      <Header />
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <StackSection />
      <ContactSection />
      <Footer />
      <AiChat />
    </main>
  );
}
