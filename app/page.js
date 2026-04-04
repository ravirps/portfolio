"use client";

import dynamic from "next/dynamic";
import Skills from "./components/homepage/skills";

// Client-only: Lottie (experience) — Skills is statically imported (marquee in client sub-module)
const HeroSection = dynamic(() => import("./components/homepage/hero-section"), {
  loading: () => <HomepageSectionSkeleton />,
});
const AboutSection = dynamic(() => import("./components/homepage/about"), {
  loading: () => <HomepageSectionSkeleton />,
});
const Education = dynamic(() => import("./components/homepage/education"), {
  loading: () => <HomepageSectionSkeleton />,
});
const Experience = dynamic(() => import("./components/homepage/experience"), {
  ssr: false,
  loading: () => <HomepageSectionSkeleton />,
});
const Projects = dynamic(() => import("./components/homepage/projects"), {
  loading: () => <HomepageSectionSkeleton />,
});
const ContactSection = dynamic(() => import("./components/homepage/contact"), {
  loading: () => <HomepageSectionSkeleton />,
});

function HomepageSectionSkeleton() {
  return (
    <div className="animate-pulse space-y-4 py-12" aria-hidden>
      <div className="mx-auto h-8 max-w-md rounded-md bg-muted" />
      <div className="mx-auto h-40 max-w-3xl rounded-lg bg-muted/60" />
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <HeroSection />
      <Education />
      <AboutSection />
      <Experience />
      <Skills />
      <Projects />
      <ContactSection />
    </div>
  );
}
