import React from 'react';

export default function Counters() {
  const bgImg = "gymui.pdthemes.de/html/assets/images/photo-1571019613454-1cb2f99b2d8b.jpg";

  const counterItems = [
    { number: '15K+', label: 'Happy Members', brand: true },
    { number: '200+', label: 'Expert Trainers', brand: false },
    { number: '50+', label: 'Gym Locations', brand: false },
    { number: '30+', label: 'Years Legacy', brand: true }
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden border-t border-white/5">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImg}
          alt="Gym Background"
          className="w-full h-full object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-black/85 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {counterItems.map((item, idx) => (
          <div key={idx} className="p-4 group">
            <span
              className={`text-5xl sm:text-6xl font-oswald font-extrabold block leading-none tracking-tight group-hover:scale-110 transition-transform duration-300 ${
                item.brand ? 'text-brand' : 'text-white'
              }`}
            >
              {item.number}
            </span>
            <div
              className={`w-10 h-[2px] mx-auto my-4 transition-all duration-300 group-hover:w-16 ${
                item.brand ? 'bg-brand' : 'bg-white/30'
              }`}
            ></div>
            <p className="text-xs sm:text-sm text-gray-300 uppercase tracking-widest font-bold font-oswald">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
