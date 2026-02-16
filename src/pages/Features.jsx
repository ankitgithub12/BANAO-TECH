import React from 'react';
import Card from '../components/Card';
import { Layers, MousePointer, Share2, Target, Settings, Zap } from 'lucide-react';

const features = [
  {
    icon: <Layers className="w-6 h-6 text-primary-purple" />,
    title: "Fully Customizable",
    description: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve."
  },
  {
    icon: <MousePointer className="w-6 h-6 text-primary" />,
    title: "Fully Customizable",
    description: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve."
  },
  {
    icon: <Share2 className="w-6 h-6 text-primary-purple" />,
    title: "Fully Customizable",
    description: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve."
  },
  {
    icon: <Target className="w-6 h-6 text-primary" />,
    title: "Fully Customizable",
    description: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve."
  },
  {
    icon: <Settings className="w-6 h-6 text-primary-purple" />,
    title: "Fully Customizable",
    description: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve."
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: "Fully Customizable",
    description: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl font-bold mb-4">Feature Boxes</h2>
          <p className="opacity-60 max-w-xl">
            A good design is not only aesthetically pleasing, but also functional.
            It should be able to solve the problem and serve the purpose.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-[color:--color-surface] flex items-center justify-center border border-[color:--color-border-main]">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="opacity-60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
