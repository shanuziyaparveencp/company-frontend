import { useState, useEffect } from 'react';
import Navigation from '../../components/reusable/Headers/Navigation';
import Footer from '../../components/reusable/Footer/Footer';
import FAQ from '../../components/reusable/FAQ/FAQ';
import { motion } from "framer-motion";
const AboutPage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [count, setCount] = useState({ m: 0, p: 0, k: 0 });

  // Counter Animation
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const step = 16;

    const interval = setInterval(() => {
      start += step;
      console.log(count)
      setCount({
        m: Math.min(82, (start / duration) * 82),
        p: Math.min(50, (start / duration) * 50),
        k: Math.min(20, (start / duration) * 20),
      });
      if (start >= duration) clearInterval(interval);
    }, step);
  }, []);

// Use scrollY in a harmless way
useEffect(() => {
  console.log('Scroll position:', scrollY);
}, [scrollY]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
console.log(mousePos)
  // Parallax mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);
  const teamMembers = [
    {
      name: 'Andy Smith',
      role: 'Co-Founder & CTO',
      image: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/68656a0c287dabc0d3578731_team%20(1).webp'
    },
    {
      name: 'Smith Alex',
      role: 'Lead Product Manager',
      image: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/68656a0ce5691152a4298eb0_team%20(4).webp'
    },
    {
      name: 'Andy Laxi',
      role: 'Head of Development',
      image: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/68656a0c3c1582f208b98fd4_team%20(2).webp'
    },
    {
      name: 'Jane Doe',
      role: 'HR Manager',
      image: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/68656a0cf4fe7af9d3e82b01_team%20(3).webp'
    }
  ];

  const values = [
    {
      title: 'Real-time Analytics',
      description: 'Monitor your business performance with real-time dashboards and actionable insights, ensuring data-driven decisions.',
      icon: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6855a841505fa0d84179b455_our%20value%20(2).svg'
    },
    {
      title: 'Project Management',
      description: "Plan, track, and manage your projects efficiently with Xyroo's intuitive project management tools.",
      icon: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6855a841076a6812c1bea1b3_our%20value%20(3).svg'
    },
    {
      title: 'Integrated CRM',
      description: 'Centralize client information and interactions to enhance relationships and boost customer satisfaction.',
      icon: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6855a841a915eaad8370faf3_our%20value%20(4).svg'
    },
    {
      title: 'Strong Security',
      description: 'Protect your data with enterprise-grade security protocols and access controls.',
      icon: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6855a841e8f41fb028940637_our%20value%20(5).svg'
    },
    {
      title: '24/7 Expert Support',
      description: 'Receive continuous support from our dedicated team to resolve any technical issues promptly.',
      icon: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6855a841d3b7aa164c0674f3_our%20value%20(1).svg'
    },
    {
      title: 'Global Accessibility',
      description: 'Use Xyroo anywhere in the world with cloud-based access and multilingual support.',
      icon: 'https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6855a841e8f41fb028940637_our%20value%20(5).svg'
    }
  ];

 

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
        <Navigation />
  

      <header className="relative pt-56 pb-44 px-6 overflow-hidden text-white">
  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-purple-900/40 to-transparent"></div>

  <div className="max-w-7xl mx-auto relative z-10">
    <div className="grid lg:grid-cols-2 gap-12 items-center">
      {/* Left Content */}
      <motion.div
        className="space-y-6"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <motion.h1
          className="text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-purple-300 via-pink-400 to-blue-400 bg-clip-text text-transparent"
          animate={{
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          Who We Are
        </motion.h1>
        <motion.p
          className="text-xl text-slate-300 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Our mission is to empower businesses of all sizes with intelligent,
          scalable, and future-ready software solutions tailored to their needs.
        </motion.p>
      </motion.div>

      {/* Right Animated Badge */}
      <motion.div
        className="flex justify-end"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.8, type: "spring" }}
      >
        <motion.div
          className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-full border border-purple-500/40 backdrop-blur-md cursor-pointer"
          whileHover={{
            scale: 1.1,
            background: "linear-gradient(to right, #9333ea40, #3b82f640)",
            borderColor: "#a855f7",
            boxShadow: "0 0 20px #8b5cf6",
          }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <motion.span
            className="text-lg font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
            animate={{
              textShadow: [
                "0 0 0px rgba(168,85,247,0)",
                "0 0 10px rgba(168,85,247,0.5)",
                "0 0 0px rgba(168,85,247,0)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            About XYROO
          </motion.span>
          <motion.img
            src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/684af991bf14930b582a4749_start-tow.png"
            alt="star"
            className="w-6 h-6"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </div>
  </div>
</header>



    <section className="relative py-20 px-4  bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Soft Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-blue-900/10 to-transparent blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.span
              className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
              animate={{
                textShadow: [
                  "0 0 0px rgba(168,85,247,0)",
                  "0 0 10px rgba(168,85,247,0.7)",
                  "0 0 0px rgba(168,85,247,0)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Our Values
            </motion.span>
            <motion.h2
              className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-300 via-pink-400 to-blue-400 bg-clip-text text-transparent"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              Driven by Standards, Defined by Dedication
            </motion.h2>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-slate-300">
              Our mission is to empower businesses with XYROO’s web and ERP solutions,
              designed to streamline operations, improve productivity, and deliver
              real-time insights.
            </p>
            <motion.button
              whileHover={{
                scale: 1.08,
                boxShadow: "0 0 20px rgba(168,85,247,0.5)",
                borderColor: "#a855f7",
              }}
              transition={{ type: "spring", stiffness: 200 }}
              className="px-8 py-3 border-2 border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all"
            >
              Get started
            </motion.button>
          </motion.div>
        </div>

        {/* Values Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {values.map((value, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{
                scale: 1.06,
                boxShadow: "0 0 35px rgba(168,85,247,0.3)",
                borderColor: "rgba(168,85,247,0.6)",
              }}
              className="p-8 bg-slate-800/50 rounded-2xl border border-slate-700 backdrop-blur-md transition-all duration-300"
            >
              <motion.div
                className="mb-6 w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 border border-purple-400/30"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(168,85,247,0)",
                    "0 0 15px rgba(168,85,247,0.4)",
                    "0 0 0px rgba(168,85,247,0)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
              >
                <img src={value.icon} alt={value.title} className="w-10 h-10" />
              </motion.div>

              <h4 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-300 to-blue-400 bg-clip-text text-transparent">
                {value.title}
              </h4>
              <p className="text-slate-300">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="space-y-6">
              <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Team
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold">
                Meet the Minds Behind Xyroo
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-slate-300">
                Our mission is to deliver world-class ERP and website solutions with expert support, innovation, and real-time insights for businesses worldwide.
              </p>
              <button className="px-8 py-3 border-2 border-purple-500 rounded-lg font-semibold hover:bg-purple-500/10 transition-all">
                Get started
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div 
                key={i} 
                className="group cursor-pointer"
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h5 className="text-xl font-bold mb-1">{member.name}</h5>
                <p className="text-slate-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     <FAQ />
     
      <Footer />

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        [style*="animation-delay"] {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .group:hover img {
          transform: scale(1.1);
        }

        input:focus {
          outline: none;
        }

        * {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
};

export default AboutPage;