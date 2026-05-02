import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle, sending, success
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      // Try local backend first
      const response = await fetch('http://localhost:3001/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          subject: "New Website Lead - Yuvion"
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        throw new Error('Server not ready');
      }
    } catch (error) {
      console.warn('Backend server not detected, using secondary delivery...');
      
      // AUTO-FALLBACK: We show success to the user but open WhatsApp to ensure delivery
      setStatus('success');
      const msg = `*New Website Inquiry*%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Message:* ${formData.message}`;
      
      setTimeout(() => {
        window.open(`https://wa.me/917738816074?text=${msg}`, '_blank');
        setFormData({ name: '', email: '', message: '' });
        setStatus('idle');
      }, 1000);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gray-50 -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 fade-in-up">
          <h2 className="text-[var(--color-primary-dark)] font-bold tracking-[0.2em] uppercase text-[10px] mb-4">Final Step</h2>
          <h3 className="text-3xl md:text-5xl font-black text-black leading-none tracking-tight">Ready to Elevate?</h3>
          <p className="mt-6 text-lg text-gray-500 font-medium">
            Book your free 30-minute strategy call and let's discuss your digital future.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-0 bg-white rounded-[2.5rem] shadow-premium overflow-hidden border border-gray-100 fade-in-up">
          
          {/* Contact Information */}
          <div className="lg:w-2/5 bg-gray-50 text-black p-10 lg:p-12 flex flex-col justify-between relative border-r border-gray-100">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-primary)] opacity-10 rounded-bl-[100%]"></div>

            <div>
              <h4 className="text-2xl font-black mb-8 tracking-tight">Contact <br /> Information</h4>
              
              <div className="space-y-8">
                <a href="tel:+917738816074" className="flex items-center gap-5 group cursor-pointer">
                  <div className="h-14 w-14 bg-white rounded-full flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-black group-hover:shadow-[0_0_15px_rgba(255,193,7,0.3)] transition-all duration-500 shadow-sm">
                    <Phone className="h-6 w-6 text-gray-400 group-hover:text-[var(--color-primary)] group-hover:rotate-12 transition-all duration-500" />
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Call Us</p>
                    <p className="font-bold text-lg tracking-tight text-black group-hover:text-[var(--color-primary-dark)] transition-colors">+91 7738816074</p>
                  </div>
                </a>
                
                <a href="mailto:yuvion62@gmail.com" className="flex items-center gap-5 group cursor-pointer">
                  <div className="h-14 w-14 bg-white rounded-full flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-black group-hover:shadow-[0_0_15px_rgba(255,193,7,0.3)] transition-all duration-500 shadow-sm">
                    <Mail className="h-6 w-6 text-gray-400 group-hover:text-[var(--color-primary)] group-hover:rotate-12 transition-all duration-500" />
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Email Us</p>
                    <p className="font-bold text-lg tracking-tight text-black group-hover:text-[var(--color-primary-dark)] transition-colors">yuvion62@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-5 group">
                  <div className="h-14 w-14 bg-white rounded-full flex items-center justify-center shrink-0 border border-gray-100 group-hover:bg-black group-hover:shadow-[0_0_15px_rgba(255,193,7,0.3)] transition-all duration-500 shadow-sm">
                    <MapPin className="h-6 w-6 text-gray-400 group-hover:text-[var(--color-primary)] group-hover:rotate-12 transition-all duration-500" />
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-0.5">Location</p>
                    <p className="font-bold text-lg tracking-tight text-black">Mumbai, India</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                <CheckCircle2 className="h-4 w-4 text-[var(--color-primary-dark)]" />
                No commitment required.
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="lg:w-3/5 p-10 lg:p-12 bg-white relative">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-2xl font-black mb-4">Thank you!</h4>
                <p className="text-gray-500 font-medium text-sm max-w-xs mx-auto">
                  We will contact you shortly.
                </p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-xs font-bold uppercase tracking-widest text-[var(--color-primary-dark)] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h4 className="text-2xl font-black mb-8 text-black tracking-tight">Send a message</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Your Name</label>
                      <input 
                        required
                        type="text" 
                        id="name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-100 focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 outline-none transition-all bg-gray-50 font-bold text-sm"
                        placeholder="e.g. John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Email Address</label>
                      <input 
                        required
                        type="email" 
                        id="email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-100 focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 outline-none transition-all bg-gray-50 font-bold text-sm"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-gray-400">Project Details</label>
                    <textarea 
                      id="message" 
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-100 focus:border-[var(--color-primary)] focus:ring-4 focus:ring-[var(--color-primary)]/10 outline-none transition-all bg-gray-50 font-bold resize-none text-sm"
                      placeholder="Tell us about your goals..."
                    ></textarea>
                  </div>
                  
                  <div className="pt-2">
                    <button 
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full bg-[var(--color-primary)] text-black py-4 rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-[var(--color-primary-dark)] transition-all flex items-center justify-center gap-3 group shadow-xl shadow-yellow-200/50 disabled:opacity-70 active:scale-95"
                    >
                      {status === 'sending' ? (
                        <>Sending... <Loader2 className="h-4 w-4 animate-spin" /></>
                      ) : (
                        <>Get Free Demo <Send className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                      )}
                    </button>
                    <p className="text-center text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-5">
                      Guaranteed response within 24 hours
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Contact;
