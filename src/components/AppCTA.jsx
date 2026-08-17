import React from 'react';

export default function AppCTA() {
  const phoneBg = "gymui.pdthemes.de/html/assets/images/photo-1534438327276-14e5300c3a48.jpg";

  return (
    <section className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
      {/* Curved Background Shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand/5 rounded-l-[120px] hidden lg:block pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Column Text & Store Links */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              Mobile App
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-oswald font-extrabold uppercase leading-tight mb-6 tracking-wide">
            Train Anywhere With<br />
            Our <span className="text-brand">Mobile App</span>
          </h2>

          <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-md">
            Track your workouts, book classes instantly, follow custom meal plans, and connect with your dedicated coach — all from your phone. Available on iOS and Android.
          </p>

          <div className="flex flex-wrap gap-4">
            {/* App Store Button */}
            <a
              href="#appstore"
              onClick={(e) => e.preventDefault()}
              className="bg-white text-black rounded-lg px-6 py-3.5 flex items-center gap-3 hover:bg-brand hover:scale-105 transition-all shadow-md group"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none opacity-70 font-medium">Download on the</p>
                <p className="text-sm font-bold font-oswald leading-tight tracking-wider">App Store</p>
              </div>
            </a>

            {/* Google Play Button */}
            <a
              href="#playstore"
              onClick={(e) => e.preventDefault()}
              className="bg-white text-black rounded-lg px-6 py-3.5 flex items-center gap-3 hover:bg-brand hover:scale-105 transition-all shadow-md group"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.396 13l2.302-2.492zM5.864 2.658L16.8 9.008l-2.302 2.285L5.864 2.658z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] leading-none opacity-70 font-medium">Get it on</p>
                <p className="text-sm font-bold font-oswald leading-tight tracking-wider">Google Play</p>
              </div>
            </a>
          </div>
        </div>

        {/* Right Column Phone Mockup */}
        <div className="flex justify-center">
          <div className="relative">
            {/* Phone Frame */}
            <div className="w-64 sm:w-72 h-[480px] sm:h-[520px] bg-[#141414] rounded-[2.8rem] border-4 border-white/20 overflow-hidden shadow-2xl relative">
              <img
                src={phoneBg}
                alt="App Interface"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col items-center justify-center p-6 text-center">
                <div className="w-16 h-16 bg-brand rounded-full flex items-center justify-center mb-4 text-black font-extrabold text-2xl font-oswald shadow-lg animate-bounce">
                  G
                </div>
                <h3 className="font-oswald font-bold uppercase text-2xl text-white tracking-wider">
                  gym<span className="text-brand">ui</span> App
                </h3>
                <p className="text-xs text-gray-400 mt-2 font-medium">Your personal digital trainer</p>
                <div className="mt-8 bg-brand/20 border border-brand/40 text-brand text-xs font-oswald font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                  Active Session: Leg Day
                </div>
              </div>
            </div>

            {/* Floating Glass Calorie Badge */}
            <div className="absolute -top-4 -right-6 glass py-2.5 px-5 rounded-xl text-xs font-bold shadow-2xl border border-white/20 backdrop-blur-md animate-pulse">
              <span className="text-brand text-sm font-oswald font-extrabold">+2,450</span>{' '}
              <span className="text-gray-300">cal burned today</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
