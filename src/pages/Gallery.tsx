import React, { useState } from 'react';
import { Camera, ZoomIn, X, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  desc: string;
  url: string;
}

interface GalleryProps {
  onOpenOrderForm: () => void;
}

export default function Gallery({ onOpenOrderForm }: GalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Store Front & Consultation Signboard",
      category: "Store Interior",
      desc: "Our easily recognizable storefront on Bela Bypass Road, Belaganj, Bihar, ready to serve child health patients.",
      url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Essential Pediatric Liquid Stock",
      category: "Pediatric Products",
      desc: "Fully stocked shelves with child-care syrups, temperature reducers, and oral drops from authorized distributors.",
      url: "https://images.unsplash.com/photo-1607619056574-7b8f304b3b33?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Digital Inhalation Compressor Nebulizer",
      category: "Medical Devices",
      desc: "Advanced medical-grade pediatric nebulizer kits on display for instant asthma and congestion relief.",
      url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "High-Grade Baby Nutrition Formulas",
      category: "Pediatric Products",
      desc: "Clean display cases of globally certified newborn starter formulas, supplements, and child growth milks.",
      url: "https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      title: "Deep Cold-Chain Refrigerators",
      category: "Store Interior",
      desc: "Authorized biological medicine refrigerator keeping life-saving vaccines and baby probiotics at strictly monitored temperatures.",
      url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "Children's General Hygiene Powders",
      category: "Pediatric Products",
      desc: "Hypoallergenic, organic baby powders, moisturizing lotions, and protective zinc ointments.",
      url: "https://images.unsplash.com/photo-1502740479796-611982229901?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const categories = ['All', 'Store Interior', 'Pediatric Products', 'Medical Devices'];

  const filteredItems = galleryItems.filter(item => 
    selectedCategory === 'All' || item.category === selectedCategory
  );

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === 0) return filteredItems.length - 1;
      return (prev ?? 0) - 1;
    });
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === filteredItems.length - 1) return 0;
      return (prev ?? 0) + 1;
    });
  };

  return (
    <div className="font-sans text-slate-700 dark:text-slate-300">
      
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&q=80&w=1200" 
            alt="Toys and clinic" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
            Nidan Store Gallery
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight">
            Take a Visual Tour of Our Store
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Browse high-integrity medicine shelves, specialized child health equipment, vaccine cold rooms, and pediatric formula cases.
          </p>
        </div>
      </section>

      {/* FILTER & GALLERY GRID */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs sm:text-sm px-5 py-2 rounded-full font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Interactive Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <div 
                key={item.id}
                onClick={() => setLightboxIndex(idx)}
                className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:scale-[1.01] group cursor-pointer"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/25 backdrop-blur-md rounded-full text-white">
                      <ZoomIn className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Category Tag overlay */}
                  <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 text-[10px] font-bold text-brand-primary uppercase tracking-wider px-2.5 py-1 rounded-lg">
                    {item.category}
                  </span>
                </div>

                {/* Description info */}
                <div className="p-5.5">
                  <h3 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-snug mb-1 group-hover:text-brand-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="py-20 text-center text-slate-400">
              <Camera className="w-12 h-12 mx-auto text-slate-300 mb-3" />
              <p className="font-display font-bold text-base">No items found</p>
            </div>
          )}

        </div>
      </section>

      {/* PORTAL LIGHTBOX ZOOM MODAL */}
      {lightboxIndex !== null && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between items-center py-6 px-4 animate-fade-in text-white"
        >
          {/* Top Actions Bar */}
          <div className="w-full max-w-5xl flex justify-between items-center shrink-0">
            <div>
              <span className="text-[10px] text-brand-primary uppercase font-bold tracking-widest font-mono">
                {filteredItems[lightboxIndex].category}
              </span>
              <h3 className="font-display font-bold text-sm sm:text-base text-white">
                {filteredItems[lightboxIndex].title}
              </h3>
            </div>
            <button 
              onClick={() => setLightboxIndex(null)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              aria-label="Close Lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Medium Preview Canvas Area */}
          <div className="relative w-full max-w-4xl flex items-center justify-center grow py-4">
            {/* Left Nav */}
            <button 
              onClick={handlePrev}
              className="absolute left-0 sm:-left-12 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main high resolution zoom image */}
            <img 
              src={filteredItems[lightboxIndex].url} 
              alt={filteredItems[lightboxIndex].title}
              className="max-h-[60vh] sm:max-h-[65vh] w-auto max-w-full rounded-2xl shadow-2xl object-contain border border-white/5"
            />

            {/* Right Nav */}
            <button 
              onClick={handleNext}
              className="absolute right-0 sm:-right-12 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Info details */}
          <div className="w-full max-w-3xl text-center space-y-4 shrink-0 pb-2">
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {filteredItems[lightboxIndex].desc}
            </p>
            <div className="flex justify-center gap-4 text-xs font-bold pt-2 border-t border-white/10">
              <span className="text-slate-500 font-mono">
                Image {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <span>•</span>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(null);
                  onOpenOrderForm();
                }}
                className="text-brand-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-white" />
                <span>Order this item on WhatsApp</span>
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
