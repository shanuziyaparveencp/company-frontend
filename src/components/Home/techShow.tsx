import { useState } from 'react';
import { Code2, Zap, Layers, Globe, Shield, Sparkles } from 'lucide-react';

interface TechShowcaseProps {
  data: {
    company: {
      name: string;
    };
  };
}

const technologies = [
  {
    id: 1,
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'End-to-end solutions from concept to deployment',
    color: 'from-blue-500 to-cyan-500',
    glowColor: 'rgba(56, 189, 248, 0.4)',
    stats: { projects: '150+', satisfaction: '99%' },
  },
  {
    id: 2,
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized performance that exceeds expectations',
    color: 'from-yellow-500 to-orange-500',
    glowColor: 'rgba(251, 191, 36, 0.4)',
    stats: { speed: '3x faster', uptime: '99.9%' },
  },
  {
    id: 3,
    icon: Layers,
    title: 'Scalable Architecture',
    description: 'Built to grow with your business needs',
    color: 'from-emerald-500 to-teal-500',
    glowColor: 'rgba(16, 185, 129, 0.4)',
    stats: { users: '1M+', requests: '50M/day' },
  },
  {
    id: 4,
    icon: Globe,
    title: 'Global Reach',
    description: 'Deploy anywhere, accessible everywhere',
    color: 'from-violet-500 to-purple-500',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    stats: { countries: '80+', continents: 'All 7' },
  },
  {
    id: 5,
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade protection for your data',
    color: 'from-red-500 to-pink-500',
    glowColor: 'rgba(239, 68, 68, 0.4)',
    stats: { encrypted: '256-bit', compliance: 'SOC 2' },
  },
  {
    id: 6,
    icon: Sparkles,
    title: 'AI-Powered',
    description: 'Next-gen intelligence baked into every feature',
    color: 'from-fuchsia-500 to-pink-500',
    glowColor: 'rgba(217, 70, 239, 0.4)',
    stats: { accuracy: '99.2%', models: '15+' },
  },
];

export default function TechShowcase({ data }: TechShowcaseProps) {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, cardId: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePosition({ x, y });
    setActiveCard(cardId);
  };

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(56,189,248,0.08),_transparent_70%)]"></div>

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6">
            What Makes Us{' '}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 text-transparent bg-clip-text animate-gradient">
              Exceptional
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Hover over each card to discover the superpowers that set {data.company.name} apart
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            const isActive = activeCard === tech.id;

            return (
              <div
                key={tech.id}
                className="relative group perspective-1000"
                onMouseMove={(e) => handleMouseMove(e, tech.id)}
                onMouseLeave={() => setActiveCard(null)}
                style={{
                  transform: isActive
                    ? `rotateX(${-mousePosition.y * 0.5}deg) rotateY(${mousePosition.x * 0.5}deg) scale(1.05)`
                    : 'rotateX(0deg) rotateY(0deg) scale(1)',
                  transition: 'transform 0.1s ease-out',
                }}
              >
                <div className="relative h-full bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:border-slate-700">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, ${tech.glowColor}, transparent 60%)`,
                    }}
                  ></div>

                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br opacity-20 blur-2xl rounded-full group-hover:opacity-40 transition-opacity duration-500"
                    style={{
                      backgroundImage: `linear-gradient(to bottom right, ${tech.color})`,
                    }}
                  ></div>

                  <div className="relative z-10">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${tech.color} rounded-xl flex items-center justify-center mb-6 transform group-hover:rotate-12 group-hover:scale-110 transition-all duration-500`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text"
                      style={{
                        backgroundImage: isActive ? `linear-gradient(to right, ${tech.color})` : undefined,
                      }}
                    >
                      {tech.title}
                    </h3>

                    <p className="text-slate-400 mb-6 leading-relaxed">
                      {tech.description}
                    </p>

                    <div
                      className={`grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 transform transition-all duration-500 ${
                        isActive ? 'opacity-100 translate-y-0' : 'opacity-70 translate-y-2'
                      }`}
                    >
                      {Object.entries(tech.stats).map(([key, value]) => (
                        <div key={key}>
                          <div className={`text-2xl font-bold bg-gradient-to-r ${tech.color} text-transparent bg-clip-text`}>
                            {value}
                          </div>
                          <div className="text-xs text-slate-500 uppercase tracking-wider">
                            {key}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-500 pointer-events-none"></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(56,189,248,0.5)]">
            <span className="relative z-10">Explore Our Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}
