import React from 'react';
import { motion } from 'framer-motion';

const BlogHero: React.FC = () => {
  return (
    <header className="relative overflow-hidden">
      <div className="py-40 pb-16 relative z-10">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center gap-10 flex-col lg:flex-row">

            {/* Left side text */}
            <motion.div
              className="flex-1"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.2 } },
              }}
            >
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 60 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="text-5xl lg:text-6xl font-bold text-white mb-6"
              >
                Insights & Innovations from XYROO
              </motion.h1>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 50 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="text-lg text-gray-400 max-w-2xl"
              >
                Explore the latest thoughts, trends, and technologies shaping the digital landscape — 
                straight from XYROO’s team of innovators. We build smart, scalable solutions in web, mobile, 
                ERP, and cloud platforms that transform ideas into intelligent software.
              </motion.p>
            </motion.div>

            {/* Right side tag with floating motion */}
            <motion.div
              className="flex-shrink-0"
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.9, ease: 'easeOut' }}
            >
              <motion.div
                className="flex items-center gap-3 px-6 py-3 bg-white/5 rounded-full backdrop-blur-lg shadow-lg border border-white/10"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="text-lg font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  Blogs
                </div>
                <motion.img
                  src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/684af991bf14930b582a4749_start-tow.png"
                  loading="lazy"
                  alt="XYROO Icon"
                  className="w-6 h-6"
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Animated Background */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full -z-10 opacity-30"
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{ duration: 1.8, ease: 'easeOut' }}
      >
        <motion.img
          src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/684afc81d1b1973eaef47c2f_BG.webp"
          loading="lazy"
          alt="XYROO background"
          className="w-full h-full object-cover"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Gradient overlay for extra depth */}
    </header>
  );
};

export default BlogHero;
