import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Philosophy() {
  const container = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal Text
      gsap.fromTo('.phil-line', 
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: container.current,
            start: 'top 60%'
          }
        }
      );
      
      // Parallax Image
      gsap.to(imgRef.current, {
        y: '20%',
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
      
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={container} className="relative w-full py-48 px-6 md:px-16 bg-primary text-background overflow-hidden rounded-[3rem] -mt-10 z-30">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          ref={imgRef}
          src="https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=2000&auto=format&fit=crop" 
          alt="Dark Texture Architecture" 
          className="w-full h-[120%] object-cover opacity-15 mix-blend-overlay -top-10 absolute pointer-events-none filter saturate-50 contrast-125"
        />
        <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
      </div>
      
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
        <h3 className="phil-line font-heading text-xl md:text-3xl font-light text-white/50 mb-10 max-w-4xl leading-relaxed">
          Most B2B outbound focuses on <span className="font-medium text-white/90">spamming generic volume.</span>
        </h3>
        
        <h2 className="phil-line font-heading font-bold text-5xl md:text-8xl leading-none tracking-tight">
          We focus on:<br />
          <span className="font-drama italic text-accent font-normal text-[1.4em] leading-[0.8] block mt-6">
            algorithmic precision.
          </span>
        </h2>
      </div>
    </section>
  );
}
