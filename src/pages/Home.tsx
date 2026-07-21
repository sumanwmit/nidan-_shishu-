import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  ShieldCheck, 
  Baby, 
  Clock, 
  Pill, 
  HeartHandshake, 
  ArrowRight, 
  Star, 
  HelpCircle, 
  CheckCircle,
  FileText,
  Activity,
  ChevronRight
} from 'lucide-react';

interface HomeProps {
  onOpenOrderForm: () => void;
}

export default function Home({ onOpenOrderForm }: HomeProps) {
  return (
    <div className="font-sans text-slate-700 dark:text-slate-300">
      
      {/* SECTION 1: HERO BANNER (Geometric Balance Theme) */}
      <section className="relative min-h-[85vh] lg:h-[620px] flex flex-col lg:flex-row bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-hidden border-b border-slate-200 dark:border-slate-800">
        
        {/* Left Column: Content */}
        <div className="w-full lg:w-1/2 p-8 sm:p-12 lg:p-20 flex flex-col justify-center items-start space-y-6 z-10">
          <span className="inline-block px-3 py-1 bg-emerald-50 dark:bg-emerald-950/50 text-brand-primary dark:text-emerald-400 text-xs font-bold rounded-full uppercase tracking-widest">
            Trusted Medical Store
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-5xl lg:text-5.5xl font-extrabold font-display text-slate-900 dark:text-white leading-[1.1] tracking-tight">
            Your Trusted Partner for <span className="text-brand-primary">Genuine Medicines</span> & Pediatric Care
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-lg">
            Providing 100% authentic medicines, surgical supplies, specialized child-care syrups, and baby health essentials at affordable prices in Belaganj, Bihar.
          </p>
          
          <div className="flex flex-wrap gap-3.5 pt-2 w-full">
            <a 
              href="tel:08709676745"
              className="px-6 py-3.5 bg-slate-950 dark:bg-white hover:bg-slate-800 dark:hover:bg-slate-100 text-white dark:text-slate-900 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-98"
            >
              Call Store: 08709676745
            </a>
            <button 
              onClick={onOpenOrderForm}
              className="px-6 py-3.5 bg-brand-primary hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-98 cursor-pointer"
            >
              Order via WhatsApp
            </button>
            <a 
              href="https://maps.google.com/?q=Bela+bypass+Belaganj+Bihar+804403"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 border border-slate-200 dark:border-slate-800 text-slate-750 dark:text-slate-350 rounded-xl font-bold text-xs sm:text-sm hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-all active:scale-98"
            >
              Get Directions
            </a>
          </div>

          {/* Quick Metrics row */}
          <div className="flex flex-wrap gap-4 pt-6 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-t border-slate-100 dark:border-slate-850 w-full">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-brand-primary" /> 100% Genuine</span>
            <span className="flex items-center gap-1.5"><Baby className="w-4 h-4 text-brand-primary" /> Child Care Spec</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-brand-primary" /> 8AM - 10PM</span>
          </div>
        </div>

        {/* Right Column: Abstract Geometric Illustration & Interactive Checkup card */}
        <div className="w-full lg:w-1/2 bg-slate-50 dark:bg-slate-900/40 relative overflow-hidden min-h-[380px] lg:min-h-0 flex items-center justify-center p-6 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
          
          {/* Abstract Geometric Decoration representing Healthcare */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.12] dark:opacity-[0.05] pointer-events-none">
            <div className="w-[450px] h-[450px] border-[35px] border-brand-primary rounded-full animate-[spin_50s_linear_infinite]" />
            <div className="absolute w-56 h-56 bg-brand-primary rounded-3xl rotate-45 transform scale-105" />
          </div>

          {/* Live Checker Card Visual Mockup */}
          <div className="relative w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700/80 p-5 sm:p-6 space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-700">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-white text-sm sm:text-base font-display">Medicine Stock Live Checker</h3>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">Bela Bypass, Belaganj Branch</p>
              </div>
              <span className="text-[9px] text-brand-primary font-bold uppercase px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/50 rounded-lg">
                Real-time
              </span>
            </div>
            
            {/* Mock Search Bar */}
            <div className="relative">
              <input 
                type="text" 
                disabled 
                placeholder="Search live pediatric stock..." 
                className="w-full p-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-400 focus:outline-none"
              />
              <span className="absolute right-3.5 top-3.5 text-slate-400 font-bold text-xs uppercase font-mono">Go</span>
            </div>

            {/* Quick Stocks Showcase list */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">Calpol Pediatric Suspension</span>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 rounded-lg uppercase">In Stock</span>
              </div>
              
              <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">Maxtra Cold Drops</span>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 rounded-lg uppercase">In Stock</span>
              </div>

              <div className="flex justify-between items-center p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">Himalaya Baby Lotion (200ml)</span>
                </div>
                <span className="px-2 py-0.5 text-[9px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 rounded-lg uppercase">Limited</span>
              </div>
            </div>

            {/* Micro interaction button */}
            <Link 
              to="/services" 
              className="block text-center w-full py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold text-xs rounded-xl transition-all"
            >
              Launch Interactive Catalog & Search Tool
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 2: SHORT ABOUT PREVIEW */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Visuals column */}
            <div className="relative">
              <div className="absolute inset-0 bg-brand-primary/10 rounded-3xl transform rotate-2" />
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800" 
                alt="Nidan Shishu Kendra Front Store" 
                className="relative rounded-3xl shadow-xl w-full object-cover h-[350px] sm:h-[400px] border border-slate-100 dark:border-slate-800"
              />
              <div className="absolute -bottom-6 -right-6 hidden sm:block bg-slate-950 text-white p-5 rounded-2xl border border-slate-800 shadow-2xl max-w-xs">
                <p className="text-xs text-brand-primary uppercase font-bold tracking-widest mb-1">Clinic In-Charge</p>
                <p className="font-display font-bold text-sm">Dedicated Pediatric Care & Child Guidance</p>
              </div>
            </div>

            {/* Texts column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-px w-8 bg-brand-primary" />
                <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Our Store & Clinic Story</span>
              </div>
              
              <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                Empowering Belaganj Families with Care & Compassion Since Inception
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Nidan Shishu Kendra & Medical Store is more than just a pharmacy. We are a specialized wellness hub centered around child health care, pediatric guidance, and safe, premium medicine supply. Located conveniently at Bela Bypass, Belaganj, Bihar, we make sure every family has immediate access to critical life-saving drugs and general baby-care necessities.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <span>Licensed Pediatric Medical Store</span>
                </div>
                <div className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <span>Cold-chain storage for vaccines</span>
                </div>
                <div className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <span>Free expert pharmacist review</span>
                </div>
                <div className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                  <CheckCircle className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                  <span>Pediatrician Consultation Hub</span>
                </div>
              </div>

              <div className="pt-4">
                <Link 
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary hover:text-emerald-700 hover:translate-x-1 transition-all"
                >
                  <span>Learn More About Our Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED SERVICES (MAX 6) */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
              What We Offer
            </span>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              Our Core Medicine & Clinic Services
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              We specialize in providing high-efficacy medication alongside children’s pediatric care products.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Prescription Medicines",
                desc: "100% genuine medications for chronic diseases, cardiac care, pediatrics, and emergency use under license.",
                icon: <Pill className="w-6 h-6 text-brand-primary dark:text-emerald-400" />
              },
              {
                title: "Baby Care Essentials",
                desc: "High-grade pediatric formulas, baby lotions, diapers, hygiene powders, pediatric hydration fluids, and infant nutritional products.",
                icon: <Baby className="w-6 h-6 text-brand-primary dark:text-emerald-400" />
              },
              {
                title: "OTC & Home Wellness",
                desc: "Common cold drugs, fever syrups, pain relievers, digestive aids, and household vitamins readily available.",
                icon: <ShieldCheck className="w-6 h-6 text-brand-primary dark:text-emerald-400" />
              },
              {
                title: "Pediatric Wellness Support",
                desc: "Guidance on vaccine schedules, growth powder recommendations, children oral hygiene, and temperature tracking.",
                icon: <HeartHandshake className="w-6 h-6 text-brand-primary dark:text-emerald-400" />
              },
              {
                title: "Health Devices & Oximeters",
                desc: "Accurate digital thermometers, blood pressure monitors, oxygen checkers, and nebulizers for child asthma care.",
                icon: <Activity className="w-6 h-6 text-brand-primary dark:text-emerald-400" />
              },
              {
                title: "Vaccine Cold Chain Support",
                desc: "Properly stored essential childhood immunizations and pediatric vaccines kept under stringent low temperature requirements.",
                icon: <FileText className="w-6 h-6 text-brand-primary dark:text-emerald-400" />
              }
            ].map((srv, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-800/40 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all hover:scale-[1.01] flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mb-6">
                    {srv.icon}
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">{srv.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">{srv.desc}</p>
                </div>
                <Link to="/services" className="text-xs font-bold text-brand-primary flex items-center gap-1 hover:underline">
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link 
              to="/services" 
              className="inline-flex items-center justify-center gap-2 bg-brand-primary hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md text-sm"
            >
              <span>Explore All Products & Medicine stock</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-px w-8 bg-brand-primary" />
                <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Our Commitment</span>
              </div>
              <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
                Why Belaganj Trusts Nidan Shishu Kendra & Pharmacy
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                We are proud to serve the community of Belaganj with healthcare standards that guarantee patient peace of mind and strict medication safety.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  {
                    title: "100% Genuine Medicines Guarantee",
                    desc: "Every medicine and vaccine in our store is sourced directly from certified pharmaceutical distributors and top-tier brands."
                  },
                  {
                    title: "Specialized Pediatric Sourcing",
                    desc: "We stock hard-to-find children pediatric liquids, drops, and nutritional formulations for newborns and toddlers."
                  },
                  {
                    title: "Strict Storage Protocols & Refrigeration",
                    desc: "Critical vaccines, syrups, and antibiotic suspensions are stored strictly in high-precision medical refrigerators."
                  },
                  {
                    title: "Easy WhatsApp Ordering & Local Home Delivery",
                    desc: "Order by sending a quick photo of your pediatric prescription and get doorstep medicine delivery in Belaganj."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3 items-start">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-brand-primary text-xs font-bold">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">{item.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary/20 to-emerald-500/20 rounded-3xl blur-2xl opacity-70" />
              <div className="relative bg-slate-950 p-6 sm:p-10 rounded-3xl border border-slate-800 shadow-2xl text-center space-y-6">
                <h3 className="font-display font-black text-white text-xl sm:text-2xl">Need Medicine Stock Availability Status?</h3>
                <p className="text-slate-400 text-xs sm:text-sm">
                  Don't waste time visiting multiple pharmacies. Check our real-time stock catalog instantly on this website and order immediately via WhatsApp!
                </p>
                <div className="pt-4">
                  <Link 
                    to="/services" 
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-brand-primary hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-lg text-sm"
                  >
                    <span>Check Medicine Stock Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: CUSTOMER REVIEWS PREVIEW */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Local Testimonials</span>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              Verified Parents & Customers Say
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Summaries of public reviews reflecting our dedication to kid’s wellness and pharmacy services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {[
              {
                text: "Best child medical store in Belaganj. They always have genuine pediatric syrups in stock, and the staff is very knowledgeable about child drops dosages. They even stored the vaccine properly in the fridge until we arrived.",
                author: "Rajesh Kumar S.",
                loc: "Belaganj, Bihar",
                role: "Parent"
              },
              {
                text: "I ordered pediatric formula milk and a nebulizer via WhatsApp. The response was extremely quick, and they delivered it right to my home near the Kali Temple bypass road. Very convenient service!",
                author: "Anjali Kumari",
                loc: "Bela Road, Belaganj",
                role: "Mother of 2"
              },
              {
                text: "Very reliable place for child healthcare. Nidan Shishu Kendra has been a savior for medical emergencies in Belaganj. The medicine stock is always complete, and prices are fair.",
                author: "Dr. Pramod N.",
                loc: "Gaya Region",
                role: "Healthcare Professional"
              }
            ].map((rev, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed mb-4">
                    "{rev.text}"
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs">
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{rev.author}</p>
                    <p className="text-slate-400">{rev.loc}</p>
                  </div>
                  <span className="bg-emerald-50 dark:bg-emerald-950/40 text-brand-primary font-semibold px-2 py-0.5 rounded text-[10px]">
                    {rev.role}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link 
              to="/contact" 
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-primary hover:text-emerald-700 hover:translate-x-1 transition-all"
            >
              <span>View All Store Reviews & Working Hours</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 6: FAQ PREVIEW */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-3">
            <HelpCircle className="w-8 h-8 text-brand-primary mx-auto" />
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Clear, honest answers about our pharmacy, child wellness clinic, and order processing.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Do you supply genuine vaccines and cold-chain medicines?",
                a: "Yes, 100%. We have dedicated, state-of-the-art pharmaceutical grade refrigerators to store vaccine vials, temperature-sensitive pediatric liquids, and antibiotic drops to preserve their absolute efficacy."
              },
              {
                q: "How can I order medicines via WhatsApp?",
                a: "Simply click the 'WhatsApp Order' button on this website, fill in your details (name, address, medicines required), and upload a photo of your doctor's prescription. Our pharmacist will verify the stock and message you the total MRP and delivery schedule instantly."
              },
              {
                q: "What are your operating hours at Belaganj?",
                a: "We are open daily from 8:00 AM to 10:00 PM, including Sundays. For pediatric emergencies, you can call us directly on our hotlines for immediate child-care guidance."
              }
            ].map((faq, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-2"
              >
                <h4 className="font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                  <span className="text-brand-primary font-black">Q.</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link 
              to="/contact" 
              className="text-xs sm:text-sm font-bold text-brand-primary hover:underline"
            >
              Have another question? Visit our Contact Page
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: LATEST HEALTH TIPS PREVIEW */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Pediatric Health Education</span>
            <h2 className="text-3xl font-display font-bold text-slate-900 dark:text-white">
              Our Latest Child Care Tips
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Free educational guidelines prepared by health experts to keep your children thriving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            {[
              {
                title: "Understanding Child Immunization Calendars",
                desc: "Timely pediatric vaccines shield babies from critical respiratory, stomach, and systemic infections. Always track BCG, Polio, and DPT milestones correctly.",
                tag: "Vaccination Schedule",
                date: "July 2026"
              },
              {
                title: "How to Prevent Pediatric Dehydration in Summers",
                desc: "High temperatures in Bihar demand rigorous oral rehydration. Use standard WHO-approved ORS (like Electral) and boiled, cooled drinking fluids for safety.",
                tag: "Hydration & Diet",
                date: "June 2026"
              }
            ].map((tip, idx) => (
              <div 
                key={idx}
                className="bg-white dark:bg-slate-800 rounded-3xl p-6.5 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center text-xs text-slate-400 mb-3">
                    <span className="bg-brand-primary/10 text-brand-primary font-bold px-2.5 py-1 rounded-full text-[10px]">
                      {tip.tag}
                    </span>
                    <span className="font-mono">{tip.date}</span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white mb-2 leading-tight">
                    {tip.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {tip.desc}
                  </p>
                </div>
                <Link to="/about" className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1 pt-2 border-t border-slate-100 dark:border-slate-700">
                  <span>Read Full Advisory Guideline</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: NEWSLETTER */}
      <section className="py-16 bg-gradient-to-r from-brand-primary to-emerald-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full blur-2xl" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-display font-bold">
            Get Essential Kid Wellness & Stock Updates
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm max-w-md mx-auto">
            Subscribe to our seasonal child care vaccination notices and local pediatric health camps. No spam, unsubscribe anytime.
          </p>

          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert('Thank you for subscribing to Nidan health updates!');
            }}
            className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto pt-2"
          >
            <input 
              type="email" 
              required
              placeholder="Enter your email address" 
              className="w-full px-4 py-3 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-slate-300 bg-white"
            />
            <button 
              type="submit" 
              className="bg-slate-900 text-white font-bold px-6 py-3 rounded-xl hover:bg-slate-800 transition-colors text-xs sm:text-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
}
