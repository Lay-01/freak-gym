import React, { useState, useEffect } from 'react';

export default function Header({ activePage, setActivePage, setIsEnrollOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentActiveSection, setCurrentActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Section intersection detection on scroll
      const sections = ['home', 'about', 'services', 'pricing', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setCurrentActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    setCurrentActiveSection(sectionId);
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        const elem = document.getElementById(sectionId);
        if (elem) elem.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const elem = document.getElementById(sectionId);
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    {
      id: 'home',
      label: 'Home',
      action: () => {
        setCurrentActiveSection('home');
        setActivePage('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setMobileMenuOpen(false);
      }
    },
    { id: 'about', label: 'About Us', action: () => scrollToSection('about') },
    { id: 'services', label: 'Services', action: () => scrollToSection('services') },
    { id: 'pricing', label: 'Pricing', action: () => scrollToSection('pricing') },
    { id: 'contact', label: 'Contact Us', action: () => scrollToSection('contact') }
  ];

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 py-3 px-6 ${
        scrolled ? 'bg-[#000000]/95 backdrop-blur-md border-b border-white/10 shadow-2xl' : 'bg-transparent'
      }`}
      id="mainHeader"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Logo with Beast Emblem */}
        <button
          onClick={() => {
            setCurrentActiveSection('home');
            setActivePage('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 text-left focus:outline-none group"
        >
          <img
            src="/logo.svg"
            alt="Freak Gym Logo"
            className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-xl font-oswald font-extrabold tracking-widest text-brand-red uppercase group-hover:text-brand transition-colors">
              FREAK
            </span>
            <span className="text-xs font-oswald font-extrabold tracking-widest text-brand uppercase">
              GYM
            </span>
          </div>
        </button>

        {/* Desktop Navigation - All Items Highlight Neon Green On Hover & Active */}
        <nav className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-wider font-oswald">
          {navLinks.map((link) => {
            const isActive = currentActiveSection === link.id;
            return (
              <button
                key={link.id}
                onClick={link.action}
                className={`transition-all py-1 relative tracking-widest font-oswald hover:text-brand hover:scale-105 border-b-2 ${
                  isActive
                    ? 'text-brand font-extrabold border-brand shadow-sm'
                    : 'text-gray-300 border-transparent hover:border-brand'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsEnrollOpen(true)}
            className="bg-brand text-black font-oswald font-extrabold px-6 py-2.5 text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all rounded-sm shadow-md active:scale-95"
          >
            Join Freak Gym
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden text-gray-300 hover:text-brand focus:outline-none p-1"
          >
            {mobileMenuOpen ? (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#050505] border-b border-white/10 px-6 py-6 mt-3 space-y-3 rounded-b-lg shadow-2xl animate-fade-in">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={link.action}
                className={`text-left text-base font-oswald uppercase tracking-wider py-2 border-b border-white/5 transition-colors ${
                  currentActiveSection === link.id
                    ? 'text-brand font-extrabold'
                    : 'text-gray-300 hover:text-brand'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
