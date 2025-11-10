import { motion, Variants } from "framer-motion";
import {
  Building2,
  GraduationCap,
  Heart,
  HardHat,
  ShoppingBag,
  Rocket,
} from "lucide-react";

const iconMap: { [key: string]: any } = {
  education: GraduationCap,
  healthcare: Heart,
  construction: HardHat,
  enterprise: Building2,
  "e-commerce": ShoppingBag,
  startups: Rocket,
};

interface MarketDataProps {
  data: {
    industries: Array<{
      name: string;
      description: string;
    }>;
  };
}

// Animation Variants
const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }, // ✅ use cubic bezier array instead of string
  },
};

const iconVariants: Variants = {
  hover: {
    rotate: [0, -10, 10, -5, 5, 0],
    scale: 1.2,
    transition: { duration: 0.8, ease: "easeInOut" as any }, // or use array if strict
  },
};

export default function MarketData({ data }: MarketDataProps) {
  const { industries } = data;

  return (
    <section id="industries" className="relative py-24 px-6 overflow-hidden">
      {/* Background shimmer */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(56,189,248,0.05),_transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Industries We Serve
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Delivering tailored software solutions across diverse sectors
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {industries.map((industry, index) => {
            const IconComponent =
              iconMap[industry.name.toLowerCase()] || Building2;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  boxShadow:
                    "0 0 25px rgba(56,189,248,0.2), 0 0 60px rgba(56,189,248,0.05)",
                }}
                className="relative bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-2xl p-8 transition-all group overflow-hidden"
              >
                {/* Glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-transparent blur-2xl"></div>

                {/* Icon */}
                <motion.div
                  variants={iconVariants}
                  whileHover="hover"
                  className="relative z-10 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-6"
                >
                  <IconComponent className="w-8 h-8 text-blue-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {industry.name}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
