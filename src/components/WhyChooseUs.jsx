import React from 'react';
import { Award, Heart, Lightbulb, TrendingUp } from 'lucide-react';

const reasons = [
  {
    title: 'Quality Driven',
    description: 'We deliver exceptional, robust software built to the highest industry standards.',
    icon: Award,
  },
  {
    title: 'Client Focused',
    description: 'Your success is our priority. We collaborate closely to turn your vision into reality.',
    icon: Heart,
  },
  {
    title: 'Innovative Solutions',
    description: 'We leverage the latest technologies to build forward-thinking digital products.',
    icon: Lightbulb,
  },
  {
    title: 'Results That Matter',
    description: 'Our strategies are designed to boost engagement, conversions, and your bottom line.',
    icon: TrendingUp,
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why" className="section-padding bg-gray-50 relative border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[10px] mb-4">Why Yuvion</h2>
          <h3 className="text-3xl md:text-5xl font-black text-black leading-none tracking-tight">The Competitive Edge</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="group flex flex-col items-center text-center p-10 rounded-[2rem] bg-white shadow-premium hover:shadow-premium-hover transition-all duration-500 hover:-translate-y-2 fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="h-16 w-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:bg-[var(--color-primary)] shadow-inner">
                <reason.icon className="h-7 w-7 text-[var(--color-primary-dark)] group-hover:text-black transition-colors" />
              </div>
              <h4 className="text-xl font-black mb-4 tracking-tight">{reason.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
