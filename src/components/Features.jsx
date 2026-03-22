import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ShufflerCard = () => {
  const [cards, setCards] = useState([
    { id: 1, label: 'Acquisition Costs', value: '-42%' },
    { id: 2, label: 'Lead Velocity', value: '+3.5x' },
    { id: 3, label: 'Conversion Rate', value: '18.2%' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prevCards => {
        const newCards = [...prevCards];
        newCards.unshift(newCards.pop());
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 w-full flex items-center justify-center pointer-events-none">
      {cards.map((card, i) => (
        <div 
          key={card.id}
          className={`absolute w-[80%] p-4 rounded-xl border bg-primary text-background flex justify-between items-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] shadow-xl`}
          style={{
            transform: `translateY(${i * 15}px) scale(${1 - i * 0.05})`,
            zIndex: cards.length - i,
            opacity: 1 - i * 0.2,
            borderColor: i === 0 ? 'rgba(201,168,76,0.5)' : 'rgba(255,255,255,0.05)'
          }}
        >
          <span className="font-heading font-medium text-sm text-white/90">{card.label}</span>
          <span className="font-data text-accent font-bold tracking-tight">{card.value}</span>
        </div>
      ))}
    </div>
  );
};

const TypewriterCard = () => {
  const [text, setText] = useState('');
  const fullText = "> RUN_PROTOCOL: AI_PERSONALIZE\n> ANALYZING PROSPECT DATA...\n> GENERATING 1:1 NARRATIVE\n> SENT: HYPER-PERSONALIZED MATCH.";
  
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
        setTimeout(() => { setText(''); index = 0; }, 4000);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-48 bg-primary rounded-xl p-5 border border-white/5 flex flex-col shadow-inner overflow-hidden">
      <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-3">
        <Activity size={14} className="text-accent animate-pulse" />
        <span className="font-data text-[10px] text-white/40 tracking-widest font-bold">LIVE FEED</span>
      </div>
      <div className="font-data text-xs text-accent/90 whitespace-pre-wrap leading-relaxed">
        {text}<span className="inline-block w-2 h-3 bg-accent ml-1 animate-pulse" />
      </div>
    </div>
  );
};

const SchedulerCard = () => {
  const container = useRef(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      tl.set('.cursor-svg', { x: 10, y: 150, opacity: 0 })
        .to('.cursor-svg', { opacity: 1, duration: 0.2 })
        .to('.cursor-svg', { x: 110, y: 80, duration: 1, ease: 'power2.inOut' })
        .to('.day-cell-tue', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 })
        .set('.day-cell-tue', { backgroundColor: '#C9A84C', color: '#0D0D12', borderColor: '#C9A84C' })
        .to('.cursor-svg', { x: 180, y: 140, duration: 0.8, ease: 'power2.inOut', delay: 0.3 })
        .to('.save-btn', { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 })
        .to('.cursor-svg', { opacity: 0, duration: 0.2 })
        .set('.day-cell-tue', { backgroundColor: 'transparent', color: 'rgba(255,255,255,0.6)', borderColor: 'rgba(255,255,255,0.1)', delay: 1 });
        
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={container} className="relative w-full h-48 bg-primary rounded-xl p-6 border border-white/5 overflow-hidden shadow-inner">
      <div className="flex justify-between w-full font-data text-xs text-white/60 mb-6">
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <div key={i} className={`w-7 h-7 flex items-center justify-center rounded-md border border-white/10 ${i === 2 ? 'day-cell-tue transition-colors duration-200' : ''}`}>
            {d}
          </div>
        ))}
      </div>
      <div className="flex justify-end mt-12 w-full">
        <div className="save-btn bg-white/10 text-white text-[10px] font-heading font-medium px-4 py-2 rounded-full uppercase tracking-widest border border-white/10">
          Deploy
        </div>
      </div>
      
      <div className="cursor-svg absolute top-0 left-0 z-10 pointer-events-none drop-shadow-lg">
        <MousePointer2 className="text-white fill-white/20" size={20} />
      </div>
    </div>
  );
};

export default function Features() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.feature-card', 
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 80%',
          }
        }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={container} className="w-full py-32 px-6 md:px-16 bg-background relative z-20 -mt-10 rounded-t-[3rem]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl tracking-tight mb-4">
            Interactive Functional <span className="font-drama italic text-accent font-normal px-1">Artifacts</span>
          </h2>
          <p className="font-heading text-text-dark/60 text-lg max-w-2xl mx-auto font-medium">
            We don't deliver generic dashboards. We deliver functional and validated processes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="feature-card bg-white border border-primary/5 rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-all duration-300">
            <h3 className="font-heading font-bold text-2xl mb-2">Low CAC Engine</h3>
            <p className="text-text-dark/60 text-sm mb-10 leading-relaxed font-medium">Algorithmic outbound mechanisms engineered for hyper-efficient customer acquisition.</p>
            <ShufflerCard />
          </div>

          {/* Card 2 */}
          <div className="feature-card bg-white border border-primary/5 rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-all duration-300">
            <h3 className="font-heading font-bold text-2xl mb-2">AI Personalization</h3>
            <p className="text-text-dark/60 text-sm mb-10 leading-relaxed font-medium">Scale with high levels of perceptible personalization via 1:1 Large Language Models.</p>
            <TypewriterCard />
          </div>

          {/* Card 3 */}
          <div className="feature-card bg-white border border-primary/5 rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] transition-all duration-300">
            <h3 className="font-heading font-bold text-2xl mb-2">Enterprise Scale</h3>
            <p className="text-text-dark/60 text-sm mb-10 leading-relaxed font-medium">Infrastructure already trusted by multi-billion dollar companies in our portfolio.</p>
            <SchedulerCard />
          </div>

        </div>
      </div>
    </section>
  );
}
