import React from 'react';

export default function Hero({ setIsEnrollOpen }) {
  const heroImage = "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop";

  const scrollToPricing = (e) => {
    e.preventDefault();
    const elem = document.getElementById('pricing');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsEnrollOpen(true);
    }
  };

  return (
    <section id="hero" className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative bg-[#000000] pt-20 overflow-hidden">
      {/* Left Content */}
      <div className="flex items-center px-6 sm:px-12 md:px-16 lg:px-20 py-16 lg:py-24 relative z-10">
        <div className="grid-pattern absolute inset-0 opacity-40 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-xl slide-up">
          {/* Eyebrow with Indie Flower font accent */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 bg-brand rounded-full animate-ping"></div>
            <span className="text-sm font-indie font-bold text-brand tracking-wider">
              #1 Rated Gym in Muscle City
            </span>
          </div>

          {/* H1 Headline featuring geo-keyword */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-oswald font-extrabold uppercase leading-[0.92] mb-8 tracking-wide text-white">
            Unleash Your<br />
            <span className="text-brand">Inner Freak</span>
          </h1>

          {/* Sub-headline */}
          <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-md font-medium">
            Premium equipment, elite training, and zero excuses at the top fitness center in Muscle City.
          </p>

          {/* CTA Button */}
          <div className="flex flex-wrap items-center gap-5 mb-12">
            <a
              href="#pricing"
              onClick={scrollToPricing}
              className="bg-brand text-black font-oswald font-extrabold uppercase text-base px-10 py-4 tracking-widest hover:bg-brand-red hover:text-white hover:shadow-lg transition-all rounded-sm inline-flex items-center gap-3 active:scale-95 shadow-brand/20"
            >
              Start Your Journey
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </a>
          </div>

          {/* Mini Stats Bar */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div>
              <span className="text-3xl sm:text-4xl font-oswald font-extrabold text-brand block leading-none">100%</span>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-1 font-bold">Hardcore</p>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-oswald font-extrabold text-white block leading-none">24/7</span>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-1 font-bold">Access</p>
            </div>
            <div>
              <span className="text-3xl sm:text-4xl font-oswald font-extrabold text-brand block leading-none">Zero</span>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-1 font-bold">Excuses</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Image & Floating Glass Cards */}
      <div className="relative hidden lg:block overflow-hidden min-h-[600px]">
        <img
          src={heroImage}
          alt="Freak Gym athlete training floor in Muscle City Fitness District"
          className="w-full h-full object-cover object-center scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#000000] via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#000000] to-transparent h-40"></div>

        {/* Floating Glass Progress Card */}
        <div className="absolute bottom-16 left-12 glass p-5 rounded-lg max-w-xs shadow-2xl backdrop-blur-md border border-brand/30">
          <div className="flex items-center gap-3.5 mb-2">
            <div className="w-11 h-11 bg-brand rounded-lg flex items-center justify-center text-black shadow-md font-extrabold font-oswald text-xl">
              ⚡
            </div>
            <div>
              <p className="text-sm font-oswald font-bold uppercase tracking-wider text-white">Freak Mode Active</p>
              <p className="text-xs text-brand font-indie font-bold text-base">9,200 calories burned</p>
            </div>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2 mt-3 overflow-hidden">
            <div className="bg-brand h-2 rounded-full transition-all duration-1000" style={{ width: '88%' }}></div>
          </div>
        </div>

        {/* Floating Badge with Indie Flower font styling */}
        <div className="absolute top-36 right-12 glass p-4 rounded-lg text-center shadow-2xl backdrop-blur-md border border-brand/30">
          <span className="text-3xl font-oswald font-extrabold text-brand block leading-none">#1</span>
          <p className="text-sm font-indie text-white font-bold tracking-wider mt-1">Best Gym in Muscle City</p>
        </div>
      </div>
    </section>
  );
}
