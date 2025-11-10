import { motion, Variants } from "framer-motion";
import { Target, Lightbulb } from "lucide-react";

interface FeaturesProps {
  data: {
    company: {
      name: string;
    };
    vision: string;
    mission: string;
  };
}

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const iconVariants: Variants = {
  initial: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.2,
    rotate: [0, -10, 10, -5, 5, 0],
    transition: { duration: 0.8, ease: [0.42, 0, 0.58, 1] },
  },
};

export default function Features({ data }: FeaturesProps) {
  const { company, vision, mission } = data;

  return (
    <section
      id="services"
      className="relative py-24 px-6 overflow-hidden bg-transparent"
    >
      {/* Subtle glowing background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(56,189,248,0.06),_transparent_70%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(56,189,248,0.04),_transparent_70%)]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(56,189,248,0.7)]">
              {company.name}
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            We are your dedicated technical team, building powerful digital
            products that drive real results.
          </p>
        </motion.div>

        {/* Cards with animation */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto"
        >
          {/* Vision Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              scale: 1.03,
              boxShadow:
                "0 0 25px rgba(56,189,248,0.15), 0 0 50px rgba(56,189,248,0.05)",
            }}
            className="relative group bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-10 transition-all overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-transparent blur-2xl"></div>

            {/* Icon (no pulse) */}
            <motion.div
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              className="relative z-10 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-6"
            >
              <Target className="w-8 h-8 text-blue-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.7)]" />
            </motion.div>

            {/* Text */}
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
              Our Vision
            </h3>
            <p className="text-slate-400 leading-relaxed text-lg">{vision}</p>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{
              scale: 1.03,
              boxShadow:
                "0 0 25px rgba(56,189,248,0.15), 0 0 50px rgba(56,189,248,0.05)",
            }}
            className="relative group bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-10 transition-all overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-transparent blur-2xl"></div>

            {/* Icon (no pulse) */}
            <motion.div
              variants={iconVariants}
              initial="initial"
              whileHover="hover"
              className="relative z-10 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mb-6"
            >
              <Lightbulb className="w-8 h-8 text-blue-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.7)]" />
            </motion.div>

            {/* Text */}
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
              Our Mission
            </h3>
            <p className="text-slate-400 leading-relaxed text-lg">{mission}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
