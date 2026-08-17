import React, { useState } from 'react';

export default function EnrollModal({ isOpen, onClose, showToast }) {
  const redirectUrl = "https://the-social-dev.vercel.app/";

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    program: 'Muscle Build Up Training'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast(`Redirecting ${formData.fullName} to Freak Gym Social...`);
    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#080808] border border-brand/40 text-white rounded-lg max-w-lg w-full p-8 relative shadow-2xl animate-fade-in">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-brand focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand font-oswald block mb-1">
            Freak Gym Registration
          </span>
          <h2 className="text-3xl font-oswald font-extrabold uppercase tracking-wide">
            Start Your <span className="text-brand">Journey</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-medium">
            Fill out your details to get instant access & connect with our team.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-oswald font-bold uppercase tracking-wider text-gray-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Alex Mercer"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full bg-[#121212] border border-white/10 rounded-sm p-3 text-sm text-white focus:outline-none focus:border-brand font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-oswald font-bold uppercase tracking-wider text-gray-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="alex@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-[#121212] border border-white/10 rounded-sm p-3 text-sm text-white focus:outline-none focus:border-brand font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-oswald font-bold uppercase tracking-wider text-gray-300 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              required
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-[#121212] border border-white/10 rounded-sm p-3 text-sm text-white focus:outline-none focus:border-brand font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-oswald font-bold uppercase tracking-wider text-gray-300 mb-1">
              Select Program
            </label>
            <select
              value={formData.program}
              onChange={(e) => setFormData({ ...formData, program: e.target.value })}
              className="w-full bg-[#121212] border border-white/10 rounded-sm p-3 text-xs text-white focus:outline-none focus:border-brand font-oswald uppercase"
            >
              <option>Weight Loss Training</option>
              <option>Muscle Build Up Training</option>
              <option>Zumba</option>
              <option>Steam Bath</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-brand text-black font-oswald font-extrabold py-4 text-center uppercase tracking-widest hover:bg-brand-red hover:text-white transition-all rounded-sm shadow-lg mt-6"
          >
            Submit & Join Now
          </button>
        </form>
      </div>
    </div>
  );
}
