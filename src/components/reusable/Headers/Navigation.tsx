import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePath, setActivePath] = useState('/');

  // Scroll background effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    setActivePath(window.location.pathname);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact-us' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-slate-950/90 backdrop-blur-lg shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Centered Desktop Navigation */}
          <div className="hidden lg:flex flex-1 justify-center space-x-10">
            {navLinks.map((link) => {
              const isActive = activePath === link.href;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  className={`relative font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-300 hover:text-white'
                  }`}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                >
                  {link.name}

                  {/* Underline */}
                  <motion.span
                    variants={{
                      rest: { scaleX: isActive ? 1 : 0, opacity: isActive ? 1 : 0 },
                      hover: { scaleX: 1, opacity: 1 },
                    }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="absolute left-0 bottom-[-4px] h-[2px] w-full bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400 rounded-full origin-center"
                    style={{ scaleX: isActive ? 1 : 0 }}
                  />
                </motion.a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800"
          >
            <div className="px-6 py-4 space-y-3">
              {navLinks.map((link) => {
                const isActive = activePath === link.href;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    className={`block font-medium transition-all duration-300 ${
                      isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                    }`}
                    whileHover={{ x: 6 }}
                    onClick={() => {
                      setIsOpen(false);
                      setActivePath(link.href);
                    }}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
