import { Shield, Zap, Users, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const iconMap: { [key: string]: any } = {
  shield: Shield,
  zap: Zap,
  users: Users,
  globe: Globe,
};

interface StatsProps {
  data: {
    stats: Array<{
      icon: string;
      value: string;
      label: string;
      description: string;
    }>;
  };
}

export default function Stats({ data }: StatsProps) {
  const { stats } = data;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background shimmer & glow */}
      <div className="absolute inset-0 animate-pulse"></div>

      <div className="max-w-7xl mx-auto relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = iconMap[stat.icon] || Shield;
            return (
              <motion.div
                key={index}
                className="relative group p-[1px] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/30 via-slate-800 to-cyan-500/30 hover:from-blue-500/60 hover:to-cyan-500/60 transition-all duration-500"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15, ease: 'easeOut' }}
              >
                {/* Glow border animation */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600 opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-700"
                />

                <div className="relative bg-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/60 group-hover:border-blue-400/50 transition-all duration-500">
                  
                  {/* --- ICON SECTION (CLEAN VERSION) --- */}
                  <motion.div
                    className="mb-5 flex "
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                  >
                    <IconComponent className="w-10 h-10 text-blue-400 group-hover:text-cyan-300 transition-colors duration-300" />
                  </motion.div>

                  {/* Stat value */}
                  <motion.div
                    className="text-4xl font-bold text-white mb-2 tracking-tight"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ delay: index * 0.2 + 0.2, duration: 0.4 }}
                  >
                    {stat.value}
                  </motion.div>

                  {/* Label */}
                  <div className="text-lg font-semibold text-white mb-1 group-hover:text-cyan-300 transition-colors duration-300">
                    {stat.label}
                  </div>

                  {/* Description */}
                  <motion.div
                    className="text-slate-400 text-sm leading-relaxed"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 + 0.3, duration: 0.4 }}
                  >
                    {stat.description}
                  </motion.div>

                  {/* Bottom glowing line */}
                  <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"></div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes pulseGlow {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }

        .animate-glow {
          animation: pulseGlow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
