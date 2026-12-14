import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { About } from "@/components/About";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";
import { Volunteering } from "@/components/Volunteering";
import { Beyond, Signoff } from "@/components/BeyondAndSignoff";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <About />
      <ExperienceTimeline />
      <ProjectsSection />
      <Skills />
      <Education />
      <Volunteering />
      <Beyond />
      <Signoff />
    </>
  );
}
