import React from 'react';
import { Phone, Mail, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="w-full bg-[#111111] text-white border-t border-white/10 pt-20 pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-serif-display text-3xl font-medium tracking-tight text-white">
              DHR
            </h2>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed font-light">
              Wear Confidence — Defining modern elegance through fine luxury fabrics, refined silhouettes, and uncompromised craftsmanship.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase text-neutral-300">
              <li>
                <button onClick={() => onNavigate('/shop?category=women')} className="hover:text-white transition-colors cursor-pointer">
                  Women
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/shop?category=men')} className="hover:text-white transition-colors cursor-pointer">
                  Men
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/shop?category=accessories')} className="hover:text-white transition-colors cursor-pointer">
                  Accessories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/shop?category=fragrances')} className="hover:text-white transition-colors cursor-pointer">
                  Fragrances
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Atelier Services
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase text-neutral-300">
              <li>
                <a href="#returns" className="hover:text-white transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Section (Replaces Newsletter) */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
              Get In Touch
            </h4>
            
            {/* Direct Contact Info */}
            <div className="space-y-3 text-xs text-neutral-300 font-light">
              <a 
                href="tel:03345297981" 
                className="flex items-center gap-2.5 hover:text-white transition-colors group"
              >
                <Phone size={15} className="text-neutral-400 group-hover:text-white flex-shrink-0" />
                <span>0334-5297981</span>
              </a>
              <a 
                href="mailto:info@dhraura.com" 
                className="flex items-center gap-2.5 hover:text-white transition-colors group"
              >
                <Mail size={15} className="text-neutral-400 group-hover:text-white flex-shrink-0" />
                <span className="truncate">info@dhraura.com</span>
              </a>
            </div>

            {/* Social Media Channels */}
            <div className="pt-2 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                Connect With Us
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/15 hover:border-white/30 transition-all"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/15 hover:border-white/30 transition-all"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-300 hover:text-white hover:bg-white/15 hover:border-white/30 transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .56.04.82.1V9.22a6.34 6.34 0 0 0-1-.08 6.34 6.34 0 1 0 6.34 6.34V8.33a8.28 8.28 0 0 0 4.95 1.62V6.69z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <p>© 2026 DHR. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-6 text-neutral-400">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#cookies" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
