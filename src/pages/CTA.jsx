import React from 'react';
import Button from '../components/Button';

const CTA = () => {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto rounded-[40px] bg-gradient-primary p-12 md:p-20 relative overflow-hidden flex flex-col items-center md:items-start text-center md:text-left shadow-2xl">
        {/* World Map Background Placeholder */}
        <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none flex items-center justify-end p-10 hidden md:flex">
          {/* Using a svg placeholder for the map */}
          <svg width="600" height="400" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
            <path d="M100 200 Q 200 100 300 200 T 500 200" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5" />
            <circle cx="100" cy="200" r="4" fill="currentColor" />
            <circle cx="300" cy="200" r="4" fill="currentColor" />
            <circle cx="500" cy="200" r="4" fill="currentColor" />
          </svg>
        </div>

        <div className="relative z-10 max-w-xl text-white">
          <span className="opacity-80 uppercase tracking-widest text-sm font-bold mb-4 block">www.inkyy.com</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
            Feel Free to Join our 15 Days Free Trial
          </h2>
          <Button variant="dark" className="px-10 py-4 text-lg">
            Start your trial
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
