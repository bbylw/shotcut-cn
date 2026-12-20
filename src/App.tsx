import { useCallback, useEffect, useRef, useState } from "react";
import { DownloadSection } from "./components/Download";
import { Faq } from "./components/Faq";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";
import { Formats } from "./components/Formats";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Workbench } from "./components/Workbench";
import type { StepId } from "./data/site";
import { useReveal } from "./lib/hooks";

type ClipId = StepId | "download";

function scrollToId(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function App() {
  const [step, setStep] = useState<StepId>("edit");
  const [activeClip, setActiveClip] = useState<ClipId | null>(null);
  const stepRef = useRef<StepId>(step);

  useReveal();

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  // Keep the hero timeline playhead in step with the section in view.
  useEffect(() => {
    const hero = document.getElementById("top");
    const workbench = document.getElementById("workbench");
    const download = document.getElementById("download");
    if (!hero || !workbench || !download || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.id === "top") {
            setActiveClip(null);
          } else {
            setActiveClip(entry.target.id === "download" ? "download" : stepRef.current);
          }
        });
      },
      { rootMargin: "-38% 0px -48% 0px", threshold: 0 },
    );

    observer.observe(hero);
    observer.observe(workbench);
    observer.observe(download);
    return () => observer.disconnect();
  }, []);

  const handleStepChange = useCallback((next: StepId) => {
    setStep(next);
    setActiveClip(next);
    stepRef.current = next;
  }, []);

  const handleClipSelect = useCallback((id: ClipId) => {
    setActiveClip(id);
    if (id === "download") {
      scrollToId("download");
      return;
    }
    setStep(id);
    stepRef.current = id;
    window.requestAnimationFrame(() => scrollToId("workbench"));
  }, []);

  return (
    <div className="site">
      <Nav />
      <main id="main">
        <Hero activeClip={activeClip} onClipSelect={handleClipSelect} />
        <Features />
        <Workbench step={step} onStepChange={handleStepChange} />
        <Formats />
        <DownloadSection />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
