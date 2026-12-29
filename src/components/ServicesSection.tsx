import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Building2,
  ClipboardList,
  FileText,
  GitBranch,
  HeartHandshake,
  HeartPulse,
  Microscope,
  ScanHeart,
  Shield,
  Siren,
  Star,
  Stethoscope,
  Users,
} from 'lucide-react';
import { ServiceItem, SERVICES } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function useAnimatedCounter(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const duration = 2000;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, active]);

  return target > 999 ? `${value.toLocaleString()}+` : String(value);
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const yearsCount = useAnimatedCounter(20, statsVisible);
  const patientsCount = useAnimatedCounter(10000, statsVisible);
  const satisfactionCount = useAnimatedCounter(98, statsVisible);

  const serviceById = (id: string) => SERVICES.find((s) => s.id === id) ?? SERVICES[0];

  return (
    <>
      {/* SERVICES */}
      <section id="services" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="section-tag mb-4">
              <HeartPulse className="w-3.5 h-3.5" aria-hidden="true" />
              Our Services
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
              Comprehensive Cardiac Care Services
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">
              From diagnostics to rehabilitation, we offer a full spectrum of cardiology services tailored
              to your heart health needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service Card 1 */}
            <div className="card-medical group">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="2"
                  className="group-hover:stroke-white transition-colors"
                  aria-hidden="true"
                >
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                Heart Health Consultation
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Comprehensive cardiac assessments, risk evaluations, and personalized preventive care plans
                to keep your heart healthy.
              </p>
              <button
                type="button"
                onClick={() => onSelectService(serviceById('consultation'))}
                className="mt-4 flex items-center gap-1 text-red-600 text-sm font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Service Card 2 */}
            <div className="card-medical group">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                <Activity
                  className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                ECG &amp; Diagnostics
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Advanced electrocardiography, echocardiography, stress testing, and Holter monitoring for
                accurate heart condition assessment.
              </p>
              <button
                type="button"
                onClick={() => onSelectService(serviceById('ecg-diagnostics'))}
                className="mt-4 flex items-center gap-1 text-red-600 text-sm font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Service Card 3 */}
            <div className="card-medical group">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-purple-600 transition-colors">
                <Stethoscope
                  className="w-6 h-6 text-purple-600 group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                Hypertension Management
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Personalized blood pressure control programs combining medication management, lifestyle
                coaching, and continuous monitoring.
              </p>
              <button
                type="button"
                onClick={() => onSelectService(serviceById('hypertension'))}
                className="mt-4 flex items-center gap-1 text-red-600 text-sm font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Service Card 4 */}
            <div className="card-medical group">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
                <Shield
                  className="w-6 h-6 text-green-600 group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                Cardiac Rehabilitation
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Structured recovery programs for heart attack survivors and surgery patients to restore
                strength and improve quality of life.
              </p>
              <button
                type="button"
                onClick={() => onSelectService(serviceById('rehab'))}
                className="mt-4 flex items-center gap-1 text-red-600 text-sm font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Service Card 5 */}
            <div className="card-medical group">
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-yellow-500 transition-colors">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#CA8A04"
                  strokeWidth="2"
                  className="group-hover:stroke-white transition-colors"
                  aria-hidden="true"
                >
                  <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
                </svg>
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                Preventive Cardiology
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Proactive cardiovascular risk reduction through lifestyle modification, nutritional
                guidance, and targeted preventive therapies.
              </p>
              <button
                type="button"
                onClick={() => onSelectService(serviceById('preventive'))}
                className="mt-4 flex items-center gap-1 text-red-600 text-sm font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Learn More <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Service Card 6 */}
            <div className="card-medical group">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-600 transition-colors">
                <Siren
                  className="w-6 h-6 text-red-600 group-hover:text-white transition-colors"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-heading font-semibold text-lg text-slate-800 mb-2">
                Emergency Cardiac Support
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                24/7 rapid response care for acute heart conditions including chest pain, arrhythmias, and
                cardiac emergencies requiring immediate attention.
              </p>
              <button
                type="button"
                onClick={() => onSelectService(serviceById('emergency'))}
                className="mt-4 flex items-center gap-1 text-red-600 text-sm font-semibold hover:gap-2 transition-all cursor-pointer"
              >
                Call Now <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 bg-red-600/20 text-red-400 text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wide mb-4">
              <Star className="w-3.5 h-3.5" aria-hidden="true" />
              Why Choose Us
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl mt-3">
              The CardioCare Difference
            </h2>
            <p className="text-slate-400 mt-3 max-w-xl mx-auto">
              Excellence in cardiac care with a patient-first approach backed by cutting-edge technology.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-red-400" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Expert Medical Team</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Board-certified cardiologists with decades of combined clinical experience.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-blue-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Microscope className="w-7 h-7 text-blue-400" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Advanced Technology</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                State-of-the-art diagnostic equipment for precise, accurate assessments.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-green-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <HeartHandshake className="w-7 h-7 text-green-400" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Patient-Centered Care</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Personalized treatment plans built around your unique health profile.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all hover:-translate-y-1 text-center">
              <div className="w-14 h-14 bg-yellow-600/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-7 h-7 text-yellow-400" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">Modern Facilities</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Comfortable, fully-equipped clinic designed for the best patient experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} className="bg-red-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            <div className="stat-item border-white/20">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">
                {yearsCount}
              </div>
              <div className="text-red-200 text-sm mt-1">Years of Experience</div>
            </div>
            <div className="stat-item border-white/20">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">
                {patientsCount}
              </div>
              <div className="text-red-200 text-sm mt-1">Patients Treated</div>
            </div>
            <div className="stat-item border-white/20">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">
                {satisfactionCount}
              </div>
              <div className="text-red-200 text-sm mt-1">% Patient Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="font-heading font-black text-4xl lg:text-5xl text-white">24/7</div>
              <div className="text-red-200 text-sm mt-1">Emergency Care</div>
            </div>
          </div>
        </div>
      </section>

      {/* TREATMENT PROCESS */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-tag mb-4">
              <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
              Treatment Process
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
              Your Journey to Better Heart Health
            </h2>
            <p className="text-slate-500 mt-3 max-w-xl mx-auto">
              A clear, structured approach to cardiac care from first visit to ongoing wellness.
            </p>
          </div>

          <div className="relative">
            {/* Line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-red-200 via-red-500 to-red-200" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center relative card-medical">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-200 relative z-10">
                  <ClipboardList className="w-9 h-9 text-white" aria-hidden="true" />
                </div>
                <div className="font-heading font-bold text-base text-slate-800 mb-2">
                  1. Consultation
                </div>
                <p className="text-slate-500 text-sm">
                  Thorough evaluation of your symptoms, medical history, and risk factors.
                </p>
              </div>

              <div className="text-center relative card-medical">
                <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <ScanHeart className="w-9 h-9 text-white" aria-hidden="true" />
                </div>
                <div className="font-heading font-bold text-base text-slate-800 mb-2">
                  2. Diagnosis
                </div>
                <p className="text-slate-500 text-sm">
                  Advanced diagnostic tests to accurately identify your heart condition.
                </p>
              </div>

              <div className="text-center relative card-medical">
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-200 relative z-10">
                  <FileText className="w-9 h-9 text-white" aria-hidden="true" />
                </div>
                <div className="font-heading font-bold text-base text-slate-800 mb-2">
                  3. Treatment Plan
                </div>
                <p className="text-slate-500 text-sm">
                  Personalized treatment strategy combining evidence-based therapies.
                </p>
              </div>

              <div className="text-center relative card-medical">
                <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg relative z-10">
                  <HeartPulse className="w-9 h-9 text-white" aria-hidden="true" />
                </div>
                <div className="font-heading font-bold text-base text-slate-800 mb-2">
                  4. Ongoing Care
                </div>
                <p className="text-slate-500 text-sm">
                  Continuous monitoring and follow-up to ensure lasting heart health.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
