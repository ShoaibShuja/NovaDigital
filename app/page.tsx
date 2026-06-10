import {
  CtaSection,
  Footer,
  Header,
  HeroSection,
  ProcessSection,
  ProjectsSection,
  SectionTransition,
  ServicesSection,
  TestimonialsSection,
  TrustSection,
} from "@/components/home-sections";
import { ScrollNavigator } from "@/components/interactive/scroll-navigator";
import "./home.css";

export default function Home() {
  return (
    <main id="page-content">
      <div className="noise" aria-hidden="true" />
      <ScrollNavigator />
      <Header />
      <HeroSection />
      <TrustSection />
      <SectionTransition from="About" to="Capabilities" target="services" index={1} />
      <ServicesSection />
      <SectionTransition from="Capabilities" to="Selected work" target="work" index={2} />
      <ProjectsSection />
      <SectionTransition from="Selected work" to="Process" target="process" index={3} />
      <ProcessSection />
      <SectionTransition from="Process" to="Client perspective" target="insights" index={4} />
      <TestimonialsSection />
      <SectionTransition from="Client perspective" to="Start a project" target="contact" index={5} />
      <CtaSection />
      <Footer />
    </main>
  );
}
