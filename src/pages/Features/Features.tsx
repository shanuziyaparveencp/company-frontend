import { useEffect, useState } from 'react';
import Footer from '../../components/reusable/Footer/Footer';
import Hero from '../../components/Features/Hero';
import FeaturedCards from '../../components/Features/FeaturedCards';
import MainFeatures from '../../components/Features/MainFeatures';
import Revolutionary from '../../components/Features/Revolutionary';
import CTA from '../../components/Features/CTA';
import Navigation from '../../components/reusable/Headers/Navigation';

interface FeaturesData {
  hero: {
    title: string;
    description: string;
    badge: string
  };
  featuredCards: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  visionMission: {
    vision: {
      title: string;
      description: string;
    };
    mission: {
      title: string;
      description: string;
    };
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
  mainFeatures: Array<{
    title: string;
    description: string;
    features: string[];
    image: string;
    ctaText: string;
    ctaLink: string;
  }>;
  revolutionaryFeatures: Array<{
    icon: string;
    title: string;
    description: string;
  }>;
  testimonials: Array<{
    name: string;
    role: string;
    image: string;
    rating: number;
    text: string;
  }>;
  faq: Array<{
    question: string;
    answer: string;
  }>;
  cta: {
    badge: string;
    title: string;
    description: string;
    ctaText: string;
    ctaLink: string;
    image: string;
  };
}

export default function Features() {
  const [data, setData] = useState<FeaturesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/features.json')
      .then(response => response.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading features data:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    const animationMasks = document.querySelectorAll('.animation-mask');
    animationMasks.forEach(mask => observer.observe(mask));

    return () => observer.disconnect();
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-400 mb-2">Error Loading Data</h1>
          <p className="text-gray-400">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }




  return (
    <div className="page-wrapper min-h-screen bg-gradient-to-b from-gray-900 via-slate-900 to-gray-950 text-white">
      <Navigation />
      <main className="main-wrapper bg-gradient-to-b from-gray-900 via-slate-900 to-gray-950 text-white">
        <Hero
          title={data.hero.title}
          description={data.hero.description}
          badge={data.hero.badge}
        />
        <FeaturedCards cards={data.featuredCards} />
       
        <MainFeatures features={data.mainFeatures} />
        <Revolutionary items={data.revolutionaryFeatures} />
        <CTA
          badge={data.cta.badge}
          title={data.cta.title}
          description={data.cta.description}
          ctaText={data.cta.ctaText}
          ctaLink={data.cta.ctaLink}
          image={data.cta.image}
        />
      </main>
      <Footer />
    </div>
  );
}
