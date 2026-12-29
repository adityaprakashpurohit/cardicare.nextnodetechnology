import { FormEvent, useState } from 'react';
import {
  CalendarPlus,
  Clock,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Plus,
  Send,
} from 'lucide-react';

interface FaqContactSectionProps {
  onShowToast: (message: string) => void;
}

const FAQS = [
  {
    q: 'How do I book an appointment?',
    a: 'You can book online using the appointment form above, call our clinic directly at 1800-102-HEART, or email us at care@cardiocare.in. We confirm all appointments within 2 business hours.',
  },
  {
    q: 'What heart conditions do you treat?',
    a: 'We treat a comprehensive range of cardiovascular conditions including coronary artery disease, heart failure, arrhythmias, hypertension, valvular heart disease, peripheral artery disease, and more. Our specialists are experienced in both common and complex cardiac conditions.',
  },
  {
    q: 'Do you offer emergency consultations?',
    a: "Yes, our emergency cardiac care line is available 24 hours a day, 7 days a week. If you're experiencing chest pain, shortness of breath, or other acute cardiac symptoms, please call 1800-102-HEART immediately or visit our emergency unit.",
  },
  {
    q: 'What insurance plans are accepted?',
    a: 'We accept most major Indian health insurance plans and cashless mediclaim including Star Health, HDFC ERGO, ICICI Lombard, Niva Bupa, Bajaj Allianz, CGHS, and Ayushman Bharat (PM-JAY). Please contact our billing desk to verify your policy coverage.',
  },
  {
    q: 'How long does a first consultation take?',
    a: 'An initial consultation typically takes 45-60 minutes. This includes a detailed medical history review, physical examination, and if needed, initial diagnostic tests such as an ECG. Comprehensive evaluations requiring additional imaging may take longer.',
  },
  {
    q: 'Do you offer telemedicine consultations?',
    a: 'Yes, we offer secure video consultations for follow-up visits, medication reviews, and initial assessments (where no physical examination is required). Telemedicine appointments are available Monday through Saturday, 9AM to 5PM.',
  },
];

export function FaqContactSection({ onShowToast }: FaqContactSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  function handleNewsletter(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    onShowToast('Successfully subscribed to health updates!');
    setNewsletterEmail('');
  }

  return (
    <>
      {/* FAQ */}
      <section id="faq" className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-4">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              FAQ
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-500 mt-3">
              Everything you need to know about our services and booking process.
            </p>
          </div>

          <div className="space-y-0">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={`faq-question w-full text-left text-slate-800 ${
                      isOpen ? 'active' : ''
                    }`}
                  >
                    <span>{item.q}</span>
                    <Plus className="w-5 h-5 text-red-600 faq-icon flex-shrink-0" aria-hidden="true" />
                  </button>
                  <div className={`faq-answer ${isOpen ? 'open' : ''}`}>{item.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section-padding" style={{ background: 'var(--medical-gradient)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-400/30 text-red-300 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wide mb-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#FCA5A5" aria-hidden="true">
              <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
            </svg>
            Take Action Today
          </div>
          <h2 className="font-heading font-bold text-2xl lg:text-4xl text-white mb-5 leading-tight">
            Take The First Step Toward
            <br />
            Better Heart Health
          </h2>
          <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
            Don&apos;t wait until symptoms become emergencies. Schedule your cardiac consultation today
            and invest in the health of your heart.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#appointments" className="btn-primary text-base py-3.5 px-8">
              <CalendarPlus className="w-5 h-5" aria-hidden="true" />
              Book Appointment
            </a>
            <a href="#contact" className="btn-outline text-base py-3.5 px-8">
              <Phone className="w-5 h-5" aria-hidden="true" />
              Contact Clinic
            </a>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 bg-red-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-6 h-6 text-white" aria-hidden="true" />
          </div>
          <h3 className="font-heading font-bold text-2xl lg:text-3xl text-slate-900 mb-3">
            Subscribe to Heart Health Updates
          </h3>
          <p className="text-slate-500 mb-6">
            Receive expert health tips, wellness updates, cardiology news, and clinic announcements
            directly to your inbox.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 border border-gray-200 bg-white rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-red-500 transition-all"
            />
            <button type="submit" className="btn-primary whitespace-nowrap py-3 px-6 text-sm">
              <Send className="w-4 h-4" aria-hidden="true" />
              Subscribe
            </button>
          </form>
          <p className="text-xs text-slate-400 mt-3">No spam, ever. Unsubscribe at any time.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-4">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              Contact Us
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
              Get In Touch
            </h2>
            <p className="text-slate-500 mt-3">
              We&apos;re here to answer your questions and help you on your heart health journey.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 mb-10">
            <div className="card-medical text-center">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <PhoneCall className="w-7 h-7 text-red-600" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-base text-slate-800 mb-2">
                Emergency Contact
              </h3>
              <a href="tel:+9118001024327" className="text-red-600 font-bold text-lg">
                1800-102-HEART
              </a>
              <p className="text-slate-500 text-sm mt-1">Available 24 hours, 7 days a week</p>
            </div>

            <div className="card-medical text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-blue-600" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-base text-slate-800 mb-2">
                Clinic Location
              </h3>
              <p className="text-slate-600 text-sm">
                123 Heart Care Enclave, Bandra West
                <br />
                Mumbai, Maharashtra 400050
              </p>
              <a href="#contact" className="text-blue-600 text-sm font-medium mt-2 inline-block">
                Get Directions →
              </a>
            </div>

            <div className="card-medical text-center">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-7 h-7 text-green-600" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-base text-slate-800 mb-2">
                Working Hours
              </h3>
              <div className="text-slate-600 text-sm space-y-1">
                <div>
                  Monday – Friday: <strong>8:00 AM – 8:00 PM</strong>
                </div>
                <div>
                  Saturday: <strong>9:00 AM – 5:00 PM</strong>
                </div>
                <div>
                  Sunday: <strong className="text-red-600">Emergency Only</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
