import { CaseStudy } from "@/components/case-study";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About, Contact, DayJob, ExperienceToolkit, Footer, NowStrip, Projects } from "@/components/sections";
import { caseStudies } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:text-coral-ink"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <NowStrip />
        <CaseStudy data={caseStudies[0]} first />
        <CaseStudy data={caseStudies[1]} />
        <DayJob />
        <Projects />
        <ExperienceToolkit />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
