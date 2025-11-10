// components/CTA.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const CTA: React.FC = () => {
  return (
    <section className="relative overflow-hidden pb-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          {/* Content */}
          <div className="py-16">
            <div className="space-y-6">
              <div className="text-lg font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Start Your Crypto Journey Today
              </div>
              <h2 className="text-5xl font-extrabold text-white leading-tight">
                Start Your Crypto Journey Today
              </h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Join a growing community of digital pioneers. Manage your assets, explore innovative tools, and the potential of cryptocurrency with ease.
              </p>
              <div className="pt-4">
                <div className="relative inline-block group">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                 <Link 
  to="/contact"
  className="relative flex items-center px-8 py-3.5 border-2 border-transparent rounded-full overflow-hidden transition-all duration-300 hover:-translate-y-0.5"
  style={{
    background: 'linear-gradient(#0a0a0a, #0a0a0a) padding-box, linear-gradient(90deg, #00f5ff 0%, #0099ff 100%) border-box'
  }}
>
  <span className="relative z-10 font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
    Get started
  </span>
</Link>

                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://cdn.prod.website-files.com/6830a523c2182ea11a435f44/6835da054c9afc0fe78cb235_cta.avif"
              loading="lazy"
              alt="cta mockup"
              className="w-full h-auto relative z-10"
            />
          </div>
        </div>
      </div>

      {/* Background Shape */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full rounded-l-full -z-0"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1) 0%, rgba(0, 153, 255, 0.1) 100%)'
        }}
      ></div>
    </section>
  );
};

export default CTA;