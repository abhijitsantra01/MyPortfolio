import { Suspense } from "react";
import { CompanySystems } from "@/components/CompanySystems";
import { CredentialsTimeline } from "@/components/CredentialsTimeline";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ProjectGrid } from "@/components/ProjectGrid";
import { SkillsBento } from "@/components/SkillsBento";
import { PROJECTS } from "@/data/projects.config";
import { getEnrichedProjects } from "@/lib/github";

async function EnrichedProjectsSection() {
  const projects = await getEnrichedProjects();
  return <ProjectGrid projects={projects} />;
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Suspense fallback={<ProjectGrid projects={PROJECTS} />}>
          <EnrichedProjectsSection />
        </Suspense>
        <CompanySystems />
        <SkillsBento />
        <CredentialsTimeline />
      </main>
      <Footer />
    </div>
  );
}
