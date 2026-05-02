import React from 'react';
import { ArrowRight } from 'lucide-react';

const Cta = ({ onDemoClick }) => {
  return (
    <section className="section-padding bg-[var(--color-primary)] relative overflow-hidden">
      {/* Abstract background design */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-black/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center fade-in-up">
        <h2 className="text-4xl md:text-7xl font-black text-black mb-8 tracking-tighter leading-none">
          Ready to Grow? <br /> Let's Build Your Future.
        </h2>
        
        <p className="text-xl md:text-2xl text-black/70 font-bold mb-12 max-w-2xl mx-auto tracking-tight">
          Get your website, app, or software solution today. Modern tech for innovative brands.
        </p>
        
        <button 
          onClick={onDemoClick}
          className="inline-flex items-center justify-center px-12 py-6 bg-white text-black rounded-full font-black text-sm uppercase tracking-[0.2em] hover:bg-gray-50 transition-all transform hover:-translate-y-2 shadow-2xl shadow-black/10 group active:scale-95"
        >
          Get Free Demo
          <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </section>
  );
};

export default Cta;
