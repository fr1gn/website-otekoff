import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer } from './components/layout';
import { Home, AboutProduct, Pricing, HowItWorks, BecomeModel, FAQPage, Contact, Benefits, Instructions, Reviews } from './pages';
import { StickyWhatsApp } from './components/ui/StickyWhatsApp';
import { LanguageProvider } from './context/LanguageContext';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutProduct />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/benefits" element={<Benefits />} />
              <Route path="/instructions" element={<Instructions />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/become-model" element={<BecomeModel />} />
              <Route path="/faq" element={<FAQPage />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
          <StickyWhatsApp />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
