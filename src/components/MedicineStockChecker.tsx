import React, { useState, useMemo } from 'react';
import medicineData from '../medicineStock.json';
import { Search, Pill, ShieldCheck, AlertTriangle, XCircle, ShoppingBag, ArrowRight } from 'lucide-react';

interface Medicine {
  id: string;
  name: string;
  brand: string;
  mrp: number;
  availableQuantity: number;
  expiry: string;
  status: string;
  category: string;
}

interface MedicineStockCheckerProps {
  onQuickOrder: (medicineName: string) => void;
}

export default function MedicineStockChecker({ onQuickOrder }: MedicineStockCheckerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Load standard categories from dataset
  const categories = useMemo(() => {
    const list = new Set(medicineData.map(med => med.category));
    return ['All', ...Array.from(list)];
  }, []);

  // Filter medicines in real-time
  const filteredMedicines = useMemo(() => {
    return (medicineData as Medicine[]).filter(med => {
      const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            med.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || med.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="w-full bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800/80 overflow-hidden">
      
      {/* Title & Stats */}
      <div className="p-6 sm:p-8 bg-gradient-to-r from-brand-primary/10 to-emerald-500/10 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Pill className="w-5 h-5 text-brand-primary" />
            <span className="text-xs font-bold text-brand-primary uppercase tracking-wider">
              Real-time Stock Checker
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
            Search Medicine Availability
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Check availability of pediatric formulations, critical care drugs, and general medical supplies instantly.
          </p>
        </div>
        
        {/* Quick summary badges */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-semibold px-3 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Database
          </span>
          <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
            {medicineData.length} items loaded
          </span>
        </div>
      </div>

      {/* Control Panel (Search and Category Chips) */}
      <div className="p-6 space-y-6">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-4.5 flex items-center text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Type medicine name or brand (e.g. Calpol, Crocin, Maxtra, Abbott)..."
            className="w-full pl-12 pr-4.5 py-3.5 rounded-2xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary dark:text-white transition-all text-sm shadow-inner"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Pill Buttons */}
        <div className="flex flex-wrap items-center gap-2 pb-2 overflow-x-auto max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-4 py-2 rounded-full font-medium transition-all shrink-0 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-brand-primary text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Medicine Inventory List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMedicines.length > 0 ? (
            filteredMedicines.map((med) => {
              const isAvailable = med.status === 'Available';
              const isLimited = med.status === 'Limited Stock';
              const isOutOfStock = med.status === 'Out of Stock';

              return (
                <div 
                  key={med.id}
                  className="bg-slate-50 dark:bg-slate-800/30 hover:bg-white dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-800/80 hover:border-brand-primary/30 rounded-2xl p-4.5 transition-all duration-300 hover:shadow-lg flex flex-col justify-between group"
                >
                  <div>
                    {/* Header: Status and Category */}
                    <div className="flex justify-between items-start gap-2 mb-2.5">
                      <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider font-mono">
                        {med.category}
                      </span>
                      
                      {/* Status Badges */}
                      {isAvailable && (
                        <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-100 dark:border-emerald-900/30 flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3" />
                          <span>In Stock</span>
                        </span>
                      )}
                      {isLimited && (
                        <span className="bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-100 dark:border-amber-900/30 flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Limited</span>
                        </span>
                      )}
                      {isOutOfStock && (
                        <span className="bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 text-[10px] font-bold px-2 py-0.5 rounded-full border border-rose-100 dark:border-rose-900/30 flex items-center gap-1">
                          <XCircle className="w-3 h-3" />
                          <span>Out of Stock</span>
                        </span>
                      )}
                    </div>

                    {/* Name & Brand */}
                    <h4 className="font-display font-bold text-sm sm:text-base text-slate-800 dark:text-white leading-tight mb-1 group-hover:text-brand-primary transition-colors">
                      {med.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                      By {med.brand}
                    </p>
                  </div>

                  {/* Pricing and Expiry row */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <div>
                        <span className="text-[10px] uppercase font-semibold text-slate-400">MRP: </span>
                        <strong className="text-sm font-bold text-slate-800 dark:text-slate-200">₹{med.mrp.toFixed(2)}</strong>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-semibold text-slate-400">Expiry: </span>
                        <span className="font-medium font-mono text-slate-700 dark:text-slate-300">{med.expiry}</span>
                      </div>
                    </div>

                    {/* Quick Action Button */}
                    <button
                      onClick={() => !isOutOfStock && onQuickOrder(med.name)}
                      disabled={isOutOfStock}
                      className={`w-full flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition-all ${
                        isOutOfStock 
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                          : 'bg-brand-primary/10 hover:bg-brand-primary text-brand-primary hover:text-white dark:bg-brand-primary/20 cursor-pointer'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>{isOutOfStock ? 'Notify Availability' : 'Order on WhatsApp'}</span>
                      {!isOutOfStock && <ArrowRight className="w-3 h-3 ml-0.5 group-hover:translate-x-0.5 transition-transform" />}
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center text-slate-500 dark:text-slate-400">
              <Pill className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
              <p className="font-display font-bold text-base">No medicines match your search</p>
              <p className="text-xs mt-1 max-w-sm mx-auto text-slate-400">
                Try searching for generic drug names like 'Paracetamol', brand names like 'Cipla', or check spelling.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer info banner */}
      <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-center gap-3">
        <span>⚠️ <strong>Prescription Warning:</strong> Prescription-only drugs require presenting a valid pediatrician or doctor slip.</span>
      </div>
    </div>
  );
}
