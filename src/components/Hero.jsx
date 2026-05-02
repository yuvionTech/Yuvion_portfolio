import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const Hero = ({ onDemoClick }) => {
  return (
    <div className="relative pt-24 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-white">
      {/* Background abstract elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-yellow-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-gray-100 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 text-center lg:text-left fade-in-up">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-black text-white font-bold text-[9px] uppercase tracking-widest mb-6 shadow-xl shadow-black/10">
              <span className="flex h-2 w-2 rounded-full bg-[var(--color-primary)] mr-3 animate-pulse"></span>
              Innovate. Create. Elevate.
            </div>
            
            <h1 className="text-3xl tracking-tighter font-black text-black sm:text-5xl md:text-5xl lg:text-6xl mb-6 leading-[0.95]">
              We Build <span className="text-[var(--color-primary)]">Digital Solutions</span> That Drive Growth
            </h1>
            
            <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed font-medium">
              Everything your business needs to succeed in the digital world. Modern tech for forward-thinking brands.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button 
                onClick={onDemoClick}
                className="px-8 py-4 bg-[var(--color-primary)] text-black rounded-full font-bold text-sm uppercase tracking-widest hover:bg-[var(--color-primary-dark)] transition-all transform hover:-translate-y-1 shadow-2xl shadow-yellow-200/50 flex items-center justify-center group active:scale-95"
              >
                Get Free Demo
                <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-black border-2 border-gray-200 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-gray-50 transition-all transform hover:-translate-y-1 active:scale-95"
              >
                Contact Us
              </button>
            </div>
            
            <div className="mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-8">
              <div className="flex items-center gap-2 text-sm font-bold text-black uppercase tracking-tight">
                <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)]" />
                Trusted by 50+ Businesses
              </div>
              <div className="flex items-center gap-2 text-sm font-bold text-black uppercase tracking-tight">
                <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)]" />
                100% Satisfaction Rate
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 mt-20 lg:mt-0 relative fade-in-up delay-200">
            <div className="relative group">
              <div className="absolute inset-0 bg-[var(--color-primary)] rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-premium border border-gray-100 p-3 bg-white hover-scale duration-500">
                <img
                  src="/hero.png"
                  alt="Yuvion Solutions"
                  className="w-full h-auto rounded-[2rem] object-cover"
                />
              </div>
              
              {/* Floating badges */}
              <div className="absolute -top-6 -right-6 bg-black text-white p-6 rounded-2xl shadow-2xl hidden md:block animate-bounce">
                <div className="text-3xl font-black text-[var(--color-primary)] leading-none">99%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest mt-1 opacity-80 text-center">Uptime</div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Hero;
