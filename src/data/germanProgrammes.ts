export interface LanguageProgramme {
  id: string;
  name: string;
  badge: string;
  theme: 'warm-amber' | 'tech-sky' | 'medical-emerald' | 'flagship-gold';
  targetAudience: string;
  audienceBullets: string[];
  schedule: string;
  scheduleBullets: string[];
  mode: string;
  timelines: { module: string; duration: string }[];
  totalDuration: string;
  features: string[];
  aiNote?: string;
  highlightNote?: string;
}

export interface HealthcareStage {
  stage: string;
  title: string;
  duration: string;
  focus: string[];
}

export const GERMAN_PROGRAMMES: Record<string, LanguageProgramme> = {
  // 1. FOUNDATION PLUS PROGRAMME (A1 to B1)
  foundationPlus: {
    id: 'foundationPlus',
    name: 'Foundation Plus Programme',
    badge: 'Foundation + AI (A1–B1)',
    theme: 'tech-sky',
    targetAudience: 'Steady pacing with AI-assisted speaking practice between live classes up to B1.',
    audienceBullets: [
      'Students building towards future European study or career paths',
      'Learners who want a steady pace plus extra practice support',
      'Focused on real speaking confidence up to B1',
    ],
    schedule: '2–3 live classes/week · 90 mins · Max 10 learners',
    scheduleBullets: [
      '2–3 live interactive sessions per week (90 mins)',
      'Max 10 learners per batch',
      'Guided self-study with LMS+ AI between classes',
    ],
    mode: 'Live Online + LMS+ AI',
    timelines: [
      { module: 'A1', duration: '~3 months' },
      { module: 'A2', duration: '~3 months' },
      { module: 'B1', duration: '~4 months' },
    ],
    totalDuration: '~10 Months (A1 to B1)',
    features: [
      'Live faculty-led classes + LMS Basic',
      'LMS+ AI speech drills & practice',
      'Monthly progress check-ins & dashboard',
      'Personal revision plan & parent reports',
    ],
    aiNote: 'AI helps you practice daily; real faculty leads every live session.',
  },

  // 2. PROFESSIONAL FLEX PROGRAMME (A1 to B1)
  professionalFlex: {
    id: 'professionalFlex',
    name: 'Professional Flex Programme',
    badge: 'For Working Professionals (A1–B1)',
    theme: 'medical-emerald',
    targetAudience:
      'For professionals who want to pursue language learning for career growth and for exploring opportunities in Germany. Not advisable for nurses and physiotherapists, since they need a more time-bound program to be completed within 12 to 15 months.',
    audienceBullets: [
      'Working professionals exploring career growth in Germany',
      'Flexible morning or evening batches around work schedules',
      'Steady progression from A1 through B1',
    ],
    schedule: 'Early morning or late evening · ~3 classes/week (90 mins) · Max 10 learners',
    scheduleBullets: [
      'Live classes timed around working hours',
      '~3 sessions per week (90 mins each)',
      'Max 10 learners with revision support',
    ],
    mode: 'Live Online (Flexible)',
    timelines: [
      { module: 'A1', duration: '~3 months' },
      { module: 'A2', duration: '~3 months' },
      { module: 'B1', duration: '~4 months' },
    ],
    totalDuration: '~10 Months (A1 to B1)',
    features: [
      'Flexible morning or evening live batches',
      'Workplace vocabulary & conversation drills',
      'Monthly assessments & career guidance',
      'Optional LMS+ AI speaking practice',
    ],
    highlightNote:
      'Note: Not advisable for nurses and physiotherapists — they need a more time-bound program completed within 12 to 15 months (choose Language Lab).',
  },

  // 3. HSA LANGUAGE LAB PROGRAMME (3 Hours/Day, 5 Days/Week, 100% In-Person)
  flagship: {
    id: 'flagship',
    name: 'HSA Language Lab Programme',
    badge: 'In-Person Language Lab (A1–B2)',
    theme: 'flagship-gold',
    targetAudience: 'Full-time in-person immersion at our Siliguri centre — fastest path from A1 to B2 in 12 months.',
    audienceBullets: [
      'Nurses, physiotherapists & full-time candidates needing a 12–15 month timeline',
      'Daily face-to-face mentorship, live speech coaching & roleplays',
      'Complete A1 to B2 pathway in 12 months',
    ],
    schedule: '3 hrs/day · 5 days/week (Mon–Fri) · Siliguri Language Lab',
    scheduleBullets: [
      '3 hours daily in-person classes (15 hrs/week)',
      'Direct guidance from senior & native faculty',
      'Small cohorts with live speaking & mock tests',
    ],
    mode: '100% In-Person (Siliguri)',
    timelines: [
      { module: 'A1', duration: '~2.5 months' },
      { module: 'A2', duration: '~2.5 months' },
      { module: 'B1', duration: '~3 months' },
      { module: 'B2', duration: '~4 months' },
    ],
    totalDuration: '12 Months (A1 to B2)',
    features: [
      '3 hrs daily in-person training at Siliguri Lab',
      '1-on-1 faculty feedback every session',
      'Daily pronunciation drills & roleplays',
      'Full LMS+ AI access for evening practice',
      'Weekly Goethe / telc style mock tests',
    ],
    highlightNote: 'Recommended for nurses, physiotherapists & Ausbildung candidates needing B2 in 12 months.',
  },
};

export const HEALTHCARE_PATHWAY_AFTER_B1 = {
  title: 'Healthcare Pathway After B1',
  target: 'For nurses and physiotherapists progressing from B1 German to B2 clinical readiness.',
  stages: [
    {
      stage: 'Stage 1',
      title: 'Healthcare German Bridge',
      duration: '1–2 months',
      focus: [
        'Clinical vocabulary & ward expressions',
        'Patient interaction & basic documentation',
      ],
    },
    {
      stage: 'Stage 2',
      title: 'Professional B2 Training',
      duration: '4–6 months',
      focus: [
        'Clinical handovers (Übergabe) & reporting',
        'Patient history & ward roleplays',
      ],
    },
    {
      stage: 'Stage 3',
      title: 'Workplace Readiness',
      duration: '1–2 months',
      focus: [
        'telc B2 Pflege / Goethe B2 readiness',
        'Employer interview simulations',
      ],
    },
  ] as HealthcareStage[],
  features: [
    'Live healthcare German specialists',
    'LMS+ AI clinical speech practice',
    'Nurse–patient & shift handover roleplays',
    'Medical charting & interview prep',
  ],
  disclaimer: 'Language & communication programme only. Recognition, licensing, visas and hospital placement are handled via licensed partners.',
};

export const PROGRAMME_COMPARISON_ROWS = [
  { feature: 'Delivery Mode', flagship: 'In-Person (Siliguri)', foundationPlus: 'Live Online', profFlex: 'Live Online', healthcare: 'Live / Hybrid' },
  { feature: 'Target Level', flagship: 'A1 to B2', foundationPlus: 'A1 to B1', profFlex: 'A1 to B1', healthcare: 'B1 to B2' },
  { feature: 'Duration', flagship: '12 Months', foundationPlus: '~10 Months', profFlex: '~10 Months', healthcare: '3 Stages' },
  { feature: 'Daily Class Time', flagship: '3 Hours', foundationPlus: '90 Mins', profFlex: '90 Mins', healthcare: '90 Mins' },
  { feature: 'Weekly Schedule', flagship: '5 Days (Mon–Fri)', foundationPlus: '2–3 Days', profFlex: '~3 Days', healthcare: '3–5 Days' },
  { feature: 'LMS+ AI Voice Lab', flagship: 'Included', foundationPlus: 'Included', profFlex: 'Optional', healthcare: 'Included' },
  { feature: 'Best For', flagship: 'Nurses, Physios & Ausbildung', foundationPlus: 'Students (steady pace)', profFlex: 'Working Pros (not Nurses/Physios)', healthcare: 'Clinical B2' },
];

export const IMPORTANT_COURSE_INFO = [
  'B2 German certification is mandatory for Ausbildung contracts and healthcare licensure in Germany.',
  'Nurses and physiotherapists should choose a time-bound 12–15 month pathway rather than Professional Flex.',
  'Official Goethe / telc / ÖSD exam registration fees are paid directly to testing bodies.',
  'Visas, recognition, and placement are separate from language training and handled ethically under RAL standards.',
];
