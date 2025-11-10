import { useEffect, useRef, useState } from 'react';
import { Target, Rocket, Globe, MapPin, Mail, Phone, Building2, Users, Calendar } from 'lucide-react';

interface VisionMissionProps {
  vision: {
    title: string;
    description: string;
  };
  mission: {
    title: string;
    description: string;
  };
  contactDetails: {
    website: string;
    location: string;
    email: string;
    phone: string;
    industry: string;
    companySize: string;
    founded: string;
  };
}

export default function VisionMission({ vision, mission, contactDetails }: VisionMissionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          console.log(activeCard)
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const contactItems = [
    { icon: Globe, label: 'Website', value: contactDetails.website, href: `http://${contactDetails.website}`, type: 'link' },
    { icon: MapPin, label: 'Location', value: contactDetails.location, type: 'text' },
    { icon: Mail, label: 'Email', value: contactDetails.email, href: `mailto:${contactDetails.email}`, type: 'link' },
    { icon: Phone, label: 'Phone', value: contactDetails.phone, href: `tel:${contactDetails.phone}`, type: 'link' },
    { icon: Building2, label: 'Industry', value: contactDetails.industry, type: 'text' },
    { icon: Users, label: 'Company Size', value: contactDetails.companySize, type: 'text' },
    { icon: Calendar, label: 'Founded', value: contactDetails.founded, type: 'text' },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-4 overflow-hidden "
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow-delayed"></div>

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section Heading */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'}`}>
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30">
              About Us
            </span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Vision & Mission
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Driven by innovation and passion for helping businesses scale through technology
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-24">
          {/* Vision Card */}
          <div
            className={`group relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
            onMouseEnter={() => setActiveCard(0)}
            onMouseLeave={() => setActiveCard(null)}
          >
            {/* Glow effect */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>

            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 hover:border-cyan-500/50 transition-all duration-500 h-full">
              {/* Icon */}
              <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-cyan-500/50">
                <Target className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                {vision.title}
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                {vision.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-4 right-4 w-20 h-20 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl"></div>
            </div>
          </div>

          {/* Mission Card */}
          <div
            className={`group relative transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
            onMouseEnter={() => setActiveCard(1)}
            onMouseLeave={() => setActiveCard(null)}
          >
            {/* Glow effect */}
            <div className={`absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>

            <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 h-full">
              {/* Icon */}
              <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-blue-500/50">
                <Rocket className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                {mission.title}
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                {mission.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute bottom-4 left-4 w-20 h-20 border-b-2 border-l-2 border-blue-500/30 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-blue-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-3xl"></div>
            </div>
          </div>
        </div>

        {/* Contact & Company Details */}
     <div
  className={`transition-all duration-1000 delay-500 ${
    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
  }`}
>
  <div className="text-center mb-10">
    <h2 className="text-3xl lg:text-4xl font-bold mb-3">
      <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
        Get in Touch
      </span>
    </h2>
    <p className="text-slate-400 text-base">
      Let's collaborate and make something amazing
    </p>
  </div>

  {/* Compact Contact Items */}
  <div className="flex flex-wrap justify-center gap-4">
    {contactItems.map((item, index) => {
      const Icon = item.icon;
      return (
        <div
          key={index}
          className={`group relative flex items-center gap-3 px-5 py-3 rounded-full bg-slate-800/40 backdrop-blur-md border border-slate-700/40 hover:border-cyan-400/40 hover:bg-slate-800/60 transition-all duration-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
          style={{ transitionDelay: `${600 + index * 100}ms` }}
        >
          <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/30 to-blue-500/30 group-hover:scale-110 transition-all duration-300">
            <Icon className="w-5 h-5 text-cyan-400" />
          </div>

          {item.type === "link" ? (
            <a
              href={item.href}
              target={item.icon === Globe ? "_blank" : undefined}
              rel={item.icon === Globe ? "noopener noreferrer" : undefined}
              className="text-slate-200 text-sm font-medium hover:text-cyan-400 transition-colors duration-300 break-words"
            >
              {item.value}
            </a>
          ) : (
            <div className="text-slate-200 text-sm font-medium break-words">
              {item.value}
            </div>
          )}
        </div>
      );
    })}
  </div>

  {/* Floating Decorative Dots */}
  <div className="flex justify-center gap-2 mt-10">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 transition-all duration-700 ${
          isVisible ? "opacity-100 scale-100" : "opacity-0 scale-0"
        }`}
        style={{ transitionDelay: `${1000 + i * 100}ms` }}
      ></div>
    ))}
  </div>
</div>
        {/* Decorative elements */}
     
      </div>
    </section>
  );
}
