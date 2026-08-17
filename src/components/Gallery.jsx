import React from 'react';

export default function Gallery({ setLightboxImage }) {
  const images = [
    {
      id: 1,
      title: 'Main Training Floor',
      src: 'gymui.pdthemes.de/html/assets/images/photo-1534438327276-14e5300c3a48.jpg',
      large: true
    },
    {
      id: 2,
      title: 'Weight Room Area',
      src: 'gymui.pdthemes.de/html/assets/images/photo-1571019614242-c5c5dee9f50b.jpg',
      large: false
    },
    {
      id: 3,
      title: 'Mindful Yoga Studio',
      src: 'gymui.pdthemes.de/html/assets/images/photo-1518611012118-696072aa579a.jpg',
      large: false
    },
    {
      id: 4,
      title: 'Cardio Endurance Zone',
      src: 'gymui.pdthemes.de/html/assets/images/photo-1540497077202-7c8a3999166f.jpg',
      large: false
    },
    {
      id: 5,
      title: 'Professional Boxing Ring',
      src: 'gymui.pdthemes.de/html/assets/images/photo-1593079831268-3381b0db4a77.jpg',
      large: false
    }
  ];

  return (
    <section id="gallery" className="py-24 px-6 bg-[#0f0f0f] relative overflow-hidden border-t border-white/5">
      {/* Background Watermark Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <span className="text-[14rem] sm:text-[20rem] font-oswald font-extrabold leading-none tracking-tighter text-white">
          GALLERY
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald">
              Our Facility
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-oswald font-extrabold uppercase leading-tight tracking-wide">
            Inside gym<span className="text-brand">ui</span>
          </h2>
        </div>

        {/* Gallery Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className={`relative group overflow-hidden rounded-md cursor-pointer shadow-lg border border-white/10 ${
                item.large ? 'sm:col-span-2 sm:row-span-2 min-h-[350px] sm:min-h-[420px]' : 'h-52'
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-xs text-brand font-oswald font-bold uppercase tracking-widest mb-1">
                  Click to Expand
                </span>
                <h3 className="font-oswald font-bold uppercase text-lg sm:text-xl text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
