import React from 'react';

export default function LightboxModal({ image, onClose }) {
  if (!image) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full max-h-[85vh] overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-[#0e0e0e]"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/70 text-white hover:text-brand p-2 rounded-full z-10 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <img
          src={image.src}
          alt={image.title}
          className="w-full h-full max-h-[75vh] object-contain mx-auto"
        />
        <div className="p-4 bg-[#141414] text-center border-t border-white/10">
          <h3 className="font-oswald font-bold uppercase text-lg text-white">{image.title}</h3>
          <p className="text-xs text-brand font-medium uppercase tracking-wider mt-0.5">gymui Facility Snapshot</p>
        </div>
      </div>
    </div>
  );
}
