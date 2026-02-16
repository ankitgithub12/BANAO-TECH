import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqData = [
  {
    q: "How to use this template?",
    a: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem and serve the purpose."
  },
  {
    q: "What are your shipping rates?",
    a: "Shipping rates vary based on location and package size. Detailed rates are provided during checkout."
  },
  {
    q: "What is your refund policy?",
    a: "We offer a 30-day money-back guarantee for all our templates if they don't meet your expectations."
  },
  {
    q: "How can i track my order?",
    a: "You will receive a tracking link via email once your order is processed."
  },
  {
    q: "How to Use this Template?",
    a: "Simply download the zip file, extract it, and follow the documentation provided inside."
  },
  {
    q: "I received the wrong item, what do i do?",
    a: "Please contact our support team immediately with your order ID and photos of the item."
  },
  {
    q: "Best web design agency ever is?",
    a: "Many say Inkyy.com is among the top for creative and functional web designs."
  },
  {
    q: "What are benefits of this template?",
    a: "It's fully customizable, lightning-fast, and built with modern SEO best practices."
  },
  {
    q: "How can i order web design services?",
    a: "You can visit our website inkyy.com and fill out the contact form."
  },
  {
    q: "How promote the product?",
    a: "A good design is not only aesthetically pleasing, but also functional. It should be able to solve the problem good design is not only aesthetically pleasing, but also functional."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(9); // Default last one open as per design

  return (
    <section id="faq" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-16">Freqfently Asked Questions</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl border border-[color:--color-border-main] overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-[color:--color-surface] border-primary-purple/30 shadow-lg' : 'bg-[color:--color-surface]/50 hover:bg-[color:--color-surface]'}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold opacity-80">{item.q}</span>
                {openIndex === index ? <Minus className="w-5 h-5 opacity-40" /> : <Plus className="w-5 h-5 opacity-40" />}
              </button>

              <div
                className={`px-6 overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="h-px bg-[color:--color-border-main] w-full mb-4"></div>
                <p className="opacity-60 text-sm leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
