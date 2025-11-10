import { useEffect, useState } from 'react';
import Hero from '../../components/Contacts/Hero';
import ContactForm from '../../components/Contacts/ContactForm';

import Footer from '../../components/reusable/Footer/Footer';
import Navigation from '../../components/reusable/Headers/Navigation';

interface ContactData {
  company: {
    name: string;
    tagline: string;
    email: string;
    phone: string;
    website: string;
    address: string;
    location: string;
  };
  hero: {
    title: string;
    subtitle: string;
    tag: string;
  };
  overview: {
    title: string;
    description: string;
    expertise: string[];
    vision: string;
    mission: string;
  };
  contactForm: {
    title: string;
    subtitle: string;
  };
  faq: {
    tag: string;
    title: string;
    description: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
  cta: {
    tag: string;
    title: string;
    description: string;
    buttonText: string;
  };
  footer: {
    description: string;
    newsletter: {
      title: string;
      description: string;
      placeholder: string;
      buttonText: string;
    };
    company: {
      industry: string;
      size: string;
      founded: string;
      headquarters: string;
    };
  };
}

function ContactPage() {
  const [data, setData] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/data/contacts.json')
      .then((response) => response.json())
      .then((jsonData) => {
        setData(jsonData);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading data:', error);
        setLoading(false);
      });
  }, []);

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
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950  text-white">
         <Navigation />
   
      <main>
        <Hero
          title={data.hero.title}
          subtitle={data.hero.subtitle}
          tag={data.hero.tag}
        />
        <ContactForm
          title={data.contactForm.title}
          subtitle={data.contactForm.subtitle}
          email={data.company.email}
          phone={data.company.phone}
        />
      
      </main>
      <Footer
       
      />
    </div>
  );
}

export default ContactPage;
