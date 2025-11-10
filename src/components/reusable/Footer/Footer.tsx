import { useState } from 'react';
import { Twitter, Linkedin, Youtube, Send } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setEmail('');
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About us', href: '/about-us' },
    { name: 'Services', href: '/service' },
    { name: 'Blog', href: '/blogs' },
    { name: 'Contact Us', href: '/contact-us' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pt-20 pb-10 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-cyan-500 rounded-full blur-3xl" />
      </div>

      {/* Footer content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand info */}
          <div className="space-y-6 text-center md:text-left">
            <a href="/" className="inline-block">
              <img
                src="/images/logo.png"
                alt="XYROO Logo"
                className="h-12 w-auto mx-auto md:mx-0"
              />
            </a>
            <p className="text-gray-400 max-w-sm mx-auto md:mx-0">
              XYROO is a technology firm specialized in custom software, mobile & web apps, ERP/CRM, and more.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              {[
                { Icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { Icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-cyan-400 text-cyan-400 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-all duration-300 shadow-[0_0_8px_#06b6d4]"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

      {/* Navigation links */}
<div className="text-center md:text-left">
  <ul className="grid grid-cols-2 gap-x-8 gap-y-3 justify-items-center md:justify-items-start">
    {navLinks.map((link) => (
      <li key={link.name}>
        <a
          href={link.href}
          className="text-gray-400 hover:text-white transition-colors duration-300"
        >
          {link.name}
        </a>
      </li>
    ))}
  </ul>
</div>


          {/* Newsletter */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-4 text-white">
              Subscribe to our Newsletter
            </h3>
            <p className="text-gray-400 mb-6">
              Get the latest updates and offers delivered to your inbox.
            </p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full px-4 py-2 rounded-lg bg-transparent border border-gray-700 text-gray-300 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all duration-300"
              >
                <span>Subscribe</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
            {isSubmitted && (
              <div className="mt-3 p-3 bg-green-900/20 border border-green-600 rounded-lg text-green-400 text-sm">
                Thank you for subscribing!
              </div>
            )}
            <p className="text-xs text-gray-500 mt-4">
              By subscribing you agree to our{' '}
              <a href="#" className="text-cyan-400 hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-3">
            <p className="text-center md:text-left">
              All Rights Reserved. | Designed by{' '}
              <a href="#" className="text-cyan-400 hover:underline">
                XYROO
              </a>
            </p>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors duration-300"
            >
              • Privacy Policy
            </a>
          </div>
        </div>

        {/* Large glowing XYROO text */}
        <div className="relative mt-10 flex justify-center overflow-hidden">
          <h1
            className="font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent select-none"
            style={{
              width: '75%',
              fontSize: 'clamp(3rem, 10vw, 8rem)',
              opacity: 0.1,
              textAlign: 'center',
              textShadow:
                '0 0 10px rgba(34,211,238,0.25), 0 0 25px rgba(56,189,248,0.2), 0 0 45px rgba(14,165,233,0.15)',
              animation: 'softGlow 4s ease-in-out infinite alternate',
            }}
          >
            XYROO
          </h1>
          <style>
            {`
              @keyframes softGlow {
                0% {
                  text-shadow: 0 0 8px rgba(34,211,238,0.2), 0 0 16px rgba(56,189,248,0.1);
                  opacity: 0.08;
                }
                50% {
                  text-shadow: 0 0 20px rgba(34,211,238,0.4), 0 0 40px rgba(56,189,248,0.3);
                  opacity: 0.12;
                }
                100% {
                  text-shadow: 0 0 12px rgba(34,211,238,0.25), 0 0 24px rgba(56,189,248,0.2);
                  opacity: 0.1;
                }
              }
            `}
          </style>
        </div>
      </div>
    </footer>
  );
}
