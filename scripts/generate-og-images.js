import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const outputDir = path.resolve('public/images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const specs = [
  {
    filename: 'hero-classroom.jpg',
    tag: 'SILIGURI & KATHMANDU ACADEMIC CENTRES',
    tagBg: '#d97706',
    tagColor: '#ffffff',
    title: 'German Language Classes Siliguri',
    subtitle: 'Small cohorts capped at 10 · Native Austrian mentors · Goethe & telc exam pathways to Germany & Austria.',
    highlightPills: ['Goethe & telc A1–C1', 'Max 10 Students', 'IGCC Member #143835', 'Siliguri Academic Centre'],
    accentColor: '#f59e0b',
  },
  {
    filename: 'og-german-siliguri.jpg',
    tag: 'PREMIER GERMAN LANGUAGE INSTITUTE',
    tagBg: '#d97706',
    tagColor: '#ffffff',
    title: 'German Language Classes Siliguri',
    subtitle: 'A1, A2, B1, B2 & C1 intensive German classes at Golden Enclave, Dagapur, Siliguri. High-pass Goethe exam training.',
    highlightPills: ['Phonetics & Fluency Lab', 'Daily Speaking Drills', 'Andrea Neussl (Native Faculty)', 'Weekend & Evening Batches'],
    accentColor: '#f59e0b',
  },
  {
    filename: 'og-ausbildung-germany.jpg',
    tag: 'GERMANY DUAL VOCATIONAL PATHWAY',
    tagBg: '#2563eb',
    tagColor: '#ffffff',
    title: 'Ausbildung Germany from India',
    subtitle: 'Earn €950 – €1,450/month while training in Germany with zero tuition fees. Full Section 16a AufenthG legal guidance.',
    highlightPills: ['€950–€1,450 Monthly Stipend', 'Nursing & Tech Tracks', 'Zero Tuition Fees', 'Verified German Contracts'],
    accentColor: '#60a5fa',
  },
  {
    filename: 'og-nursing-physio-germany.jpg',
    tag: 'HEALTHCARE RECOGNITION (ANERKENNUNG)',
    tagBg: '#059669',
    tagColor: '#ffffff',
    title: 'Nursing Jobs Germany Training &\nPhysiotherapy Training Jobs',
    subtitle: 'Direct adaptation pathways for GNM, BSc Nursing, and BPT (Physiotherapy). Medical German (Pflegedeutsch) & Defizitbescheid.',
    highlightPills: ['Nursing Jobs Germany Training', 'Physiotherapy Training Jobs Germany', 'B2 Pflegedeutsch', 'Zero Placement Commissions'],
    accentColor: '#34d399',
  },
  {
    filename: 'og-japan-ssw.jpg',
    tag: 'JAPAN SPECIFIED SKILLED WORKER (特定技能)',
    tagBg: '#dc2626',
    tagColor: '#ffffff',
    title: 'Japan SSW Language Training',
    subtitle: 'Official JLPT N4 / JFT-Basic language preparation and Prometric Skills Exam training for Nursing Care (Kaigo) & Hospitality.',
    highlightPills: ['JLPT N4 & JFT-Basic', 'Prometric Kaigo Skills', '¥200,000–¥250,000/mo [VERIFY]', '5-Year Renewable Visa'],
    accentColor: '#f87171',
  },
  {
    filename: 'og-hebrew-classes.jpg',
    tag: 'ISRAEL G-TO-G LANGUAGE PATHWAY',
    tagBg: '#0284c7',
    tagColor: '#ffffff',
    title: 'Hebrew Language Classes Siliguri',
    subtitle: 'Conversational Spoken Hebrew (Ulpan methodology), Alef-Bet reading, and eldercare terminology for Israel G-to-G recruitment.',
    highlightPills: ['Spoken Hebrew (Ulpan)', 'Caregiver Metaplim Prep', 'Alef-Bet Mastery', 'Siliguri & Online Batches'],
    accentColor: '#38bdf8',
  },
  {
    filename: 'og-studienkolleg-germany.jpg',
    tag: 'GERMAN PUBLIC UNIVERSITIES',
    tagBg: '#7c3aed',
    tagColor: '#ffffff',
    title: 'Studienkolleg Germany from India & Nepal',
    subtitle: '1-year bridge course (T-Kurs, M-Kurs, W-Kurs) for Indian & Nepalese 12th graduates entering tuition-free German universities.',
    highlightPills: ['Zero Tuition Universities', 'APS Certification Support', 'FSP Exam Preparation', 'B2 German Immersion'],
    accentColor: '#a78bfa',
  },
  {
    filename: 'og-student-stories.jpg',
    tag: 'DOCUMENTED ALUMNI TIMELINES',
    tagBg: '#0d9488',
    tagColor: '#ffffff',
    title: 'Real Student Stories & Journeys',
    subtitle: 'From Siliguri, Kalimpong, and Kathmandu to registered nursing and technical Ausbildung careers across Germany, Austria & Japan.',
    highlightPills: ['Verified Milestones', 'Siliguri to Munich', 'Kathmandu to Vienna', 'Real Monthly Earnings'],
    accentColor: '#2dd4bf',
  },
  {
    filename: 'og-partnerships.jpg',
    tag: 'GLOBAL & INSTITUTIONAL NETWORK',
    tagBg: '#475569',
    tagColor: '#ffffff',
    title: 'Institutional & Global Partnerships',
    subtitle: 'Connecting leading Himalayan colleges and schools directly with German Chambers (IGCC #143835) and European employers.',
    highlightPills: ['Indo-German Chamber (IGCC)', 'NSDC Skill India TC364522', 'Govt of West Bengal GSTIN', 'Fair Recruitment Code'],
    accentColor: '#94a3b8',
  },
  {
    filename: 'og-about-faculty.jpg',
    tag: 'ACADEMIC FACULTY & PEDAGOGY',
    tagBg: '#b45309',
    tagColor: '#ffffff',
    title: 'About Himalayan Synergy Academia',
    subtitle: 'We train people for the world. We also teach languages. Meet our native Austrian educators and European linguistics specialists.',
    highlightPills: ['Native Faculty Guidance', 'Capped at 10 Students', 'Cultural Competency', 'Not a Visa Agency'],
    accentColor: '#fbbf24',
  },
];

async function generateImages() {
  for (const s of specs) {
    const lines = s.title.split('\n');
    const titleSvg = lines
      .map((line, i) => `<tspan x="80" dy="${i === 0 ? '0' : '1.15em'}">${escapeXml(line)}</tspan>`)
      .join('');

    const pillsSvg = s.highlightPills
      .map((p, i) => {
        const xOffset = 80 + i * 260;
        return `
          <g transform="translate(${80 + (i % 2) * 440}, ${460 + Math.floor(i / 2) * 52})">
            <rect width="420" height="42" rx="8" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
            <circle cx="20" cy="21" r="5" fill="${s.accentColor}"/>
            <text x="35" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="600" fill="#f8fafc">${escapeXml(p)}</text>
          </g>
        `;
      })
      .join('');

    const svg = `
      <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b1329"/>
            <stop offset="60%" stop-color="#111c38"/>
            <stop offset="100%" stop-color="#18274d"/>
          </linearGradient>
          <linearGradient id="glow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${s.accentColor}" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.04"/>
          </linearGradient>
        </defs>

        <!-- Base Background -->
        <rect width="1200" height="630" fill="url(#bg)"/>

        <!-- Atmospheric Glows -->
        <circle cx="1050" cy="120" r="300" fill="url(#glow)"/>
        <circle cx="150" cy="550" r="260" fill="url(#glow)"/>

        <!-- Top Header Strip -->
        <g transform="translate(80, 60)">
          <!-- HSA Logo Mark -->
          <rect width="52" height="52" rx="12" fill="#d97706"/>
          <text x="26" y="34" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="800" fill="#ffffff" text-anchor="middle">HSA</text>
          
          <text x="68" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="18" font-weight="700" fill="#ffffff" letter-spacing="0.5">HIMALAYAN SYNERGY ACADEMIA</text>
          <text x="68" y="44" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="500" fill="#94a3b8">Language Training &amp; Global Career Pathways · Siliguri &amp; Kathmandu</text>

          <!-- Category Badge -->
          <g transform="translate(680, 6)">
            <rect width="360" height="34" rx="17" fill="${s.tagBg}"/>
            <text x="180" y="22" font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700" fill="${s.tagColor}" text-anchor="middle" letter-spacing="1">${escapeXml(s.tag)}</text>
          </g>
        </g>

        <!-- Horizontal Divider -->
        <line x1="80" y1="135" x2="1120" y2="135" stroke="#334155" stroke-width="1"/>

        <!-- Main Title -->
        <text x="80" y="210" font-family="Georgia, serif" font-size="52" font-weight="700" fill="#ffffff" letter-spacing="-0.5">
          ${titleSvg}
        </text>

        <!-- Subtitle -->
        <text x="80" y="${lines.length > 1 ? 340 : 285}" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="400" fill="#cbd5e1" width="980">
          <tspan x="80" dy="0">${escapeXml(s.subtitle)}</tspan>
        </text>

        <!-- Feature Pills -->
        ${pillsSvg}

        <!-- Bottom Footer Strip -->
        <g transform="translate(80, 580)">
          <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" fill="#f59e0b">hsacademia.in</text>
          <text x="130" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="400" fill="#64748b">· Indo-German Chamber of Commerce (IGCC) Member #143835</text>
          <text x="1040" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="600" fill="#94a3b8" text-anchor="end">Siliguri · Darjeeling · Kathmandu</text>
        </g>
      </svg>
    `;

    const dest = path.join(outputDir, s.filename);
    await sharp(Buffer.from(svg))
      .jpeg({ quality: 92 })
      .toFile(dest);
    console.log(`Generated: ${s.filename}`);
  }
}

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

generateImages().catch(console.error);
