import { useState } from 'react';
import { Award, CalendarPlus, Check, UserCheck } from 'lucide-react';
import { IMAGES } from '../data/clinicData';

const DOCTOR_IMAGE_URL =
  'https://img.magnific.com/free-photo/front-view-doctor-holding-pills-hands_23-2148285690.jpg';

const STATS = [
  { value: '20+', label: 'Years Experience' },
  { value: '10K+', label: 'Patients Treated' },
  { value: '15+', label: 'Certifications' },
  { value: '50+', label: 'Research Papers' },
];

const QUALIFICATIONS = [
  'MBBS & MD (Internal Medicine), AIIMS New Delhi',
  'DM (Cardiology), Fortis Escorts Heart Institute, New Delhi',
  'Fellow of the Cardiological Society of India (FCSI) & FACC',
  'National Medical Commission (NMC) Registered Specialist',
];

export function DoctorSection() {
  const [imgSrc, setImgSrc] = useState(DOCTOR_IMAGE_URL);

  return (
    <section id="about" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Doctor Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-red-600 to-slate-800 rounded-3xl p-1 shadow-2xl max-w-md mx-auto lg:mx-0">
              <div className="bg-slate-100 rounded-3xl p-8 text-center">
                <img
                  src={imgSrc}
                  onError={() => setImgSrc(IMAGES.doctorCarter)}
                  alt="Dr. Arjun Mehta"
                  className="w-full rounded-2xl object-cover"
                />
                <div className="mt-4">
                  <div className="font-heading font-bold text-xl text-slate-800">Dr. Arjun Mehta</div>
                  <div className="text-red-600 font-medium text-sm">Senior Cardiologist, DM, FACC</div>
                </div>
              </div>
            </div>

            {/* Floating Cert Badge */}
            <div className="absolute -bottom-5 -right-4 bg-white rounded-xl p-4 shadow-xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <Award className="w-5 h-5 text-red-600" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm text-slate-800">Board Certified</div>
                  <div className="text-xs text-slate-500">Cardiological Society of India</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="section-tag mb-4">
              <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Meet The Doctor
            </span>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3 mb-5">
              Dedicated to Your Heart Health with 20+ Years of Expertise
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              Dr. Arjun Mehta is a senior interventional cardiologist with over two decades of experience in
              diagnosing and treating complex cardiovascular conditions across India. He specializes in
              interventional cardiology, preventive care, and cardiac rehabilitation.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-4 border border-gray-100">
                  <div className="font-heading font-bold text-2xl text-red-600">{stat.value}</div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Qualifications */}
            <div className="space-y-3 mb-8">
              {QUALIFICATIONS.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Check className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                  </div>
                  <span className="text-slate-700 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <a href="#appointments" className="btn-primary-dark inline-flex">
              <CalendarPlus className="w-5 h-5" aria-hidden="true" />
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
