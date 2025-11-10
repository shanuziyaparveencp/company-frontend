import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

export default function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="section-global-faq bg-gradient-to-b from-gray-900 via-slate-900 to-gray-900 text-white relative overflow-hidden">
      <div className="section-padding _0x100">
        <div className="container relative z-10">
          {/* Header */}
          <div className="section-title-left text-center mb-16">
            <div className="text-large text-effect-caption grediant-text-effect">
              XYROO Support
            </div>
            <h2 className="section-ttile text-3xl md:text-4xl font-semibold mt-2">
              Frequently Asked Questions
            </h2>
            <p className="color-light-gray text-gray-400 max-w-2xl mx-auto mt-4">
              Get quick answers to your questions about our digital solutions and services.
              We’re here to help you make smarter, faster, and more confident decisions.
            </p>
          </div>

          {/* FAQ Content */}
          <div className="section-inner global-faq grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="faq-left-part flex justify-center">
              <img
                src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6835d70574a3766ca5a50bdd_faq%20image%20(1).avif"
                loading="lazy"
                alt="FAQ Illustration"
                className="faq-image w-full max-w-md rounded-2xl shadow-[0_0_50px_rgba(139,92,246,0.2)] opacity-90"
              />
            </div>

            {/* Right Accordion */}
            <div className="faq-right-part space-y-6">
              {items.map((item, index) => (
                <div
                  key={index}
                  className={`faq-item rounded-2xl p-6 transition-all duration-300 border backdrop-blur-md ${
                    openIndex === index
                      ? 'bg-gradient-to-r from-purple-800/30 to-blue-800/30 border-purple-500/40 shadow-[0_0_30px_rgba(168,85,247,0.2)]'
                      : 'bg-white/5 border-white/10 hover:border-purple-400/30 hover:bg-white/10'
                  }`}
                >
                  <div
                    className="faq-title flex justify-between items-center cursor-pointer select-none"
                    onClick={() => toggleFAQ(index)}
                  >
                    <h3 className="custom-heading-h6 text-lg font-medium">{item.question}</h3>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 25"
                      fill="none"
                      className={`faq-arrow w-5 h-5 text-purple-400 transform transition-transform duration-300 ${
                        openIndex === index ? 'rotate-45' : ''
                      }`}
                    >
                      <path
                        d="M12 21.4869C11.3527 21.4869 10.8281 20.9624 10.8281 20.315V5.41064C10.8281 4.7633 11.3527 4.23877 12 4.23877C12.6473 4.23877 13.1719 4.7633 13.1719 5.41064V20.315C13.1719 20.9624 12.6473 21.4869 12 21.4869Z"
                        fill="currentColor"
                      />
                      <path
                        d="M19.4513 14.0356H4.54688C3.89953 14.0356 3.375 13.5111 3.375 12.8638C3.375 12.2164 3.89953 11.6919 4.54688 11.6919H19.4513C20.0986 11.6919 20.6231 12.2164 20.6231 12.8638C20.6231 13.5111 20.0986 14.0356 19.4513 14.0356Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>

                  {openIndex === index && (
                    <div className="faq-answer mt-4">
                      <p className="text-gray-300 leading-relaxed">{item.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Optional glowing background accent */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(139,92,246,0.15),transparent_60%)] pointer-events-none" />
      </div>
    </section>
  );
}
