import React, { useState } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote:
        "gymui didn't just transform my body — it transformed my entire mindset. I walk taller, I think bigger, I live bolder every single day.",
      name: 'Jessica Torres',
      role: 'Professional Athlete',
      avatar: 'gymui.pdthemes.de/html/assets/images/photo-1534528741775-53994a69daeb.jpg'
    },
    {
      id: 2,
      quote:
        'The community here is incredible. Everyone from the world-class coaches to fellow members pushes you to break your personal records.',
      name: 'Robert Kim',
      role: 'Fitness Enthusiast',
      avatar: 'gymui.pdthemes.de/html/assets/images/photo-1506794778202-cad84cf45f1d.jpg'
    },
    {
      id: 3,
      quote:
        'The state-of-the-art facility equipment and recovery zones are top-tier. I achieved my peak physique in just 6 months of training.',
      name: 'Alexandra Hayes',
      role: 'Marathon Runner',
      avatar: 'gymui.pdthemes.de/html/assets/images/photo-1494790108377-be9c29b29330.jpg'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[currentIndex];

  return (
    <section className="relative py-28 px-6 overflow-hidden bg-[#0a0a0a] border-t border-white/5">
      {/* Background Subtle Photo */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none z-0">
        <img
          src="gymui.pdthemes.de/html/assets/images/photo-1534438327276-14e5300c3a48.jpg"
          alt="Testimonial background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Quote Symbol */}
        <div className="text-brand text-7xl font-oswald leading-none mb-4 select-none animate-pulse">
          "
        </div>

        {/* Dynamic Quote Text */}
        <p className="text-2xl sm:text-3xl md:text-4xl font-oswald uppercase leading-snug tracking-wide mb-10 text-white min-h-[120px] flex items-center justify-center transition-all duration-500">
          {current.quote}
        </p>

        {/* Author Avatar & Details */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <img
            src={current.avatar}
            alt={current.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-brand shadow-lg"
          />
          <div className="text-left">
            <h4 className="font-oswald font-bold uppercase text-lg text-white leading-tight">
              {current.name}
            </h4>
            <p className="text-xs text-brand font-medium uppercase tracking-wider">
              {current.role}
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-brand hover:text-black hover:border-brand transition-all shadow-md active:scale-90"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-brand hover:text-black hover:border-brand transition-all shadow-md active:scale-90"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
