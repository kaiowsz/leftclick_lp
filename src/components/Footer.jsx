import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-primary pt-24 pb-12 px-6 md:px-16 rounded-t-[4rem] text-background mt-20 relative z-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="font-heading font-bold tracking-tight text-3xl mb-6">Leftclick</div>
            <p className="text-white/60 text-sm max-w-sm leading-relaxed font-medium">
              We help B2B companies scale their revenue using outbound methods like cold emails. AI personalization and ultra-low CAC.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white/90">Navigation</h4>
            <ul className="space-y-4 text-white/50 text-sm font-medium">
              <li><a href="#features" className="hover:text-accent transition-colors">Features</a></li>
              <li><a href="#protocol" className="hover:text-accent transition-colors">The Protocol</a></li>
              <li><a href="#scale" className="hover:text-accent transition-colors">Scale Engine</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-white/90">Legal</h4>
            <ul className="space-y-4 text-white/50 text-sm font-medium">
              <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/40 text-xs font-medium">
            &copy; {new Date().getFullYear()} Leftclick. All rights reserved.
          </div>
          
          <div className="flex items-center gap-3 bg-white/5 px-5 py-2.5 rounded-full border border-white/10 shadow-inner">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
            <span className="font-data text-[10px] text-white/70 tracking-widest font-bold">SYSTEM OPERATIONAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
