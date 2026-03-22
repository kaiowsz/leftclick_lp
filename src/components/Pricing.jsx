import React from 'react';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Growth Pipeline',
    desc: 'For emerging B2B teams ready to scale outbound systematically.',
    price: '$39',
    features: ['Base Lead Qualification', 'AI Personalization (Essential)', 'Inbox Infrastructure', 'Monthly Reviews'],
    popular: false
  },
  {
    name: 'Scale Engine',
    desc: 'For high-growth organizations requiring dominant market coverage.',
    price: '$99',
    features: ['Advanced Intent Signals', 'Complex AI Workflows', 'Inbox Multiplication', 'CRM Integration', 'Priority Support'],
    popular: true
  },
  {
    name: 'Enterprise Portfolio',
    desc: 'For multi-billion dollar portfolios seeking outbound supremacy.',
    price: '$299',
    features: ['Dedicated Engineers', 'Custom LLM Fine-Tuning', 'Custom Protocols', 'Board-Level Reporting', 'Guaranteed SLA'],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section id="scale" className="w-full py-32 px-6 md:px-16 bg-background relative z-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight mb-4">
            Systematic <span className="font-drama italic text-accent font-normal px-1">Scale</span>
          </h2>
          <p className="font-heading text-text-dark/60 text-lg max-w-2xl mx-auto font-medium">
            Choose the correct algorithmic infrastructure for your revenue stage.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={`rounded-[2.5rem] p-8 md:p-10 transition-transform duration-500 hover:-translate-y-2 ${
                tier.popular 
                  ? 'bg-primary text-background shadow-2xl scale-100 lg:scale-105 border border-accent/30 relative z-10' 
                  : 'bg-white text-text-dark border border-primary/5 shadow-xl'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white font-data text-[11px] font-bold px-4 py-1.5 rounded-full tracking-widest shadow-lg">
                  RECOMMENDED
                </div>
              )}
              
              <h3 className="font-heading font-bold text-2xl mb-3">{tier.name}</h3>
              <p className={`text-sm mb-8 leading-relaxed min-h-[40px] ${tier.popular ? 'text-white/70' : 'text-text-dark/60'}`}>
                {tier.desc}
              </p>
              
              <div className="mb-10 font-heading font-medium text-4xl">
                {tier.price} <span className={`text-sm ${tier.popular ? 'text-white/50' : 'text-text-dark/40'} font-normal tracking-tight`}>/ month</span>
              </div>
              
              <button className={`magnetic-button w-full py-4 rounded-[2rem] font-medium text-sm mb-10 transition-all ${
                tier.popular 
                  ? 'bg-accent text-white hover:bg-accent/90 shadow-[0_5px_20px_rgba(201,168,76,0.3)]' 
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}>
                {tier.popular ? 'Book Scale Mapping' : 'Book Growth Call'}
              </button>
              
              <div className="space-y-4">
                {tier.features.map((feat, j) => (
                  <div key={j} className="flex items-start gap-4">
                    <Check size={18} className={`mt-0.5 shrink-0 ${tier.popular ? 'text-accent' : 'text-primary/40'}`} strokeWidth={3} />
                    <span className={`text-sm font-medium ${tier.popular ? 'text-white/80' : 'text-text-dark/80'}`}>
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
