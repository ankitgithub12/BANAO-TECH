import React from 'react';
import { ArrowRight } from 'lucide-react';

const ComingSoon = () => {
  const items = [
    "Inner Pages",
    "40+ Sections",
    "HTML/CSS Version",
    "Adobe XD Version",
    "Webflow Template"
  ];

  return (
    <section className="py-20 bg-[color:--color-bg-main]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl font-bold mb-12">Coming soon</h2>
            <ul className="space-y-8">
              {items.map((item, i) => (
                <li key={i} className="flex items-center gap-4 group cursor-default">
                  <ArrowRight className="w-6 h-6 text-[color:--color-text-dim] group-hover:text-primary-purple transition-colors" />
                  <span className="text-2xl font-medium text-[color:--color-text-secondary] group-hover:text-[color:--color-text-main] transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-end">
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Need Custom Design,<br />
              Development or<br />
              Branding?
            </h3>
            <a
              href="https://www.inkyy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-4xl md:text-5xl font-bold text-[color:--color-text-main] hover:text-primary-purple transition-all duration-300"
            >
              www.inkyy.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComingSoon;
