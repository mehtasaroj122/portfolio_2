import {
  AboutSection,
  AdditionalProjectsSection,
  CapabilitiesSection,
  ContactCTASection,
  CurrentLearningSection,
  EducationSection,
  FeaturedProjectSection,
  IntroSection,
  JourneySection,
  SkillsSection,
  TechnicalNote,
} from "@/components/sections/home-sections";
import { HeroSection } from "@/components/sections/hero-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <IntroSection />
      <FeaturedProjectSection />
      <AdditionalProjectsSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      <EducationSection />
      <CapabilitiesSection />
      <CurrentLearningSection />
      <ContactCTASection />
      <TechnicalNote />
    </>
  );
}
