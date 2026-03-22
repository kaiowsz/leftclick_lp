import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.hero-elem', 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.2
        }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative h-[100dvh] w-full flex items-end pb-24 px-6 md:px-16 bg-primary overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1510507024924-fc3847d49ae2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
          alt="Dark Architecture Marble" 
          className="w-full h-full object-cover opacity-50 mix-blend-luminosity brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/90 to-transparent" />
      </div>
      
      <div className="relative z-10 max-w-5xl text-background w-full">
        <h1 className="hero-elem font-heading font-bold text-5xl md:text-[6rem] leading-[1.05] tracking-tight mb-4">
          Outbound scale meets<br/>
          <span className="font-drama italic text-accent text-[1.4em] leading-[0.9] block mt-1">Elite precision.</span>
        </h1>
        <p className="hero-elem font-heading text-lg md:text-xl text-background/70 max-w-xl mt-8 mb-10 leading-relaxed font-light">
          We help B2B companies scale their revenue using outbound operations with hyper-optimized CAC and algorithmic personalization.
        </p>
        <div className="hero-elem">
          <button className="magnetic-button bg-accent text-white px-8 py-4 rounded-[2rem] font-medium text-lg flex items-center gap-2 group hover:shadow-[0_0_40px_rgba(201,168,76,0.25)] transition-all">
            <span className="relative z-10">Book a growth mapping call</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
