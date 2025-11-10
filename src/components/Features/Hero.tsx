"use client";
import { motion } from "framer-motion";

interface HeroProps {
  title: string;
  description: string;
  badge: string;
}

export default function Hero({ title, description, badge }: HeroProps) {
  return (
    <header className="relative overflow-hidden py-32 px-6">
      {/* Subtle gradient glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.15),transparent_70%)]"></div>

      {/* Floating gradient orbs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-fuchsia-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />

      <div className="relative z-10 container mx-auto text-center max-w-3xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-fuchsia-600/20 to-cyan-400/20 border border-white/10 mb-8 backdrop-blur-sm"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-300 font-semibold tracking-wide uppercase">
            {badge}
          </span>
          <img
            src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/684af991bf14930b582a4749_start-tow.png"
            alt="badge"
            className="w-4 h-4 animate-pulse"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-6xl font-extrabold leading-tight mb-6"
        >
          <span className="bg-gradient-to-r from-fuchsia-500 via-purple-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-lg">
            {title}
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 1 }}
          className="text-lg md:text-xl text-slate-300 leading-relaxed font-light mx-auto max-w-2xl"
        >
          {description.split("\n\n").map((para, idx) => (
            <span key={idx}>
              {para}
              {idx < description.split("\n\n").length - 1 && (
                <>
                  <br />
                  <br />
                </>
              )}
            </span>
          ))}
        </motion.p>

        {/* Animated underline accent */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "120px", opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="h-1 bg-gradient-to-r from-fuchsia-500 to-cyan-400 mx-auto mt-10 rounded-full"
        />
      </div>
    </header>
  );
}
