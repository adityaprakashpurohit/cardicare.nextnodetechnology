import { useState } from 'react';
import { CalendarPlus, Compass, PhoneCall } from 'lucide-react';
import { IMAGES } from '../data/clinicData';

const HERO_IMAGE_URL =
  'https://img.magnific.com/free-photo/medicine-student-doing-their-practice-hospital_23-2149040257.jpg';

export function HeroSection() {
  const [imgSrc, setImgSrc] = useState(HERO_IMAGE_URL);

  return (
    <>
      <section id="home" className="hero-section flex items-center justify-center relative pt-4">
        {/* Floating Circles Deco */}
        <div className="absolute top-20 right-16 w-72 h-72 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-40 left-10 w-56 h-56 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 lg:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="hero-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="#DC2626" aria-hidden="true">
                    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                  </svg>
                  Board Certified Cardiologist
                </span>
                <span className="hero-badge">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0EA5E9"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  Advanced Diagnostics
                </span>
                <span className="hero-badge">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#16A34A"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Patient-Centered Care
                </span>
              </div>

              <h1 className="font-heading font-extrabold text-4xl lg:text-5xl text-white leading-tight mb-6">
                Expert Heart Care
                <br />
                <span className="text-red-400">For A Healthier</span> Life
              </h1>

              <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-lg">
                Providing advanced cardiology services, heart health consultations, preventive care,
                diagnostics, and personalized treatment plans for patients of all ages.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <a href="#appointments" className="btn-primary text-base py-3.5 px-7">
                  <CalendarPlus className="w-5 h-5" aria-hidden="true" />
                  Book Appointment
                </a>
                <a href="#services" className="btn-outline text-base py-3.5 px-7">
                  <Compass className="w-5 h-5" aria-hidden="true" />
                  Explore Services
                </a>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="font-heading font-bold text-3xl text-white">20+</div>
                  <div className="text-slate-400 text-sm">Years Experience</div>
                </div>
                <div className="border-l border-white/20 pl-8">
                  <div className="font-heading font-bold text-3xl text-white">10K+</div>
                  <div className="text-slate-400 text-sm">Patients Treated</div>
                </div>
                <div className="border-l border-white/20 pl-8">
                  <div className="font-heading font-bold text-3xl text-white">98%</div>
                  <div className="text-slate-400 text-sm">Satisfaction Rate</div>
                </div>
              </div>
            </div>

            {/* Right: Doctor Image */}
            <div className="hidden lg:flex justify-center relative">
              <div className="relative">
                <div
                  className="w-80 h-80 xl:w-96 xl:h-96 bg-gradient-to-br from-red-600/20 to-slate-600/20 rounded-3xl border border-white/10 flex items-center justify-center overflow-hidden"
                  style={{ animation: 'float 6s ease-in-out infinite' }}
                >
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(IMAGES.heroTeam)}
                    alt="CardioCare specialist team"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating Info Cards */}
                <div className="absolute -top-6 -left-10 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#DC2626" aria-hidden="true">
                        <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm text-slate-800">Heart Rate</div>
                      <div className="text-xs text-slate-500">72 BPM Normal</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-8 bg-white rounded-xl px-4 py-3 shadow-xl border border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#16A34A"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path d="M9 12l2 2 4-4" />
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-heading font-bold text-sm text-slate-800">Consultation</div>
                      <div className="text-xs text-slate-500">Available Today</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2 text-slate-400 text-xs">
          <span>Scroll Down</span>
          <div className="w-px h-12 bg-gradient-to-b from-slate-400 to-transparent" />
        </div>
      </section>

      {/* EMERGENCY BANNER */}
      <div className="bg-red-600 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white">
              <span className="w-3 h-3 bg-white rounded-full animate-pulse" />
              <span className="font-heading font-semibold text-base">Need Immediate Cardiac Care?</span>
              <span className="text-red-200 text-sm hidden md:block">
                Our emergency team is available 24/7 to help you.
              </span>
            </div>
            <a
              href="tel:+9118001024327"
              className="bg-white text-red-600 font-heading font-bold px-6 py-2.5 rounded-lg hover:bg-red-50 transition-all text-sm whitespace-nowrap flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              Call Emergency Support
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
