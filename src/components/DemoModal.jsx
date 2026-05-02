import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Phone, User, Briefcase, MessageSquare } from 'lucide-react';
import emailjs from '@emailjs/browser';

const DemoModal = ({ isOpen, onClose }) => {
  const [status, setStatus] = React.useState('idle'); // idle, sending, success
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    businessType: 'E-commerce',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const response = await fetch('http://localhost:3001/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from_name: formData.name,
          from_phone: formData.phone,
          from_email: 'Demo Request',
          business_type: formData.businessType,
          message: formData.message,
          subject: `NEW DEMO REQUEST - ${formData.businessType}`
        })
      });

      if (response.ok) {
        setStatus('success');
        setTimeout(() => {
          onClose();
          setStatus('idle');
          setFormData({ name: '', phone: '', businessType: 'E-commerce', message: '' });
        }, 2000);
      } else {
        throw new Error('Server not ready');
      }
    } catch (error) {
      console.warn('Backend server not detected, using secondary delivery...');
      
      // AUTO-FALLBACK: We show success and open WhatsApp
      setStatus('success');
      const message = `*NEW DEMO REQUEST - YUVION*%0A%0A` +
                      `*Name:* ${formData.name}%0A` +
                      `*Phone:* ${formData.phone}%0A` +
                      `*Business:* ${formData.businessType}%0A` +
                      `*Message:* ${formData.message}`;
      
      setTimeout(() => {
        window.open(`https://wa.me/917738816074?text=${message}`, '_blank');
        onClose();
        setStatus('idle');
        setFormData({ name: '', phone: '', businessType: 'E-commerce', message: '' });
      }, 1000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl z-10"
        >
          {/* Header */}
          <div className="bg-black p-8 text-white relative">
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 h-10 w-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
            <h2 className="text-2xl font-black mb-2 tracking-tight">Book Your Free Demo</h2>
            <p className="text-gray-400 text-xs font-medium uppercase tracking-widest">Elevate your business today.</p>
          </div>

          {/* Form */}
          <div className="p-8">
            {status === 'success' ? (
              <div className="py-12 text-center animate-fade-in">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-black mb-2">Thank you!</h3>
                <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">We will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input 
                        required
                        name="name"
                        type="text" 
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-bold text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <input 
                        required
                        name="phone"
                        type="tel" 
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone"
                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-bold text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Business Type</label>
                  <div className="relative">
                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <select 
                      name="businessType"
                      value={formData.businessType}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-bold appearance-none cursor-pointer text-sm"
                    >
                      <option>E-commerce</option>
                      <option>Restaurant / Cafe</option>
                      <option>Gym / Fitness</option>
                      <option>Beauty / Salon</option>
                      <option>Custom Software</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 ml-1">Your Message</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-3.5 h-4 w-4 text-gray-400" />
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Requirements..."
                      rows="2"
                      className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all font-bold resize-none text-sm"
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full bg-[var(--color-primary)] text-black font-black uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-3 hover:bg-[var(--color-primary-dark)] transition-all group shadow-lg disabled:opacity-70 active:scale-95 text-xs"
                >
                  {status === 'sending' ? 'Sending...' : 'Request Free Demo'}
                  <Send className={`h-4 w-4 ${status === 'sending' ? 'animate-pulse' : 'group-hover:translate-x-1 group-hover:-translate-y-1'} transition-transform`} />
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DemoModal;
