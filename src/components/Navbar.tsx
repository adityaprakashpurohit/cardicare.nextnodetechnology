import { useEffect, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Departments', href: '#departments' },
  { label: 'Appointments', href: '#appointments' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar py-2 text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                <strong className="text-red-400">24/7 Emergency:</strong>
                <a href="tel:+9118001024327" className="hover:text-red-400 transition-colors">
                  1800-102-HEART
                </a>
              </span>
              <span className="hidden md:flex items-center gap-2 text-slate-400">
                <span>|</span>
                <a href="mailto:care@cardiocare.in" className="hover:text-white transition-colors">
                  care@cardiocare.in
                </a>
              </span>
            </div>
            <div className="flex items-center gap-4 text-slate-400 text-xs">
              <span>Mon–Sat: 8AM – 8PM</span>
              <span>|</span>
              <span>Emergency: 24/7</span>
            </div>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav
        id="navbar"
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'scrolled bg-white/95' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-red-600 rounded-lg flex items-center justify-center shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </div>
              <div>
                <div className="font-heading font-extrabold text-lg leading-tight text-slate-900">
                  CardioCare
                </div>
                <div className="text-xs text-slate-600 leading-none">Heart Specialists</div>
              </div>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link text-sm ${scrolled ? 'text-[#0F172A]' : 'text-slate-700'}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <a href="#appointments" className="hidden lg:flex btn-primary text-sm py-2.5 px-5">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                Book Appointment
              </a>
              {/* Mobile Menu Toggle */}
              <button
                type="button"
                id="mobile-menu-btn"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation menu"
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div id="mobile-menu" className="lg:hidden bg-slate-900 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="nav-link text-slate-200 py-2.5 text-sm font-medium"
                >
                  {link.label === 'About' ? 'About Doctor' : link.label}
                </a>
              ))}
              <a
                href="#appointments"
                onClick={() => setMobileOpen(false)}
                className="btn-primary mt-3 w-full justify-center"
              >
                Book Appointment
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
