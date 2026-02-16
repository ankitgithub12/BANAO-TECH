import React, { useState } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import { Check } from 'lucide-react';

const Pricing = () => {
  const [billing, setBilling] = useState('monthly');

  const plans = [
    {
      name: "Silver Package",
      price: billing === 'monthly' ? "40" : "400",
      features: ["100 + Free Template", "10 Team Members", "Priority Support", "Premium Features", "50 Integrations"],
      color: "text-blue-500"
    },
    {
      name: "Golden Package",
      price: billing === 'monthly' ? "70" : "700",
      features: ["100 + Free Template", "10 Team Members", "Priority Support", "Premium Features", "50 Integrations"],
      popular: true,
      color: "text-orange-500"
    },
    {
      name: "Premium Package",
      price: billing === 'monthly' ? "120" : "1200",
      features: ["100 + Free Template", "10 Team Members", "Priority Support", "Premium Features", "50 Integrations"],
      color: "text-purple-600"
    }
  ];

  const handleSignup = (planName) => {
    alert(`Signup successful for ${planName}! (Simulated)`);
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-[color:--color-bg-main]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">Pricing</h2>
            <p className="opacity-50 max-w-md">Choose the perfect plan for your business needs.</p>
          </div>

          <div className="flex items-center p-1.5 bg-[color:--color-surface] rounded-full border border-[color:--color-border-main] shadow-sm">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-500 ${billing === 'monthly' ? 'bg-gradient-primary text-white shadow-lg' : 'opacity-40 hover:opacity-100'}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('yearly')}
              className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all duration-500 ${billing === 'yearly' ? 'bg-gradient-primary text-white shadow-lg' : 'opacity-40 hover:opacity-100'}`}
            >
              Yearly
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className={`group relative flex flex-col p-0 transition-all duration-700 bg-[color:--color-surface] rounded-[2.5rem] overflow-hidden ${plan.popular ? 'border-primary-purple ring-4 ring-primary-purple/10' : 'border-[color:--color-border-main]'}`}>
              <div className="p-10 flex flex-col items-center">
                <div className={`w-24 h-24 rounded-full bg-[color:--color-overlay] flex items-center justify-center mb-8 border border-[color:--color-border-subtle] relative group-hover:scale-110 transition-transform duration-700 shadow-2xl ${plan.color}`}>
                  <div className="absolute inset-0 bg-current opacity-10 blur-2xl rounded-full"></div>
                  {/* Gem Icons */}
                  {index === 0 && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L2 12L12 22L22 12L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 2V22M2 12H22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {index === 1 && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L4 7V17L12 22L20 17V7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 22V12M12 12L20 7M12 12L4 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {index === 2 && (
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <path d="M6 2L3 6L12 22L21 6L18 2H6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 6H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M12 22V2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <h3 className="text-2xl font-black tracking-tight mb-2 opacity-80">{plan.name}</h3>
                <div className="h-0.5 bg-[color:--color-border-main] w-full mt-6 scale-x-50 group-hover:scale-x-90 transition-transform duration-700"></div>
              </div>

              <div className="px-10 pb-12 flex-1 flex flex-col">
                <ul className="space-y-5 mb-12">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-4 group/item">
                      <div className="w-6 h-6 rounded-full bg-[color:--color-overlay] flex items-center justify-center border border-[color:--color-border-main] shrink-0 group-hover/item:border-current transition-colors">
                        <Check className={`w-3.5 h-3.5 ${plan.color}`} />
                      </div>
                      <span className="text-base font-medium opacity-50 group-hover:opacity-100 transition-opacity">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between">
                  <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform duration-700 origin-left">
                    <span className="text-5xl font-black tracking-tighter transition-all duration-500">${plan.price}</span>
                    <span className="opacity-30 text-sm font-bold">/mo</span>
                  </div>
                  <Button
                    variant="primary"
                    onClick={() => handleSignup(plan.name)}
                    className="px-8 py-4 rounded-2xl font-black tracking-tight hover:shadow-[0_0_30px_rgba(123,97,255,0.4)]"
                  >
                    Signup Now
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
