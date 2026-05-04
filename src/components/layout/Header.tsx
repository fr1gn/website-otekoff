import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from './Container';
import { useIsMobile } from '../../hooks/useReducedMotion';
import { useLanguage } from '../../context/LanguageContext';
import { getWhatsAppUrl } from '../../lib/whatsapp';

interface NavItem {
  nameKey: string;
  href: string;
}

const navigation: NavItem[] = [
  { nameKey: 'nav.home', href: '/' },
  { nameKey: 'nav.about', href: '/about' },
  { nameKey: 'nav.how', href: '/how-it-works' },
  { nameKey: 'nav.benefits', href: '/benefits' },
  { nameKey: 'nav.instruction', href: '/instructions' },
  { nameKey: 'nav.reviews', href: '/reviews' },
  { nameKey: 'nav.model', href: '/become-model' },
  { nameKey: 'nav.pricing', href: '/pricing' },
  { nameKey: 'nav.faq', href: '/faq' },
  { nameKey: 'nav.contact', href: '/contact' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isMobile = useIsMobile();
  const { language, setLanguage, t } = useLanguage();

  const isActive = (item: NavItem) => {
    if (item.href === '/') return location.pathname === '/';
    return location.pathname === item.href;
  };

  const handleNavClick = useCallback(
    () => {
      setIsMenuOpen(false);
    },
    [],
  );

  // Close language dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? isMobile
              ? 'bg-white shadow-sm'
              : 'bg-white/95 backdrop-blur-lg shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <Container size="xl">
          <nav className="flex items-center h-16 md:h-18 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group relative z-50 shrink-0">
              <img
                src="/favicon.svg"
                alt="OtekOFF logo"
                className="w-9 h-9 md:w-10 md:h-10 object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="text-lg md:text-xl font-semibold text-warm-900">
                OtekOFF<span className="text-secondary-500">.NET</span>
              </span>
            </Link>

            {/* Spacer */}
            <div className="flex-1 min-w-6" />

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center">
              {navigation.map((item) => (
                <Link
                  key={item.nameKey}
                  to={item.href}
                  onClick={handleNavClick}
                  className={`relative text-[12.5px] 2xl:text-[13px] font-medium transition-colors duration-200 py-2 px-1.5 2xl:px-2 whitespace-nowrap ${
                    isActive(item)
                      ? 'text-secondary-600'
                      : 'text-warm-600 hover:text-secondary-600'
                  }`}
                >
                  {t(item.nameKey)}
                  {isActive(item) && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-secondary-500 rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </Link>
              ))}

              {/* Language Switcher - Dropdown */}
              <div className="relative ml-3 pl-3 border-l border-warm-200" ref={langRef}>
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-warm-600 hover:text-warm-900 rounded-lg hover:bg-warm-50 transition-colors"
                >
                  <span>{language === 'ru' ? '🇷🇺' : '🇰🇿'}</span>
                  <span className="uppercase">{language}</span>
                  <svg
                    className={`w-3 h-3 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>

                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-1 bg-white rounded-xl shadow-lg border border-warm-100 overflow-hidden min-w-[140px] z-50"
                    >
                      <button
                        onClick={() => { setLanguage('ru'); setIsLangOpen(false); }}
                        className={`flex items-center gap-2 w-full px-4 py-2.5 text-sm transition-colors ${
                          language === 'ru'
                            ? 'bg-secondary-50 text-secondary-600 font-medium'
                            : 'text-warm-700 hover:bg-warm-50'
                        }`}
                      >
                        🇷🇺 Русский
                      </button>
                      <button
                        onClick={() => { setLanguage('kz'); setIsLangOpen(false); }}
                        className={`flex items-center gap-2 w-full px-4 py-2.5 text-sm transition-colors ${
                          language === 'kz'
                            ? 'bg-secondary-50 text-secondary-600 font-medium'
                            : 'text-warm-700 hover:bg-warm-50'
                        }`}
                      >
                        🇰🇿 Қазақша
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Language Toggle — Mobile Only */}
            <div className="xl:hidden flex items-center mr-2 bg-warm-100 rounded-xl p-0.5">
              <button
                onClick={() => setLanguage('ru')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  language === 'ru'
                    ? 'bg-white text-secondary-600 shadow-sm'
                    : 'text-warm-500'
                }`}
              >
                RU
              </button>
              <button
                onClick={() => setLanguage('kz')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all duration-200 ${
                  language === 'kz'
                    ? 'bg-white text-secondary-600 shadow-sm'
                    : 'text-warm-500'
                }`}
              >
                KZ
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="xl:hidden relative z-50 w-10 h-10 flex items-center justify-center rounded-xl text-warm-700 hover:bg-warm-100 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <div className="w-5 h-4 relative flex flex-col justify-between">
                <span
                  className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                    isMenuOpen ? 'rotate-45 translate-y-[7px]' : ''
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-200 ${
                    isMenuOpen ? 'opacity-0 scale-0' : ''
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${
                    isMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''
                  }`}
                />
              </div>
            </button>
          </nav>
        </Container>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-warm-900/30 z-40 xl:hidden"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed top-16 left-4 right-4 bg-white z-40 xl:hidden shadow-xl rounded-2xl max-h-[calc(100vh-5rem)] overflow-y-auto"
            >
              <nav className="p-4 pb-6">
                <div className="space-y-1">
                  {navigation.map((item, index) => (
                    <motion.div
                      key={item.nameKey}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <Link
                        to={item.href}
                        className={`flex items-center px-4 py-3 text-base font-medium rounded-xl transition-colors ${
                          isActive(item)
                            ? 'text-secondary-600 bg-secondary-50'
                            : 'text-warm-700 hover:bg-warm-50'
                        }`}
                        onClick={handleNavClick}
                      >
                        {t(item.nameKey)}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="mt-6 pt-6 border-t border-warm-100">
                  <a
                    href={getWhatsAppUrl(language)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full px-6 py-3.5 bg-[#25D366] text-white font-semibold rounded-xl active:scale-[0.98] transition-transform shadow-lg shadow-[#25D366]/20"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    {t('btn.whatsapp')}
                  </a>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
