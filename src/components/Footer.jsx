import React from 'react';
import { Hexagon, Mail, Phone, MapPin, Globe, MessageCircle, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 text-gray-900 pt-24 pb-12 overflow-hidden relative border-t border-gray-100">
      {/* Decorative element */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          <div className="md:col-span-5">
            <div className="flex flex-col gap-6">
            <div className="flex flex-col group">
              <svg 
                viewBox="0 0 240 40" 
                className="h-9 w-auto self-start"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="logoGradientFooter" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="35%" stopColor="black" />
                    <stop offset="38%" stopColor="#FFC107" />
                    <stop offset="55%" stopColor="#FFC107" />
                    <stop offset="58%" stopColor="black" />
                  </linearGradient>
                </defs>
                <text 
                  x="0" 
                  y="32" 
                  className="text-[42px] font-black"
                  style={{ 
                    fontFamily: "'Arial Black', sans-serif", 
                    fontWeight: 900,
                    letterSpacing: "-0.05em",
                    fill: "url(#logoGradientFooter)"
                  }}
                >
                  YUVION
                </text>
              </svg>
              <span className="text-[8px] font-bold text-black tracking-[0.5em] uppercase mt-1">
                Innovate. Create. Elevate.
              </span>
            </div>
              <p className="text-sm text-gray-500 font-medium leading-relaxed max-w-xs">
                Empowering businesses with cutting-edge digital solutions and premium design.
              </p>
            </div>
            <div className="flex gap-4 mt-10">
              {[Globe, MessageCircle, Share2].map((Icon, i) => (
                <a key={i} href="#" className="h-14 w-14 bg-white rounded-2xl flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-black transition-all duration-300 border border-gray-200 hover:border-transparent shadow-sm">
                  <Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-[var(--color-primary-dark)] mb-8">Expertise</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
              <li><a href="#" className="hover:text-black transition-colors">Development</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Strategy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Optimization</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-2">
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-[var(--color-primary-dark)] mb-8">Company</h4>
            <ul className="space-y-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
              <li><a href="#" className="hover:text-black transition-colors">About</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Terms</a></li>
            </ul>
          </div>
          
          <div className="md:col-span-3">
            <h4 className="font-black text-xs uppercase tracking-[0.3em] text-[var(--color-primary-dark)] mb-8">Inquiries</h4>
            <ul className="space-y-6 text-sm font-bold text-gray-500">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[var(--color-primary-dark)] shrink-0" />
                <span className="uppercase tracking-widest">Mumbai, India</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 text-[var(--color-primary-dark)] shrink-0" />
                <span className="tracking-widest">+91 7738816074</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 text-[var(--color-primary-dark)] shrink-0" />
                <span className="lowercase tracking-widest text-black font-bold">yuvion62@gmail.com</span>
              </li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-gray-200 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">
          <p>&copy; {new Date().getFullYear()} Yuvion Solutions. All rights reserved.</p>
          <div className="flex gap-8">
            <p>Designed for the Future</p>
            <p className="text-[var(--color-primary-dark)]">Made in India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
