import React from 'react';
import { MessageSquare, BarChart3, Settings, Rocket } from 'lucide-react';

const steps = [
  {
    title: 'Contact Us',
    description: 'Reach out via our form or WhatsApp to start the conversation.',
    icon: MessageSquare,
  },
  {
    title: 'We Analyze Your Business',
    description: 'Our team performs a deep dive into your goals and target audience.',
    icon: BarChart3,
  },
  {
    title: 'We Build Your Solution',
    description: 'Custom development using the latest high-performance tech stack.',
    icon: Settings,
  },
  {
    title: 'You Grow',
    description: 'Launch your product and watch your business elevate to the next level.',
    icon: Rocket,
  },
];

const HowItWorks = () => {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[10px] mb-4">Our Process</h2>
          <h3 className="text-3xl md:text-5xl font-black text-black leading-none tracking-tight">How It Works</h3>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[32px] left-0 w-full h-[2px] bg-gray-50 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div key={index} className="relative z-10 flex flex-col items-center text-center group fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                {/* Circular Icon Container */}
                <div className="h-16 w-16 rounded-full bg-white border border-gray-100 shadow-premium flex items-center justify-center mb-8 transition-all duration-500 group-hover:bg-black group-hover:shadow-[0_0_20px_rgba(255,193,7,0.3)] group-hover:scale-110 relative">
                  <step.icon className="h-7 w-7 text-gray-400 group-hover:text-[var(--color-primary)] group-hover:rotate-12 transition-all duration-500" />
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-[var(--color-primary)] text-black font-black text-[9px] flex items-center justify-center shadow-lg border-2 border-white">
                    {index + 1}
                  </div>
                </div>
                
                <h4 className="text-xl font-bold mb-4 tracking-tight text-black transition-colors">
                  {step.title}
                </h4>
                
                <p className="text-gray-500 text-sm leading-relaxed max-w-[220px]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
