import React from 'react';

export default function ServicesSection() {
  const redirectUrl = "https://the-social-dev.vercel.app/";

  // Exactly 4 service items
  const services = [
    {
      id: 1,
      title: 'Weight Loss Training',
      desc: 'High-intensity cardio and tailored routines to shed fat effectively.',
      image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1200&auto=format&fit=crop',
      icon: '🔥'
    },
    {
      id: 2,
      title: 'Muscle Build Up Training',
      desc: 'Hypertrophy-focused lifting programs with access to heavy free weights.',
      image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop',
      icon: '🏋️‍♂️'
    },
    {
      id: 3,
      title: 'Zumba',
      desc: 'High-energy, rhythm-based group fitness classes to burn calories while having a blast.',
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
      icon: '💃'
    },
    {
      id: 4,
      title: 'Steam Bath',
      desc: 'Recover and detoxify in our premium steam rooms after a grueling session.',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=1200&auto=format&fit=crop',
      icon: '♨️'
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-[#000000] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              Our Services
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-oswald font-extrabold uppercase leading-tight tracking-wide text-white">
            Freak Gym <span className="text-brand">Services</span>
          </h2>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((item) => (
            <div
              key={item.id}
              className="bg-[#0a0a0a] rounded-md overflow-hidden border border-white/10 group hover:border-brand/60 transition-all duration-500 shadow-xl flex flex-col justify-between hover:-translate-y-1.5"
            >
              <div className="relative overflow-hidden h-52">
                <img
                  src={item.image}
                  alt={`Freak Gym ${item.title} in Muscle City`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                <span className="absolute top-4 left-4 w-10 h-10 bg-brand text-black rounded-md flex items-center justify-center text-xl shadow-lg font-bold">
                  {item.icon}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-oswald font-extrabold uppercase text-xl text-white mb-3 group-hover:text-brand transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>

                <a
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 text-center w-full bg-white/10 text-white font-oswald font-bold uppercase text-xs py-3 hover:bg-brand hover:text-black transition-colors rounded-xs tracking-wider block"
                >
                  Book Session
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
