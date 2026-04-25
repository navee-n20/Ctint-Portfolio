import HeroSection from "@/components/home/HeroSection";
import StatsBar from "@/components/home/StatsBar";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesPreview from "@/components/home/ServicesPreview";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import WhyCTIPreview from "@/components/home/WhyCTIPreview";
import ClientsCarousel from "@/components/home/ClientsCarousel";
import ContactCTA from "@/components/home/ContactCTA";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsBar />
      <AboutPreview />
      <ServicesPreview />
      <ProjectsPreview />
      <ClientsCarousel />
      <WhyCTIPreview />
      <ContactCTA />
    </main>
  );
}
