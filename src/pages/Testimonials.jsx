import React from 'react';
import Card from '../components/Card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    text: "Designers need to have a strong understanding of the principles of design in order to create effective solutions. They must also be aware of the latest trends and technologies so that they can stay ahead of the curve.",
    author: "Jane Doe",
    role: "CEO of Inkyy.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane"
  },
  {
    text: "Designers need to have a strong understanding of certain principles of design in order to create effective solutions. They must also be aware of the latest trends and technologies to stay ahead.",
    author: "Jane Doe",
    role: "CEO of Inkyy.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John"
  },
  {
    text: "Designers need to have a strong understanding of principles of design in order to create effective solutions. They must also be aware of the latest trends so they can stay ahead.",
    author: "Jane Doe",
    role: "CEO of Inkyy.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-16">Testimonails</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="text-left flex flex-col pt-10 pb-10 bg-[color:--color-surface]">
              <p className="opacity-60 leading-relaxed mb-8 flex-1">
                {testimonial.text}
              </p>

              <div className="h-px bg-[color:--color-border-main] w-full mb-8"></div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={testimonial.avatar} alt={testimonial.author} className="w-12 h-12 rounded-full border border-[color:--color-border-main]" />
                  <div>
                    <h4 className="font-bold">{testimonial.author}</h4>
                    <p className="text-xs opacity-50">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < 4 ? 'fill-orange-400 text-orange-400' : 'opacity-20'}`} />
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[color:--color-border-main]"></div>
          <div className="w-3 h-3 rounded-full bg-primary-purple"></div>
          <div className="w-2 h-2 rounded-full bg-[color:--color-border-main]"></div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
