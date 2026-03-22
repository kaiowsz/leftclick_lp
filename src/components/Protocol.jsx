import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Database, BrainCircuit, LineChart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: '01',
    title: 'Data Orchestration',
    desc: 'Extraction of B2B intent signals from raw market noise via scalable scraping.',
    Icon: Database
  },
  {
    num: '02',
    title: 'AI Generation',
    desc: 'Crafting 1:1 algorithmic narratives with high individual perception using cutting-edge LLMs.',
    Icon: BrainCircuit
  },
  {
    num: '03',
    title: 'Revenue Conversion',
    desc: 'Automated booking of growth mapping calls. Protocols executed on autopilot.',
    Icon: LineChart
  }
];

export default function Protocol() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(20px)',
            ease: 'none',
            scrollTrigger: {
              trigger: cards[index + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          });
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} id="protocol" className="relative w-full bg-background pt-32 pb-48 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-32">
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight mb-4">
            The <span className="font-drama italic text-accent font-normal px-1">Execution</span> Protocol
          </h2>
          <p className="font-heading text-text-dark/60 text-lg max-w-xl mx-auto font-medium">
            Predictable and scalable revenue engineering.
          </p>
        </div>

        <div className="relative w-full flex flex-col gap-[50vh]">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className="protocol-card sticky top-32 w-full min-h-[50vh] bg-white border border-primary/5 rounded-[2.5rem] p-10 md:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.06)] flex flex-col justify-center overflow-hidden"
              style={{ zIndex: i + 1 }}
            >
              <div className="absolute top-10 left-10 md:top-14 md:left-14 font-data text-accent text-lg font-bold tracking-tight">
                {step.num} <span className="text-text-dark/20 ml-2">_PROTOCOL</span>
              </div>
              
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full mt-12 md:mt-4">
                <div>
                  <h3 className="font-heading font-bold text-3xl md:text-4xl mb-6">{step.title}</h3>
                  <p className="text-text-dark/60 text-lg leading-relaxed max-w-sm font-medium">{step.desc}</p>
                </div>
                
                <div className="flex justify-center items-center h-full order-first md:order-last mb-8 md:mb-0">
                  <div className="w-56 h-56 md:w-64 md:h-64 border border-primary/5 rounded-full flex items-center justify-center bg-background/50 relative">
                    <div className="absolute inset-0 rounded-full border border-accent/20 animate-ping opacity-20" style={{ animationDuration: '3s', animationDelay: `${i * 0.5}s` }} />
                    <step.Icon size={64} className="text-primary opacity-80" strokeWidth={1} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
