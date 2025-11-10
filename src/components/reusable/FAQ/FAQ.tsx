import { useState, useEffect } from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import Lottie from 'lottie-react';
import faqAnimation from '../../../assets/faq-animation.json';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'What modules does XYROO ERP include?',
    answer:
      'XYROO ERP comes with Accounting, Inventory, CRM, HR Management, and Reporting modules, all integrated seamlessly to streamline your business processes.',
  },
  {
    question: 'Can I customize XYROO ERP for my business?',
    answer:
      'Yes! XYROO ERP is highly customizable. You can configure workflows, dashboards, and reports according to your business needs.',
  },
  {
    question: 'Is my data secure on XYROO ERP?',
    answer:
      'Absolutely. XYROO ERP uses enterprise-grade encryption, secure cloud storage, and regular backups to ensure your data is safe at all times.',
  },
  {
    question: 'Does XYROO ERP support multi-location operations?',
    answer:
      'Yes, our ERP supports multi-location businesses, allowing you to manage multiple offices, warehouses, and stores from a single dashboard.',
  },
  {
    question: 'How do I get started with XYROO ERP?',
    answer:
      'Getting started is easy! Sign up for a trial, onboard your team, and follow our guided setup to quickly configure XYROO ERP for your business.',
  },
];

export default function FAQ() {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('faq-section');
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq-section" className="text-gray-100">
      <div className="max-w-7xl mx-auto lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Section */}
          <div className="space-y-4">
            <div
              className={`space-y-6 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-16'
              }`}
            >
              <div className="text-cyan-400 font-semibold text-lg">XYROO</div>
              <h6 className="text-2xl lg:text-3xl font-bold">
                Frequently Asked Questions
              </h6>
              <p className="text-gray-400 text-lg leading-relaxed">
                XYROO ERP helps streamline your business operations with smart,
                integrated solutions for modern enterprises.
              </p>
              <button className="flex items-center gap-2 px-6 py-3 border border-cyan-400 text-cyan-400 rounded-lg font-medium hover:bg-cyan-600 hover:text-white transition-all duration-300">
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Animation Card */}
            <div
              className={`relative aspect-square rounded-2xl overflow-hidden transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3/4 h-3/4 bg-gradient-to-br rounded-2xl opacity-50 blur-3xl" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="rounded-2xl overflow-hidden">
                  <Lottie
                    animationData={faqAnimation}
                    loop={true}
                    className="w-full h-110"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - FAQ Items */}
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`faq-item transition-all duration-700 ${
                  isVisible
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 translate-x-16'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <div className="w-full py-6 flex items-start justify-between text-left group cursor-pointer">
                  <h3 className="text-xl font-semibold pr-8 group-hover:text-cyan-400 transition-colors duration-300">
                    {item.question}
                  </h3>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-cyan-600 transition-colors duration-300">
                    {hoverIndex === index ? (
                      <Minus className="w-5 h-5 text-white" />
                    ) : (
                      <Plus className="w-5 h-5 text-white" />
                    )}
                  </div>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-500 ${
                    hoverIndex === index
                      ? 'max-h-96 opacity-100'
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-gray-400 leading-relaxed pb-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
