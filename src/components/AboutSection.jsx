import React from 'react';

export default function AboutSection({ setIsEnrollOpen }) {
  const aboutImg = "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop";

  return (
    <section id="about" className="py-24 px-6 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* Left Dark-Toned Gym Aesthetic Imagery */}
        <div className="relative rounded-md overflow-hidden border border-brand/30 shadow-2xl group">
          <img
            src={aboutImg}
            alt="Freak Gym Dark Aesthetic Training Facility"
            className="w-full h-[450px] object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
          <div className="absolute bottom-6 left-6 glass p-5 rounded-sm border border-brand/30">
            <p className="text-3xl font-oswald font-extrabold text-brand">Zero Shortcuts</p>
            <p className="text-xs text-gray-300 font-bold uppercase tracking-widest">100% Sweat & Results</p>
          </div>
        </div>

        {/* Right Content Replacement per Checklist */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              About Freak Gym
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-oswald font-extrabold uppercase leading-tight mb-6 text-white">
            Built For The <span className="text-brand">Dedicated</span>
          </h2>

          {/* Exact Copy per Checklist Item 4 */}
          <blockquote className="text-gray-200 text-base sm:text-lg leading-relaxed mb-8 p-6 bg-[#0a0a0a] border-l-4 border-brand rounded-r-md shadow-lg">
            "Welcome to Freak Gym. We don't believe in shortcuts; we believe in sweat, discipline, and results. Our facility is engineered for those serious about transforming their bodies and shattering their limits. State-of-the-art equipment, expert coaching, and a relentless community. Come put in the work."
          </blockquote>

          <div className="flex gap-4">
            <button
              onClick={() => setIsEnrollOpen(true)}
              className="bg-brand text-black font-oswald font-extrabold uppercase text-sm px-8 py-3.5 tracking-widest hover:bg-brand-red hover:text-white transition-all rounded-sm shadow-md"
            >
              Put In The Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
