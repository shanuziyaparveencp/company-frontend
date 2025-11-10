'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Floating Glow Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {[
          { color: 'bg-cyan-400', top: '15%', left: '10%', size: 'w-3 h-3' },
          { color: 'bg-emerald-400', top: '25%', right: '20%', size: 'w-4 h-4' },
          { color: 'bg-pink-400', bottom: '30%', left: '15%', size: 'w-2 h-2' },
          { color: 'bg-blue-400', top: '60%', right: '15%', size: 'w-3 h-3' },
          { color: 'bg-orange-400', bottom: '20%', right: '45%', size: 'w-3 h-3' },
          { color: 'bg-purple-400', bottom: '10%', right: '25%', size: 'w-4 h-4' },
        ].map((orb, index) => (
          <motion.div
            key={index}
            className={`absolute ${orb.color} ${orb.size} rounded-full blur-[2px]`}
            style={{
              top: orb.top,
              left: orb.left,
              right: orb.right,
              bottom: orb.bottom,
            }}
            animate={{
              y: [0, 20, 0],
              x: [0, 10, 0],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 6 + index * 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto relative z-10 text-center">
        <motion.h2
          className="text-cyan-400 text-sm sm:text-base font-light tracking-[0.3em] uppercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          WE ARE HEROES OF
        </motion.h2>

        <motion.h1
          className="text-white text-4xl sm:text-6xl md:text-7xl font-light leading-tight mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.3 }}
        >
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 text-transparent bg-clip-text animate-gradient">
            Design, Development,
          </span>
          <br />
          <motion.span
            className="font-normal text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            and Identity for your Product
          </motion.span>
        </motion.h1>

        <motion.p
          className="text-slate-300 text-base sm:text-lg font-light max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.2 }}
        >
          Leading digital agency with solid design and development expertise
        </motion.p>

        <motion.button
          className="relative px-10 py-4 border-2 border-cyan-400 text-cyan-400 rounded-sm font-light tracking-widest text-sm uppercase flex items-center justify-center space-x-3 mx-auto overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          {/* Glow background */}
          <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500"></span>
          <span className="relative z-10">Schedule a Meet</span>
          <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>
    </section>
  );
}
