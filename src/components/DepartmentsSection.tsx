import { Activity, Dumbbell, HeartPulse, LayoutGrid, Siren, Zap } from 'lucide-react';

interface DepartmentsSectionProps {
  onBookDepartment: (department: string) => void;
}

export function DepartmentsSection({ onBookDepartment }: DepartmentsSectionProps) {
  return (
    <section id="departments" className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
            Departments
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-slate-900 mt-3">
            Specialized Medical Departments
          </h2>
          <p className="text-slate-500 mt-3 max-w-xl mx-auto">
            Each department staffed with sub-specialists and equipped with the latest cardiac care
            technology.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            onClick={() => onBookDepartment('General Cardiology')}
            className="dept-card bg-gradient-to-br from-red-600 to-red-800 text-white p-7 shadow-lg"
          >
            <HeartPulse className="w-10 h-10 mb-4 opacity-90" aria-hidden="true" />
            <h3 className="font-heading font-bold text-xl mb-2">General Cardiology</h3>
            <p className="text-red-100 text-sm leading-relaxed">
              Comprehensive heart care covering diagnosis, management, and prevention of cardiovascular
              disease.
            </p>
            <div className="mt-4 text-xs text-red-200 font-medium">4 Specialists Available</div>
          </div>

          <div
            onClick={() => onBookDepartment('Heart Surgery')}
            className="dept-card bg-white border border-gray-100 p-7 shadow-sm"
          >
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center mb-4">
              <Activity className="w-6 h-6 text-red-600" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-xl text-slate-800 mb-2">
              Interventional Cardiology
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Catheter-based procedures including angioplasty, stenting, and valve interventions.
            </p>
            <div className="mt-4 text-xs text-slate-400 font-medium">3 Interventional Cardiologists</div>
          </div>

          <div
            onClick={() => onBookDepartment('ECG & Diagnostics')}
            className="dept-card bg-white border border-gray-100 p-7 shadow-sm"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <HeartPulse className="w-6 h-6 text-blue-600" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-xl text-slate-800 mb-2">Cardiac Imaging</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Advanced echocardiography, cardiac CT, MRI, and nuclear imaging diagnostics.
            </p>
            <div className="mt-4 text-xs text-slate-400 font-medium">2 Imaging Specialists</div>
          </div>

          <div
            onClick={() => onBookDepartment('Cardiac Rehab')}
            className="dept-card bg-white border border-gray-100 p-7 shadow-sm"
          >
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <Dumbbell className="w-6 h-6 text-green-600" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-xl text-slate-800 mb-2">
              Cardiac Rehabilitation
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Post-cardiac event recovery with supervised exercise and educational programs.
            </p>
            <div className="mt-4 text-xs text-slate-400 font-medium">Dedicated Rehab Center</div>
          </div>

          <div
            onClick={() => onBookDepartment('Preventive Cardiology')}
            className="dept-card bg-white border border-gray-100 p-7 shadow-sm"
          >
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-purple-600" aria-hidden="true" />
            </div>
            <h3 className="font-heading font-bold text-xl text-slate-800 mb-2">Electrophysiology</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Specialized arrhythmia diagnosis and management including ablation and pacemakers.
            </p>
            <div className="mt-4 text-xs text-slate-400 font-medium">2 EP Specialists</div>
          </div>

          <div
            onClick={() => onBookDepartment('General Cardiology')}
            className="dept-card bg-gradient-to-br from-slate-800 to-slate-900 text-white p-7 shadow-lg"
          >
            <Siren className="w-10 h-10 mb-4 text-red-400" aria-hidden="true" />
            <h3 className="font-heading font-bold text-xl mb-2">Emergency Cardiology</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Rapid response cardiac emergency unit available 24 hours a day, 7 days a week.
            </p>
            <div className="mt-4 text-xs text-red-400 font-bold">24/7 Availability</div>
          </div>
        </div>
      </div>
    </section>
  );
}
