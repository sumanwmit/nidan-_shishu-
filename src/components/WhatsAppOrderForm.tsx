import React, { useState, useEffect } from 'react';
import { 
  X, 
  MessageSquare, 
  Phone, 
  User, 
  Mail, 
  MapPin, 
  Pill, 
  Clock, 
  ArrowUp, 
  FileText,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface OrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledMedicine?: string;
}

export function WhatsAppOrderForm({ isOpen, onClose, prefilledMedicine }: OrderFormProps) {
  const [formData, setFormData] = useState({
    customerName: '',
    phone: '',
    email: '',
    address: '',
    medicines: '',
    hasPrescription: 'No',
    prescriptionName: '',
    deliveryTime: 'Morning (09:00 AM - 12:00 PM)',
    notes: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({
        ...prev,
        medicines: prefilledMedicine || ''
      }));
    }
  }, [isOpen, prefilledMedicine]);

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.customerName.trim()) newErrors.customerName = 'Customer Name is required';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Mobile Number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!formData.address.trim()) newErrors.address = 'Delivery Address is required';
    if (!formData.medicines.trim()) newErrors.medicines = 'Please list the medicines you require';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ 
        ...prev, 
        hasPrescription: 'Yes',
        prescriptionName: e.target.files![0].name 
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const businessName = "Nidan Shishu Kendra & Medical Store";
    const waNumber = "918709676745"; // Indian format

    // Construct highly professional formatted text message
    const waMessage = `Hello *${businessName}*,\n\n` +
      `*💊 MEDICINE ORDER PLACED BY CUSTOMER*\n` +
      `----------------------------------------\n` +
      `👤 *Customer Name:* ${formData.customerName}\n` +
      `📞 *Phone:* ${formData.phone}\n` +
      `📧 *Email:* ${formData.email || 'N/A'}\n` +
      `📍 *Delivery Address:* ${formData.address}\n\n` +
      `*📋 Medicine(s) Required:*\n${formData.medicines}\n\n` +
      `📸 *Prescription Available:* ${formData.hasPrescription}${formData.prescriptionName ? ` (${formData.prescriptionName})` : ''}\n` +
      `⏰ *Preferred Time:* ${formData.deliveryTime}\n` +
      `📝 *Notes/Instruction:* ${formData.notes || 'None'}\n\n` +
      `----------------------------------------\n` +
      `*Thank you! Please confirm stock and delivery scheduling.*`;

    const encodedText = encodeURIComponent(waMessage);
    const waUrl = `https://api.whatsapp.com/send?phone=${waNumber}&text=${encodedText}`;
    
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        id="whatsapp-modal"
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800 transition-all transform duration-300 scale-100 max-h-[92vh] flex flex-col"
      >
        {/* Header bar */}
        <div className="bg-gradient-to-r from-brand-primary to-emerald-600 text-white px-6 py-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-white/20 rounded-lg">
              <MessageSquare className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg">Order Medicines via WhatsApp</h2>
              <p className="text-emerald-100 text-[11px] font-medium">Free delivery within Belaganj town limits</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-white/15 rounded-lg transition-colors text-white"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable form content */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4 text-slate-700 dark:text-slate-300">
          
          {/* Quick Notice */}
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/40 p-3.5 rounded-2xl flex gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Fill out the details below. Clicking <strong>Send via WhatsApp</strong> will open your WhatsApp app pre-filled with the order summary ready to send to us.
            </p>
          </div>

          {/* Customer Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Customer Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all ${errors.customerName ? 'border-rose-400 focus:ring-rose-400' : ''}`}
              />
            </div>
            {errors.customerName && (
              <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.customerName}
              </p>
            )}
          </div>

          {/* Grid layout for Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Mobile Number <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all ${errors.phone ? 'border-rose-400 focus:ring-rose-400' : ''}`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.phone}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Email Address (Optional)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="yourname@gmail.com"
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all"
                />
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Delivery Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute top-3 left-3 text-slate-400">
                <MapPin className="w-4 h-4" />
              </span>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={2}
                placeholder="Write your complete delivery address (nearby landmarks in Belaganj)"
                className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all ${errors.address ? 'border-rose-400 focus:ring-rose-400' : ''}`}
              />
            </div>
            {errors.address && (
              <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.address}
              </p>
            )}
          </div>

          {/* Medicines Required */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Medicine Names & Quantities <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute top-3 left-3 text-slate-400">
                <Pill className="w-4 h-4" />
              </span>
              <textarea
                name="medicines"
                value={formData.medicines}
                onChange={handleChange}
                rows={3}
                placeholder="e.g.&#10;1. Calpol Syrup 120mg - 1 Bottle&#10;2. Crocin 650mg - 2 Strips"
                className={`w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all ${errors.medicines ? 'border-rose-400 focus:ring-rose-400' : ''}`}
              />
            </div>
            {errors.medicines && (
              <p className="mt-1 text-xs text-rose-500 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.medicines}
              </p>
            )}
          </div>

          {/* Upload Prescription */}
          <div className="bg-slate-50 dark:bg-slate-800/20 p-4 rounded-2xl border border-dashed border-slate-200 dark:border-slate-700">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Prescription Attachment
            </span>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="hasPrescription"
                    value="No"
                    checked={formData.hasPrescription === 'No'}
                    onChange={handleChange}
                    className="form-radio text-brand-primary focus:ring-brand-primary"
                  />
                  <span className="ml-2 text-sm">No prescription</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="hasPrescription"
                    value="Yes"
                    checked={formData.hasPrescription === 'Yes'}
                    onChange={handleChange}
                    className="form-radio text-brand-primary focus:ring-brand-primary"
                  />
                  <span className="ml-2 text-sm">Have prescription</span>
                </label>
              </div>

              {formData.hasPrescription === 'Yes' && (
                <div className="w-full sm:w-auto">
                  <label className="relative flex items-center justify-center gap-2 cursor-pointer bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <FileText className="w-4 h-4 text-brand-primary" />
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {formData.prescriptionName ? 'Change File' : 'Select Photo / PDF'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  {formData.prescriptionName && (
                    <span className="block mt-1 text-[11px] text-brand-primary font-mono truncate max-w-[200px]">
                      Selected: {formData.prescriptionName}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Preferred Delivery Time & Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Delivery Time Schedule
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                  <Clock className="w-4 h-4" />
                </span>
                <select
                  name="deliveryTime"
                  value={formData.deliveryTime}
                  onChange={handleChange}
                  className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all appearance-none"
                >
                  <option>Morning (09:00 AM - 12:00 PM)</option>
                  <option>Afternoon (01:00 PM - 04:00 PM)</option>
                  <option>Evening (05:00 PM - 08:00 PM)</option>
                  <option>Night Shift (08:00 PM - 10:00 PM)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Special Instructions (Optional)
              </label>
              <input
                type="text"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="e.g. Ring bell, urgent"
                className="w-full px-4 py-2.5 text-sm rounded-xl border bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold py-3 px-4 rounded-xl transition-all shadow-md active:scale-98"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Send via WhatsApp</span>
            </button>
            <a
              href="tel:08709676745"
              className="flex-1 flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white text-sm font-bold py-3 px-4 rounded-xl transition-all active:scale-98"
            >
              <Phone className="w-4 h-4 text-brand-primary" />
              <span>Call Store Directly</span>
            </a>
          </div>

        </form>
      </div>
    </div>
  );
}

export function FloatingActions({ onOpenOrderForm }: { onOpenOrderForm: () => void }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3">
      {/* Back to Top */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          className="p-3 bg-white dark:bg-slate-800 text-brand-primary border border-slate-100 dark:border-slate-700 rounded-full shadow-lg hover:bg-slate-50 dark:hover:bg-slate-700 hover:scale-105 active:scale-95 transition-all duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Call Now */}
      <a
        href="tel:08709676745"
        aria-label="Call Store"
        className="flex items-center justify-center p-4 bg-brand-secondary hover:bg-sky-600 text-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 group"
      >
        <Phone className="w-6 h-6 animate-pulse" />
        <span className="absolute right-14 bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 whitespace-nowrap">
          Call Now: +91 87096 76745
        </span>
      </a>

      {/* Floating WhatsApp Order */}
      <button
        onClick={onOpenOrderForm}
        aria-label="Open WhatsApp Medicine Order Form"
        className="relative flex items-center justify-center p-4.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-2xl hover:scale-115 active:scale-95 transition-all duration-300 group"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border border-white"></span>
        </span>
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="absolute right-16 bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-lg shadow-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 whitespace-nowrap">
          Quick WhatsApp Order Form
        </span>
      </button>
    </div>
  );
}
