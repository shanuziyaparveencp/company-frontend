import { useState } from "react";
import { motion } from "framer-motion";

interface CryptoTickerProps {
  data: {
    services: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
  };
}

export default function CryptoTicker({ data }: CryptoTickerProps) {
  const { services } = data;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative py-2 px-6 overflow-hidden w-full">
      {/* Shimmer line */}

      <div className="relative w-full">
        <div className="mb-20 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-3xl mx-auto">
            Crafting digital solutions with precision and innovation — expertise
            that transforms ideas into impact.
          </p>
        </div>

        <div className="flex flex-col gap-12 w-full">
          {services.map((service, index) => {
            hoveredIndex === index;
            const fromDirection = index % 2 === 0 ? -150 : 150;

            return (
              <motion.div
                key={index}
                className="group/card relative w-full"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                initial={{ opacity: 0, x: fromDirection }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                  delay: index * 0.1,
                }}
              >
                {/* Glow hover background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>

                {/* Card */}
                <div className="relative w-full bg-slate-900/80 hover:bg-slate-800/60 p-10 rounded-2xl border border-slate-800 hover:border-blue-500/40 transition-all duration-500 backdrop-blur-md overflow-hidden">
                  {/* Orb glow */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl translate-x-32 -translate-y-32 group-hover/card:scale-150 transition-transform duration-700"></div>

                  {/* Content */}
                  <div className="relative z-10 text-center md:text-left">
                    <h3 className="text-white font-bold text-3xl mb-4 group-hover/card:text-blue-300 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <div className="h-[2px] w-20 bg-gradient-to-r from-blue-500 to-cyan-500 mb-6 group-hover/card:w-32 transition-all duration-500 mx-auto md:mx-0"></div>
                    <p className="text-slate-400 text-lg leading-relaxed group-hover/card:text-slate-300 transition-colors duration-300">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom gradient bar */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 w-0 group-hover/card:w-full transition-all duration-500"></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
