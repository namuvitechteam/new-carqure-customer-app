import { motion, Variants } from "framer-motion";
import { FaCalendarCheck, FaCarSide, FaTools, FaHome, IconType } from "react-icons/fa";

interface Step {
  icon: IconType;
  title: string;
  description: string;
}

// Steps data
const steps: Step[] = [
  {
    icon: FaCalendarCheck,
    title: "Book Online",
    description:
      "Choose your service and schedule a convenient pickup time through our easy online booking",
  },
  {
    icon: FaCarSide,
    title: "We Pick Up",
    description:
      "Our team arrives at your location for free pickup - no need to visit a service center",
  },
  {
    icon: FaTools,
    title: "Expert Service",
    description:
      "Professional technicians provide quality care at our state-of-the-art facility",
  },
  {
    icon: FaHome,
    title: "Doorstep Delivery",
    description:
      "Your freshly serviced car is delivered back to your doorstep at your convenience",
  },
];

// Animation presets
const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    // shorter stagger + smaller delay so items appear faster
    transition: { staggerChildren: 0.08, delayChildren: 0.02 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.88 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    // faster spring to make entrance snappier
    transition: {
      type: "spring",
      stiffness: 160,
      damping: 14,
      duration: 0.35,
    },
  },
};

export default function HowItWorks() {
  return (
    <section
      className="py-20 px-4 md:px-8 bg-gradient-to-b from-[#F7F9FC] to-[#EFF3F8]"
      data-testid="section-how-it-works"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        initial="hidden"
        whileInView="show"
        // trigger earlier in viewport so content appears quicker on scroll
        viewport={{ once: true, amount: 0.18 }}
        variants={container}
      >

        {/* Heading */}
        <motion.div className="text-center mb-20" variants={item}>
          <h2
            className="text-4xl md:text-4xl text-[#5A2BE6] font-extrabold mb-2 animate-fade-in-up"
          >
            How It Works
          </h2>
          <p className="text-[#0D1626]/70 text-lg max-w-2xl mx-auto">
            Four simple steps to premium car care without leaving your home
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={container}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10"
        >
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.title}
                variants={item}
                whileHover={{ y: -12, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative bg-white shadow-xl p-8 rounded-3xl border border-[#E6EAF0] hover:shadow-2xl hover:border-indigo-200 duration-300 overflow-hidden group"
              >
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 via-purple-50/0 to-cyan-50/0 group-hover:from-indigo-50/50 group-hover:via-purple-50/30 group-hover:to-cyan-50/50 transition-all duration-500 rounded-3xl" />

                <div className="relative flex flex-col items-center text-center">
                  {/* Innovative Animated Icon */}
                  <motion.div
                    className="relative p-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-cyan-500 text-white mb-6 shadow-lg flex items-center justify-center"
                    whileHover={{
                      scale: 1.1,
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-center">
                      <IconComponent size={40} />
                    </div>

                    {/* Pulse ring effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl border-2 border-indigo-400"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0, 0.5],
                      }}
                      transition={{
                        repeat: Infinity,
                        // speed up pulse ring so visual feedback feels snappier
                        duration: 1.2,
                        ease: "easeInOut",
                      }}
                    />
                  </motion.div>

                  {/* Title */}
                  <h3 className="font-bold text-xl text-[#0D1626] mb-3">
                    {index + 1}. {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#0D1626]/70 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}