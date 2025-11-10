import { motion } from "framer-motion";

interface Feature {
  title: string;
  description: string;
  features: string[];
  image: string;
  ctaText: string;
  ctaLink: string;
}

interface MainFeaturesProps {
  features: Feature[];
}

export default function MainFeatures({ features }: MainFeaturesProps) {
  return (
    <section className="py-24 overflow-hidden relative">

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:justify-between md:items-center mb-20"
        >
          <div className="max-w-xl mb-8 md:mb-0">
            <motion.div
              className="text-[#8b5cf6] text-sm uppercase tracking-widest font-semibold mb-2"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              XYROO Expertise
            </motion.div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-white leading-tight"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Smart. Scalable. Future-Ready Software Solutions.
            </motion.h2>
          </div>

          <motion.div
            className="max-w-lg"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-gray-400 mb-4">
              We help businesses grow through robust, secure, and high-performance technology.
              From web platforms to enterprise systems, XYROO builds digital products that empower your success.
            </p>
            <a
              href="https://xyroo.co"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-[#8b5cf6] text-[#8b5cf6] hover:bg-[#8b5cf6] hover:text-white transition-all duration-300"
            >
              Visit Website
            </a>
          </motion.div>
        </motion.div>

        {/* Feature Sections */}
        <div className="space-y-28">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-12 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: 0.2 * index,
              }}
              viewport={{ once: true }}
            >
              {/* Text Block */}
              <div className="flex-1">
                <motion.h3
                  className="text-2xl font-semibold text-[#8b5cf6] mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {feature.title}
                </motion.h3>

                <motion.p
                  className="text-gray-400 mb-6 leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {feature.description}
                </motion.p>

                <motion.ul
                  className="space-y-3 mb-8"
                  initial="hidden"
                  whileInView="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.15 },
                    },
                  }}
                  viewport={{ once: true }}
                >
                  {feature.features.map((item, idx) => (
                    <motion.li
                      key={idx}
                      className="flex items-start gap-3"
                      variants={{
                        hidden: { opacity: 0, x: -10 },
                        visible: { opacity: 1, x: 0 },
                      }}
                    >
                      <motion.img
                        src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/684af991bf14930b582a4749_start-tow.png"
                        alt="star"
                        className="w-5 h-5 mt-1"
                        whileHover={{ rotate: 180 }}
                        transition={{ duration: 0.6 }}
                      />
                      <span className="text-gray-300">{item}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.a
                  href={feature.ctaLink}
                  className="inline-flex items-center px-6 py-2.5 rounded-full bg-[#8b5cf6] text-white hover:bg-[#7c3aed] transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {feature.ctaText}
                  <img
                    src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6831c9fb998e08367e0bd7fb_secondary button arrow.svg"
                    alt="arrow"
                    className="ml-2 w-4 h-4"
                  />
                </motion.a>
              </div>

              {/* Image Block */}
              <motion.div
                className="flex-1 flex justify-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2 }}
              >
                <motion.img
                  src={feature.image}
                  alt={feature.title}
                  className="rounded-2xl shadow-[0_0_40px_-10px_rgba(139,92,246,0.5)] w-full md:w-[480px]"
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 6,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
