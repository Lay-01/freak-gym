import React from 'react';

export default function PricingSection({ setIsEnrollOpen }) {
  // Exactly 4 tiers per checklist item 6
  const tiers = [
    {
      id: 1,
      name: 'The Spark',
      duration: '1 Month',
      price: '₹2,000',
      recommended: false,
      features: ['Full Gym Floor Access', 'Locker Room Access', 'Cardio & Strength Zone', 'Standard Trainer Support']
    },
    {
      id: 2,
      name: 'The Grind',
      duration: '4 Months',
      price: '₹4,000',
      recommended: false,
      features: ['All Tier 1 Benefits', 'Free Body Composition Test', '1 Personal Coaching Session', 'Steam Bath Access (2x/mo)']
    },
    {
      id: 3,
      name: 'The Transformation',
      duration: '6 Months',
      price: '₹5,000',
      recommended: true, // Marked visually as Most Popular / Recommended per checklist
      features: ['All Tier 2 Benefits', 'Unlimited Steam Bath Access', 'Zumba & Group Classes', 'Custom Diet & Workout Chart']
    },
    {
      id: 4,
      name: 'Freak Mode',
      duration: '1 Year',
      price: '₹8,000',
      recommended: false,
      features: ['24/7 VIP Access', 'Unlimited All Services', 'Personalized Trainer Assignment', 'Free Freak Gym Merchandise']
    }
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              Membership Plans
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-oswald font-extrabold uppercase leading-tight tracking-wide text-white">
            Choose Your <span className="text-brand">Membership</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto mt-3">
            Simple, transparent pricing with zero hidden fees. Pick your tier and start training today.
          </p>
        </div>

        {/* 4 Tier Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-[#0a0a0a] rounded-md p-8 border transition-all duration-300 flex flex-col justify-between shadow-2xl ${
                tier.recommended
                  ? 'border-brand ring-2 ring-brand/40 scale-105 bg-[#0f1a12]'
                  : 'border-white/10 hover:border-brand/40'
              }`}
            >
              {tier.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand text-black font-oswald font-extrabold text-xs uppercase px-4 py-1.5 rounded-full shadow-lg tracking-widest whitespace-nowrap">
                  🔥 Most Popular
                </div>
              )}

              <div>
                <span className="text-xs font-oswald font-bold uppercase tracking-widest text-brand block mb-1">
                  {tier.duration} Plan
                </span>
                <h3 className="font-oswald font-extrabold uppercase text-2xl text-white mb-4">
                  {tier.name}
                </h3>

                <div className="my-6 border-y border-white/10 py-6">
                  <span className="text-4xl sm:text-5xl font-oswald font-extrabold text-white block">
                    {tier.price}
                  </span>
                  <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                    For {tier.duration}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 text-xs text-gray-300 font-medium">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2.5">
                      <svg className="w-4 h-4 text-brand shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => setIsEnrollOpen(true)}
                className={`w-full font-oswald font-extrabold uppercase py-3.5 text-sm tracking-widest transition-all rounded-sm shadow-md active:scale-95 ${
                  tier.recommended
                    ? 'bg-brand text-black hover:bg-brand-red hover:text-white'
                    : 'bg-white/10 text-white hover:bg-brand hover:text-black'
                }`}
              >
                Join Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
