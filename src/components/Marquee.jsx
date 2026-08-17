import React from 'react';

export default function Marquee() {
  const marqueeItems = [
    '10+ Years of Experience',
    'Become A Team Member',
    'Hurry up to Join 70% Discount',
    'Certified Gym Trainers',
    '24/7 Facility Access',
    'Custom Workout Plans'
  ];

  // Repeat for continuous seamless scroll loop
  const repeatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <div className="bg-brand py-4 border-y border-black/10 marquee-container overflow-hidden shadow-inner">
      <div className="marquee-content font-oswald font-extrabold uppercase tracking-widest text-sm sm:text-base flex gap-10 items-center text-black select-none">
        {repeatedItems.map((item, idx) => (
          <span key={idx} className="flex items-center gap-10 shrink-0">
            <span>• {item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
