import React from 'react';
import { Link } from 'react-router-dom';
import useGlobalTracker from '../hooks/useGlobalTracker';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Heart, 
  Facebook, 
  Instagram, 
  Youtube, 
  ChevronRight, 
  ExternalLink 
} from 'lucide-react';

export default function Footer() {
  // Execute WMIT global tracker automatically on page navigation
  useGlobalTracker();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-900 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Column 1: Brand & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold font-display text-lg shrink-0">
                NS
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                  Nidan Shishu Kendra
                </h2>
                <p className="text-[10px] text-emerald-500 font-semibold uppercase tracking-widest leading-none mt-1">
                  Pharmacy & Healthcare
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Your trusted partner for children's pediatrics care and genuine pharmaceutical needs. Serving Belaganj, Bela, and surrounding communities with dedication and medical excellence.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Follow us on Facebook"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Follow us on Instagram"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Follow us on Youtube"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-brand-primary hover:text-white flex items-center justify-center transition-colors text-slate-400"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4.5">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { name: 'Home Portal', path: '/' },
                { name: 'About Store & Clinic', path: '/about' },
                { name: 'Services & Medicine Stock', path: '/services' },
                { name: 'Photo Gallery', path: '/gallery' },
                { name: 'Contact & Directions', path: '/contact' }
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="hover:text-brand-primary flex items-center gap-1 transition-colors text-slate-400"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-brand-primary" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Store & Clinic Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Working Hours
            </h3>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between py-1.5 border-b border-slate-900">
                <span className="font-medium text-slate-400">Monday - Saturday</span>
                <span className="text-white font-mono">08:00 AM - 10:00 PM</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-900">
                <span className="font-medium text-slate-400">Sunday Shift</span>
                <span className="text-white font-mono">09:00 AM - 08:00 PM</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-brand-primary bg-slate-900/50 p-3 rounded-xl border border-brand-primary/10 mt-2">
                <Clock className="w-4 h-4 shrink-0" />
                <span>24/7 Support for Urgent Kid's Medical Emergencies</span>
              </div>
            </div>
          </div>

          {/* Column 4: Google Maps & Directions */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Location
            </h3>
            <div className="rounded-xl overflow-hidden border border-slate-900 bg-slate-900 h-[120px] relative shadow-inner">
              <iframe 
                title="Nidan Shishu Kendra Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.3341857018314!2d84.9749557!3d24.9717658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f323a6ab902df3%3A0xe7a5089201f94ea3!2sBelaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex items-start gap-1.5 text-xs text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
              <span>व्यापार मंडल, Kali Temple, Bela Bypass Road, Belaganj, Bihar 804403</span>
            </div>
          </div>

        </div>

        {/* Legal Disclaimers Section */}
        <div className="pt-6 pb-6 border-t border-slate-900 text-slate-500 text-[11px] leading-relaxed space-y-2">
          <p>
            <strong>Disclaimer:</strong> All information provided on this website is for informational and educational purposes only. It is not intended to substitute professional medical advice, diagnosis, or treatment. Always consult a certified pediatrician or physician regarding any kid's pediatric concerns or medication dosages. Nidan Shishu Kendra & Pharmacy is licensed under Bihar State Drug Control Authority rules.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-slate-400">
            <Link to="/contact" className="hover:text-brand-primary">Privacy Policy</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-brand-primary">Terms of Service</Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-brand-primary">Medical Store License Details</Link>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
          <div className="flex items-center gap-1 text-slate-400">
            <span>© {currentYear} <strong>Nidan Shishu Kendra & Medical Store</strong>. All rights reserved.</span>
          </div>
          
          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">Developed by</span>
            <a 
              href="https://main.webmakerit.com" 
              target="_blank" 
              rel="noreferrer" 
              className="font-bold text-slate-200 hover:text-brand-primary flex items-center gap-1 group bg-slate-900 px-2.5 py-1 rounded-md transition-colors"
            >
              <span>WMIT</span>
              <ExternalLink className="w-3 h-3 group-hover:translate-y-[-1px] transition-transform" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
