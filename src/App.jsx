import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Analyze from './pages/Analyze';
import Result from './pages/Result';
import History from './pages/History';
import About from './pages/About';
import EmergencyModal from './components/EmergencyModal';
import { Phone } from 'lucide-react';

// Scroll to top helper on route navigation
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export const App = () => {
  const [emergencyOpen, setEmergencyOpen] = useState(false);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-[#0a0f18] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-300">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/analyze" element={<Analyze />} />
            <Route path="/result" element={<Result />} />
            <Route path="/result/:id" element={<Result />} />
            <Route path="/history" element={<History />} />
            <Route path="/about" element={<About />} />
            {/* Catch-all fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />

        {/* ── Floating 24/7 Emergency Button ─────────────────────────── */}
        <button
          onClick={() => setEmergencyOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-rose-600 hover:bg-rose-500 active:scale-95 shadow-lg shadow-rose-900/50 text-white text-sm font-bold transition-all group"
          title="24/7 Cyber Emergency Contacts"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
          </span>
          <Phone className="w-4 h-4" />
          <span className="hidden sm:inline">24/7 Emergency</span>
        </button>

        {/* Emergency Modal */}
        {emergencyOpen && <EmergencyModal onClose={() => setEmergencyOpen(false)} />}
      </div>
    </BrowserRouter>
  );
};

export default App;

