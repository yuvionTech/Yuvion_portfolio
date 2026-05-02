import React from 'react';
import { Dumbbell, Scissors, Utensils, GraduationCap, Store } from 'lucide-react';

const audiences = [
  { name: 'Gyms', benefit: 'Streamline bookings, diet plans, and membership management.', icon: Dumbbell, color: 'bg-black text-white' },
  { name: 'Salons', benefit: 'Reduce no-shows with automated scheduling and reminders.', icon: Scissors, color: 'bg-[var(--color-primary)] text-black' },
  { name: 'Restaurants', benefit: 'Boost orders with modern digital menus and integrations.', icon: Utensils, color: 'bg-gray-100 text-black' },
  { name: 'Students', benefit: 'Turn your innovative startup ideas into fully functional apps.', icon: GraduationCap, color: 'bg-black text-white' },
  { name: 'Local Vendors', benefit: 'Expand your reach with professional, high-converting sites.', icon: Store, color: 'bg-[var(--color-primary)] text-black' },
];

const TargetAudience = () => {
  return (
    <section id="audience" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          
          <div className="lg:w-1/3 fade-in-up">
            <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[10px] mb-4">Who We Help</h2>
            <h3 className="text-3xl md:text-5xl font-black text-black leading-tight tracking-tight mb-8">Built for Your Success</h3>
            <p className="text-lg text-gray-500 font-medium leading-relaxed mb-10">
              Tailored technology for the businesses that drive our economy. We understand your unique challenges.
            </p>
            
            <button className="px-8 py-4 border-2 border-black rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              View Industry Solutions
            </button>
          </div>
          
          <div className="lg:w-2/3 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {audiences.map((audience, index) => (
                <div 
                  key={index}
                  className={`flex flex-col items-start gap-6 p-10 rounded-[2.5rem] shadow-premium transform transition-all duration-500 hover:-translate-y-2 hover:shadow-premium-hover fade-in-up ${audience.color}`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${audience.color === 'bg-black text-white' ? 'bg-[var(--color-primary)] text-black' : 'bg-black text-white'}`}>
                    <audience.icon className="h-7 w-7" />
                  </div>
                  <div>
                    <span className="font-black text-2xl tracking-tight block mb-2">{audience.name}</span>
                    <p className="text-sm font-medium opacity-70 leading-relaxed">
                      {audience.benefit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default TargetAudience;
