"use client";

import { useRef } from "react";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { ToolSection } from "@/components/tool-section";
import { FeatureGrid } from "@/components/feature-grid";
import { Footer } from "@/components/footer";

export default function HomePage() {
  const toolRef = useRef<HTMLElement | null>(null);

  const scrollToTool = () => {
    toolRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="min-h-screen bg-bg">
      <Nav onCtaClick={scrollToTool} />
      <Hero onCtaClick={scrollToTool} />
      <HowItWorks />
      <ToolSection ref={toolRef} />
      <FeatureGrid />
      <Footer />
    </main>
  );
}
