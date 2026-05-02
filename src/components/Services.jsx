import React, { useState } from 'react';
import { Monitor, Smartphone, Code, RefreshCw, Calendar, Apple, Zap, ArrowRight, Check, X } from 'lucide-react';

const services = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Modern, fast, SEO-optimized websites.',
    details: [
      'Modern responsive websites',
      'SEO optimized',
      'Fast loading speed'
    ],
    icon: Monitor,
    tooltip: 'Click for details'
  },
  {
    id: 'mobile',
    title: 'Mobile App Development',
    description: 'High-performance Android & iOS apps.',
    details: [
      'Android & iOS apps',
      'Smooth UI/UX',
      'High performance'
    ],
    icon: Smartphone,
    tooltip: 'Click for details'
  },
  {
    id: 'software',
    title: 'Custom Software',
    description: 'Tailored systems for your business.',
    details: [
      'Business automation',
      'Scalable solutions',
      'Custom dashboards'
    ],
    icon: Code,
    tooltip: 'Click for details',
    featured: true
  },
  {
    id: 'sub',
    title: 'Subscription Management',
    description: 'Automate billing and recurring revenue.',
    details: [
      'Automated billing',
      'Payment tracking',
      'Customer plans'
    ],
    icon: RefreshCw,
    tooltip: 'Click for details'
  },
  {
    id: 'booking',
    title: 'Booking System',
    description: '24/7 smart appointment scheduling.',
    details: [
      'Appointment scheduling',
      'Real-time availability',
      'Notifications'
    ],
    icon: Calendar,
    tooltip: 'Click for details'
  },
  {
    id: 'diet',
    title: 'Diet Planner',
    description: 'Personalized fitness and nutrition tracking.',
    details: [
      'Personalized diet plans',
      'Progress tracking',
      'Fitness goals'
    ],
    icon: Apple,
    tooltip: 'Click for details'
  },
  {
    id: 'opt',
    title: 'Website Optimization',
    description: 'Improve speed, SEO, and performance.',
    details: [
      'Speed improvement',
      'SEO optimization',
      'Performance boost'
    ],
    icon: Zap,
    tooltip: 'Click for details'
  },
];

const Services = ({ onDemoClick }) => {
  const [activeService, setActiveService] = useState(null);

  const toggleService = (id) => {
    setActiveService(activeService === id ? null : id);
  };

  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 fade-in-up">
          <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[10px] mb-4">Interactive Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-black text-black mb-8 leading-[0.95] tracking-tight">
            Click an Icon to <br /> Explore Our Services
          </h3>
          <div className="h-1.5 w-24 bg-[var(--color-primary)] mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const isExpanded = activeService === service.id;
            
            return (
              <div 
                key={service.id} 
                className={`group relative rounded-[2.5rem] p-8 md:p-10 transition-all duration-500 bg-white border border-gray-100 hover:border-[var(--color-primary)] hover:shadow-2xl hover:shadow-yellow-100/50 hover:-translate-y-2 fade-in-up ${service.featured ? 'ring-1 ring-[var(--color-primary)]' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon Container */}
                <div 
                  className={`h-16 w-16 rounded-full flex items-center justify-center mb-8 transition-all duration-500 shadow-sm relative ${isExpanded ? 'bg-black text-[var(--color-primary)] shadow-[0_0_20px_rgba(255,193,7,0.4)]' : 'bg-gray-50 group-hover:bg-black group-hover:text-[var(--color-primary)] group-hover:shadow-[0_0_20px_rgba(255,193,7,0.3)] text-gray-400'}`}
                >
                  <service.icon className={`h-7 w-7 transition-all duration-500 ${isExpanded ? 'rotate-12 scale-110' : 'group-hover:rotate-12 group-hover:scale-110'}`} />
                  
                  {service.featured && (
                    <div className="absolute -top-2 -right-2 h-6 w-6 bg-black border-2 border-white rounded-full flex items-center justify-center animate-pulse">
                      <Zap className="h-3 w-3 text-[var(--color-primary)]" />
                    </div>
                  )}
                </div>
                
                <h4 className="text-xl font-bold mb-4 tracking-tight text-black">
                  {service.title}
                </h4>
                
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-64 opacity-100' : 'max-h-20 opacity-100'}`}>
                  {!isExpanded ? (
                    <p className="text-sm leading-relaxed text-gray-500 mb-8 line-clamp-2">
                      {service.description}
                    </p>
                  ) : (
                    <div className="mb-8 space-y-3 animate-fade-in">
                      {service.details.map((detail, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm font-bold text-gray-700">
                          <div className="h-5 w-5 rounded-full bg-[var(--color-primary)] flex items-center justify-center shrink-0 shadow-sm">
                            <Check className="h-3 w-3 text-black" />
                          </div>
                          {detail}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <button 
                  onClick={() => toggleService(service.id)}
                  className={`flex items-center gap-2 text-sm font-black uppercase tracking-widest cursor-pointer transition-colors ${isExpanded ? 'text-[var(--color-primary-dark)]' : 'text-black hover:text-[var(--color-primary-dark)]'}`}
                >
                  {isExpanded ? (
                    <>Close Details <X className="h-4 w-4" /></>
                  ) : (
                    <>Learn More <ArrowRight className="h-4 w-4" /></>
                  )}
                </button>

                {service.featured && (
                  <div className="absolute top-8 right-8 bg-[var(--color-primary)] text-black text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full shadow-sm">
                    Popular
                  </div>
                )}
              </div>
            );
          })}
          
          {/* Micro-CTA Card */}
          <div className="lg:col-span-3 mt-10 p-10 bg-[var(--color-primary)] rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-yellow-200 fade-in-up relative overflow-hidden group/cta">
            <div className="absolute top-0 right-0 w-64 h-64 bg-black/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover/cta:scale-110 transition-transform duration-700"></div>
            
            <div className="text-center md:text-left relative z-10 flex flex-col items-center md:items-start">
              <div className="h-14 w-14 bg-black rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                <Zap className="h-7 w-7 text-[var(--color-primary)]" />
              </div>
              <h4 className="text-3xl font-black mb-3 tracking-tighter text-black">Need a custom feature?</h4>
              <p className="text-black/70 font-bold max-w-sm mb-2">Our engineers build interactive systems tailored exactly to your workflow.</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-black/40">We respond within 24 hours</p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 relative z-10 w-full md:w-auto">
              <button 
                onClick={onDemoClick}
                className="px-10 py-5 bg-black text-[var(--color-primary)] rounded-full font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3"
              >
                Get Free Consultation
                <ArrowRight className="h-4 w-4" />
              </button>
              <a 
                href="https://wa.me/917738816074?text=Hi Yuvion, I need a custom feature consultation." 
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 bg-white text-black rounded-full font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
