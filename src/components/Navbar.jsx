import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -50',
        onUpdate: (self) => setScrolled(self.direction === 1 || self.progress > 0),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full flex justify-center z-50 pt-6 px-4 pointer-events-none">
      <nav ref={navRef} className={`pointer-events-auto flex items-center justify-between px-8 py-4 rounded-[2rem] transition-all duration-500 w-full max-w-6xl ${
        scrolled 
          ? 'bg-background/80 backdrop-blur-xl border border-primary/10 shadow-lg text-primary' 
          : 'bg-transparent text-background/90'
      }`}>
        <div className="font-heading font-bold tracking-tight text-xl flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Leftclick
        </div>
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          <a href="#features" className="link-hover">Features</a>
          <a href="#protocol" className="link-hover">Protocol</a>
          <a href="#scale" className="link-hover">Scale</a>
        </div>
        <button className={`magnetic-button text-sm font-medium px-6 py-2.5 rounded-[2rem] transition-colors ${
          scrolled ? 'bg-primary text-white hover:bg-primary/90' : 'bg-white text-primary hover:bg-white/90'
        }`}>
          Book a Call
        </button>
      </nav>
    </div>
  );
}
