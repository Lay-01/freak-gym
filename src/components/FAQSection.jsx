import React, { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How much do gym memberships cost at Freak Gym in Muscle City?',
      answer:
        'Our membership plans in Muscle City start at ₹2,000 for 1 month ("The Spark"). We also offer discounted 4-month (₹4,000), 6-month ("The Transformation" - ₹5,000), and 1-Year VIP ("Freak Mode" - ₹8,000) packages with zero hidden fees.'
    },
    {
      question: 'Are there any hidden contract lock-in fees or cancellation penalties?',
      answer:
        'No! At Freak Gym, we believe in 100% transparency. You choose your duration (1M, 4M, 6M, or 1Y) upfront. There are no surprise automatic renewals or cancellation penalties.'
    },
    {
      question: 'What are the timings for Zumba and Steam Bath amenities?',
      answer:
        'Zumba group fitness classes run every Monday, Wednesday, and Friday at 07:00 AM and 05:00 PM. Premium Steam Bath recovery rooms are open daily from 06:00 AM to 10:00 PM.'
    },
    {
      question: 'Is 24/7 facility access available at the Muscle City location?',
      answer:
        'Yes! All 1-Year "Freak Mode" members get 24/7 secure biometric keycard access to train whenever suits their schedule.'
    },
    {
      question: 'How do I claim a free 7-day trial pass?',
      answer:
        'Click "Join Freak Gym" or "Chat on WhatsApp" anywhere on our site to register your name and phone number. Our coaches in Muscle City will activate your 7-day trial pass instantly.'
    }
  ];

  const toggleFAQ = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 px-6 bg-[#050505] relative border-t border-white/5">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-sm font-indie font-bold text-brand tracking-wider">
              Common Questions
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-oswald font-extrabold uppercase leading-tight text-white">
            Muscle City <span className="text-brand">Super FAQ</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto mt-2">
            Everything you need to know about memberships, amenities, and training at Freak Gym.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-[#0a0a0a] rounded-md border border-white/10 overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none"
              >
                <h3 className="font-oswald font-bold uppercase text-lg text-white">
                  {faq.question}
                </h3>
                <span className="text-brand font-bold text-xl shrink-0">
                  {openIndex === idx ? '−' : '+'}
                </span>
              </button>

              {openIndex === idx && (
                <div className="px-6 pb-6 text-sm text-gray-300 leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
