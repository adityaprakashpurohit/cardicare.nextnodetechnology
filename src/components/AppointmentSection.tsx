import { FormEvent, useState } from 'react';
import { CalendarCheck, CalendarPlus } from 'lucide-react';

interface AppointmentSectionProps {
  selectedDepartment: string;
  onDepartmentChange: (dept: string) => void;
  onShowToast: (message: string) => void;
}

const DEPARTMENTS = [
  'General Cardiology',
  'Heart Surgery',
  'Cardiac Rehab',
  'Preventive Cardiology',
  'ECG & Diagnostics',
];

export function AppointmentSection({
  selectedDepartment,
  onDepartmentChange,
  onShowToast,
}: AppointmentSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onShowToast("Appointment request submitted! We'll confirm within 2 hours.");
    setName('');
    setEmail('');
    setPhone('');
    setDate('');
    setMessage('');
  }

  return (
    <section id="appointments" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <CalendarCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Book Now
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
            Schedule Your Appointment
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Quick, simple online booking. Our team will confirm within 2 hours during working hours.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 lg:p-12 shadow-2xl max-w-7xl mx-auto">
          <form id="appt-form" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Patient Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="bg-slate-700 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Email Address *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="bg-slate-700 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Phone Number *</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="bg-slate-700 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Preferred Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 text-sm transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Department</label>
              <select
                value={selectedDepartment}
                onChange={(e) => onDepartmentChange(e.target.value)}
                className="bg-slate-700 border border-slate-600 text-white rounded-lg px-4 py-3 text-sm transition-all"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-slate-300 text-sm font-medium">Message</label>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Briefly describe your concern"
                className="bg-slate-700 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-3 text-sm transition-all"
              />
            </div>

            <div className="md:col-span-2 lg:col-span-3 flex justify-center mt-2">
              <button type="submit" className="btn-primary px-10 py-3.5 text-base">
                <CalendarPlus className="w-5 h-5" aria-hidden="true" />
                Schedule Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
