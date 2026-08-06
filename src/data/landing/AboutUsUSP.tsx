import React, { useEffect, useRef, useState } from "react";

// Simple useInView hook
function useInView<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit
): [React.RefObject<T>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, options);

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return [ref, inView];
}

interface Feature {
  icon: React.ReactNode;
  bg: string;
  title: string;
  desc: string;
}

const features: Feature[] = [
  {
    icon: (
      <svg
        width="28"
        height="28"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="4" width="18" height="18" rx="4" />
        <path d="M12 8v4l2 2" />
      </svg>
    ),
    bg: "#1877ff",
    title: "Quality Guaranteed",
    desc: "All work backed by our comprehensive 90-day warranty and satisfaction guarantee",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <circle cx="12" cy="8" r="1" />
      </svg>
    ),
    bg: "#a259ff",
    title: "Certified Experts",
    desc: "ASE-certified technicians with an average of 12+ years of experience",
  },
  {
    icon: (
      <svg
        width="28"
        height="28"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    bg: "#22c55e",
    title: "Unmatched Convenience",
    desc: "Mobile service that saves you time - we work around your schedule",
  },
];

interface Stat {
  value: number;
  display: string;
  label: string;
  color: string;
}

const stats: Stat[] = [
  { value: 10000, display: "10K+", label: "Happy Customers", color: "#1877ff" },
  { value: 50, display: "50+", label: "Expert Technicians", color: "#a259ff" },
  { value: 98, display: "98%", label: "Satisfaction Rate", color: "#22c55e" },
  { value: 24, display: "24/7", label: "Support Available", color: "#ff5c1a" },
];

interface AnimatedNumberProps {
  value: number;
  display: string;
  inView: boolean;
}

function AnimatedNumber({ value, display, inView }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = 0;
    const end = value;
    if (start === end) return;
    let current = start;
    const increment = end / 60;
    const timer = setInterval(() => {
      current += increment;
      if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
        current = end;
        clearInterval(timer);
      }
      setCount(Math.floor(current));
    }, 12);
    return () => clearInterval(timer);
  }, [value, inView]);

  if (display.endsWith("+")) {
    return (
      <span>
        {count}
        {display.replace(/^[\dK]+/, "")}
      </span>
    );
  }
  if (display.endsWith("%")) {
    return <span>{count}%</span>;
  }
  if (display === "24/7") {
    return <span>24/7</span>;
  }
  return <span>{count}</span>;
}

const AboutUsUSP: React.FC = () => {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });

  return (
    <section className="w-full py-16">
      <div className="max-w-6xl mx-auto p-4 md:p-0">
        <div className="space-y-10">
          <div className="text-center ">
            <h2 className="text-3xl md:text-4xl text-[#5A2BE6] font-extrabold mb-2 animate-fade-in-up">
              Why Choose CarQure?
            </h2>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto animate-fade-in-up">
              Founded in 2018, CarQure has revolutionized the car care industry by bringing
              professional services directly to our customers. With over 10,000 satisfied
              customers and 50+ certified technicians, we're your trusted partner in vehicle
              maintenance.
            </p>
          </div>

          <div className="relative bg-gradient-to-br from-[#f3f0ff] via-[#f8f7fd] to-[#e9f3ff] rounded-3xl py-8 px-2 sm:px-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in-up">
              {features.map((f, i) => (
                <div
                  className="flex flex-col items-center text-center gap-4 bg-white rounded-2xl shadow-xl p-6 transition-transform duration-300 hover:scale-105 hover:shadow-2xl group border border-[#ece6ff] hover:border-[#5A2BE6]/40"
                  key={i}
                >
                  <span
                    className="flex items-center justify-center w-16 h-16 rounded-xl text-3xl shadow-lg border-4 border-white group-hover:border-[#5A2BE6] transition-all duration-300"
                    style={{ background: f.bg, boxShadow: `0 4px 24px 0 ${f.bg}33` }}
                  >
                    {f.icon}
                  </span>
                  <div>
                    <div className="text-lg font-bold mb-2 text-[#222] group-hover:text-[#5A2BE6] transition-colors duration-300">
                      {f.title}
                    </div>
                    <div className="text-gray-400 text-base font-medium">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div ref={ref} className="flex items-center justify-center animate-fade-in-up mt-12">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl lg:max-w-none">
              <dl className="grid grid-cols-1 gap-4 md:grid-cols-4 w-full">
                {stats.map((s, i) => (
                  <div
                    key={i}
                    className="flex flex-col items-center justify-center rounded-2xl p-10 min-w-[250px] min-h-[120px] shadow-xl text-center border-2 border-transparent transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:border-[#a259ff] bg-gradient-to-br from-[#5A2BE6] via-[#6C63FF] to-[#00C6FB]"
                    style={{ boxShadow: "0 8px 32px 0 #5A2BE633" }}
                  >
                    <dd className="order-first text-3xl sm:text-4xl text-white font-bold tracking-tight mb-1">
                      <AnimatedNumber value={s.value} display={s.display} inView={inView} />
                    </dd>
                    <dt className="text-base font-medium leading-6 text-white/90">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsUSP;