import { useEffect, useState } from 'react';
import { Calendar, ArrowRight, ChevronRight, ChevronUp } from 'lucide-react';

interface HeroButton {
  text: string;
  icon: string;
  variant: string;
}

interface Stat {
  value: string;
  label: string;
}

interface ServiceItem {
  title: string;
  icon?: string;
  description?: string;
  image?: string;
  expanded?: boolean;
}

interface HomeData {
  hero: {
    title: string;
    titleHighlight: string;
    buttons: HeroButton[];
  };
  about: {
    title: string;
    stats: Stat[];
    description: string;
    image: string;
  };
  services: {
    title: string;
    subtitle: string;
    description: string;
    buttonText: string;
    items: ServiceItem[];
  };
}

function HomePage() {
  const [data, setData] = useState<HomeData | null>(null);
  const [expandedService, setExpandedService] = useState<number>(1);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    fetch('/data/home.json')
      .then(res => res.json())
      .then(setData)
      .catch(console.error);

    setTimeout(() => setIsVisible(true), 100);
  }, []);

  if (!data) return null;

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[700px] bg-gradient-to-br from-[#0a0e27] via-[#1a1f4a] to-[#2d1b69] overflow-hidden">
        {/* Animated Diagonal Lines */}
        <div className="absolute inset-0 overflow-hidden opacity-40">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-gradient-to-r from-transparent via-purple-400/30 to-transparent"
              style={{
                width: '200%',
                height: '3px',
                top: `${10 + i * 8}%`,
                left: '-50%',
                transform: 'rotate(-35deg)',
                animation: `slide ${4 + (i % 3)}s ease-in-out infinite`,
                animationDelay: `${i * 0.5}s`,
              }}
            />
          ))}
        </div>

        {/* Large Glowing Purple Orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-600/40 rounded-full filter blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/30 rounded-full filter blur-[100px] animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-purple-500/50 rounded-full filter blur-[90px]" />

        <div className={`relative z-10 container mx-auto px-4 md:px-8 pt-32 md:pt-48 pb-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl text-center mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-2 leading-tight tracking-wide">
              {data.hero.title}
            </h1>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-400 bg-clip-text text-transparent mb-12 leading-tight tracking-wide">
              {data.hero.titleHighlight}
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {data.hero.buttons.map((button, index) => (
                <button
                  key={index}
                  className={`flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-medium transition-all duration-300 transform hover:scale-105 text-sm ${
                    button.variant === 'primary'
                      ? 'bg-white/95 text-gray-900 hover:bg-white shadow-lg backdrop-blur-sm'
                      : 'bg-purple-600/80 text-white hover:bg-purple-600 border border-purple-400/50 backdrop-blur-sm'
                  }`}
                  style={{
                    animationDelay: `${index * 0.2}s`
                  }}
                >
                  {button.icon === 'calendar' && <Calendar size={18} />}
                  {button.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900">
                {data.about.title}
              </h2>

              <div className="flex gap-8">
                {data.about.stats.map((stat, index) => (
                  <div
                    key={index}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gray-100 rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity" />
                    <div className="relative bg-white rounded-full p-8 border-2 border-gray-200 hover:border-gray-300 transition-all duration-300">
                      <div className="text-4xl font-bold text-gray-900 mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-gray-500 whitespace-nowrap">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed text-base">
                {data.about.description}
              </p>
            </div>

            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Team collaboration"
                  className="w-full h-full object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column */}
            <div className="space-y-8 lg:sticky lg:top-8">
              <div className="text-sm text-gray-500 font-medium tracking-wide">
                {data.services.subtitle}
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-[#1a1f4a] leading-tight">
                {data.services.title}
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                {data.services.description}
              </p>
              <button className="flex items-center gap-2 bg-[#4d5ce8] text-white px-8 py-3.5 rounded-full font-medium hover:bg-[#3d4cd8] transition-all duration-300 transform hover:scale-105 shadow-lg text-sm">
                {data.services.buttonText}
                <ArrowRight size={18} />
              </button>
            </div>

            {/* Right Column - Service Items */}
            <div className="space-y-3">
              {data.services.items.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  <button
                    onClick={() => setExpandedService(expandedService === index ? -1 : index)}
                    className="w-full flex items-center justify-between p-5 text-left group"
                  >
                    <span className="text-lg font-bold text-gray-900">
                      {item.title}
                    </span>
                    {expandedService === index ? (
                      <ChevronUp className="text-[#4d5ce8] flex-shrink-0" size={24} />
                    ) : (
                      <ChevronRight className="text-gray-400 group-hover:text-gray-600 flex-shrink-0" size={24} />
                    )}
                  </button>

                  {expandedService === index && (
                    <div className="px-5 pb-5 animate-fadeIn">
                      {item.description && (
                        <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                          {item.description}
                        </p>
                      )}
                      {item.image && (
                        <div className="rounded-lg overflow-hidden shadow-md">
                          <img
                            src="https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800"
                            alt="Performance marketing"
                            className="w-full h-48 object-cover"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes slide {
          0%, 100% {
            transform: translateX(-10%) rotate(-35deg);
            opacity: 0.2;
          }
          50% {
            transform: translateX(10%) rotate(-35deg);
            opacity: 0.4;
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

export default HomePage;
