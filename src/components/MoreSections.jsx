import React from 'react';
import Button from './Button';

const MoreSections = () => {
  return (
    <section className="py-32 bg-[color:--color-bg-main] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[color:--color-glow] blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center text-center relative z-10">
        <h2 className="text-6xl md:text-8xl font-bold mb-10 tracking-tight">More Sections</h2>
        <Button variant="primary" className="px-10 py-5 text-xl">
          Download Template
        </Button>
      </div>
    </section>
  );
};

export default MoreSections;
