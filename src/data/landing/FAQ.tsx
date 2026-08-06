import React, { useState } from "react";
import faqImg from "../../assets/lp/FAQ.png";

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: "How does mobile car service work?",
    a: "Our certified technician comes to your location with all necessary tools and parts to service your car on-site.",
  },
  {
    q: "Are your technicians certified?",
    a: "Yes, all our technicians are ASE-certified and have years of experience in the automotive industry.",
  },
  {
    q: "What types of services do you offer?",
    a: "We offer a full range of car care services including repairs, maintenance, detailing, diagnostics, and more.",
  },
  {
    q: "What parts do you use?",
    a: "We use only genuine or OEM-quality parts for all repairs and maintenance.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on the service and your vehicle. Get a free quote by filling out our lead form!",
  },
  {
    q: "Do you offer any warranties?",
    a: "Yes, all our work is backed by a comprehensive 90-day warranty and satisfaction guarantee.",
  },
  {
    q: "What areas do you service?",
    a: "We currently serve all major metro areas. Contact us to check availability in your location.",
  },
  {
    q: "Can I schedule a service for the same day?",
    a: "Same-day appointments are often available. Book early for the best availability!",
  },
];

type OpenItemsState = Record<number, boolean>;

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<OpenItemsState>({});

  const toggleFAQ = (index: number) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <section className="py-24 px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-12">
      {/* Left side: image fills left side */}
      <div className="w-full md:w-1/2 hidden md:block h-[700px]">
        <img src={faqImg} alt="FAQ" className="w-full h-full object-contain" />
      </div>
      {/* Right side: FAQ content */}
      <div className="w-full md:w-1/2 flex flex-col justify-start">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-left mb-8 mt-0">
          Frequently Asked Questions
        </h2>
        <ul className="w-full max-w-2xl mx-auto flex flex-col items-center">
          {faqs.map((item, i) => (
            <li key={i} className="w-full">
              <button
                className="relative flex gap-2 items-center w-full py-5 text-base font-semibold text-left border-b border-t md:text-lg border-gray-300"
                aria-expanded={openItems[i] ? "true" : "false"}
                onClick={() => toggleFAQ(i)}
              >
                <span className="flex-1 text-gray-900 text-left">{item.q}</span>
                <svg
                  className="flex-shrink-0 w-4 h-4 ml-auto fill-current transition-transform duration-200"
                  viewBox="0 0 16 16"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    y="7"
                    width="16"
                    height="2"
                    rx="1"
                    className={`transform origin-center transition duration-200 ease-out ${
                      openItems[i] ? "rotate-180" : ""
                    }`}
                  ></rect>
                  <rect
                    y="7"
                    width="16"
                    height="2"
                    rx="1"
                    className={`transform origin-center transition duration-200 ease-out ${
                      openItems[i] ? "rotate-90" : ""
                    }`}
                  ></rect>
                </svg>
              </button>
              <div
                className="transition-all duration-300 ease-in-out overflow-hidden"
                style={{ maxHeight: openItems[i] ? "200px" : "0" }}
              >
                <div className="pb-5 leading-relaxed">
                  <div className="space-y-2 leading-relaxed text-gray-700 text-left">
                    {item.a}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FAQ;