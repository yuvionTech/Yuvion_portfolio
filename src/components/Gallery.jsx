import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const defaultCategories = ['All', 'Restaurants', 'Gyms', 'Salons', 'Vendors'];

const defaultItems = [
  {
    id: 1,
    title: 'Gourmet Kitchen POS',
    category: 'Restaurants',
    image: 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?auto=format&fit=crop&q=80&w=1200',
    description: 'Reduced order processing time by 40% and eliminated kitchen communication errors for a busy 5-star restaurant.'
  },
  {
    id: 2,
    title: 'Titan Gym Manager',
    category: 'Gyms',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1200',
    description: 'Increased member retention by 25% through automated tracking and personalized engagement tools.'
  },
  {
    id: 3,
    title: 'Executive Dashboards',
    category: 'Dashboards',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    description: 'Improved decision-making speed for management by 60% with real-time, interactive data visualization.'
  },
  {
    id: 4,
    title: 'Luxe Salon App',
    category: 'Salons',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1200',
    description: 'Boosted online bookings by 50% and significantly reduced no-shows with automated SMS reminders.'
  },
  {
    id: 5,
    title: 'Smart Vendor POS',
    category: 'Vendors',
    image: 'https://images.unsplash.com/photo-1604719312563-8912e9223c6a?auto=format&fit=crop&q=80&w=1200',
    description: 'Optimized inventory turnover by 30% and provided local vendors with clear daily sales insights.'
  },
  {
    id: 6,
    title: 'Culinary Master POS',
    category: 'Restaurants',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1200',
    description: 'Scaled cloud kitchen operations to 10+ locations with unified, centralized workflow management.'
  }
];

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('All');

  // Load items from local storage on mount - using V6 for Impact-focused refresh
  useEffect(() => {
    const savedItems = localStorage.getItem('yuvion_gallery_v6');
    if (savedItems) {
      setItems(JSON.parse(savedItems));
    } else {
      setItems(defaultItems);
      localStorage.setItem('yuvion_gallery_v6', JSON.stringify(defaultItems));
      localStorage.removeItem('yuvion_gallery_v5'); 
    }
  }, []);

  // Save items to local storage

  // Image fallback helper
  const handleImageError = (e) => {
    e.target.src = 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=800'; // Modern Office/Tech fallback
  };




  const filteredItems = filter === 'All' 
    ? items 
    : items.filter(item => item.category === filter);

  return (
    <section id="gallery" className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 fade-in-up">
          <div className="max-w-2xl">
            <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[10px] mb-4">Our Portfolio</h2>
            <h3 className="text-3xl md:text-5xl font-black text-black leading-tight tracking-tight mb-8">Selected Projects</h3>
            
            {/* Horizontal Scrollable Filters */}
            <div className="flex overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              <div className="flex flex-nowrap gap-2">
                {defaultCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`whitespace-nowrap px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                      filter === cat 
                        ? 'bg-[var(--color-primary)] text-black shadow-lg shadow-yellow-200' 
                        : 'bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-black'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div 
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative rounded-[2.5rem] overflow-hidden bg-white cursor-pointer border border-gray-100 shadow-sm hover:shadow-premium transition-all duration-500"
                onClick={() => setSelectedItem(item)}
              >
                {/* Image Container */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    onError={handleImageError}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110" 
                  />
                  
                  {/* Premium Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center backdrop-blur-[4px] p-6 text-center">
                    <div className="h-12 w-12 bg-[var(--color-primary)] rounded-full flex items-center justify-center mb-4 transform scale-50 group-hover:scale-100 transition-transform duration-500 shadow-xl">
                      <ZoomIn className="h-6 w-6 text-black" />
                    </div>
                    <span className="text-[var(--color-primary)] font-black text-[9px] uppercase tracking-[0.3em] mb-2">{item.category}</span>
                    <h4 className="text-white text-xl font-black tracking-tight leading-tight">{item.title}</h4>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <span className="text-[var(--color-primary-dark)] font-black text-[9px] uppercase tracking-[0.3em] mb-2 block">{item.category}</span>
                      <h4 className="text-xl font-black text-black tracking-tight leading-tight group-hover:text-[var(--color-primary-dark)] transition-colors">{item.title}</h4>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[var(--color-primary)] transition-colors">
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-black" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>


      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[120] flex items-center justify-center p-4" onClick={() => setSelectedItem(null)}>
            <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" />
            <button className="absolute top-8 right-8 h-10 w-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"><X className="h-5 w-5" /></button>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative max-w-5xl w-full bg-white rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row h-full max-h-[85vh] md:h-auto" onClick={e => e.stopPropagation()}>
              <div className="md:w-2/3 h-1/2 md:h-[60vh] bg-gray-100">
                <img src={selectedItem.image} alt={selectedItem.title} onError={handleImageError} className="w-full h-full object-contain md:object-cover" />
              </div>
              <div className="md:w-1/3 p-10 flex flex-col justify-center">
                <span className="text-[var(--color-primary-dark)] font-black text-[10px] uppercase tracking-[0.3em] mb-4 block">{selectedItem.category}</span>
                <h4 className="text-3xl font-black text-black mb-6 leading-tight tracking-tight">{selectedItem.title}</h4>
                <p className="text-gray-500 text-sm font-medium leading-relaxed mb-10">{selectedItem.description || 'Professional digital solution tailored for business excellence.'}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex items-center justify-center gap-3 bg-black text-white px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[var(--color-primary)] hover:text-black transition-all">
                    View Live <ExternalLink className="h-4 w-4" />
                  </button>
                  <button className="flex items-center justify-center gap-3 bg-gray-100 text-black px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all">
                    Case Study
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
