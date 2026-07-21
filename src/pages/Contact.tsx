import React, { useState } from 'react';
import { 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  MessageSquare, 
  Map, 
  Send, 
  CheckCircle2, 
  Bookmark,
  ShieldCheck
} from 'lucide-react';

interface ContactProps {
  onOpenOrderForm: () => void;
}

export default function Contact({ onOpenOrderForm }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Medicine Stock Availability Query',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert("Please fill in the required fields: Name and Phone Number");
      return;
    }
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Medicine Stock Availability Query',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="font-sans text-slate-700 dark:text-slate-300">
      
      {/* Banner */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200" 
            alt="Clinic Contact" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight">
            Contact Nidan Shishu Kendra & Pharmacy
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Reach out for pediatric formulation availability, child health vaccine calendars, or emergency medical store deliveries.
          </p>
        </div>
      </section>

      {/* DETAILED CONTENT SECTION */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Column 1: Contact Details & Map (Col 5) */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="h-px w-8 bg-brand-primary" />
                  <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Connect Instantly</span>
                </div>
                <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                  Our Store Location & Direct Contacts
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Located near the famous Kali Temple on the Bela Bypass highway in Belaganj town limits. Easy parking access.
                </p>
              </div>

              {/* Info Cards */}
              <div className="space-y-4.5 text-xs sm:text-sm">
                
                {/* Physical Address */}
                <div className="flex gap-4 p-4.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="p-2.5 bg-rose-50 dark:bg-rose-950/40 text-rose-500 rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-white">Physical Location</h4>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      व्यापार मंडल, Kali Temple, Bela Bypass Road, Belaganj, Bihar 804403
                    </p>
                    <p className="text-xs text-brand-primary font-semibold mt-1">
                      📍 Nearby Landmark: Vyapar Mandal & Kali Temple Crossing
                    </p>
                  </div>
                </div>

                {/* Telephone Hotlines */}
                <div className="flex gap-4 p-4.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="p-2.5 bg-sky-50 dark:bg-sky-950/40 text-brand-secondary rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-white">Store Telephone Hotlines</h4>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                      For immediate drug stocks or child guidance:
                    </p>
                    <div className="mt-1.5 space-y-1">
                      <a href="tel:08709676745" className="block font-bold text-slate-800 dark:text-white hover:text-brand-primary">
                        +91 87096 76745 (Main Mobile)
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex gap-4 p-4.5 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100 dark:border-slate-850">
                  <span className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 text-brand-primary rounded-xl shrink-0 h-11 w-11 flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <h4 className="font-display font-bold text-slate-900 dark:text-white">Email Address</h4>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                      For clinical collaborations, supply contracts, or support:
                    </p>
                    <a href="mailto:suman.wmit@gmail.com" className="block font-bold text-brand-primary mt-1 hover:underline">
                      suman.wmit@gmail.com
                    </a>
                  </div>
                </div>

              </div>

              {/* Quick Actions Panel */}
              <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800 text-center space-y-4 shadow-xl">
                <h4 className="font-display font-bold text-white text-base">Quick Action Buttons</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <a 
                    href="tel:08709676745"
                    className="flex items-center justify-center gap-1.5 bg-brand-secondary hover:bg-sky-600 text-white font-bold py-3 px-4 rounded-xl transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Store</span>
                  </a>
                  <button 
                    onClick={onOpenOrderForm}
                    className="flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition-all"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>WhatsApp Order</span>
                  </button>
                  <a 
                    href="https://maps.google.com/?q=Bela+bypass+Belaganj+Bihar+804403"
                    target="_blank"
                    rel="noreferrer"
                    className="col-span-full flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-4 rounded-xl transition-all border border-slate-700"
                  >
                    <Map className="w-4 h-4 text-rose-500" />
                    <span>Get Directions via Google Maps</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Column 2: Interactive Contact Inquiry Form (Col 7) */}
            <div className="lg:col-span-7 space-y-8">
              
              <div className="bg-slate-50 dark:bg-slate-850 p-6 sm:p-10 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-xl space-y-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                    Send a Message / Custom Inquiry
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    Fill out the form below to inquire about drug availability, kid’s vaccinations, or baby hygiene supplies. We respond within 1 hour.
                  </p>
                </div>

                {submitted ? (
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 p-6 rounded-2xl text-center space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-brand-primary mx-auto" />
                    <h4 className="font-display font-bold text-slate-900 dark:text-white">Inquiry Received Successfully!</h4>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                      Thank you for contacting Nidan Shishu Kendra. Our pharmacist or child wellness representative will reach you at your phone number shortly.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-xs font-bold text-brand-primary hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    
                    {/* Grid Name & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                          Full Name <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          className="w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                          Mobile Number <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="10-digit mobile phone"
                          className="w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                        />
                      </div>
                    </div>

                    {/* Email address optional */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Email Address (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="yourname@gmail.com"
                        className="w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      />
                    </div>

                    {/* Query Subject */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Query Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary appearance-none"
                      >
                        <option>Medicine Stock Availability Query</option>
                        <option>Pediatric Consultation & Doctor Timings</option>
                        <option>Vaccine Schedules & Availability</option>
                        <option>Baby Hygiene Products Bulk Sourcing</option>
                        <option>Other / Custom Feedback</option>
                      </select>
                    </div>

                    {/* Detailed Message */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                        Your Detailed Message <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        required
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Detail your question or medicine requirements..."
                        className="w-full px-4 py-2.5 rounded-xl border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-brand-primary hover:bg-emerald-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Inquiry Message</span>
                    </button>

                  </form>
                )}
              </div>

              {/* Working hours table on contact */}
              <div className="bg-slate-50 dark:bg-slate-850 p-6 rounded-3xl border border-slate-100 dark:border-slate-800/80 space-y-4">
                <h4 className="font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                  <Clock className="w-5 h-5 text-brand-primary" />
                  <span>Verified Operating Hours at Belaganj</span>
                </h4>
                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-700">
                    <span className="font-semibold text-slate-500">Monday - Saturday</span>
                    <span className="text-slate-800 dark:text-slate-200 font-mono">08:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-700">
                    <span className="font-semibold text-slate-500">Sunday</span>
                    <span className="text-slate-800 dark:text-slate-200 font-mono">09:00 AM - 08:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-emerald-600 dark:text-emerald-400 mt-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>Pediatric emergency services active after hours.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* LARGE FULL-WIDTH GOOGLE MAP */}
      <section className="h-[450px] relative w-full border-t border-slate-100 dark:border-slate-800 bg-slate-200">
        <iframe 
          title="Nidan Shishu Kendra Full Google Maps Route"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.3341857018314!2d84.9749557!3d24.9717658!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f323a6ab902df3%3A0xe7a5089201f94ea3!2sBelaganj%2C%20Bihar%20804403!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
          className="absolute inset-0 w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

    </div>
  );
}
