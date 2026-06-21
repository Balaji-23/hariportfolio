import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { EducationLanguages } from "@/components/portfolio/EducationLanguages";
import { Metrics } from "@/components/portfolio/Metrics";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { Responsibilities } from "@/components/portfolio/Responsibilities";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harihara Sundar P — QARA Manager & Medical Device Quality Leader" },
      { name: "description", content: "Manager – QARA & Management Representative with 4+ years in ISO 13485, EU MDR, FDA 21 CFR Part 820, Risk Management, and medical device design assurance." },
      { property: "og:title", content: "Harihara Sundar P — QARA Manager" },
      { property: "og:description", content: "Building quality-driven medical devices through regulatory excellence." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "canonical", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
         <Responsibilities/>
        <Projects />
        <Metrics />
        <Certifications />
        <EducationLanguages />
        <Contact />
       
      </main>
      <Footer />
    </div>
  );
}
