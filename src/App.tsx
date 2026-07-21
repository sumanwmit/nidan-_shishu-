import React, { lazy, Suspense, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import { WhatsAppOrderForm, FloatingActions } from './components/WhatsAppOrderForm';

// Lazy load each of our five premium pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));

// Premium, elegant pediatric cross loader fallback for Suspense
const PageLoader = () => (
  <div className="flex flex-col items-center justify-center min-h-[65vh] bg-slate-50 dark:bg-slate-900 text-brand-primary">
    <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-brand-primary to-emerald-600 text-white rounded-2xl shadow-lg animate-bounce mb-3">
      <span className="text-lg font-black">+</span>
    </div>
    <p className="text-[10px] font-mono tracking-widest uppercase text-slate-400 dark:text-slate-500">
      Loading Nidan Shishu Kendra...
    </p>
  </div>
);

export default function App() {
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState('');

  const handleOpenOrderForm = () => {
    setIsOrderFormOpen(true);
  };

  const handleCloseOrderForm = () => {
    setIsOrderFormOpen(false);
    setSelectedMedicine('');
  };

  const handleSelectMedicine = (medName: string) => {
    setSelectedMedicine(medName);
  };

  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col justify-between selection:bg-brand-primary/20 selection:text-brand-primary transition-colors duration-300">
          
          {/* Header Navigation */}
          <Header onOpenOrderForm={handleOpenOrderForm} />

          {/* Main Routing Stage */}
          <main className="flex-grow">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                
                {/* Route 1: Home */}
                <Route 
                  path="/" 
                  element={<Home onOpenOrderForm={handleOpenOrderForm} />} 
                />

                {/* Route 2: About */}
                <Route 
                  path="/about" 
                  element={<About />} 
                />

                {/* Route 3: Services & Medicine Stock Checker */}
                <Route 
                  path="/services" 
                  element={
                    <Services 
                      onOpenOrderForm={handleOpenOrderForm} 
                      onSelectMedicine={handleSelectMedicine} 
                    />
                  } 
                />

                {/* Route 4: Gallery */}
                <Route 
                  path="/gallery" 
                  element={<Gallery onOpenOrderForm={handleOpenOrderForm} />} 
                />

                {/* Route 5: Contact Us */}
                <Route 
                  path="/contact" 
                  element={<Contact onOpenOrderForm={handleOpenOrderForm} />} 
                />

              </Routes>
            </Suspense>
          </main>

          {/* Premium Footer with active Analytics tracker */}
          <Footer />

          {/* Floating Action Buttons (WhatsApp, Quick Call, Back to Top) */}
          <FloatingActions onOpenOrderForm={handleOpenOrderForm} />

          {/* Floating WhatsApp Order Form Modal */}
          <WhatsAppOrderForm 
            isOpen={isOrderFormOpen} 
            onClose={handleCloseOrderForm} 
            prefilledMedicine={selectedMedicine}
          />

        </div>
      </Router>
    </ThemeProvider>
  );
}
