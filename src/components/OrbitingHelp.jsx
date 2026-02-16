import React from 'react';
import Button from './Button';

const OrbitingHelp = () => {
  const icons = [
    { color: 'bg-orange-500', pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2', delay: '0s' },
    { color: 'bg-yellow-400', pos: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2', delay: '1.5s' },
    { color: 'bg-blue-500', pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2', delay: '3s' },
    { color: 'bg-primary-purple', pos: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2', delay: '4.5s' },
  ];

  return (
    <section className="py-32 bg-[color:--color-surface]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 relative flex justify-center">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Concentric circles */}
            <div className="absolute inset-0 border border-[color:--color-border-subtle] rounded-full"></div>
            <div className="absolute inset-10 border border-[color:--color-border-main] rounded-full flex items-center justify-center">
              <div className="w-16 h-16 rounded-2xl bg-[color:--color-surface] border border-[color:--color-border-main] flex items-center justify-center shadow-2xl">
                <span className="text-[color:--color-text-main] font-bold text-3xl">S</span>
              </div>
            </div>

            {/* Orbiting Icons */}
            <div className="absolute inset-0 animate-[spin_10s_linear_infinite]">
              {icons.map((icon, i) => (
                <div key={i} className={`absolute ${icon.pos} w-12 h-12 rounded-full ${icon.color} border-4 border-[color:--color-bg-main] flex items-center justify-center`}>
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            We're here to guide and help you at all times
          </h2>
          <p className="text-[color:--color-text-secondary] mb-10 text-lg leading-relaxed">
            A good design is not only aesthetically pleasing, but also functional.
            It should be able to solve the problem and serve the purpose.
          </p>
          <Button variant="primary" className="px-10 py-4">Download</Button>
        </div>
      </div>
    </section>
  );
};

export default OrbitingHelp;
