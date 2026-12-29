import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      "Dr. Mehta literally saved my life. After experiencing chest pains, he immediately ran diagnostics and caught a 90% blockage. The entire team's professionalism and care was extraordinary.",
    initials: 'RV',
    bg: 'bg-red-600',
    name: 'Rajesh Verma',
    role: 'Cardiac Patient, 2024',
  },
  {
    quote:
      "I've been managing hypertension for 5 years and the team here has completely transformed my approach. My blood pressure is now perfectly controlled and I feel better than I have in years.",
    initials: 'PN',
    bg: 'bg-blue-600',
    name: 'Priya Nair',
    role: 'Hypertension Patient, 2025',
  },
  {
    quote:
      "The cardiac rehabilitation program was exceptional. The team guided me through every step of my recovery after my bypass surgery. I'm back to morning walks and enjoying life fully!",
    initials: 'SK',
    bg: 'bg-green-600',
    name: 'Suresh Kulkarni',
    role: 'Bypass Patient, 2024',
  },
  {
    quote:
      "As a diabetic with heart disease risk, I needed specialized care. Dr. Mehta's preventive program has significantly reduced my cardiovascular risk factors. Highly recommend this clinic.",
    initials: 'AI',
    bg: 'bg-purple-600',
    name: 'Ananya Iyer',
    role: 'Preventive Care Patient, 2025',
  },
  {
    quote:
      'I called the emergency line at 3am with symptoms. The response was immediate and professional. Turned out I had an arrhythmia that needed urgent attention. They were lifesavers.',
    initials: 'VM',
    bg: 'bg-orange-500',
    name: 'Vikram Malhotra',
    role: 'Emergency Patient, 2025',
  },
  {
    quote:
      'The online booking system is so convenient. I got an appointment within 24 hours. The ECG results were explained clearly and the treatment plan was straightforward. Excellent experience.',
    initials: 'MJ',
    bg: 'bg-teal-600',
    name: 'Meera Joshi',
    role: 'Diagnostics Patient, 2025',
  },
];

function getSlidesPerView() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slidesPerView, setSlidesPerView] = useState(getSlidesPerView);

  useEffect(() => {
    const onResize = () => setSlidesPerView(getSlidesPerView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev >= TESTIMONIALS.length - slidesPerView ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [slidesPerView]);

  const offset = currentSlide * (100 / slidesPerView);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            Testimonials
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
            What Our Patients Say
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Thousands of patients trust CardioCare with their heart health. Here are their stories.
          </p>
        </div>

        <div className="slider-container">
          <div
            className="slider-track"
            id="testimonial-track"
            style={{ transform: `translateX(-${offset}%)` }}
          >
            {TESTIMONIALS.map((item) => (
              <div key={item.name} className="slide">
                <div className="testimonial-card mx-2 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex gap-1 mb-4">
                      <span className="text-yellow-400">★★★★★</span>
                    </div>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 ${item.bg} rounded-full flex items-center justify-center font-heading font-bold text-white text-sm`}
                    >
                      {item.initials}
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-sm text-slate-800">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">{item.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            type="button"
            id="slide-prev"
            aria-label="Previous testimonial"
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            className="w-10 h-10 rounded-full border-2 border-red-600 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex gap-2" id="slider-dots">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === currentSlide ? 'bg-red-600 w-6' : 'bg-gray-300 w-2.5'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            id="slide-next"
            aria-label="Next testimonial"
            onClick={() =>
              setCurrentSlide((prev) => Math.min(TESTIMONIALS.length - 1, prev + 1))
            }
            className="w-10 h-10 rounded-full border-2 border-red-600 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
