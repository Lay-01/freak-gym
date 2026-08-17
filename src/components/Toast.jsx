import React from 'react';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 bg-brand text-black font-oswald font-bold px-6 py-3.5 rounded-sm shadow-2xl flex items-center gap-3 animate-bounce">
      <svg className="w-5 h-5 text-black shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
      </svg>
      <span className="text-sm tracking-wider uppercase">{message}</span>
    </div>
  );
}
