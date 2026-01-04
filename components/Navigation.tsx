import React, { useState, useEffect } from 'react';
import { Menu, X } from './Icons';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Process', href: '#process' },
    { name: 'Services', href: '#pricing' },
    { name: 'Work', href: '#work' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-200/50 py-3' : 'bg-transparent py-5'
        }`}
    >
      <div className="w-full px-6 md:px-12 lg:px-20 flex items-center justify-between">
        <a href="#" className="z-50 flex items-end gap-0.5">
          <img src="/g-logo.png" alt="G" className="h-8 md:h-10" />
          <span className="flex text-xs md:text-sm font-bold tracking-tight text-ios-text pb-0.5">
            <span className="animate-letter letter-delay-1">W</span>
            <span className="animate-letter letter-delay-2">E</span>
            <span className="animate-letter letter-delay-3">B</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-ios-subtext hover:text-ios-text transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="bg-ios-text text-white px-5 py-2 rounded-full text-sm font-medium hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg shadow-black/10"
          >
            Start Project
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden z-50 p-2 text-ios-text"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center space-y-8 transition-opacity duration-300 md:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-2xl font-semibold text-ios-text"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="bg-ios-pink text-white px-8 py-3 rounded-full text-lg font-medium shadow-xl shadow-ios-pink/20"
          >
            Start Project
          </a>
        </div>
      </div>
    </nav>
  );
};