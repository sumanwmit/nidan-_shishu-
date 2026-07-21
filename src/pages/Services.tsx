import React from 'react';
import MedicineStockChecker from '../components/MedicineStockChecker';
import { 
  Pill, 
  Baby, 
  Heart, 
  Activity, 
  Stethoscope, 
  FileText,
  BookmarkCheck,
  Phone,
  MessageSquare
} from 'lucide-react';

interface ServicesProps {
  onOpenOrderForm: () => void;
  onSelectMedicine: (medName: string) => void;
}

export default function Services({ onOpenOrderForm, onSelectMedicine }: ServicesProps) {
  
  const handleQuickOrderFromChecker = (medicineName: string) => {
    onSelectMedicine(medicineName);
    onOpenOrderForm();
  };

  const productCategories = [
    {
      title: "Pediatric Formulations & Drops",
      desc: "Specialized children's paracetamol, anti-allergy drops, cough syrups, gastrointestinal liquids, and newborn oral suspensions.",
      details: ["Calpol Suspension", "Maxtra Drops", "Colicaid Drops", "Ondem Syrup"],
      icon: <Baby className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
    },
    {
      title: "Prescription Medicines",
      desc: "Authentic, licensed cardiovascular medications, pediatric antibiotics, diabetic care, and critical disease medicines.",
      details: ["Azee Oral Liquids", "Amoxicillin Drops", "Inhaler Spacers", "Pediatric Antibiotics"],
      icon: <Pill className="w-6 h-6 text-brand-primary" />
    },
    {
      title: "Baby Hygiene & Formula Foods",
      desc: "Premium baby powder, chemical-free infant washes, baby diapers, and nutritional supplement powders from top global brands.",
      details: ["Nestle Nan Pro", "Pediasure Cocoa", "Himalaya Baby Powder", "Pampers Active Fit"],
      icon: <Heart className="w-6 h-6 text-pink-500" />
    },
    {
      title: "Health Monitoring Devices",
      desc: "High-accuracy digital diagnostic instruments perfect for measuring pediatric parameters at home.",
      details: ["Omron Compressor Nebulizer", "Hicks Digital Thermometers", "Pulse Oximeters", "BP Monitors"],
      icon: <Activity className="w-6 h-6 text-sky-500" />
    },
    {
      title: "OTC General Pharmacy",
      desc: "First aid bandages, antiseptic liquids, skin ointments, cough drops, rehydration fluids, and general health tonics.",
      details: ["Electral ORS", "Dettol Liquid", "Volini Pain Gel", "Limcee Vitamin C"],
      icon: <Stethoscope className="w-6 h-6 text-purple-500" />
    },
    {
      title: "Specialized Pediatric Nutrition",
      desc: "Lactose-free soy formulas, kid's multivitamins, protein growth mixes, and immunity boosters for developing toddlers.",
      details: ["Pediasure Vanilla", "Similac Isomil", "Zincovit Drops", "Ostocalcium B12 Syrups"],
      icon: <BookmarkCheck className="w-6 h-6 text-indigo-500" />
    }
  ];

  return (
    <div className="font-sans text-slate-700 dark:text-slate-300">
      
      {/* Banner */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1607619056574-7b8f304b3b33?auto=format&fit=crop&q=80&w=1200" 
            alt="Pharmacy Medicines" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
            Our Medical Catalog & Services
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight">
            Our Pharmaceutical & Child-Care Categories
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Explore 100% genuine products sourced from certified distributors, properly refrigerated, and audit-checked for absolute safety.
          </p>
        </div>
      </section>

      {/* SECTION 1: DETAILED SERVICE CARDS */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">
              Category-wise Offerings
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Sourcing Excellence In Every Prescription Medicine
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              We stock standard and emergency pharmaceutical supplies categorized for seamless navigation. Click order on any category to request stock details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {productCategories.map((cat, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl border border-slate-100 dark:border-slate-800 p-6 flex flex-col justify-between hover:shadow-xl transition-all hover:scale-[1.01]"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center mb-5 border border-slate-100 dark:border-slate-700">
                    {cat.icon}
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-2 leading-tight">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {cat.desc}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="block text-[10px] font-bold uppercase text-slate-400 tracking-widest">
                      Popular Items
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.details.map((item, key) => (
                        <span 
                          key={key} 
                          className="bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-2.5 py-1 rounded-lg border border-slate-100 dark:border-slate-700/80 font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleQuickOrderFromChecker(cat.details[0])}
                  className="w-full py-3 bg-brand-primary hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white" />
                  <span>Inquire Category Stock</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 2: MEDICINE STOCK CHECKER (EXCLUSIVE HIGHLIGHT FEATURE) */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50 border-t border-b border-slate-100 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              Interactive Tools
            </span>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              Instant Medicine Stock Checker
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Type the name of any child syrup, brand, or tablet below to find real-time stock statuses in our Bela Bypass store. Click 'Order on WhatsApp' to pre-populate the prescription order form instantly!
            </p>
          </div>

          {/* Render our highly functional stock checker component */}
          <MedicineStockChecker onQuickOrder={handleQuickOrderFromChecker} />

        </div>
      </section>

      {/* Quick Delivery notice banner */}
      <section className="py-12 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">Need emergency home delivery or custom medicine procurement?</h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl mx-auto">
            If you need a rare pediatric drug that is not in our catalog, we can order it directly from specialized distributors in Patna/Gaya within 24 hours. Speak to our team directly.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <a 
              href="tel:08709676745"
              className="flex items-center justify-center gap-2 bg-brand-secondary hover:bg-sky-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md"
            >
              <Phone className="w-4 h-4 text-white" />
              <span>Call +91 87096 76745</span>
            </a>
            <button 
              onClick={onOpenOrderForm}
              className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Custom Medicine Request</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
