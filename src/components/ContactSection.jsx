import React from 'react';

export default function ContactSection() {
  const whatsappUrl = "https://the-social-dev.vercel.app/";

  return (
    <section id="contact" className="py-24 px-6 bg-[#000000] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-2 h-2 bg-brand rounded-full"></div>
            <span className="text-sm font-indie font-bold text-brand tracking-wider">
              Visit Our Location
            </span>
            <div className="w-2 h-2 bg-brand rounded-full"></div>
          </div>
          <h2 className="text-4xl md:text-6xl font-oswald font-extrabold uppercase leading-tight text-white">
            Find Freak Gym <span className="text-brand">In Muscle City</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-md mx-auto mt-2">
            Located conveniently on Iron Avenue with dedicated parking, state-of-the-art facilities, and 24/7 VIP access.
          </p>
        </div>

        {/* Main Contact & WhatsApp Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Information & NAP Details */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-5">
              {/* Address Card */}
              <div className="flex items-start gap-4 p-6 bg-[#0a0a0a] rounded-md border border-white/10 hover:border-brand/40 transition-colors shadow-xl">
                <div className="w-12 h-12 bg-brand rounded-md flex items-center justify-center text-black shrink-0 font-bold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-oswald font-bold uppercase text-lg text-white">Official Gym Address</h3>
                  <p className="text-sm text-gray-300 mt-1 leading-relaxed font-medium">
                    404 Iron Avenue, Muscle City, Fitness District, 452001
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-start gap-4 p-6 bg-[#0a0a0a] rounded-md border border-white/10 hover:border-brand/40 transition-colors shadow-xl">
                <div className="w-12 h-12 bg-brand rounded-md flex items-center justify-center text-black shrink-0 font-bold">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-oswald font-bold uppercase text-lg text-white">Phone Support & Bookings</h3>
                  <p className="text-base font-oswald font-bold text-brand mt-0.5">+91 98765 43210</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct Action Card */}
            <div className="bg-[#0a0a0a] p-8 rounded-lg border border-brand/30 shadow-2xl text-center space-y-5">
              <div className="w-16 h-16 bg-brand/10 border-2 border-brand rounded-full flex items-center justify-center mx-auto text-3xl shadow-lg">
                💬
              </div>

              <div>
                <h3 className="text-2xl font-oswald font-extrabold uppercase text-white mb-1">
                  Instant WhatsApp Inquiry
                </h3>
                <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed">
                  Chat directly with our head trainers in Muscle City for instant trial pass confirmation & membership details.
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full bg-[#25D366] text-black font-oswald font-extrabold text-base py-4 px-8 uppercase tracking-widest hover:bg-brand transition-all rounded-sm shadow-lg active:scale-95"
              >
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.099 4.019 4.048-1.061z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive Embedded Google Maps Frame per Local SEO Checklist */}
          <div className="w-full h-full min-h-[400px] bg-[#0a0a0a] rounded-lg overflow-hidden border border-white/10 shadow-2xl relative">
            <iframe
              title="Freak Gym Location Map in Muscle City"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14719.82470123512!2d75.8577!3d22.7196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQzJzEwLjYiTiA3NcKwNTEnMjcuNyJF!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(100%) invert(90%) contrast(120%)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[400px]"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
