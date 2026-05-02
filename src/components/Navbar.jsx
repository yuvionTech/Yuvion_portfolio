import React from 'react';
import { Menu, X, Hexagon } from 'lucide-react';
import logo from '../assets/yuvion logo.png';

const Navbar = ({ onDemoClick }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 glass-panel border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28">
          <div className="flex items-center gap-8">
            <a href="#" className="group">
              <img
                src={logo}
                alt="Yuvion Logo"
                className="h-30 md:h-40 w-auto transition-transform group-hover:scale-105"
              />
            </a>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-12">
              <a href="#services" className="text-gray-500 hover:text-black font-bold text-xs transition-colors uppercase tracking-[0.2em]">Services</a>
              <a href="#gallery" className="text-gray-500 hover:text-black font-bold text-xs transition-colors uppercase tracking-[0.2em]">Our Work</a>
              <a href="#why" className="text-gray-500 hover:text-black font-bold text-xs transition-colors uppercase tracking-[0.2em]">Why Us</a>
              <a href="#contact" className="text-gray-500 hover:text-black font-bold text-xs transition-colors uppercase tracking-[0.2em]">Contact</a>
              <button
                onClick={onDemoClick}
                className="bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary-dark)] px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all transform hover:scale-105 hover:shadow-xl shadow-yellow-200/50 active:scale-95"
              >
                Get Free Demo
              </button>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:text-black hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="block h-7 w-7" /> : <Menu className="block h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-4 pt-2 pb-6 space-y-4 bg-white border-t border-gray-100 shadow-xl">
          <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-gray-900 hover:text-[var(--color-primary)]">Services</a>
          <a href="#why" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-gray-900 hover:text-[var(--color-primary)]">Why Us</a>
          <a href="#audience" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-gray-900 hover:text-[var(--color-primary)]">Who We Help</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-bold text-gray-900 hover:text-[var(--color-primary)]">Contact</a>
          <button
            onClick={() => { setIsOpen(false); onDemoClick(); }}
            className="w-full bg-black text-white px-7 py-4 rounded-full text-sm font-bold uppercase tracking-widest active:scale-95 transition-transform"
          >
            Get Free Demo
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
