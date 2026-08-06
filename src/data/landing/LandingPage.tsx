import React, { useRef, useEffect, useState } from "react";
import HeroBanner from "./HeroBanner.jsx";
import AboutUsUSP from "./AboutUsUSP.jsx";
import LandingServiceGrid from "./LandingServiceGrid.tsx";
import HowItWorks from "./HowItWorks.jsx";
import Reviews from "./Reviews.jsx";
import FAQ from "./FAQ.jsx";
import Navbar from "../../components/Navbar.tsx";

function useScrollFadeIn(
  threshold = 0.15
): [React.RefObject<HTMLElement>, boolean] {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, visible];
}

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

function Section({ children, className = "", ...props }: SectionProps) {
  const [ref, visible] = useScrollFadeIn();
  return (
    <section
      ref={ref}
      className={`opacity-0 transition-opacity duration-1000 ${
        visible ? "opacity-100 animate-fadeIn" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}

export default function LandingPage() {
  return (
    <>
      <div className="min-h-screen">
        <HeroBanner />
        <LandingServiceGrid />
        <AboutUsUSP />
        <HowItWorks />
        <Reviews />
        <FAQ />
      </div>
    </>
  );
}