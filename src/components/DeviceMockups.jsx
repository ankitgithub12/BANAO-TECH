import React from 'react';
import Card from './Card';

const DeviceMockups = () => {
  return (
    <section className="py-20 relative overflow-hidden bg-[color:--color-bg-main]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Responsive Designs</h2>
          <p className="opacity-50 max-w-2xl mx-auto">
            Our templates are meticulously crafted to look stunning on every device.
            From large desktops to the most compact mobile screens.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Tablet Mockup */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-2xl rounded-[40px] group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-[color:--color-surface] border border-[color:--color-border-main] rounded-[40px] p-6 shadow-2xl overflow-hidden aspect-[4/3]">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[color:--color-overlay] to-transparent"></div>
              <div className="flex flex-col h-full">
                <div className="h-6 flex items-center justify-center mb-4">
                  <div className="w-12 h-1.5 bg-[color:--color-border-main] rounded-full"></div>
                </div>
                <div className="flex-1 bg-[color:--color-overlay] rounded-2xl border border-[color:--color-border-main] p-4 flex flex-col gap-4 shadow-inner">
                  <div className="h-8 w-1/3 bg-[color:--color-border-main] rounded-lg"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 bg-[color:--color-border-main]/50 rounded-xl border border-[color:--color-border-main]"></div>
                    <div className="h-32 bg-[color:--color-border-main]/50 rounded-xl border border-[color:--color-border-main]"></div>
                  </div>
                  <div className="flex-1 bg-[color:--color-border-main]/50 rounded-xl border border-[color:--color-border-main]"></div>
                </div>
              </div>
            </div>
            <p className="text-center mt-6 font-bold text-xl">Tablet Mockup</p>
          </div>

          {/* Phone Mockup */}
          <div className="relative group max-w-sm mx-auto">
            <div className="absolute -inset-4 bg-primary-purple opacity-20 blur-2xl rounded-[50px] group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-[color:--color-surface] border border-[color:--color-border-main] rounded-[50px] p-4 shadow-2xl overflow-hidden aspect-[9/19]">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[color:--color-overlay] to-transparent"></div>
              <div className="flex flex-col h-full">
                <div className="h-10 flex items-center justify-center">
                  <div className="w-20 h-5 bg-[color:--color-bg-main] rounded-b-2xl"></div>
                </div>
                <div className="flex-1 bg-[color:--color-overlay] rounded-[36px] border border-[color:--color-border-main] m-1 p-6 flex flex-col gap-6 shadow-inner">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary"></div>
                  <div className="space-y-3">
                    <div className="h-4 w-full bg-[color:--color-border-main] rounded-full"></div>
                    <div className="h-4 w-3/4 bg-[color:--color-border-main] rounded-full"></div>
                  </div>
                  <div className="flex-1 bg-[color:--color-border-main]/50 rounded-2xl border border-[color:--color-border-main]"></div>
                  <div className="h-12 w-full bg-primary-purple/10 border border-primary-purple/20 rounded-xl"></div>
                </div>
              </div>
            </div>
            <p className="text-center mt-6 font-bold text-xl">Phone Mockup</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeviceMockups;
