import { useEffect, useState } from 'react';
import { CalendarPlus, CheckCircle } from 'lucide-react';
import { AppointmentSection } from './components/AppointmentSection';
import { DepartmentsSection } from './components/DepartmentsSection';
import { ArticleModal, ServiceModal } from './components/DetailModals';
import { DoctorSection } from './components/DoctorSection';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ArticleItem, ServiceItem } from './data/clinicData';

export default function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('General Cardiology');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);
  const [preloaderHidden, setPreloaderHidden] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setPreloaderHidden(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3500);
  }

  function scrollToBooking(departmentValue?: string) {
    if (departmentValue) {
      setSelectedDepartment(departmentValue);
    }
    setActiveService(null);
    setActiveArticle(null);
    const el = document.getElementById('appointments');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <>
      {/* PRELOADER */}
      <div id="preloader" className={preloaderHidden ? 'hidden-loader' : ''}>
        <div className="flex flex-col items-center gap-6">
          <svg width="52" height="52" viewBox="0 0 84 84" fill="none" aria-hidden="true">
            <path
              id="heart-path"
              d="M36 62s-28-18-28-36a16 16 0 0132 0 16 16 0 0132 0c0 18-28 36-28 36z"
              fill="#DC2626"
              style={{ animation: 'heartbeat 1.4s ease-in-out infinite' }}
            />
          </svg>
          <svg className="ecg-line" viewBox="0 0 260 60" aria-hidden="true">
            <path
              className="ecg-path"
              d="M0,30 L40,30 L50,30 L55,10 L60,50 L65,5 L72,55 L78,30 L120,30 L130,30 L135,10 L140,50 L145,5 L152,55 L158,30 L200,30 L210,30 L215,10 L220,50 L225,5 L232,55 L238,30 L260,30"
            />
          </svg>
          <div className="text-white font-heading text-xl font-semibold tracking-wide mt-2">
            CardioCare
          </div>
          <div className="text-slate-400 text-sm">Expert Heart Care Loading...</div>
        </div>
      </div>

      <Navbar />

      <main>
        <HeroSection />

        <AppointmentSection
          selectedDepartment={selectedDepartment}
          onDepartmentChange={setSelectedDepartment}
          onShowToast={showToast}
        />

        <DoctorSection />

        <ServicesSection onSelectService={setActiveService} />

        <DepartmentsSection onBookDepartment={(dept) => scrollToBooking(dept)} />

        <TestimonialsSection />

        <InsightsSection onReadArticle={setActiveArticle} />

        <FaqContactSection onShowToast={showToast} />
      </main>

      <Footer
        onSelectService={setActiveService}
        onReadArticle={setActiveArticle}
        onShowToast={showToast}
      />

      {/* MOBILE STICKY CTA */}
      <div className="mobile-cta">
        <a href="#appointments" className="btn-primary w-full justify-center py-3.5 text-base">
          <CalendarPlus className="w-5 h-5" aria-hidden="true" />
          Book Appointment Now
        </a>
      </div>

      {/* SCROLL TO TOP */}
      <button
        type="button"
        id="scroll-top"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={showScrollTop ? 'visible' : ''}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white" aria-hidden="true">
          <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
        </svg>
      </button>

      {/* SUCCESS TOAST */}
      <div
        id="toast"
        className={`fixed top-20 right-4 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg font-medium text-sm transition-all duration-300 z-[200] flex items-center gap-2 ${
          toastMessage ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'
        }`}
      >
        <CheckCircle className="w-5 h-5" aria-hidden="true" />
        <span>{toastMessage ?? 'Appointment request submitted!'}</span>
      </div>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onBookService={(dept) => scrollToBooking(dept)}
      />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onBookClick={() => scrollToBooking()}
      />
    </>
  );
}
