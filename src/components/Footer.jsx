import React, { useState } from 'react';

export default function Footer({ setActivePage, showToast }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      showToast(`Subscribed successfully with ${newsletterEmail}!`);
      setNewsletterEmail('');
    }
  };

  const scrollToSection = (sectionId) => {
    setActivePage('home');
    setTimeout(() => {
      const elem = document.getElementById(sectionId);
      if (elem) elem.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="bg-[#000000] text-white pt-20 pb-10 px-6 relative overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 relative z-10">
        {/* Col 1: Brand & Logo */}
        <div>
          <button
            onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3 mb-6 text-left focus:outline-none group"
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
          <p className="text-gray-400 text-xs leading-relaxed mb-6 font-medium">
            Freak Gym is engineered for those serious about transforming their bodies and shattering their limits. Premium equipment, elite training, and zero excuses.
          </p>
          <p className="text-xs text-brand font-oswald font-bold uppercase tracking-wider">
            📍 404 Iron Avenue, Muscle City, Fitness District, 452001
          </p>
          <p className="text-xs text-white font-oswald font-bold uppercase tracking-wider mt-1">
            📞 +91 98765 43210
          </p>
        </div>

        {/* Col 2: Navigation Links (All Highlight Neon Green On Hover) */}
        <div>
          <h4 className="font-oswald font-extrabold uppercase text-lg mb-6 tracking-wider text-white">
            Navigation
          </h4>
          <ul className="space-y-3 text-xs font-oswald font-bold uppercase tracking-wider text-gray-400">
            <li>
              <button onClick={() => { setActivePage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-brand transition-colors">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('about')} className="hover:text-brand transition-colors">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('services')} className="hover:text-brand transition-colors">
                Services
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('pricing')} className="hover:text-brand transition-colors">
                Pricing
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="hover:text-brand transition-colors">
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Hours */}
        <div>
          <h4 className="font-oswald font-extrabold uppercase text-lg mb-6 tracking-wider text-white">
            Working Hours
          </h4>
          <ul className="space-y-3 text-xs font-oswald font-bold text-gray-400">
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Mon – Fri</span>
              <span className="text-brand">05:30 – 24:00</span>
            </li>
            <li className="flex justify-between border-b border-white/5 pb-2">
              <span>Weekends</span>
              <span className="text-brand">06:00 – 22:00</span>
            </li>
            <li className="flex justify-between pb-2">
              <span>24/7 Access</span>
              <span className="text-white">Freak Mode Members</span>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div>
          <h4 className="font-oswald font-extrabold uppercase text-lg mb-6 tracking-wider text-white">
            Newsletter
          </h4>
          <p className="text-xs text-gray-400 mb-4 font-medium">
            Join the Freak Gym newsletter for workout tips & gear drops.
          </p>
          <form onSubmit={handleSubscribe} className="flex border border-white/20 rounded-sm overflow-hidden focus-within:border-brand">
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              className="bg-transparent text-xs p-3 w-full focus:outline-none text-white placeholder-gray-500 font-sans"
            />
            <button
              type="submit"
              className="bg-brand text-black font-extrabold uppercase text-xs px-4 font-oswald hover:bg-white transition shrink-0"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 relative z-10 font-medium">
        <p>© 2026 Freak Gym. All Rights Reserved.</p>
        <p className="text-brand font-oswald uppercase font-bold tracking-wider mt-2 md:mt-0">
          Unleash Your Inner Freak
        </p>
      </div>

      {/* Giant Watermark Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full text-center z-0 pointer-events-none select-none">
        <h1 className="text-[9rem] md:text-[15rem] font-oswald font-extrabold text-white/[0.015] leading-none tracking-tighter uppercase">
          FREAK GYM
        </h1>
      </div>
    </footer>
  );
}
