import React, { useRef, useEffect, useState } from 'react';
import { Star, Quote, User, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Projects Completed', value: '50+' },
  { label: 'Success Rate', value: '100%' },
  { label: 'Lines of Code', value: '1M+' },
  { label: 'Dedicated Support', value: '24/7' },
];

const testimonials = [
  {
    name: 'Rajesh Sharma',
    role: 'Gym Owner, Mumbai',
    content: "Yuvion transformed our booking process. Our no-show rate dropped by 60% within the first month of using their custom system.",
    iconColor: 'bg-blue-100 text-blue-600'
  },
  {
    name: 'Priya Patel',
    role: 'Startup Founder, Bangalore',
    content: "The speed and quality of their web development is unmatched. They built our MVP in record time without compromising on performance.",
    iconColor: 'bg-purple-100 text-purple-600'
  },
  {
    name: 'Amit Singh',
    role: 'Restaurant Manager, Delhi',
    content: "Finally, a digital menu and ordering system that just works. Our staff and customers both love the intuitive interface.",
    iconColor: 'bg-orange-100 text-orange-600'
  },
  {
    name: 'Anjali Gupta',
    role: 'Salon Owner, Pune',
    content: "Their booking system for my salon is a game-changer. My clients love the ease of use and automated reminders.",
    iconColor: 'bg-pink-100 text-pink-600'
  },
  {
    name: 'Vikram Malhotra',
    role: 'SaaS Founder, Hyderabad',
    content: "The custom dashboard they built for my software company is world-class. Excellent design and high-speed performance.",
    iconColor: 'bg-green-100 text-green-600'
  },
  {
    name: 'Suresh Iyer',
    role: 'Local Vendor, Chennai',
    content: "I never thought a small business like mine could have such a professional website. Highly recommended for local vendors.",
    iconColor: 'bg-yellow-100 text-yellow-600'
  }
];

const TrustSection = () => {
  const containerRef = useRef();

  return (
    <section className="section-padding bg-gray-50 text-black relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)] rounded-full blur-[120px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 mb-24 border-b border-gray-200 pb-16 fade-in-up">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl md:text-5xl font-black text-black mb-2 transition-transform group-hover:scale-110 duration-500">
                {stat.value}
              </div>
              <div className="text-[9px] font-bold uppercase tracking-[0.3em] text-gray-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 fade-in-up">
          <div className="max-w-xl">
            <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[9px] mb-3">Our Happy Clients</h2>
            <h3 className="text-3xl md:text-4xl font-black text-black leading-tight tracking-tight">Voices of Success</h3>
          </div>
          <div className="flex gap-4 items-center text-gray-400 font-bold text-[9px] uppercase tracking-widest bg-white px-5 py-2.5 rounded-full shadow-sm border border-gray-100">
            Swipe to Explore
            <div className="flex gap-1">
              <ChevronLeft className="h-3.5 w-3.5" />
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>

        {/* Simplified & Compact Draggable Carousel */}
        <motion.div 
          ref={containerRef} 
          className="overflow-hidden touch-none"
        >
          <motion.div 
            drag="x" 
            dragConstraints={containerRef}
            dragElastic={0.1}
            whileDrag={{ cursor: 'grabbing' }}
            className="flex gap-6 py-6 cursor-grab active:cursor-grabbing"
            style={{ width: 'max-content' }}
          >
            {testimonials.map((t, index) => (
              <motion.div 
                key={index} 
                className="w-[300px] md:w-[380px] bg-white border border-gray-100 rounded-[2rem] p-8 md:p-10 relative group hover:shadow-premium transition-shadow duration-500 select-none flex flex-col justify-between"
              >
                <div>
                  <Quote className="absolute top-8 right-8 h-8 w-8 text-[var(--color-primary)] opacity-10 group-hover:opacity-20 transition-opacity" />
                  
                  <div className="flex gap-1 mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[var(--color-primary)] text-[var(--color-primary)]" />
                    ))}
                  </div>
                  
                  <p className="text-base text-gray-600 italic mb-10 leading-relaxed min-h-[100px] pointer-events-none">
                    "{t.content}"
                  </p>
                </div>
                
                <div className="flex items-center gap-5 pointer-events-none border-t border-gray-50 pt-6">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${t.iconColor}`}>
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-black text-black uppercase tracking-tight text-base">{t.name}</div>
                    <div className="text-[9px] text-[var(--color-primary-dark)] font-black uppercase tracking-widest flex items-center gap-2 mt-0.5">
                      <Briefcase className="h-3 w-3" />
                      {t.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        {/* Simplified Progress Bar */}
        <div className="mt-10 flex justify-center gap-2">
          <div className="h-1 w-24 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-black rounded-full" 
              initial={{ width: "30%" }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
