import React from 'react';
import Button from './Button';
import Input from './Input';

const ContactSection = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-[color:--color-bg-main]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-20">
        <div className="flex-1 relative flex justify-center">
          {/* Wireframe Globe Placeholder */}
          <div className="w-80 h-80 md:w-[500px] md:h-[500px] relative">
            <div className="absolute inset-0 rounded-full border border-[color:--color-border-main] animate-[spin_20s_linear_infinite]">
              {/* Latitude/Longitude lines */}
              {[...Array(6)].map((_, i) => (
                <div key={i} className="absolute inset-0 border border-[color:--color-border-main]/50 rounded-full" style={{ transform: `rotateY(${i * 30}deg)` }}></div>
              ))}
              {[...Array(6)].map((_, i) => (
                <div key={i} className="absolute inset-x-0 h-px bg-[color:--color-glow] top-1/2" style={{ transform: `translateY(${(i - 2.5) * 40}px) scaleX(${Math.cos((i - 2.5) * 0.5)})` }}></div>
              ))}
            </div>
            {/* Glowing Orbs */}
            <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary-purple rounded-full blur-sm animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-primary rounded-full blur-sm animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        <div className="flex-1 w-full max-w-lg">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 uppercase tracking-tighter">Get In Touch</h2>
          <form className="space-y-6">
            <Input label="Your Name" placeholder="Jane Doe" />
            <Input label="Your Email" type="email" placeholder="jane@example.com" />
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium opacity-70">Describe</label>
              <textarea
                className="bg-[color:--color-surface] border border-[color:--color-border-main] rounded-xl px-4 py-3 focus:outline-none focus:border-primary-purple transition-all h-32 resize-none"
                placeholder="Tell us about your project..."
              ></textarea>
            </div>
            <Button variant="primary" className="w-full sm:w-auto px-10 py-4 shadow-xl">
              Submit Heart
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
