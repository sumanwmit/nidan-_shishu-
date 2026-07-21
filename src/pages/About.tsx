import React from 'react';
import { 
  Heart, 
  Eye, 
  Target, 
  Award, 
  ShieldCheck, 
  Users, 
  Clock, 
  CheckCircle,
  Building,
  HeartPulse
} from 'lucide-react';

export default function About() {
  return (
    <div className="font-sans text-slate-700 dark:text-slate-300">
      
      {/* Page Header Header */}
      <section className="bg-slate-900 text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200" 
            alt="Pharmacy store background" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full border border-brand-primary/20">
            About Nidan Shishu Kendra
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black tracking-tight">
            Our Story, Mission & Dedication to Care
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Providing a reliable anchor for children's pediatric solutions and genuine medicines in Belaganj, Bihar.
          </p>
        </div>
      </section>

      {/* SECTION 1: THE BUSINESS STORY */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2">
                <span className="h-px w-8 bg-brand-primary" />
                <span className="text-xs font-bold text-brand-primary uppercase tracking-widest">Our Genesis</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white leading-tight">
                Addressing the Need for Specialized Pediatric Pharmacy and Child-Care in Belaganj
              </h2>

              <div className="space-y-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <p>
                  For many years, families living in Belaganj and nearby villages faced severe hardships when sourcing genuine medicines or specialized pediatric syrups for their children. Oftentimes, parents had to undertake exhausting 25-kilometer journeys to Gaya or Patna in the middle of the night just to purchase critical baby drops, specialized pediatric asthma nebulizers, or reliable life-saving infant formulations.
                </p>
                <p>
                  Recognizing this critical healthcare gap, <strong>Nidan Shishu Kendra & Medical Store</strong> was established near the Kali Temple, Bela Bypass Road, Belaganj. Our goal was simple yet profound: to create a premium, fully-stocked medical store and child assistance center where parents can easily find 100% genuine pediatric formulations, infant foods, cold-chain vaccines, and family wellness products under one welcoming roof.
                </p>
                <p>
                  Today, we are honored to stand as a symbol of trust and healthcare relief for thousands of local families, delivering clinical-grade pharmaceutical service and compassionate child care counseling daily.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-brand-primary/10 rounded-3xl transform rotate-3" />
              <div className="relative bg-slate-50 dark:bg-slate-800 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-slate-800 space-y-6 shadow-xl">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-3">
                  Store Milestones & Facts
                </h3>
                <div className="space-y-4 text-xs sm:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500">Established</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Local Healthcare Pioneers</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500">Regd Location</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Belaganj Bypass, Bihar</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500">Specialty</span>
                    <span className="font-bold text-brand-primary">Pediatric Formulations</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500">Distributor Tie-ups</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Abbott, Cipla, GSK, Alkem</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-slate-500">Sourcing Standard</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">100% Wholesaler Direct</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: MISSION, VISION, VALUES */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Mission */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To guarantee round-the-clock availability of 100% authentic medicines and premium pediatric products, minimizing child wellness complications in Belaganj and nearby areas.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 dark:bg-sky-950/40 flex items-center justify-center text-brand-secondary">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                To evolve as the primary integrated healthcare center in rural Bihar, fusing high-integrity pharmacy supply with high-quality primary pediatric advice and vaccination services.
              </p>
            </div>

            {/* Values */}
            <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/40 flex items-center justify-center text-emerald-600">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">Our Core Values</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Absolute transparency in pricing, uncompromising medication quality, patient safety, and immediate local emergency response for parents with sick infants.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: OWNER & MANAGER MESSAGE */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-brand-primary/5 to-emerald-500/5 p-8 sm:p-12 rounded-3xl border border-brand-primary/10 flex flex-col md:flex-row gap-8 items-center">
            
            <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 bg-slate-200">
              <img 
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300" 
                alt="Chief Pharmacist" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-2.5 py-1 rounded">
                Founder & Chief Pharmacist Message
              </span>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                "We Stand by the Health of Every Child in Belaganj"
              </h3>
              <blockquote className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 italic leading-relaxed">
                "When a child falls ill in our village, we know the panic a mother and father experience. At Nidan Shishu Kendra, our priority is not merely selling a medicine strip. It is verifying that the prescription is filled accurately, explaining the correct liquid syrup milliliter dosages, and ensuring that life-saving antibiotics are preserved under active cold chain refrigeration. Your child’s safety is our ultimate duty."
              </blockquote>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-sm">Nidan Shishu Kendra Team</p>
                <p className="text-slate-400 text-xs">Belaganj, Bihar (India)</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 4: STORE OVERVIEW & WHY CHOOSE US */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Uncompromising Pharmacy Sourcing & Storage Standards
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
              How we protect medicine safety and chemical efficacy for pediatric health formulations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3 shadow-xs">
              <Building className="w-6 h-6 text-brand-primary" />
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Authorized Distributorship</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                We purchase medicines directly from certified regional wholesalers and authorized pharmaceutical warehouses only.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3 shadow-xs">
              <ShieldCheck className="w-6 h-6 text-sky-500" />
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Rigorous Expiry Control</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                We utilize electronic cataloging systems to audit expiry dates monthly. Expired products are discarded immediately.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3 shadow-xs">
              <Clock className="w-6 h-6 text-amber-500" />
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Constant Temperature</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                We house high-end digital refrigerators to safeguard the efficacy of critical childhood vaccines and gut probiotics.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-3 shadow-xs">
              <Users className="w-6 h-6 text-rose-500" />
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white">Expert Consultation</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Our in-store specialists help translate doctor prescription acronyms and write clear dose details on medicine packages.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: BUSINESS TIMELINE */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white">
              Our Journey of Care & Service
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Tracing our key milestones in building a premium, specialized medical store for Belaganj.
            </p>
          </div>

          <div className="relative border-l-2 border-brand-primary/20 pl-6 sm:pl-10 space-y-8 max-w-2xl mx-auto">
            
            {/* Timeline Item 1 */}
            <div className="relative space-y-2">
              <span className="absolute -left-[31px] sm:-left-[47px] flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary text-white border-4 border-white dark:border-slate-900 text-[10px]">
                ●
              </span>
              <div className="text-xs font-mono font-bold text-brand-primary">The Vision and Incorporation</div>
              <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">Identifying the Pediatric Care Gap</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Launched our initial assessment in Belaganj blocks to record common medication availability issues faced by child-health patients.
              </p>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative space-y-2">
              <span className="absolute -left-[31px] sm:-left-[47px] flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary text-white border-4 border-white dark:border-slate-900 text-[10px]">
                ●
              </span>
              <div className="text-xs font-mono font-bold text-brand-primary">Store Opening at Bela Bypass</div>
              <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">Inauguration of State-of-the-Art Pharmacy</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Sourced digital medical refrigerators and established formal corporate supply ties with Cipla, Abbott, and GlaxoSmithKline.
              </p>
            </div>

            {/* Timeline Item 3 */}
            <div className="relative space-y-2">
              <span className="absolute -left-[31px] sm:-left-[47px] flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary text-white border-4 border-white dark:border-slate-900 text-[10px]">
                ●
              </span>
              <div className="text-xs font-mono font-bold text-brand-primary">Launch of WhatsApp Order Form</div>
              <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">Reaching Doorsteps via Digital Assist</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Introduced quick online stock checkers and WhatsApp prescription ordering to save time for busy parents during pediatric emergencies.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
