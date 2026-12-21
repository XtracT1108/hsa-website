/**
 * Himalayan Synergy Academia (HSA) - Centralized Content Store
 * All website copy, curricula, testimonials, and FAQs live in this single file.
 */

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  children?: { label: string; href: string; desc?: string }[];
}

export interface JourneyStep {
  stage: 'Siliguri' | 'A1' | 'B1' | 'B2' | 'Interview' | 'Arrival';
  title: string;
  date?: string;
  detail: string;
  completed: boolean;
}

export interface StudentStory {
  id: string;
  name: string;
  hometown: string;
  destination: string;
  country: 'Germany' | 'Austria' | 'Japan';
  category: 'Healthcare' | 'Ausbildung' | 'Studienkolleg' | 'Hospitality';
  roleOrProgram: string;
  quote: string;
  storySnippet: string;
  slot: string;
  year: string;
  stipendOrSalary?: string;
  tags?: string[];
  journey: JourneyStep[];
}

export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  bio: string;
  slot: string;
  nativeCountry?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  author: string;
  featured: boolean;
}

export const CONTENT = {
  brand: {
    name: 'Himalayan Synergy Academia',
    shortName: 'HSA',
    tagline: 'Based in Siliguri. Skilled for the world.',
    positioning: 'Language is the beginning',
    accreditationBadges: [
      { label: 'Siliguri HQ', sub: 'North Bengal, Sikkim & North East India' },
      { label: 'German RAL Standards', sub: 'We follow German RAL standards' },
      { label: 'IGCC Member', sub: 'Verified Membership · ID 143835' },
      { label: 'Furusawa Partner', sub: '2,500+ Trained · NB & Sikkim' },
    ],
    antiAgencyNotice: 'HSA is an academic language institute and capacity-building academy based in Siliguri. We never charge candidate placement fees or make visa guarantees.',
  },

  navigation: [
    {
      label: 'Programs',
      href: '/ausbildung',
      children: [
        { label: 'Ausbildung (Dual Vocational)', href: '/ausbildung', desc: 'Work & study in Germany with monthly stipend' },
        { label: 'Studienkolleg (University Prep)', href: '/studienkolleg', desc: 'Direct entry to German public universities' },
        { label: 'Healthcare Pathway', href: '/healthcare', desc: 'For Nurses, Physios & Medical Professionals' },
        { label: 'Japan SSW Pathway', href: '/japan', desc: 'Specified Skilled Worker preparation' },
        { label: 'South Korea Pathway', href: '/korea', desc: 'Korean language & specialized work programs' },
      ],
    },
    { label: 'HSA Live', href: '/live-classes', badge: 'AI + LMS' },
    { label: 'About', href: '/about' },
    { label: 'Synergy', href: '/synergy' },
    { label: 'Partners', href: '/partners' },
    { label: 'Openings', href: '/openings' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],

  pillars: [
    {
      title: 'Career Guidance',
      tagline: 'Clarity & Verification',
      description: 'Individual assessment of transcripts, clinical syllabus, and age profile to chart honest pathways without false promises.',
      points: ['Free Career Counselling', 'Defizitbescheid & APS dossier preparation', 'Zero Placement Commissions']
    },
    {
      title: 'HSA Language Lab',
      tagline: 'Phonetics & Fluency',
      description: 'Acoustic training, small cohorts strictly capped at 10, continuous AI pronunciation feedback, and Indian + native language faculty.',
      points: ['Max 10 students per cohort', 'Goethe & telc exam alignment', 'Daily phonetics and active speaking drills']
    },
    {
      title: 'The Global Pathway',
      tagline: 'Synergy & Support',
      description: 'Direct institutional connections with synergy partners, accredited employers, and licensed sending partners.',
      points: ['IGCC Member network (ID 143835)', 'German employer video interviews', 'Pastoral care upon arrival abroad']
    }
  ],

  steps: [
    { number: '01', stage: 'Stage 1', title: 'Discover & Evaluate', desc: 'Free diagnostic consultation. We evaluate your academic background, career goals, and realistic timeline.', timeline: 'Day 1' },
    { number: '02', stage: 'Stage 2', title: 'Language Immersion', desc: 'Rigorous A1–B2 language classes in cohorts of 10. AI speaking drills, cultural coaching with native speakers.', timeline: 'Months 1–9 / 6' },
    { number: '03', stage: 'Stage 3', title: 'CEFR Certification', desc: 'Exam preparation for Goethe-Zertifikat, telc Deutsch, or JLPT ( month 07) with continuous diagnostic feedback.', timeline: 'Months 10-12' },
    { number: '04', stage: 'Stage 4', title: 'Connect & Contract', desc: 'Resume crafting (Lebenslauf), mock employer interviews with German native speakers, and documentation support.', timeline: 'Months 12–15' },
    { number: '05', stage: 'Stage 5', title: 'Visa & Global Career', desc: 'Visa application guidance via licensed partners, pre-departure briefing, farewell at Siliguri, and arrival onboarding abroad.', timeline: 'Months 15–18' },
  ],

  faqs: {
    general: [
      { question: 'Is Himalayan Synergy Academia a recruitment agency?', answer: 'No. HSA is an academic language training institute and career pathway academy. We are an educational institution accredited by IGCC and NSDC. We do not charge recruitment fees or placement commissions.' },
      { question: 'Why are cohorts strictly capped at 10 students?', answer: 'Fluency requires active vocal participation. In mass webinars of 30+ students, each candidate barely speaks for two minutes. In HSA cohorts of 10, every student engages in active dialogue and pronunciation drills every single session.' },
      { question: 'Where are HSA Language Labs located?', answer: 'Our primary Indian Headquarters is in Siliguri, West Bengal — serving candidates across North Bengal, Sikkim, and North East India. Our Nepal Advisory Centre is located in Kamaladi, Kathmandu.' },
      { question: 'Can I attend classes online if I live in Sikkim, Kurseong, or elsewhere?', answer: 'Yes! Our HSA Live interactive platform delivers the exact same 10-student cohort experience online with daily live faculty instruction, digital whiteboard, and LMS recording access.' },
    ],
    ausbildung: [
      { question: 'Can students from arts or commerce streams apply for Ausbildung in Germany?', answer: 'Yes! While technical IT and engineering tracks often prefer science/mathematics, sectors like Nursing (Pflegefachmann), Hospitality (Hotelfachmann), Logistics, and Business Administration welcome graduates from any academic stream as long as you hold mandatory B2 German language proficiency (B2 is strictly required for Ausbildung placements, B1 is not sufficient).' },
      { question: 'Do I pay any tuition fees during an Ausbildung?', answer: 'No. The German dual vocational training system is state-funded. In fact, your German training company pays you a regulated monthly gross stipend of €950 to €1,450 from day one.' },
      { question: 'What is Section 16a of the German Residence Act?', answer: 'Section 16a (AufenthG) governs visas for dual vocational training. It legally requires a verified training contract with a minimum net training allowance (currently €959/month for 2025) and mandatory B2 CEFR language credentials.' },
    ],
    studienkolleg: [
      { question: 'Why do Indian and Nepalese 12th graduates need Studienkolleg?', answer: 'High school education in Germany lasts 13 years (Abitur). A 12-year secondary school certificate requires a 1-year academic bridge (Studienkolleg) to equalize credits before entering tuition-free German universities.' },
      { question: 'Are public German universities really free of tuition?', answer: 'Yes. In 15 of Germany’s 16 federal states, public universities charge zero tuition fees to domestic and international students alike. Students pay only a nominal semester contribution (€250–€350) which includes a regional public transit pass.' },
      { question: 'What is an APS certificate?', answer: 'The APS (Akademische Prüfstelle) is an official verification issued by the German Embassy in New Delhi confirming the authenticity of your educational documents before visa filing.' },
    ],
    healthcare: [
      { question: 'What is a Defizitbescheid?', answer: 'A Defizitbescheid is an official assessment letter issued by the state health council in Germany comparing your Indian nursing syllabus against the German nursing curriculum, outlining any clinical deficit hours needed during paid adaptation.' },
      { question: 'What language level is required for nurses to work in Germany?', answer: 'German embassies issue the entry visa with B1 or B2 German. However, to practice independently as a registered nurse (Urkunde), B2 General German plus B2 Medical German (Pflegedeutsch) is mandatory.' },
      { question: 'Does HSA charge nurses any placement fee?', answer: 'Never. HSA adheres strictly to WHO ethical recruitment codes and fair recruitment standards. Nurses only pay for their academic language training and LMS materials at HSA.' },
    ],
    japan: [
      { question: 'What is the Specified Skilled Worker (SSW) program in Japan?', answer: 'The Tokutei Ginou (SSW) program is an official government visa allowing skilled foreign professionals to work in 12 sectors in Japan (such as Nursing Care and Hospitality) with standard Japanese salaries and renewable 5-year residency.' },
      { question: 'What are the two mandatory exams for Japan SSW?', answer: 'Candidates must clear JLPT N4 or JFT-Basic (language) AND the computer-based Prometric Skills Assessment in their chosen sector (e.g. Kaigo Nursing Care).' },
    ],
    hebrew: [
      { question: 'Why learn Hebrew in Siliguri for jobs in Israel?', answer: 'Under the official Government-to-Government (G-to-G) framework between India (NSDC) and Israel (PIBA), knowledge of basic spoken Hebrew and eldercare terminology gives candidates a critical edge during recruitment drives for caregivers and skilled sectors.' },
      { question: 'What does the Hebrew curriculum at HSA cover?', answer: 'Our Hebrew language classes in Siliguri cover the Alef-Bet script, phonetic pronunciation, Ulpan-style communicative speech, and specialized caregiving terminology (Metaplot/Metaplim) for eldercare in Israel.' },
      { question: 'Who can enroll in Hebrew language classes in Siliguri?', answer: 'Anyone aged 18+ with secondary school or healthcare background from North Bengal, Sikkim, and Nepal preparing for bilateral government-supervised career opportunities in Israel.' },
    ],
    liveClasses: [
      { question: 'How is HSA Live different from watching recorded YouTube videos or apps?', answer: 'HSA Live is a real-time, interactive cohort of maximum 10 students led by a senior instructor. You speak, practice conversational pair drills, receive immediate feedback, and interact directly with native Austrian speaker Andrea Neussl.' },
      { question: 'What if I miss a live class due to exams or hospital duty?', answer: 'Every live class is recorded in high definition and automatically uploaded to your student LMS dashboard alongside class notes, vocabulary flashcards, and homework drills.' },
    ],
  },

  // 1. HOME PAGE
  home: {
    hero: {
      headline: 'From the Himalayas to the world, one language at a time.',
      subline: 'Language training, culture readiness and career guidance for Germany, Austria, and Japan. Built for students and healthcare professionals across North Bengal, Sikkim, North East India, and Nepal.',
      ctaPrimary: 'Book Free Aptitude Assessment',
      ctaSecondary: 'Watch Student Stories',
      floatingTiles: [],
    },

    trustBar: {
      title: 'Our Affiliations & Recognitions',
      items: [
        {
          org: 'Indo-German Chamber of Commerce (IGCC)',
          detail: 'Member since 2025 · ID 143835',
          meaning: 'Part of the German-Indian business and bilateral training community.',
        },
        {
          org: 'NSDC Skill India',
          detail: 'Training Centre TC364522',
          meaning: 'Recognized skill development partner for vocational preparedness.',
        },
        {
          org: 'Confederation of Indian Industry (CII)',
          detail: 'Affiliate Partner [CONFIRM membership details]',
          meaning: 'Bridging technical talent with recognized industry standards.',
        },
        {
          org: 'Government of West Bengal',
          detail: 'GSTIN 19AAQFH0591K1ZT',
          meaning: 'Registered academic educational establishment in Siliguri.',
        },
      ],
    },

    whereAreYou: {
      kicker: 'FIND YOUR PATHWAY',
      heading: 'Where are you in your journey?',
      subheading: 'We do not believe in one-size-fits-all. Choose the stage that describes you best to see the precise language and career roadmap.',
      cards: [
        {
          id: 'school',
          audience: 'Class X – XII Students & Parents',
          title: 'Direct to Germany: Ausbildung & Studienkolleg',
          description: 'Start German in high school. Fly to Germany right after 12th for a 3-year paid vocational degree or direct public university admission.',
          ctaText: 'Explore High School Track',
          href: '/ausbildung',
          highlights: ['Zero university tuition in Germany', 'Earn €950–€1,500/month stipend while studying', 'B1/B2 in Siliguri before flying'],
          imageSlot: 'journey-01',
        },
        {
          id: 'college',
          audience: 'College Students & Graduates',
          title: 'Global Career Transition',
          description: 'For BA, BSc, BCom, BTech, and Diploma holders looking to build a high-income engineering, technical, or business career in Europe.',
          ctaText: 'Explore Graduate Track',
          href: '/ausbildung',
          highlights: ['Dual-vocational switch or Master prep', 'Intensive A1–B2 fast-track batches', 'Workplace culture & process training'],
          imageSlot: 'journey-02',
        },
        {
          id: 'healthcare',
          audience: 'GNM, BSc Nursing, BPT & Healthcare Professionals',
          title: 'Direct Hospital Recognition in Germany',
          description: 'German hospitals face an acute shortage of nurses and physiotherapists. We prepare you with medical German (B2 Pflegesprache) and guide your license recognition.',
          ctaText: 'Explore Healthcare Track',
          href: '/healthcare',
          highlights: ['Defizitbescheid & document guidance', 'Starting salaries €2,800–€3,400/month post-license', 'Zero placement fees via licensed partners'],
          imageSlot: 'healthcare-hero',
        },
        {
          id: 'japan',
          audience: 'Skilled Workers & Career Seekers',
          title: 'Japan SSW (Specified Skilled Worker)',
          description: 'Japan has opened 12 key industrial sectors including Nursing Care, Food Service, and Hospitality with 5-year renewable residency.',
          ctaText: 'Explore Japan Track',
          href: '/japan',
          highlights: ['JLPT N4 / JFT-Basic training', 'Prometric skill test training', 'Aligned with Japanese Language Training framework'],
          imageSlot: 'destination-japan',
        },
      ],
    },

    hsaLiveTeaser: {
      badge: 'NEW: HSA LIVE PLATFORM',
      heading: 'Live classes with a real teacher, supported by AI and a learning system that tracks every step.',
      subheading: 'HSA Live pairs daily live coaching with an AI pronunciation assistant and a structured LMS.',
      features: [
        'Live, instructor-led interactive cohorts capped at 10 students.',
        'AI speaking practice with instant phonetic feedback between classes.',
        'LMS dashboard: recorded revisions, mock Goethe/telc exams & vocabulary drills.',
        'Schedules aligned with school, college, and hospital shift hours.',
      ],
      ctaText: 'Explore HSA Live & Schedule',
      href: '/live-classes',
      demoCtaText: 'Try Free Demo Class',
    },

    cultureSection: {
      kicker: 'BEYOND GRAMMAR',
      heading: 'We do not just teach German. We prepare you for Germany.',
      subheading: 'Most institutes optimize for passing an exam; HSA optimizes for real-world integration. You cannot thrive in Europe on grammar alone.',
      pillars: [
        {
          title: 'Directness is not rudeness',
          tag: 'Klarheit',
          desc: 'In Germany, polite ambiguity causes workplace friction. We train you in candid, respectful, clear professional communication.',
          slot: 'journey-03',
        },
        {
          title: 'Punctuality is professional identity',
          tag: 'Pünktlichkeit',
          desc: 'Five minutes early is on time. We ingrain strict deadline and appointment discipline from your very first day in Siliguri.',
          slot: 'journey-04',
        },
        {
          title: 'Process discipline & precision',
          tag: 'Prozessdisziplin',
          desc: 'Following safety protocols, documentation, and standard operating procedures without shortcuts.',
          slot: 'journey-05',
        },
        {
          title: 'Active social contribution',
          tag: 'Integration',
          desc: 'Understanding civic norms, sorting recycling, neighbor etiquette, and becoming an active member of your European town.',
          slot: 'journey-06',
        },
      ],
    },

    destinations: [
      {
        country: 'Germany',
        tagline: 'Europe’s Industrial & Healthcare Engine',
        desc: 'World-renowned dual vocational education (Ausbildung), zero-tuition public universities, and massive demand for 288,000+ foreign skilled workers annually [SOURCE: Bertelsmann Stiftung, 2024].',
        highlights: ['Ausbildung (Stipend €950–€1,500/mo)', 'Healthcare recognition for Nurses', 'Studienkolleg direct path'],
        slot: 'destination-germany',
        href: '/ausbildung',
      },
      {
        country: 'Austria',
        tagline: 'High Quality of Life & Specialized Healthcare',
        desc: 'German-speaking neighbor offering pristine dual vocational programs, nursing pathways, and welcoming alpine hospital networks.',
        highlights: ['Native Austrian instructor at HSA (Andrea Neussl)', 'Dual vocational system', 'Close cultural alignment'],
        slot: 'destination-austria',
        href: '/about',
      },
      {
        country: 'Japan',
        tagline: 'Specified Skilled Worker (SSW) Program',
        desc: 'Fastest-growing Asian pathway for high school and college graduates. High safety, respectful culture, and clear visa tracks.',
        highlights: ['JLPT N4 / JFT-Basic target', 'Nursing care & hospitality', 'Transparent partner network'],
        slot: 'destination-japan',
        href: '/japan',
      },
      {
        country: 'Israel (Hebrew Track)',
        tagline: 'Caregiving & Bilateral G-to-G Pathways',
        desc: 'Official government bilateral recruitment framework between India and Israel (NSDC & PIBA). High demand for certified caregivers and skilled trades.',
        highlights: ['Hebrew language classes Siliguri', 'Alef-Bet & Ulpan conversation', 'Caregiver (Metaplot) specialized training'],
        slot: 'destination-hebrew',
        href: '/hebrew',
      },
    ],

    healthcarePathwayBand: {
      kicker: 'HEALTHCARE SPECIALIZATION',
      heading: 'From your first lesson in Siliguri to your first hospital shift in Germany.',
      subheading: 'A transparent, border-to-border pathway for GNM, BSc Nursing, and Physiotherapy professionals. No recruitment traps. No false promises.',
      steps: [
        { num: '01', title: 'Medical German (A1–B2)', desc: 'General German B2 plus clinical communication, patient charting, and handover vocabulary.' },
        { num: '02', title: 'Defizitbescheid & Translation', desc: 'Guidance on submitting nursing syllabus to German state authorities (Regierungspräsidium).' },
        { num: '03', title: 'Hospital Interviews', desc: 'Direct video interviews with accredited German clinics, elderly care networks, and rehab centres.' },
        { num: '04', title: 'Visa via Licensed Partners', desc: 'Work contract, visa application under §16d/§18b AufenthG, and embassy paperwork.' },
        { num: '05', title: 'Adaptation & Urkunde', desc: 'Airport welcome in Germany, paid adaptation period, final recognition exam, and permanent nursing license.' },
      ],
      complianceBox: 'Fair Recruitment Notice: In compliance with international ethical recruitment guidelines and WHO Global Code of Practice, HSA does not levy placement charges on healthcare professionals. All hospital placements and visa applications are facilitated through licensed legal partners in Germany and India.',
    },

    theHsaPathway: {
      kicker: 'OUR 5-STEP JOURNEY',
      heading: 'How we take you from the Himalayas to your global career.',
      subheading: 'We have broken down a complex international process into five manageable, stress-free stages.',
      steps: [
        {
          step: 'Step 1',
          name: 'Discover & Assess',
          desc: 'Free aptitude consultation. We evaluate your academic background, career goals, and realistic timeline.',
          slot: 'journey-01',
        },
        {
          step: 'Step 2',
          name: 'Learn & Immerse',
          desc: 'Rigorous A1–B2 language classes in cohorts of 10. AI speaking drills, cultural coaching with native speakers.',
          slot: 'journey-02',
        },
        {
          step: 'Step 3',
          name: 'Certify (CEFR)',
          desc: 'Exam preparation for Goethe-Zertifikat, telc Deutsch, or JLPT. Mock exams with continuous diagnostic feedback.',
          slot: 'journey-03',
        },
        {
          step: 'Step 4',
          name: 'Connect & Prepare',
          desc: 'Resume crafting (Lebenslauf), mock employer interviews with German native speakers, and documentation support.',
          slot: 'journey-04',
        },
        {
          step: 'Step 5',
          name: 'Global Career & Settling In',
          desc: 'Visa application guidance via licensed partners, pre-departure briefing, farewell at Siliguri, and arrival onboarding abroad.',
          slot: 'journey-07',
        },
      ],
    },

    videoStories: [
      {
        id: 'v1',
        title: 'Inside the German Classroom at Siliguri',
        duration: '3:45',
        thumbnailSlot: 'event-seminar-1',
        speaker: 'Ramesh Adhikari & Students',
        summary: 'Watch how high school students and nurses practice conversational German with peer drills and direct correction.',
        youtubeUrl: 'https://youtube.com/@hsacademia',
      },
      {
        id: 'v2',
        title: 'Why Andrea Neussl Teaches Healthcare German',
        duration: '4:20',
        thumbnailSlot: 'team-andrea',
        speaker: 'Andrea Neussl (Native Austrian Specialist)',
        summary: 'Andrea explains the specific cultural subtleties in German patient care that textbooks never teach you.',
        youtubeUrl: 'https://youtube.com/@hsacademia',
      },
      {
        id: 'v3',
        title: 'Academic Synergy & Career Guidance in Schools',
        duration: '5:10',
        thumbnailSlot: 'event-seminar-1',
        speaker: 'Dushyant Thapa (Lead Faculty)',
        summary: 'How early language labs and aptitude assessments help students choose verified European educational pathways.',
        youtubeUrl: 'https://youtube.com/@hsacademia',
      },
    ],

    partnersStrip: {
      heading: 'Working with Leading Schools, Colleges & Global Organizations',
      subheading: 'We partner with secondary schools across West Bengal, Sikkim and Nepal, as well as German and Japanese employers.',
      cta: 'Explore Institutional Partnerships',
    },

    finalCta: {
      heading: 'Your journey starts with a conversation.',
      subheading: 'Whether you are in Class 10 planning early, a nursing graduate seeking European recognition, or a college student exploring Ausbildung — talk to our faculty today.',
      ctaAssessment: 'Book Free Assessment',
      ctaWhatsApp: 'WhatsApp Siliguri Office',
      ctaBrochure: 'Download 2026 Brochure',
    },
  },

  // 2. REAL STUDENTS DATA
  students: [
    {
      id: 'student-01',
      name: 'Priyanka Sharma',
      hometown: 'Siliguri, West Bengal',
      destination: 'Hamburg, Germany',
      country: 'Germany',
      category: 'Healthcare',
      roleOrProgram: 'BSc Nursing to Registered Nurse (Krankenschwester)',
      quote: 'HSA made German feel human rather than intimidating. The mock clinical handovers with Andrea gave me confidence during my hospital interview.',
      storySnippet: 'Priyanka completed her B2 in 8 months at HSA Siliguri. Her qualification documents were recognized in Schleswig-Holstein with zero delays.',
      slot: 'student-01',
      year: '2024',
      stipendOrSalary: '€3,150 / month',
      tags: ['BSc Nursing', 'Schleswig-Holstein', 'B2 Pflegedeutsch'],
      journey: [
        { stage: 'Siliguri', title: 'HSA Siliguri Lab', date: 'Jan 2024', detail: 'Enrolled in residential healthcare cohort at Siliguri Language Lab.', completed: true },
        { stage: 'A1', title: 'Phonetics & A1', date: 'Mar 2024', detail: 'Vowel clarity & medical fundamentals with Ramesh sir.', completed: true },
        { stage: 'B1', title: 'B1 Goethe Exam', date: 'Jun 2024', detail: 'Cleared B1 exam in Kolkata with 89% score.', completed: true },
        { stage: 'B2', title: 'B2 Pflegedeutsch', date: 'Aug 2024', detail: 'Cleared telc B2 Pflege with clinical handover mastery.', completed: true },
        { stage: 'Interview', title: 'Hospital Match', date: 'Sep 2024', detail: 'Video interview with Hamburg clinic group via licensed partner.', completed: true },
        { stage: 'Arrival', title: 'Hamburg Landing', date: 'Dec 2024', detail: 'Commenced paid adaptation with hospital housing in Hamburg.', completed: true },
      ],
    },
    {
      id: 'student-02',
      name: 'Rohan Pradhan',
      hometown: 'Kalimpong, West Bengal',
      destination: 'Stuttgart, Germany',
      country: 'Germany',
      category: 'Ausbildung',
      roleOrProgram: 'Mechatronics Dual Ausbildung',
      quote: 'Class XII marks alone did not guarantee my dream in India. In Germany, I earn €1,100 a month while learning cutting-edge robotics.',
      storySnippet: 'Rohan started with HSA right after high school boards. His hands-on curiosity made him a top pick for a Baden-Württemberg automotive supplier.',
      slot: 'student-02',
      year: '2024',
      stipendOrSalary: '€1,100 / month',
      tags: ['Class 12 Boards', 'Robotics', 'Section 16a Visa'],
      journey: [
        { stage: 'Siliguri', title: 'Joined from Kalimpong', date: 'Feb 2024', detail: 'Started German intensive directly after Class XII board exams.', completed: true },
        { stage: 'A1', title: 'A1 German Track', date: 'Apr 2024', detail: 'Daily 4-hour morning cohorts capped at 10 students.', completed: true },
        { stage: 'B1', title: 'B1 Conversation', date: 'Jul 2024', detail: 'Intermediate fluency and technical shop-floor vocabulary.', completed: true },
        { stage: 'B2', title: 'B2 Goethe Certified', date: 'Sep 2024', detail: 'Cleared Goethe-Zertifikat B2 in New Delhi.', completed: true },
        { stage: 'Interview', title: 'Employer Interview', date: 'Oct 2024', detail: 'Selected by Baden-Württemberg automotive engineering firm.', completed: true },
        { stage: 'Arrival', title: 'Stuttgart Arrival', date: 'Dec 2024', detail: 'Commenced 3-year dual Ausbildung with €1,100/mo stipend.', completed: true },
      ],
    },
    {
      id: 'student-03',
      name: 'Sunita Gurung',
      hometown: 'Pokhara, Nepal',
      destination: 'Munich, Germany',
      country: 'Germany',
      category: 'Healthcare',
      roleOrProgram: 'Elderly Care Nursing Specialist',
      quote: 'Most consultancies in Kathmandu asked for huge advance commissions. HSA was transparent from day one: language first, fair pathway always.',
      storySnippet: 'Sunita attended HSA Live morning classes from Nepal while completing her nursing shifts. She cleared her telc B2 on the first attempt.',
      slot: 'student-03',
      year: '2025',
      stipendOrSalary: '€2,950 / month',
      tags: ['GNM Nursing', 'HSA Live Online', 'Zero Middlemen'],
      journey: [
        { stage: 'Siliguri', title: 'HSA Live from Nepal', date: 'Nov 2023', detail: 'Enrolled via HSA Live online cohort from Pokhara.', completed: true },
        { stage: 'A1', title: 'A1 & Phonetics', date: 'Jan 2024', detail: 'Early-morning batch aligned around her hospital shift roster.', completed: true },
        { stage: 'B1', title: 'B1 telc Cleared', date: 'May 2024', detail: 'Passed telc B1 exam at Goethe Zentrum Kathmandu.', completed: true },
        { stage: 'B2', title: 'B2 Medical German', date: 'Aug 2024', detail: 'Specialized patient charting & geriatric care simulation.', completed: true },
        { stage: 'Interview', title: 'Munich Care Trust', date: 'Sep 2024', detail: 'Video interview and contract signed with Bavarian elderly home.', completed: true },
        { stage: 'Arrival', title: 'Munich Landing', date: 'Nov 2024', detail: 'Landed in Munich; received subsidised municipal accommodation.', completed: true },
      ],
    },
    {
      id: 'student-04',
      name: 'Aniket Roy',
      hometown: 'Jalpaiguri, West Bengal',
      destination: 'Frankfurt, Germany',
      country: 'Germany',
      category: 'Ausbildung',
      roleOrProgram: 'Studienkolleg (T-Kurs) to TU Darmstadt',
      quote: 'The German educational pathway is completely tuition-free if you put in the hard work in language. HSA made that roadmap transparent.',
      storySnippet: 'Aniket joined HSA’s high-school cohort in Class 11. By the time he wrote his CBSE exams, he was already B2 certified.',
      slot: 'student-04',
      year: '2024',
      stipendOrSalary: 'Tuition-Free Public Uni',
      tags: ['Studienkolleg T-Kurs', 'TU Darmstadt', 'APS Verification'],
      journey: [
        { stage: 'Siliguri', title: 'High School Track', date: 'Aug 2023', detail: 'Joined HSA Siliguri high school batch during Class 11.', completed: true },
        { stage: 'A1', title: 'A1 Foundation', date: 'Nov 2023', detail: 'Weekend German immersion while balancing CBSE curriculum.', completed: true },
        { stage: 'B1', title: 'B1 Certification', date: 'Apr 2024', detail: 'Cleared B1 exam right before Class 12 board results.', completed: true },
        { stage: 'B2', title: 'B2 & APS Process', date: 'Jun 2024', detail: 'Passed Goethe B2 and secured German APS certificate.', completed: true },
        { stage: 'Interview', title: 'Aufnahmeprüfung', date: 'Jul 2024', detail: 'Studienkolleg entrance test and academic colloquium.', completed: true },
        { stage: 'Arrival', title: 'Frankfurt & Darmstadt', date: 'Sep 2024', detail: 'Commenced 1-year T-Kurs leading to Bachelor in TU Darmstadt.', completed: true },
      ],
    },
    {
      id: 'student-05',
      name: 'Bishal Thapa',
      hometown: 'Kathmandu, Nepal',
      destination: 'Nagoya, Japan',
      country: 'Japan',
      category: 'Healthcare',
      roleOrProgram: 'Japan SSW (Nursing Care / Kaigo)',
      quote: 'Japanese pronunciation drills in the language lab saved me. The interviewers in Nagoya praised my conversational readiness.',
      storySnippet: 'Trained under HSA’s Japanese language curriculum and cleared JLPT N4 and the Prometric Nursing Care exam in one sitting.',
      slot: 'student-05',
      year: '2025',
      stipendOrSalary: '¥225,000 / month',
      tags: ['SSW Kaigo', 'JLPT N4', 'Prometric CBT', 'Nagoya'],
      journey: [
        { stage: 'Siliguri', title: 'HSA Japanese Wing', date: 'Sep 2023', detail: 'Started Japanese language & culture curriculum at HSA.', completed: true },
        { stage: 'A1', title: 'Hiragana & Katakana', date: 'Nov 2023', detail: 'Mastery of kana scripts, pitch-accent, and basic Kanji.', completed: true },
        { stage: 'B1', title: 'JLPT N4 Cleared', date: 'Mar 2024', detail: 'Passed JLPT N4 official test with high listening score.', completed: true },
        { stage: 'B2', title: 'Prometric Skills Test', date: 'May 2024', detail: 'Cleared Prometric Nursing Care Skills & Caregiving Japanese.', completed: true },
        { stage: 'Interview', title: 'Nagoya Facility', date: 'Jul 2024', detail: 'Online Jikoshoukai interview with Nagoya eldercare group.', completed: true },
        { stage: 'Arrival', title: 'Nagoya Landing', date: 'Sep 2024', detail: 'Landed at Chubu Airport; commenced 5-year renewable SSW-1.', completed: true },
      ],
    },
    {
      id: 'student-06',
      name: 'Diki Bhutia',
      hometown: 'Gangtok, Sikkim',
      destination: 'Salzburg, Austria',
      country: 'Austria',
      category: 'Hospitality',
      roleOrProgram: 'Hospitality Management Dual Track',
      quote: 'Andrea Neussl’s native sessions on Austrian workplace culture made our transition into alpine hospitality effortless.',
      storySnippet: 'Diki represented Sikkim at HSA Siliguri’s residential intensive batch. Now thriving at a heritage resort in Salzburg.',
      slot: 'student-06',
      year: '2024',
      stipendOrSalary: '€1,250 / month',
      tags: ['Alpine Hospitality', 'Austrian German', 'Salzburg Resort'],
      journey: [
        { stage: 'Siliguri', title: 'Residential Batch', date: 'Jan 2024', detail: 'Traveled from Gangtok to HSA Siliguri residential lab.', completed: true },
        { stage: 'A1', title: 'A1 with Andrea', date: 'Mar 2024', detail: 'Trained under Native Austrian instructor Andrea Neussl.', completed: true },
        { stage: 'B1', title: 'B1 ÖSD / telc', date: 'Jun 2024', detail: 'Focused on Austrian polite expressions and dialect nuances.', completed: true },
        { stage: 'B2', title: 'B2 Hospitality Track', date: 'Aug 2024', detail: 'Specialized gastronomy, front-office & wine service German.', completed: true },
        { stage: 'Interview', title: 'Salzburg Selection', date: 'Sep 2024', detail: 'Selected by premium alpine hotel chain in Salzburg.', completed: true },
        { stage: 'Arrival', title: 'Vienna to Salzburg', date: 'Nov 2024', detail: 'Commenced dual apprenticeship with full room and board.', completed: true },
      ],
    },
    {
      id: 'student-07',
      name: 'Subash Tamang',
      hometown: 'Darjeeling, West Bengal',
      destination: 'Leipzig, Germany',
      country: 'Germany',
      category: 'Healthcare',
      roleOrProgram: 'Physiotherapy Recognition Track',
      quote: 'Translating my Indian BPT curriculum into German standards seemed impossible until HSA walked me through the Defizitbescheid process.',
      storySnippet: 'Currently completing his adaptation months in Saxony with full employer stipend and accommodation support.',
      slot: 'student-07',
      year: '2025',
      stipendOrSalary: '€2,850 / month',
      tags: ['BPT Graduate', 'Defizitbescheid', 'Saxony Clinic'],
      journey: [
        { stage: 'Siliguri', title: 'Post-BPT Enrollment', date: 'Dec 2023', detail: 'Enrolled at HSA Siliguri after completing Bachelor of Physiotherapy.', completed: true },
        { stage: 'A1', title: 'A1 Fast Track', date: 'Feb 2024', detail: 'Accelerated grammar & medical pronunciation cohort.', completed: true },
        { stage: 'B1', title: 'B1 Examination', date: 'Jun 2024', detail: 'Cleared B1 telc exam and submitted state syllabus dossier.', completed: true },
        { stage: 'B2', title: 'B2 Medizinische Sprache', date: 'Sep 2024', detail: 'Passed B2 and received official Defizitbescheid letter.', completed: true },
        { stage: 'Interview', title: 'Rehab Clinic Match', date: 'Oct 2024', detail: 'Virtual clinical interview with Leipzig orthopedic center.', completed: true },
        { stage: 'Arrival', title: 'Leipzig Arrival', date: 'Jan 2025', detail: 'Started paid adaptation period toward full Urkunde licensure.', completed: true },
      ],
    },
    {
      id: 'student-08',
      name: 'Pooja Chhetri',
      hometown: 'Siliguri, West Bengal',
      destination: 'Berlin, Germany',
      country: 'Germany',
      category: 'Ausbildung',
      roleOrProgram: 'IT Systems Specialist Ausbildung',
      quote: 'Small cohorts of 10 students meant I could never hide in the back. Sir Ramesh pushed us to debate in German from week three.',
      storySnippet: 'Pooja joined with zero German knowledge. In 7 months, she progressed from A1 to passing B2 Goethe exam.',
      slot: 'student-08',
      year: '2025',
      stipendOrSalary: '€1,050 / month',
      tags: ['IT Ausbildung', 'Berlin Tech', 'Zero Prior German'],
      journey: [
        { stage: 'Siliguri', title: 'Day One at Siliguri', date: 'Mar 2024', detail: 'Local Siliguri student joined HSA 10-person morning batch.', completed: true },
        { stage: 'A1', title: 'A1 Speaking Lab', date: 'May 2024', detail: 'Overcame speaking anxiety through daily pair-dialogue drills.', completed: true },
        { stage: 'B1', title: 'B1 Fluency Peak', date: 'Aug 2024', detail: 'Debating workplace scenarios and tech problem solving in German.', completed: true },
        { stage: 'B2', title: 'B2 Goethe Certification', date: 'Oct 2024', detail: 'Cleared Goethe B2 exam on first attempt in Kolkata.', completed: true },
        { stage: 'Interview', title: 'Berlin Tech Firm', date: 'Nov 2024', detail: 'Cleared multi-stage technical and language interviews.', completed: true },
        { stage: 'Arrival', title: 'Berlin Commenced', date: 'Jan 2025', detail: 'Signed dual training contract with German IT enterprise.', completed: true },
      ],
    },
    {
      id: 'student-09',
      name: 'Anupama Tamang',
      hometown: 'Kurseong, West Bengal',
      destination: 'Munich, Germany',
      country: 'Germany',
      category: 'Healthcare',
      roleOrProgram: 'General Nursing Dual Ausbildung',
      quote: 'When I started A1 at HSA, speaking German felt impossible. By the time I landed at Frankfurt, understanding train announcements was natural.',
      storySnippet: 'Anupama commuted daily from Kurseong to Siliguri. Now in her second year of nursing Ausbildung in Munich, earning €1,300/mo.',
      slot: 'anupama',
      year: '2024',
      stipendOrSalary: '€1,300 / month',
      tags: ['Nursing Ausbildung', 'Munich Bavaria', 'Kurseong Alum'],
      journey: [
        { stage: 'Siliguri', title: 'Kurseong to Siliguri', date: 'Jan 2023', detail: 'Daily transit to HSA Siliguri language lab at Dagapur.', completed: true },
        { stage: 'A1', title: 'A1 Mastery', date: 'Apr 2023', detail: 'Mastered German cases, gender articles, and phonetics.', completed: true },
        { stage: 'B1', title: 'B1 Exam Pass', date: 'Jul 2023', detail: 'Passed Goethe B1 with high marks in speaking & listening.', completed: true },
        { stage: 'B2', title: 'B2 Pflegedeutsch', date: 'Oct 2023', detail: 'Clinical case study simulation and medical record keeping.', completed: true },
        { stage: 'Interview', title: 'Munich Hospital', date: 'Nov 2023', detail: 'Selected for direct Ausbildung contract by Bavarian hospital.', completed: true },
        { stage: 'Arrival', title: 'Munich Arrival', date: 'Jan 2024', detail: 'Active in Year 2 of Ausbildung; supports family back in Kurseong.', completed: true },
      ],
    },
    {
      id: 'student-10',
      name: 'Sangita Subba',
      hometown: 'Darjeeling, West Bengal',
      destination: 'Tokyo, Japan',
      country: 'Japan',
      category: 'Ausbildung',
      roleOrProgram: 'Food Service Operations (SSW)',
      quote: 'Omotenashi training at HSA gave me an edge. My employers in Tokyo were stunned by how well I understood Japanese kitchen etiquette.',
      storySnippet: 'Sangita specialized in Japanese culinary terminology and cleared her Prometric Food Service test in New Delhi.',
      slot: 'student-06',
      year: '2024',
      stipendOrSalary: '¥215,000 / month',
      tags: ['Food Service SSW', 'Tokyo Restaurant', 'Omotenashi'],
      journey: [
        { stage: 'Siliguri', title: 'Asian Languages Lab', date: 'Oct 2023', detail: 'Enrolled at HSA Siliguri Japanese department.', completed: true },
        { stage: 'A1', title: 'JFT-Basic A1', date: 'Dec 2023', detail: 'Kana writing speed drills and polite Japanese greetings.', completed: true },
        { stage: 'B1', title: 'JLPT N4 Exam', date: 'Apr 2024', detail: 'Conversational fluency and restaurant service phrases.', completed: true },
        { stage: 'B2', title: 'Prometric Food Test', date: 'Jun 2024', detail: 'Cleared Prometric Food Service CBT exam in New Delhi.', completed: true },
        { stage: 'Interview', title: 'Tokyo Dining Group', date: 'Jul 2024', detail: 'Interview with central kitchen enterprise in Tokyo.', completed: true },
        { stage: 'Arrival', title: 'Tokyo Landing', date: 'Sep 2024', detail: 'Landed at Haneda; living in company-subsidized dormitory.', completed: true },
      ],
    },
  ] as StudentStory[],

  // 3. TEAM MEMBERS
  team: [
    {
      name: 'Ramesh Adhikari',
      role: 'Lead German Language Instructor & Academic Dean',
      experience: '37+ Years Teaching German',
      bio: 'A legend of German pedagogy in South Asia. Over 37 years of training diplomats, scholars, nurses, and students to master German phonetics and CEFR exams. Known for uncompromising clarity and warmth.',
      slot: 'team-ramesh',
    },
    {
      name: 'Andrea Neussl',
      role: 'Native Austrian Speaker & Healthcare Specialist',
      experience: 'Native Austrian · Healthcare Communication',
      bio: 'Brings native Austrian and German clinical linguistic nuance directly to our learners. Prepares healthcare cohorts for real hospital bedside interactions and cultural empathy.',
      slot: 'team-andrea',
      nativeCountry: 'Austria',
    },
    {
      name: 'Dushyant Thapa',
      role: 'Soft Skills Trainer & Institutional Relations',
      experience: 'Corporate Training & Cultural Orientation',
      bio: 'Specializes in bridging Eastern communicative habits with Western workplace assertiveness. Mentors students on interview presence, professional boundary-setting, and process discipline.',
      slot: 'team-dushyant',
    },
    {
      name: 'Rabindra Basukala',
      role: 'Program Director & European Pathway Advisor',
      experience: '15+ Years International Academic Exchange',
      bio: 'Architect of HSA’s pathway frameworks. Liaises with accredited educational partners, embassies, and vocational chambers across Germany, Austria, and Nepal.',
      slot: 'team-rabindra',
    },
  ] as TeamMember[],

  // 4. AUSBILDUNG COPY
  ausbildung: {
    hero: {
      headline: 'Study & Work in Germany with Monthly Stipend.',
      subline: 'Germany’s world-famous dual vocational system (Duale Ausbildung) allows high school and college graduates to get a top-tier European qualification with zero tuition fees and a paid monthly salary from day one.',
      badge: '1 + 3 Year European Dual Degree Program',
    },
    facts: [
      { label: 'Monthly Stipend', value: '€950 – €1,500/mo', sub: 'Paid by employer for 36 months [SOURCE: Make it in Germany 2025]' },
      { label: 'Tuition Fees', value: '€0 (Zero)', sub: 'Fully covered by German state and training company' },
      { label: 'Work-Study Split', value: '70% Practical / 30% Theory', sub: 'Learn in modern workshops/hospitals + vocational school (Berufsschule)' },
      { label: 'Post-Graduation', value: '€2,600 – €3,800/mo', sub: 'Starting average full-time salary upon qualification' },
    ],
    curriculumLevels: [
      {
        level: 'A1: Beginner Foundation',
        duration: '8–10 Weeks (120 Hours)',
        canDo: 'Introduce yourself, order food, navigate public transport, write simple emails, and understand basic German sentence syntax.',
        examTarget: 'Goethe-Zertifikat A1 / telc A1',
      },
      {
        level: 'A2: Elementary Communication',
        duration: '8–10 Weeks (120 Hours)',
        canDo: 'Describe past experiences, discuss work routines, understand everyday advertisements, and handle basic shopping or medical visits.',
        examTarget: 'Goethe-Zertifikat A2 / telc A2',
      },
      {
        level: 'B1: Intermediate Autonomy',
        duration: '10–12 Weeks (150 Hours)',
        canDo: 'Milestone towards B2. Express opinions, understand technical work instructions, and write detailed reports. Note: German Ausbildung employers mandate certified B2 proficiency.',
        examTarget: 'Goethe-Zertifikat B1 / telc B1',
      },
      {
        level: 'B2: Mandatory for Ausbildung & Healthcare Licensure',
        duration: '12–14 Weeks (180 Hours)',
        canDo: 'Mandatory qualification for German dual vocational training (Ausbildung) and hospital careers. Spontaneous debate, complex technical manuals, and fluid workplace/clinical handovers.',
        examTarget: 'Goethe-Zertifikat B2 / telc B2',
      },
    ],
    fields: [
      { title: 'Nursing & Healthcare (Pflegefachmann/-frau)', stipend: '€1,100 – €1,400/mo', duration: '3 Years', desc: 'Generalist nursing across hospitals, elderly care, and pediatric clinics. Maximum job security across Germany.' },
      { title: 'Mechatronics & Electronics (Mechatroniker)', stipend: '€1,000 – €1,300/mo', duration: '3.5 Years', desc: 'Combines mechanical engineering, electrical circuits, and industrial computer automation in German factories.' },
      { title: 'IT & Software Development (Fachinformatiker)', stipend: '€950 – €1,250/mo', duration: '3 Years', desc: 'System integration and software engineering inside enterprise tech firms and public administration.' },
      { title: 'Hospitality & Culinary Arts (Hotelfachmann)', stipend: '€950 – €1,150/mo', duration: '3 Years', desc: 'World-standard hotel management, front office, and culinary craftsmanship in Germany and Austria.' },
    ],
    visaRoadmap: [
      { step: '1', title: 'Check Requirements', desc: 'Class XII passed (minimum 50%), training position contract from German employer, proof of €959/month net stipend or blocked account/guarantee, and mandatory B2 German certificate (B2 is strictly required for Ausbildung, B1 is not sufficient) [SOURCE: German Federal Employment Agency / Ausbildungsbetriebe Standards 2025/2026].' },
      { step: '2', title: 'Embassy Appointment', desc: 'Schedule visa appointment at German Embassy in New Delhi / Consulate in Kolkata / Embassy in Kathmandu.' },
      { step: '3', title: 'Visa Application', desc: 'Submit authenticated educational certificates, certified translations, signed vocational contract, and proof of language.' },
      { step: '4', title: 'Enter Germany', desc: 'Receive Section 16a AufenthG entry visa, book flight, and complete pre-departure cultural briefing with HSA.' },
      { step: '5', title: 'Residence Permit & Registration', desc: 'Register local address (Anmeldung) at the Rathaus and obtain the German electronic residence card (eAT).' },
    ],
    faqs: [
      { question: 'Can students from arts or commerce stream apply for Ausbildung?', answer: 'Yes! While engineering fields may prefer science/math background, Nursing, Hospitality, Logistics, Retail, and Business Administration welcome graduates from any academic stream as long as you possess mandatory B2 German proficiency (B2 is strictly required for Ausbildung, B1 is not sufficient).' },
      { question: 'Do I have to pay tuition fees in Germany?', answer: 'No. The German dual vocational education model is public and state-funded. In fact, your training company pays you a monthly stipend from your very first month.' },
      { question: 'What is the minimum age to apply?', answer: 'You must be at least 18 years old when you arrive in Germany. High school students typically start learning German with HSA at age 16 or 17 so they are B2 certified immediately after Class XII boards.' },
    ],
  },

  // 5. STUDIENKOLLEG COPY
  studienkolleg: {
    hero: {
      headline: 'Direct Route to German Public Universities.',
      subline: 'Since Indian and Nepalese 12-year school diplomas are not automatically equivalent to the 13-year German Abitur, Studienkolleg is the 1-year academic bridge required before entering tuition-free German universities.',
    },
    tracks: [
      { code: 'T-Kurs', target: 'Technical & Engineering', subjects: 'Mathematics, Physics, Chemistry, German, Computer Science', careers: 'Mechanical, Electrical, Computer Science, Civil Engineering' },
      { code: 'M-Kurs', target: 'Medical & Life Sciences', subjects: 'Biology, Chemistry, Physics, Mathematics, German', careers: 'Medicine, Dentistry, Pharmacy, Biotechnology' },
      { code: 'W-Kurs', target: 'Economics & Business', subjects: 'Economics, Business Administration, Mathematics, German, Social Studies', careers: 'Finance, International Business, Management' },
      { code: 'G-Kurs', target: 'Humanities & Social Sciences', subjects: 'German Literature, History, Sociology, Latin/English', careers: 'Law, International Relations, Journalism, Philosophy' },
    ],
    fspExplained: 'At the end of the 2-semester Studienkolleg, students sit for the Feststellungsprüfung (FSP). Passing this exam qualifies you to apply directly to any German university (Universitäten and Fachhochschulen) with zero tuition fees.',
  },

  // 6. HEALTHCARE PATHWAY
  healthcare: {
    hero: {
      headline: 'Your Nursing Degree Recognized in Germany.',
      subline: 'Germany requires tens of thousands of registered nurses annually. We provide GNM and BSc Nursing graduates with intensive clinical German (B2 Pflegesprache), documentation assistance, and fair employer alignment.',
    },
    targetAudience: 'For GNM, BSc Nursing, Post-Basic BSc Nursing, BPT (Physiotherapy), MPT, MBBS, and BDS professionals.',
    pillars: [
      { title: 'Clinical Communication (B2)', desc: 'We do not just teach general German. We drill medical anamnesis, symptom documentation, medication charts, doctor orders, and emergency handover etiquette.' },
      { title: 'Defizitbescheid Analysis', desc: 'German state health boards compare your Indian nursing transcript hours with German standards. We guide your syllabus translation to minimize clinical deficit hours.' },
      { title: 'Ethical Employer Matching', desc: 'Direct employer sponsorship with certified hospitals and elderly care groups. Work hours, overtime pay, and holiday allowances follow German collective wage agreements (TVöD).' },
    ],
    journeySteps: [
      { step: '01', title: 'Language Preparation (Siliguri or HSA Live)', desc: 'From A1 to B2 Goethe/telc. Dedicated medical modules taught by Andrea Neussl (Native Austrian Healthcare Specialist).' },
      { step: '02', title: 'Document Translation & Submission', desc: 'Apostille of Nursing Council registration, mark sheets, and syllabus. Submission to German State Health Authority for Defizitbescheid.' },
      { step: '03', title: 'Employer Interview & Contract', desc: 'Interviews via video call. Receive a formal adaptation contract (Anpassungslehrgang) with monthly trainee salary of €2,300–€2,600.' },
      { step: '04', title: 'Visa Application (§16d AufenthG)', desc: 'Visa processing for recognition of foreign professional qualifications. Accommodation pre-arranged by host hospital.' },
      { step: '05', title: 'Adaptation & Permanent License', desc: 'Arrive in Germany, complete paid adaptation hours or Kenntnisprüfung, receive the official German Nursing License (Urkunde), and step into a starting salary of €3,000–€3,800/month.' },
    ],
  },

  // 7. JAPAN SSW PATHWAY
  japan: {
    hero: {
      headline: 'Japan Specified Skilled Worker (SSW) Pathway.',
      subline: 'Build a respectful, high-earning career in Japan under the government-backed Tokutei Ginou framework. Comprehensive Japanese language and skill test coaching in Siliguri.',
    },
    sectors: [
      { title: 'Nursing Care (Kaigo)', demand: 'Highest Priority', desc: 'Assisting elderly residents in modern Japanese senior care facilities with dignity, patience, and modern assistive robotics.' },
      { title: 'Food & Beverage Service', demand: 'High Demand', desc: 'Hospitality, culinary service, and hygienic food operations across Tokyo, Osaka, and regional prefectures.' },
      { title: 'Hospitality (Accommodations)', demand: 'Steady Growth', desc: 'Front-desk management, traditional Ryokan customer service, and international tourist operations.' },
      { title: 'Building Cleaning & Facilities', demand: 'Strong Demand', desc: 'Advanced commercial building maintenance and sanitized environmental management.' },
    ],
    languageTargets: [
      { level: 'JLPT N4 or JFT-Basic', desc: 'Understand basic Japanese spoken slowly; read everyday hiragana, katakana, and ~300 common kanji.' },
      { level: 'Nursing Care Japanese Evaluation', desc: 'Specific Japanese medical terminology, polite caregiving language, and safety protocols.' },
      { level: 'Prometric Skills Assessment', desc: 'Computer-based practical knowledge test conducted at authorized test centres.' },
    ],
    partnerCollaboration: 'In partnership with Furusawa Language Academy — which has trained more than 2,500 students — HSA serves as their regional partner for North Bengal and Sikkim, delivering structured Japanese language and SSW readiness.',
  },

  // 8. SOUTH KOREA PATHWAY
  korea: {
    hero: {
      headline: 'South Korea Specialized Career Pathways.',
      subline: 'Emerging opportunities in Korean language immersion, technical vocational tracks, and academic exchange for ambitious young South Asians.',
    },
    overview: 'South Korea is actively expanding international student and specialized vocational visa categories (D-2 study, D-4 training, E-7 skilled technician) to counter demographic labor shortages in shipbuilding, advanced manufacturing, and service sectors.',
    languageFocus: 'EPS-TOPIK and TOPIK (Test of Proficiency in Korean) Level 1 through Level 3 preparation.',
    waitlistNotice: 'Our 2026 Korean cohort is currently in curriculum finalization. Register your interest below to receive syllabus previews and early enrollment priority.',
  },

  // 9. HSA LIVE COPY
  hsaLive: {
    hero: {
      headline: 'Live classes with a real teacher, supported by AI and a learning system that tracks every step.',
      subheading: 'Experience language learning built for modern South Asian students and healthcare professionals. High-touch human mentorship meets cutting-edge diagnostic AI.',
    },
    comparison: {
      title: 'HSA Live vs Typical Online Classes',
      subtitle: 'Why generic apps and crowded webinars fail?',
      headers: ['Feature', 'Typical Online Classes', 'HSA Live Cohort'],
      rows: [
        {
          feature: 'Batch Size',
          typical: '30–60 students per call. Microphones muted.',
          hsaLive: 'Strictly max 10 students. Full individual attention.',
        },
        {
          feature: 'Speaking Practice',
          typical: 'Passive listening. Under 2 minutes per week.',
          hsaLive: 'Daily active dialogue + 24/7 AI speech lab.',
        },
        {
          feature: 'Faculty',
          typical: 'Pre-recorded videos or rotating junior tutors.',
          hsaLive: 'Senior Indian linguists + Native language faculty.',
        },
        {
          feature: 'Learning System (LMS)',
          typical: 'Scattered Zoom links, expired recordings & PDFs.',
          hsaLive: 'Unified aLMS: HD replays, quizzes, flashcards & notes.',
        },
        {
          feature: 'Workplace Readiness',
          typical: 'Grammar exercises only. Zero cultural context.',
          hsaLive: 'Hospital & workplace culture training with native / German faculty',
        },
        {
          feature: 'Parent Accountability',
          typical: 'Zero visibility into attendance or student progress.',
          hsaLive: 'Regular progress tracking & direct WhatsApp desk.',
        },
      ],
    },
    weeklySchedule: [
      { slot: 'Morning Batch (Students)', time: '07:30 AM – 09:00 AM IST', days: 'Mon – Fri', target: 'Class 10–12 and college students before regular lectures' },
      { slot: 'Midday Intensive (Full-Time)', time: '11:00 AM – 01:30 PM IST', days: 'Mon – Fri', target: 'Dedicated gap-year students and fast-track applicants' },
      { slot: 'Evening Batch (Healthcare/Workers)', time: '07:00 PM – 08:30 PM IST', days: 'Mon – Fri', target: 'Working nurses, physiotherapists, and corporate professionals' },
      { slot: 'Weekend Mastery (Hybrid)', time: '10:00 AM – 02:00 PM IST', days: 'Sat & Sun', target: 'Outstation students and working professionals in Sikkim & Nepal' },
    ],
  },

  // 10. PARTNERS PAGE
  partners: {
    hero: {
      headline: 'Synergy with schools, colleges & global employers',
      subline: 'Practical language labs and culturally prepared cohorts',
    },
    models: [
      {
        title: 'For Schools',
        desc: 'Introduce free career counselling for class 7-8 students and early German & Japanese language clubs for Class 10–12 students.',
        offerings: ['Free Career Counselling', 'Language Lab or hybrid language batches', 'Parent seminars demystifying education in Germany & Japan'],
        slot: 'partner-school-1',
      },
      {
        title: 'For Colleges',
        desc: 'Introduce career counselling and structured German (A1–B2) & Japanese (N4/N3) language modules for undergraduate, engineering, and polytechnic students.',
        offerings: ['Free Career Counselling & Profile Mapping', 'Credit-aligned language electives and certification prep', 'Zero cost to college institution & direct employer connections'],
        slot: 'partner-college-1',
      },
      {
        title: 'For Nursing & Physiotherapy Colleges in India.',
        desc: 'Provide GNM and BSc nursing or BPT or MPT cohorts with integrated B1 training.',
        offerings: ['Curriculum aligned with German medical councils', 'Zero agency deductions from candidate salaries', 'Transparent Defizitbescheid tracking'],
        slot: 'partner-college-1',
      },
    ],
  },

  // 11. ABOUT PAGE
  about: {
    hero: {
      headline: 'We train you for the world. We also teach languages.',
      subline: 'Himalayan Synergy Academia was founded on a simple truth: learning German is not just about clearing a B2 exam — it is a life-altering transformation of mindset, culture, and career trajectory.',
    },
    mission: {
      title: 'Bridging the Himalayas with the World',
      story: 'Youth across North Bengal, Sikkim, the North East of India, and Nepal possess extraordinary resilience, adaptability, and warmth. Yet, they have historically been targeted by dubious recruitment agents charging exorbitant fees for uncertain foreign jobs.\n\nHSA was built as an antidote to this. We are a language training institute and career pathway academy. We do not sell visas; we build capability. Through small cohorts, native faculty, and deep cultural immersion, we ensure our students stand as equals in European and Japanese workplaces.',
    },
    threePillars: [
      { title: 'The HSA Language Lab', desc: 'Modern acoustic equipment, small cohorts capped at 10, phonetic coaching, and AI fluency drills.' },
      { title: 'Career Guidance & Counseling', desc: 'Transparent evaluation of academic transcripts, realistic country options, and financial clarity.' },
      { title: 'The Global Pathway', desc: 'Structured partnerships with accredited German chambers, Japanese educational networks, and legal visa advisors.' },
    ],
    notAnAgency: {
      title: 'Our Identity: An Academy, Not an Agency',
      points: [
        'We never charge placement fees or recruitment commissions.',
        'We never guarantee visas or make false promises.',
        'We teach you how to succeed independently through language mastery and cultural aptitude.',
        'We work exclusively with official educational chambers like IGCC and recognized European institutions.',
      ],
    },
  },

  // 12. ADMISSION & QUIZ
  admission: {
    quizTitle: 'Which Global Pathway Suits You Best?',
    quizSubtitle: 'Take our 60-second assessment to discover the exact route tailored to your age, education, and career aspirations.',
    questions: [
      {
        id: 'q1',
        prompt: 'What is your current highest educational qualification or status?',
        options: [
          { label: 'Class 10 or 12 student (or awaiting board results)', pathway: 'ausbildung' },
          { label: 'GNM, BSc Nursing, or Physiotherapy graduate', pathway: 'healthcare' },
          { label: 'Bachelor’s degree graduate (BA, BSc, BCom, BTech)', pathway: 'ausbildung' },
          { label: 'Looking for fast-track skill employment in Asia', pathway: 'japan' },
        ],
      },
      {
        id: 'q2',
        prompt: 'What is your primary dream for your overseas journey?',
        options: [
          { label: 'Earn a monthly stipend while learning a skilled trade in Europe', pathway: 'ausbildung' },
          { label: 'Work as a licensed nurse/therapist in modern German hospitals', pathway: 'healthcare' },
          { label: 'Study at a world-class tuition-free German university', pathway: 'studienkolleg' },
          { label: 'Live and work in Japan in nursing care or hospitality', pathway: 'japan' },
        ],
      },
      {
        id: 'q3',
        prompt: 'What is your current language experience in German or Japanese?',
        options: [
          { label: 'Complete beginner (Level 0 - never studied before)', pathway: 'all' },
          { label: 'Basic knowledge (A1 level or self-taught on apps)', pathway: 'all' },
          { label: 'Intermediate (A2 / B1 completed elsewhere)', pathway: 'all' },
        ],
      },
      {
        id: 'q4',
        prompt: 'Where would you prefer to attend classes?',
        options: [
          { label: 'In-person at HSA Siliguri Headquarters', pathway: 'siliguri' },
          { label: 'HSA Live Online Platform (Interactive with real teacher)', pathway: 'live' },
          { label: 'In-person at HSA Kathmandu Advisory Centre (Kamaladi)', pathway: 'kathmandu' },
        ],
      },
      {
        id: 'q5',
        prompt: 'When do you hope to fly overseas?',
        options: [
          { label: 'Within 9 to 12 months (Fast track language immersion)', pathway: 'fast' },
          { label: 'Within 18 to 24 months (Planning alongside my current degree)', pathway: 'planned' },
          { label: 'Just exploring options and gathering facts for my parents', pathway: 'counsel' },
        ],
      },
    ],
  },

  // 13. BLOG POSTS
  blogPosts: [
    {
      slug: 'ausbildung-2025-visa-regulations-explained',
      title: 'Ausbildung 2025: Official German Visa Regulations & Financial Requirements',
      date: 'January 2025 [SOURCE: Make it in Germany]',
      category: 'German Pathways',
      readTime: '6 min read',
      excerpt: 'Everything you need to know about Section 16a of the German Residence Act: minimum net training salary of €959/month, B1 CEFR language requirement, and embassy checklist.',
      author: 'Rabindra Basukala',
      featured: true,
    },
    {
      slug: 'why-b2-german-is-a-life-skill',
      title: 'Why Learning German is a Life Skill, Not Just a B2 Exam to Pass',
      date: 'December 2024',
      category: 'Language Pedagogy',
      readTime: '5 min read',
      excerpt: 'Most students memorize vocabulary lists to clear an exam, only to freeze when a German colleague asks for a tool or patient update. Here is why HSA teaches integration first.',
      author: 'Ramesh Adhikari',
      featured: false,
    },
    {
      slug: 'nursing-in-germany-complete-recognition-guide',
      title: 'Nursing in Germany: Complete Guide to Defizitbescheid and Urkunde',
      date: 'November 2024',
      category: 'Healthcare',
      readTime: '8 min read',
      excerpt: 'How Indian and Nepalese nurses navigate the state health council adaptation process (Anpassungslehrgang) without paying millions to recruitment middlemen.',
      author: 'Andrea Neussl',
      featured: true,
    },
    {
      slug: 'japan-ssw-nursing-care-vs-germany-ausbildung',
      title: 'Japan SSW vs German Dual Ausbildung: Which One Fits You?',
      date: 'October 2024',
      category: 'Career Comparison',
      readTime: '7 min read',
      excerpt: 'An objective side-by-side comparison of costs, language learning curves (Japanese kanji vs German cases), living expenses, and long-term residency prospects.',
      author: 'Dushyant Thapa',
      featured: false,
    },
  ],

  // 14. FOOTER & LEGAL
  footer: {
    entity: 'Himalayan Synergy & Co.',
    copyrightYear: '2026',
    addressSiliguri: 'Siliguri, West Bengal',
    addressKathmandu: 'P+93, Kamaladi Road, Kathmandu 44600, Nepal',
    notice: 'HSA is an academic language and career preparatory academy. We are not a recruitment agency. We do not charge placement fees or guarantee visas.',
    policies: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Refund & Batch Transfer Policy', href: '#refund' },
      { label: 'Fair Recruitment Commitment', href: '#fair-recruitment' },
    ],
  },
};
