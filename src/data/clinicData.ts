export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  departmentValue: string;
  shortDescription: string;
  overview: string;
  procedures: string[];
  preparationNote: string;
  typicalDuration: string;
  isEmergency?: boolean;
}

export interface DepartmentItem {
  id: string;
  name: string;
  departmentValue: string;
  specialistLabel: string;
  description: string;
  leadPhysician: string;
  focusAreas: string[];
  availability: string;
}

export interface TestimonialItem {
  id: string;
  initials: string;
  name: string;
  role: string;
  year: string;
  quote: string;
  rating: number;
}

export interface ArticleItem {
  id: string;
  category: 'Heart Health' | 'Preventive Care' | 'Healthy Living';
  date: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IMAGES = {
  heroTeam: '/src/assets/images/hero_cardiology_team_1798520757286.jpg',
  doctorPortrait: '/src/assets/images/doctor_jonathan_carter_1798520757945.jpg',
  diagnosticsSuite: '/src/assets/images/clinic_diagnostics_suite_1798520757509.jpg',
  articleWarning: '/src/assets/images/article_warning_signs_1798520757824.jpg',
  articleBloodPressure: '/src/assets/images/article_blood_pressure_1798520760783.jpg',
  articleDiet: '/src/assets/images/article_mediterranean_diet_1798520759438.jpg',
} as const;

export const DEPARTMENT_OPTIONS = [
  'General Cardiology',
  'Heart Surgery',
  'Cardiac Rehab',
  'Preventive Cardiology',
  'ECG & Diagnostics',
  'Electrophysiology',
] as const;

export const DOCTOR_PROFILE = {
  name: 'Dr. Jonathan Carter',
  title: 'Senior Cardiologist, FACC',
  board: 'American Board of Cardiology',
  bio: 'Dr. Jonathan Carter is a board-certified cardiologist with over two decades of experience in diagnosing and treating complex cardiovascular conditions. He specializes in interventional cardiology, preventive care, and structured cardiac rehabilitation.',
  stats: [
    { value: '20+', label: 'Years Experience' },
    { value: '10K+', label: 'Patients Treated' },
    { value: '15+', label: 'Certifications' },
    { value: '50+', label: 'Research Papers' },
  ],
  credentials: [
    'MD, Harvard Medical School, Class of 2001',
    'Fellowship in Interventional Cardiology, Mayo Clinic',
    'Fellow of the American College of Cardiology (FACC)',
    'American Heart Association Certified Specialist',
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'heart-health',
    number: '01',
    title: 'Heart Health Consultation',
    departmentValue: 'General Cardiology',
    shortDescription:
      'Comprehensive cardiac assessments, risk evaluations, and personalized preventive care plans to keep your heart healthy.',
    overview:
      'Every consultation begins with an unhurried review of your family history, blood lipid trends, lifestyle patterns, and symptoms. You leave with a written care roadmap and clear monitoring intervals.',
    procedures: [
      'Complete cardiovascular physical examination',
      '10-year atherosclerotic risk stratification',
      'Medication review and dosage optimization',
      'Baseline resting 12-lead ECG interpretation',
    ],
    preparationNote: 'Bring a current list of medications and any prior lab work from the past 12 months.',
    typicalDuration: '45–60 minutes',
  },
  {
    id: 'ecg-diagnostics',
    number: '02',
    title: 'ECG & Diagnostics',
    departmentValue: 'ECG & Diagnostics',
    shortDescription:
      'Advanced electrocardiography, echocardiography, stress testing, and Holter monitoring for accurate heart condition assessment.',
    overview:
      'Our on-site diagnostic suite delivers same-day rhythm and structural imaging so clinical decisions happen promptly without external referral delays.',
    procedures: [
      'High-resolution 3D transthoracic echocardiography',
      'Exercise treadmill and pharmacological stress testing',
      '24-hour to 14-day ambulatory Holter rhythm patches',
      'Coronary calcium scoring coordination',
    ],
    preparationNote: 'Avoid caffeine for 12 hours prior to scheduled stress testing; wear comfortable walking shoes.',
    typicalDuration: '30–75 minutes',
  },
  {
    id: 'hypertension-management',
    number: '03',
    title: 'Hypertension Management',
    departmentValue: 'Preventive Cardiology',
    shortDescription:
      'Personalized blood pressure control programs combining medication management, lifestyle coaching, and continuous monitoring.',
    overview:
      'Resistant and newly diagnosed hypertension require precise titration rather than guesswork. We pair validated home-cuff tracking with kidney-safe pharmacotherapy and sodium-balanced dietary planning.',
    procedures: [
      '24-hour ambulatory blood pressure profiling',
      'Secondary hypertension endocrine screening',
      'Low-dose combination therapy optimization',
      'Structured home BP log review every 4 weeks',
    ],
    preparationNote: 'Bring your home blood pressure cuff to your visit so we can verify its calibration against clinic standards.',
    typicalDuration: '30–45 minutes',
  },
  {
    id: 'cardiac-rehabilitation',
    number: '04',
    title: 'Cardiac Rehabilitation',
    departmentValue: 'Cardiac Rehab',
    shortDescription:
      'Structured recovery programs for heart attack survivors and surgery patients to restore strength and improve quality of life.',
    overview:
      'Supervised by cardiac nurses and exercise physiologists, our phased recovery program helps patients safely rebuild endurance after angioplasty, stenting, valve repair, or bypass surgery.',
    procedures: [
      'ECG-monitored progressive aerobic conditioning',
      'Strength and mobility recovery sessions',
      'Post-operative nutrition and stress counseling',
      'Return-to-work and travel clearance planning',
    ],
    preparationNote: 'Wear athletic attire and hydrate well prior to each supervised training session.',
    typicalDuration: '12-week guided program',
  },
  {
    id: 'preventive-cardiology',
    number: '05',
    title: 'Preventive Cardiology',
    departmentValue: 'Preventive Cardiology',
    shortDescription:
      'Proactive cardiovascular risk reduction through lifestyle modification, nutritional guidance, and targeted preventive therapies.',
    overview:
      'Designed for patients with elevated cholesterol, diabetes, metabolic syndrome, or strong family histories of early heart disease, focusing on measurable risk reduction years before symptoms develop.',
    procedures: [
      'Advanced lipid panels including ApoB and Lp(a)',
      'Insulin resistance and inflammatory biomarker testing',
      'Individualized Mediterranean nutrition planning',
      'Smoking cessation and sleep apnea coordination',
    ],
    preparationNote: 'Fast for 9–12 hours prior to lipid panel blood draws (water is encouraged).',
    typicalDuration: '45 minutes',
  },
  {
    id: 'emergency-cardiac-support',
    number: '06',
    title: 'Emergency Cardiac Support',
    departmentValue: 'General Cardiology',
    shortDescription:
      '24/7 rapid response care for acute heart conditions including chest pain, arrhythmias, and cardiac emergencies requiring immediate attention.',
    overview:
      'If you experience chest pressure, radiating arm or jaw pain, sudden shortness of breath, fainting, or rapid irregular heartbeats, our on-call cardiology triage desk coordinates immediate stabilization.',
    procedures: [
      'Direct 24/7 on-call cardiologist triage line',
      'Immediate ER admission coordination',
      'Rapid acute troponin and ECG pathway',
      'Post-discharge 48-hour follow-up scheduling',
    ],
    preparationNote: 'For life-threatening symptoms, call 911 or head directly to the nearest emergency department.',
    typicalDuration: 'Immediate 24/7 triage',
    isEmergency: true,
  },
];

export const DIFFERENCE_PILLARS = [
  {
    index: '01',
    title: 'Expert Medical Team',
    description: 'Board-certified cardiologists and cardiac nurses with decades of combined clinical experience.',
  },
  {
    index: '02',
    title: 'Advanced Technology',
    description: 'On-site 3D echocardiography, digital 12-lead ECG, and wearable arrhythmia diagnostics.',
  },
  {
    index: '03',
    title: 'Patient-Centered Care',
    description: 'Unhurried 45–60 minute initial consultations built around your individual health profile.',
  },
  {
    index: '04',
    title: 'Modern Facilities',
    description: 'Calm, sunlit examination and rehabilitation suites engineered for comfort and privacy.',
  },
];

export const CLINIC_STATS = [
  { value: '20+', label: 'Years of Experience' },
  { value: '10,000+', label: 'Patients Treated' },
  { value: '98%', label: 'Patient Satisfaction' },
  { value: '24/7', label: 'Emergency Care' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    description: 'Thorough evaluation of your symptoms, medical history, medications, and family risk factors.',
  },
  {
    step: '02',
    title: 'Diagnosis',
    description: 'Same-day diagnostic tests and imaging to accurately pinpoint your cardiac condition.',
  },
  {
    step: '03',
    title: 'Treatment Plan',
    description: 'Clear, evidence-based strategy combining targeted therapies and sustainable lifestyle goals.',
  },
  {
    step: '04',
    title: 'Ongoing Care',
    description: 'Structured monitoring, telemedicine check-ins, and lab follow-up for lasting heart health.',
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    id: 'general-cardiology',
    name: 'General Cardiology',
    departmentValue: 'General Cardiology',
    specialistLabel: '4 Specialists Available',
    description: 'Comprehensive heart care covering diagnosis, management, and prevention of cardiovascular disease.',
    leadPhysician: 'Dr. Jonathan Carter, MD, FACC',
    focusAreas: ['Coronary artery disease', 'Heart failure management', 'Pre-operative clearance', 'Cholesterol optimization'],
    availability: 'Mon–Sat · Same-week consultations',
  },
  {
    id: 'interventional-cardiology',
    name: 'Interventional Cardiology',
    departmentValue: 'Heart Surgery',
    specialistLabel: '3 Interventional Cardiologists',
    description: 'Catheter-based procedures including angioplasty, stenting, and minimally invasive valve interventions.',
    leadPhysician: 'Dr. Elena Rostova, MD',
    focusAreas: ['Coronary angiography', 'Complex stent placement', 'TAVR valve evaluation', 'Peripheral vascular care'],
    availability: 'Mon–Fri · Inpatient & Outpatient',
  },
  {
    id: 'cardiac-imaging',
    name: 'Cardiac Imaging',
    departmentValue: 'ECG & Diagnostics',
    specialistLabel: '2 Imaging Specialists',
    description: 'Advanced echocardiography, cardiac CT, MRI, and nuclear imaging diagnostics under one roof.',
    leadPhysician: 'Dr. David Kim, MD',
    focusAreas: ['3D Echocardiography', 'Stress Echo', 'Coronary CT Angiography', 'Cardiac MRI coordination'],
    availability: 'Mon–Sat · Same-day reporting',
  },
  {
    id: 'cardiac-rehab',
    name: 'Cardiac Rehabilitation',
    departmentValue: 'Cardiac Rehab',
    specialistLabel: 'Dedicated Rehab Center',
    description: 'Post-cardiac event recovery with ECG-supervised exercise and personalized educational programs.',
    leadPhysician: 'Dr. Maya Patel, MD',
    focusAreas: ['Post-bypass recovery', 'Heart failure conditioning', 'Nutritional counseling', 'Blood pressure rehab'],
    availability: 'Mon–Fri · Morning & afternoon cohorts',
  },
  {
    id: 'electrophysiology',
    name: 'Electrophysiology',
    departmentValue: 'Electrophysiology',
    specialistLabel: '2 EP Specialists',
    description: 'Specialized arrhythmia diagnosis and management including catheter ablation and pacemaker care.',
    leadPhysician: 'Dr. Samuel Okafor, MD',
    focusAreas: ['Atrial fibrillation care', 'Pacemaker & ICD follow-up', 'Holter & event patches', 'Syncope evaluation'],
    availability: 'Mon–Fri · Device clinic daily',
  },
  {
    id: 'emergency-cardiology',
    name: 'Emergency Cardiology',
    departmentValue: 'General Cardiology',
    specialistLabel: '24/7 Availability',
    description: 'Rapid response cardiac emergency unit available 24 hours a day, 7 days a week for acute symptoms.',
    leadPhysician: 'On-Call Cardiology Team',
    focusAreas: ['Acute chest pain triage', 'Urgent arrhythmia stabilization', 'Post-ER rapid clinic slot', 'Physician direct line'],
    availability: '24 Hours · 7 Days a Week',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'mj',
    initials: 'MJ',
    name: 'Michael Johnson',
    role: 'Cardiac Patient',
    year: '2023',
    rating: 5,
    quote:
      'Dr. Carter literally saved my life. After experiencing chest pains, he immediately ran diagnostics and caught a 90% blockage. The entire team’s professionalism and care was extraordinary.',
  },
  {
    id: 'se',
    initials: 'SE',
    name: 'Sarah Edwards',
    role: 'Hypertension Patient',
    year: '2024',
    rating: 5,
    quote:
      'I’ve been managing hypertension for 5 years and the team here has completely transformed my approach. My blood pressure is now perfectly controlled and I feel better than I have in years.',
  },
  {
    id: 'rb',
    initials: 'RB',
    name: 'Robert Barnes',
    role: 'Bypass Patient',
    year: '2023',
    rating: 5,
    quote:
      'The cardiac rehabilitation program was exceptional. The team guided me through every step of my recovery after my bypass surgery. I’m back to hiking and enjoying life fully.',
  },
  {
    id: 'lp',
    initials: 'LP',
    name: 'Linda Park',
    role: 'Preventive Care Patient',
    year: '2024',
    rating: 5,
    quote:
      'As a diabetic with heart disease risk, I needed specialized care. Dr. Carter’s preventive program has significantly reduced my cardiovascular risk factors. Highly recommend this clinic.',
  },
  {
    id: 'tw',
    initials: 'TW',
    name: 'Thomas Wilson',
    role: 'Emergency Patient',
    year: '2024',
    rating: 5,
    quote:
      'I called the emergency line at 3am with symptoms. The response was immediate and professional. Turned out I had an arrhythmia that needed urgent attention. They were lifesavers.',
  },
  {
    id: 'am',
    initials: 'AM',
    name: 'Amanda Moore',
    role: 'Diagnostics Patient',
    year: '2024',
    rating: 5,
    quote:
      'The online booking system is so convenient. I got an appointment within 48 hours. The ECG results were explained clearly and the treatment plan was straightforward. Excellent experience.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'early-warning-signs',
    category: 'Heart Health',
    date: 'May 15, 2026',
    readTime: '5 min read',
    author: 'Dr. Jonathan Carter, MD',
    title: '10 Early Warning Signs of Heart Disease You Shouldn’t Ignore',
    excerpt:
      'Learn the subtle symptoms that could indicate cardiovascular issues and when to seek immediate medical attention.',
    image: IMAGES.articleWarning,
    imageAlt: 'Cardiologist explaining a heart health chart to a patient during a consultation',
    body: [
      'Cardiovascular disease rarely announces itself solely with dramatic chest pain. In clinical practice, many patients notice quieter warning signs weeks or months before an acute cardiac event—often attributing them to fatigue, indigestion, or stress.',
      'Pay close attention to persistent shortness of breath during light walking or climbing a single flight of stairs, unexplained pressure or fullness across the center of the chest, and discomfort radiating toward the left shoulder, back, neck, or jaw.',
      'Subtle signs also include new ankle or foot swelling by evening, lightheadedness when standing quickly, cold sweats without physical exertion, and unusual palpitations lasting longer than a few minutes.',
      'If symptoms appear suddenly or feel severe, seek emergency evaluation immediately. For intermittent or gradually worsening changes, schedule a comprehensive ECG and lipid assessment so we can establish your baseline before minor issues progress.',
    ],
    keyTakeaways: [
      'Atypical symptoms such as jaw tension, nausea, and sudden exhaustion are especially common in women and patients with diabetes.',
      'Track when symptoms occur relative to exertion, meals, or sleep to share during your consultation.',
      'Baseline screening after age 40—or earlier with a family history—identifies risk long before blockage becomes severe.',
    ],
  },
  {
    id: 'lower-blood-pressure',
    category: 'Preventive Care',
    date: 'April 28, 2026',
    readTime: '4 min read',
    author: 'Dr. Maya Patel, MD',
    title: 'How to Lower Your Blood Pressure Naturally: A Cardiologist’s Guide',
    excerpt:
      'Evidence-based lifestyle changes that can significantly reduce blood pressure without relying solely on medication.',
    image: IMAGES.articleBloodPressure,
    imageAlt: 'Digital blood pressure cuff and stethoscope arranged on a clean travertine table',
    body: [
      'High blood pressure silently strains blood vessels, kidneys, and heart muscle over decades. The encouraging news is that daily habits meaningfully shift systolic readings—often by 8 to 15 mmHg when applied consistently alongside medical guidance.',
      'Start with dietary sodium awareness: aiming below 2,000 mg per day, mostly by reducing restaurant sauces, cured meats, and packaged soups, typically produces measurable improvements within two to three weeks.',
      'Pair sodium reduction with potassium-rich whole foods such as spinach, beans, avocados, and bananas, plus 150 minutes per week of brisk walking, cycling, or swimming. Even two 10-minute walks after meals blunt blood pressure spikes.',
      'Monitor at home using a validated upper-arm cuff twice daily for a week—seated quietly for five minutes with feet flat on the floor—and share the average log with your cardiologist before altering any prescribed medication.',
    ],
    keyTakeaways: [
      'Consistent brisk walking 30 minutes a day can lower systolic pressure by 5–8 mmHg.',
      'Improving sleep quality and limiting evening alcohol reduce early-morning blood pressure surges.',
      'Never discontinue prescribed antihypertensive medication without a physician-guided taper.',
    ],
  },
  {
    id: 'mediterranean-diet',
    category: 'Healthy Living',
    date: 'April 10, 2026',
    readTime: '6 min read',
    author: 'Dr. David Kim, MD',
    title: 'The Mediterranean Diet & Heart Health: What the Science Says',
    excerpt:
      'Exploring decades of research on how the Mediterranean eating pattern protects against cardiovascular disease.',
    image: IMAGES.articleDiet,
    imageAlt: 'Overhead view of grilled salmon, arugula, tomatoes, walnuts, sourdough, and olive oil',
    body: [
      'Across landmark multi-year clinical trials, the Mediterranean eating pattern consistently ranks as one of the most effective nutritional strategies for reducing heart attack, stroke, and cardiovascular mortality risk.',
      'Unlike restrictive fad diets, it centers on abundance: extra-virgin olive oil as the primary fat source, colorful leafy greens and legumes at most meals, whole grains, nuts such as walnuts and almonds, and oily fish like salmon or sardines twice weekly.',
      'Its cardioprotective strength comes from lowering systemic vascular inflammation, improving endothelial flexibility, stabilizing post-meal triglycerides, and modestly raising protective HDL function while replacing refined carbohydrates.',
      'Simple practical swaps make the shift sustainable: drizzle olive oil instead of butter, substitute grilled fish or lentil soup for red meat twice a week, and keep unsalted walnuts on hand for afternoon snacks.',
    ],
    keyTakeaways: [
      'Two servings of fatty fish weekly supply omega-3 fatty acids linked to calmer cardiac rhythms.',
      'Extra-virgin olive oil rich in polyphenols helps protect LDL particles from oxidative damage.',
      'Small daily swaps maintained over years outperform short-term crash dieting every time.',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-book',
    question: 'How do I book an appointment?',
    answer:
      'You can book online using the appointment form on this page, call our clinic directly at +1 (800) CARDIO, or email us at care@cardiocare.com. We confirm all appointments within 2 business hours.',
  },
  {
    id: 'faq-conditions',
    question: 'What heart conditions do you treat?',
    answer:
      'We treat a comprehensive range of cardiovascular conditions including coronary artery disease, heart failure, arrhythmias, hypertension, valvular heart disease, peripheral artery disease, and preventive lipid disorders.',
  },
  {
    id: 'faq-emergency',
    question: 'Do you offer emergency consultations?',
    answer:
      'Yes, our emergency cardiac care line is available 24 hours a day, 7 days a week. If you are experiencing chest pain, shortness of breath, or other acute cardiac symptoms, please call +1 (800) CARDIO immediately or dial 911.',
  },
  {
    id: 'faq-insurance',
    question: 'What insurance plans are accepted?',
    answer:
      'We accept most major insurance plans including Medicare, Medicaid, Blue Cross Blue Shield, Aetna, Cigna, and UnitedHealth. Please contact our billing team to verify your specific plan coverage before your appointment.',
  },
  {
    id: 'faq-duration',
    question: 'How long does a first consultation take?',
    answer:
      'An initial consultation typically takes 45–60 minutes. This includes a detailed medical history review, physical examination, and if needed, initial diagnostic tests such as a resting 12-lead ECG.',
  },
  {
    id: 'faq-telemedicine',
    question: 'Do you offer telemedicine consultations?',
    answer:
      'Yes, we offer secure video consultations for follow-up visits, medication reviews, and initial assessments where no physical examination is required. Telemedicine appointments are available Monday through Saturday, 9AM to 5PM.',
  },
];

export const WORKING_HOURS = [
  { day: 'Monday', hours: '8AM – 8PM' },
  { day: 'Tuesday', hours: '8AM – 8PM' },
  { day: 'Wednesday', hours: '8AM – 8PM' },
  { day: 'Thursday', hours: '8AM – 8PM' },
  { day: 'Friday', hours: '8AM – 6PM' },
  { day: 'Saturday', hours: '9AM – 5PM' },
  { day: 'Sunday', hours: 'Emergency Only' },
];

export const ACCREDITATIONS = [
  { title: 'Best Cardiac Clinic', subtitle: 'NY Health Awards 2024' },
  { title: 'JCAHO Accredited', subtitle: 'Joint Commission 2024' },
  { title: 'AHA Gold Plus', subtitle: 'Heart Care Quality 2024' },
  { title: 'US News Top Rated', subtitle: 'Top 10 Cardiologists 2024' },
];

export const GALLERY_ITEMS: { src: string; alt: string; objectClass?: string }[] = [
  { src: IMAGES.heroTeam, alt: 'Cardiologists reviewing anatomical heart model', objectClass: 'object-top' },
  { src: IMAGES.diagnosticsSuite, alt: 'Cardiac imaging and echocardiography suite', objectClass: 'object-center' },
  { src: IMAGES.articleWarning, alt: 'Patient consultation in modern exam room', objectClass: 'object-center' },
  { src: IMAGES.articleBloodPressure, alt: 'Blood pressure monitor and stethoscope', objectClass: 'object-center' },
  { src: IMAGES.doctorPortrait, alt: 'Dr. Jonathan Carter portrait', objectClass: 'object-[50%_30%]' },
  { src: IMAGES.articleDiet, alt: 'Heart-healthy Mediterranean nutrition', objectClass: 'object-center' },
];
