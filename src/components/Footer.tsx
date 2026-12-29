import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  Award,
  Calendar,
  ChevronRight,
  Heart,
  Lock,
  Mail,
  MailCheck,
  MapPin,
  Phone,
  PhoneCall,
  Send,
  ShieldCheck,
  Star,
  ZoomIn,
} from 'lucide-react';
import { ArticleItem, ARTICLES, ServiceItem, SERVICES } from '../data/clinicData';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
  onReadArticle: (article: ArticleItem) => void;
  onShowToast: (message: string) => void;
}

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&h=200&fit=crop&auto=format',
    alt: 'Doctor consultation',
  },
  {
    src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=200&h=200&fit=crop&auto=format',
    alt: 'Medical equipment',
  },
  {
    src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=200&h=200&fit=crop&auto=format',
    alt: 'Hospital corridor',
  },
  {
    src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=200&h=200&fit=crop&auto=format',
    alt: 'ECG monitor',
  },
  {
    src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&auto=format',
    alt: 'Medical team',
  },
  {
    src: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=200&h=200&fit=crop&auto=format',
    alt: 'Stethoscope',
  },
];

const RECENT_ARTICLES = [
  {
    img: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=80&h=80&fit=crop&auto=format',
    alt: 'Heart health blog',
    title: "10 Early Warning Signs of Heart Disease You Shouldn't Ignore",
    date: 'May 15, 2026',
    articleIndex: 0,
  },
  {
    img: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=80&h=80&fit=crop&auto=format',
    alt: 'Blood pressure tips',
    title: 'How to Lower Your Blood Pressure Naturally',
    date: 'April 28, 2026',
    articleIndex: 1,
  },
  {
    img: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=80&h=80&fit=crop&auto=format',
    alt: 'Mediterranean diet heart',
    title: 'The Mediterranean Diet & Heart Health: What the Science Says',
    date: 'April 10, 2026',
    articleIndex: 2,
  },
];

export function Footer({ onSelectService, onReadArticle, onShowToast }: FooterProps) {
  const [email, setEmail] = useState('');

  function handleFooterNewsletter(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    onShowToast('Successfully subscribed to health updates!');
    setEmail('');
  }

  const serviceByIndex = (idx: number) => SERVICES[idx] ?? SERVICES[0];

  return (
    <>
      {/* Footer Emergency Strip */}
      <div
        style={{ background: 'linear-gradient(90deg, #7f1d1d 0%, #DC2626 50%, #7f1d1d 100%)' }}
        className="py-5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center flex-shrink-0 animate-pulse">
                <PhoneCall className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <div className="font-heading font-bold text-white text-lg">
                  Cardiac Emergency? Call Us Now
                </div>
                <div className="text-red-200 text-sm">
                  Our emergency team responds within minutes, 24 hours a day.
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+9118001024327"
                className="bg-white text-red-700 font-heading font-bold px-6 py-2.5 rounded-lg hover:bg-red-50 transition-all text-sm flex items-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> 1800-102-HEART
              </a>
              <a
                href="mailto:emergency@cardiocare.in"
                className="bg-white/15 border border-white/30 text-white font-heading font-semibold px-6 py-2.5 rounded-lg hover:bg-white/25 transition-all text-sm flex items-center gap-2"
              >
                <Mail className="w-4 h-4" aria-hidden="true" /> Email Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-white overflow-hidden relative">
        {/* Decorative Background Elements */}
        <div
          className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-[0.04] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #DC2626, transparent)',
            transform: 'translate(-40%, -40%)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.03] pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #0EA5E9, transparent)',
            transform: 'translate(30%, 30%)',
          }}
        />

        {/* ECG Decorative Line */}
        <div className="w-full overflow-hidden border-b border-white/5">
          <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-10" fill="none" aria-hidden="true">
            <path
              d="M0,20 L200,20 L240,20 L255,4 L265,36 L272,2 L282,38 L292,20 L500,20 L540,20 L555,4 L565,36 L572,2 L582,38 L592,20 L800,20 L840,20 L855,4 L865,36 L872,2 L882,38 L892,20 L1100,20 L1140,20 L1155,4 L1165,36 L1172,2 L1182,38 L1192,20 L1440,20"
              stroke="#DC2626"
              strokeWidth="1.5"
              strokeOpacity="0.5"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
          {/* TOP ROW: Brand + Newsletter */}
          <div className="grid lg:grid-cols-2 gap-10 items-start mb-14 pb-14 border-b border-white/10">
            {/* Brand Block */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/50">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                  </svg>
                </div>
                <div>
                  <div className="font-heading font-extrabold text-2xl text-white tracking-tight">
                    CardioCare
                  </div>
                  <div className="text-xs text-red-400 font-semibold uppercase tracking-widest">
                    Heart Specialists
                  </div>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-md">
                CardioCare is a premier cardiology clinic dedicated to delivering world-class heart care
                with compassion. Since 2003, we&apos;ve been the most trusted cardiac practice in the
                region, combining advanced technology with a patient-first philosophy.
              </p>

              {/* Certifications Row */}
              <div className="flex flex-wrap gap-3 mb-6">
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                  <div className="w-7 h-7 bg-red-600/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="w-3.5 h-3.5 text-red-400" aria-hidden="true" />
                  </div>
                  <span className="text-slate-300 text-xs font-medium">NABH Accredited</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                  <div className="w-7 h-7 bg-blue-600/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                  </div>
                  <span className="text-slate-300 text-xs font-medium">DPDP Compliant</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                  <div className="w-7 h-7 bg-green-600/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Star className="w-3.5 h-3.5 text-green-400" aria-hidden="true" />
                  </div>
                  <span className="text-slate-300 text-xs font-medium">Top Rated 2024</span>
                </div>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                  <div className="w-7 h-7 bg-yellow-600/30 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-3.5 h-3.5 text-yellow-400" aria-hidden="true" />
                  </div>
                  <span className="text-slate-300 text-xs font-medium">CSI Member</span>
                </div>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                <span className="text-slate-500 text-xs mr-1">Follow Us:</span>
                <a
                  href="#home"
                  className="w-9 h-9 bg-[#1877F2] rounded-full flex items-center justify-center hover:opacity-90 hover:scale-110 transition-all"
                  title="Facebook"
                  aria-label="Facebook"
                >
                  <svg width="15" height="15" fill="white" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="#home"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:opacity-90 hover:scale-110 transition-all"
                  style={{
                    background:
                      'linear-gradient(45deg, #f09433,#e6683c,#dc2743,#cc2366,#bc1888)',
                  }}
                  title="Instagram"
                  aria-label="Instagram"
                >
                  <svg width="15" height="15" fill="white" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="#home"
                  className="w-9 h-9 bg-[#0077B5] rounded-full flex items-center justify-center hover:opacity-90 hover:scale-110 transition-all"
                  title="LinkedIn"
                  aria-label="LinkedIn"
                >
                  <svg width="15" height="15" fill="white" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a
                  href="#home"
                  className="w-9 h-9 bg-[#FF0000] rounded-full flex items-center justify-center hover:opacity-90 hover:scale-110 transition-all"
                  title="YouTube"
                  aria-label="YouTube"
                >
                  <svg width="15" height="15" fill="white" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Newsletter Block */}
            <div className="bg-gradient-to-br from-red-600/15 to-slate-800/40 border border-red-500/20 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MailCheck className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg text-white">Heart Health Newsletter</h4>
                  <p className="text-slate-400 text-xs">Join 12,000+ subscribers</p>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">
                Get weekly tips on heart health, cardiology news, treatment breakthroughs, and clinic
                updates delivered right to your inbox.
              </p>
              <form onSubmit={handleFooterNewsletter} className="flex gap-2.5 mb-4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 bg-white/10 border border-white/15 text-white placeholder-slate-500 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition-all"
                />
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-heading font-semibold px-5 py-3 rounded-lg text-sm transition-all whitespace-nowrap flex items-center gap-1.5 flex-shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" /> Subscribe
                </button>
              </form>
              <p className="text-slate-500 text-xs flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                Your privacy is protected. Unsubscribe anytime. No spam.
              </p>
            </div>
          </div>

          {/* MAIN LINKS GRID: 5 columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-14 pb-14 border-b border-white/10">
            {/* Medical Services */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-red-600 rounded-full inline-block" />
                Medical Services
              </h4>
              <ul className="space-y-3">
                {[
                  { label: 'Heart Consultation', idx: 0 },
                  { label: 'ECG & Diagnostics', idx: 1 },
                  { label: 'Hypertension Care', idx: 2 },
                  { label: 'Cardiac Rehab', idx: 3 },
                  { label: 'Preventive Care', idx: 4 },
                  { label: 'Emergency Care', idx: 5 },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onSelectService(serviceByIndex(item.idx))}
                      className="text-slate-400 text-sm hover:text-red-400 transition-colors flex items-center gap-1.5 group cursor-pointer text-left"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-red-500 flex-shrink-0"
                        aria-hidden="true"
                      />
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <a
                    href="#departments"
                    className="text-slate-400 text-sm hover:text-red-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-red-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    Electrophysiology
                  </a>
                </li>
              </ul>
            </div>

            {/* Patient Resources */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-500 rounded-full inline-block" />
                Patient Resources
              </h4>
              <ul className="space-y-3">
                {[
                  { label: 'Book Appointment', href: '#appointments' },
                  { label: 'Patient Portal', href: '#appointments' },
                  { label: 'Telehealth', href: '#faq' },
                  { label: 'Patient FAQ', href: '#faq' },
                  { label: 'Insurance Info', href: '#faq' },
                  { label: 'Medical Records', href: '#contact' },
                  { label: 'Billing & Payments', href: '#contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-400 text-sm hover:text-red-400 transition-colors flex items-center gap-1.5 group"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-red-500 flex-shrink-0"
                        aria-hidden="true"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-green-500 rounded-full inline-block" />
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { label: 'About Doctor', href: '#about' },
                  { label: 'Departments', href: '#departments' },
                  { label: 'Health Blog', href: '#blog' },
                  { label: 'Careers', href: '#about' },
                  { label: 'Research', href: '#about' },
                  { label: 'Contact Us', href: '#contact' },
                  { label: 'Sitemap', href: '#home' },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-400 text-sm hover:text-red-400 transition-colors flex items-center gap-1.5 group"
                    >
                      <ChevronRight
                        className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-red-500 flex-shrink-0"
                        aria-hidden="true"
                      />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Working Hours */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-yellow-500 rounded-full inline-block" />
                Working Hours
              </h4>
              <ul className="space-y-3 text-sm">
                {[
                  { day: 'Monday', hours: '8AM – 8PM' },
                  { day: 'Tuesday', hours: '8AM – 8PM' },
                  { day: 'Wednesday', hours: '8AM – 8PM' },
                  { day: 'Thursday', hours: '8AM – 8PM' },
                  { day: 'Friday', hours: '8AM – 6PM' },
                  { day: 'Saturday', hours: '9AM – 5PM' },
                ].map((row) => (
                  <li key={row.day} className="flex justify-between gap-4">
                    <span className="text-slate-400">{row.day}</span>
                    <span className="text-slate-300 font-medium text-xs">{row.hours}</span>
                  </li>
                ))}
                <li className="flex justify-between gap-4">
                  <span className="text-slate-400">Sunday</span>
                  <span className="text-red-400 font-semibold text-xs">Emergency Only</span>
                </li>
              </ul>
              <div className="mt-4 bg-green-600/15 border border-green-500/25 rounded-lg px-3 py-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse flex-shrink-0" />
                <span className="text-green-400 text-xs font-semibold">Currently Open</span>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-red-500 rounded-full inline-block" />
                Contact Info
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4 text-red-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-slate-300 text-xs font-semibold mb-0.5">Our Location</div>
                    <div className="text-slate-500 text-xs leading-relaxed">
                      123 Heart Care Enclave, Bandra West
                      <br />
                      Mumbai, Maharashtra 400050
                    </div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-red-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-slate-300 text-xs font-semibold mb-0.5">Phone</div>
                    <a
                      href="tel:+9118001024327"
                      className="text-slate-500 text-xs hover:text-red-400 transition-colors"
                    >
                      1800-102-HEART
                    </a>
                    <br />
                    <a
                      href="tel:+912240005123"
                      className="text-slate-500 text-xs hover:text-red-400 transition-colors"
                    >
                      +91 22 4000 5123
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-red-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-red-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-slate-300 text-xs font-semibold mb-0.5">Email</div>
                    <a
                      href="mailto:care@cardiocare.in"
                      className="text-slate-500 text-xs hover:text-red-400 transition-colors"
                    >
                      care@cardiocare.in
                    </a>
                    <br />
                    <a
                      href="mailto:appointments@cardiocare.in"
                      className="text-slate-500 text-xs hover:text-red-400 transition-colors"
                    >
                      appointments@cardiocare.in
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* GALLERY ROW */}
          <div className="mb-14 pb-14 border-b border-white/10">
            <div className="flex items-center justify-between mb-5">
              <h4 className="font-heading font-semibold text-sm text-white flex items-center gap-2">
                <span className="w-1 h-4 bg-red-500 rounded-full inline-block" />
                Gallery — Our Clinic &amp; Team
              </h4>
              <a
                href="#about"
                className="text-red-400 text-xs font-semibold hover:text-red-300 transition-colors flex items-center gap-1"
              >
                View All <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {GALLERY_IMAGES.map((img) => (
                <a
                  key={img.alt}
                  href="#about"
                  className="block rounded-xl overflow-hidden aspect-square group relative"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/30 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn
                      className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* BOTTOM ROW: Accreditations + Recent Blog Posts */}
          <div className="grid md:grid-cols-2 gap-8 mb-10 pb-10 border-b border-white/10">
            {/* Accreditations & Awards */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-yellow-400 rounded-full inline-block" />
                Accreditations &amp; Awards
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-yellow-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Best Cardiac Clinic</div>
                    <div className="text-slate-400 text-xs">India Health Awards 2024</div>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-blue-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">NABH Accredited</div>
                    <div className="text-slate-400 text-xs">Healthcare Quality 2024</div>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-red-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">CSI Gold Excellence</div>
                    <div className="text-slate-400 text-xs">Heart Care Quality 2024</div>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3 hover:bg-white/10 transition-colors">
                  <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Star className="w-5 h-5 text-green-400" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Times Health Top Rated</div>
                    <div className="text-slate-400 text-xs">Top 10 Cardiologists 2024</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Blog Posts */}
            <div>
              <h4 className="font-heading font-semibold text-sm text-white mb-5 flex items-center gap-2">
                <span className="w-1 h-4 bg-blue-500 rounded-full inline-block" />
                Recent Health Articles
              </h4>
              <div className="space-y-3">
                {RECENT_ARTICLES.map((post) => (
                  <button
                    key={post.title}
                    type="button"
                    onClick={() => onReadArticle(ARTICLES[post.articleIndex] ?? ARTICLES[0])}
                    className="w-full text-left flex items-start gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all group cursor-pointer"
                  >
                    <img
                      src={post.img}
                      alt={post.alt}
                      loading="lazy"
                      className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-white text-xs font-semibold leading-snug group-hover:text-red-400 transition-colors line-clamp-2">
                        {post.title}
                      </div>
                      <div className="text-slate-400 text-xs mt-1 flex items-center gap-1.5">
                        <Calendar className="w-3 h-3" aria-hidden="true" /> {post.date}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-5">
            <div className="text-center lg:text-left">
              <p className="text-slate-400 text-sm">
                © 2026 <span className="text-slate-300 font-semibold">CardioCare</span>. All rights
                reserved by{' '}
                <span className="text-slate-300 font-semibold">
                  <a
                    href="https://www.templatemonster.com/authors/k29solutions/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    K29Solutions
                  </a>
                </span>
                . Designed for healthcare professionals &bull; Distributed by{' '}
                <span className="text-slate-300 font-semibold">
                  <a href="https://www.themewagon.com/" target="_blank" rel="noreferrer">
                    ThemeWagon
                  </a>
                </span>
                .
              </p>
              <p className="text-slate-400 text-xs mt-1">
                This website is for informational purposes only and does not constitute medical advice.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <a href="#faq" className="text-slate-400 text-xs hover:text-red-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#faq" className="text-slate-400 text-xs hover:text-red-400 transition-colors">
                Terms of Service
              </a>
              <a href="#faq" className="text-slate-400 text-xs hover:text-red-400 transition-colors">
                FAQs
              </a>
              <a href="#home" className="text-slate-400 text-xs hover:text-red-400 transition-colors">
                Accessibility
              </a>
              <a href="#faq" className="text-slate-400 text-xs hover:text-red-400 transition-colors">
                Cookie Policy
              </a>
              <a href="#home" className="text-slate-400 text-xs hover:text-red-400 transition-colors">
                Sitemap
              </a>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 text-xs">Insurance:</span>
              <div className="flex gap-1.5">
                <span className="bg-white/10 border border-white/10 text-slate-400 text-xs px-2 py-1 rounded-md">
                  Star Health
                </span>
                <span className="bg-white/10 border border-white/10 text-slate-400 text-xs px-2 py-1 rounded-md">
                  HDFC ERGO
                </span>
                <span className="bg-white/10 border border-white/10 text-slate-400 text-xs px-2 py-1 rounded-md">
                  PM-JAY
                </span>
                <span className="bg-white/10 border border-white/10 text-slate-400 text-xs px-2 py-1 rounded-md">
                  +more
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
