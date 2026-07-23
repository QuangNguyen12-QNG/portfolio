import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { ScrollProgress } from '@/components/layout/scroll-progress';
import { AnimatedBackground } from '@/components/effects/animated-background';
import { CursorGlow } from '@/components/effects/cursor-glow';
import { HeroSection } from '@/features/hero/hero-section';
import { AboutSection } from '@/features/about/about-section';
import { ServicesSection } from '@/features/services/services-section';
import { SkillsSection } from '@/features/skills/skills-section';
import { ProjectsSection } from '@/features/projects/projects-section';
import { EducationSection } from '@/features/education/education-section';
import { ContactSection } from '@/features/contact/contact-section';

/** Single-page portfolio: all sections composed in scroll order. */
export default function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
