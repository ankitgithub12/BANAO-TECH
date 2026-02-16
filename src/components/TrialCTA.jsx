import React from 'react';
import Button from './Button';

const TrialCTA = () => {
  return (
    <section className="py-20 bg-[color:--color-bg-main]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-primary rounded-[40px] p-10 md:p-20 relative overflow-hidden group">
          {/* World Map Mesh Placeholder */}
          <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none overflow-hidden">
            <svg className="absolute -right-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] text-white" viewBox="0 0 100 100" fill="currentColor">
              {/* Simple mesh representation */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
              <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 1" />
              <path d="M50 10 L50 90 M10 50 L90 50 M20 20 L80 80 M80 20 L20 80" stroke="currentColor" strokeWidth="0.1" />
            </svg>
          </div>

          <div className="relative z-10 max-w-xl">
            <p className="text-white/80 uppercase tracking-widest text-sm font-bold mb-4">IN THE PLANET</p>
            <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-10 leading-[1.1]">
              Feel Free to Join our 15 Days Free Trial
            </h2>
            <Button variant="dark" className="px-10 py-4 bg-[color:--color-bg-main] text-white hover:bg-white hover:text-[color:--color-bg-main] transition-colors">
              Join heart table
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrialCTA;
