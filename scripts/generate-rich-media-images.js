import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const outputDir = path.resolve('public/images');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function escapeXml(unsafe) {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Helper to wrap SVG in Sharp and output crisp JPG
async function renderSvgToJpg(filename, svgString, width = 800, height = 600) {
  const filePath = path.join(outputDir, filename);
  await sharp(Buffer.from(svgString))
    .resize(width, height)
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(filePath);
  console.log(`Generated: ${filename}`);
}

async function main() {
  // 1. HERO CLASSROOM (Warm, sunlit seminar in Siliguri, max 10 students, interactive whiteboard)
  const heroClassroomSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
      <defs>
        <linearGradient id="warmBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2D1E16"/>
          <stop offset="40%" stop-color="#1E382B"/>
          <stop offset="100%" stop-color="#12231A"/>
        </linearGradient>
        <linearGradient id="goldGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#D97706" stop-opacity="0.7"/>
        </linearGradient>
        <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#4A3525"/>
          <stop offset="100%" stop-color="#2E1F14"/>
        </linearGradient>
        <radialGradient id="sunlight" cx="80%" cy="20%" r="60%">
          <stop offset="0%" stop-color="#FEF3C7" stop-opacity="0.35"/>
          <stop offset="60%" stop-color="#F59E0B" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <!-- Background Atmosphere -->
      <rect width="1200" height="800" fill="url(#warmBg)"/>
      <rect width="1200" height="800" fill="url(#sunlight)"/>

      <!-- Academic Classroom Room Architecture: Window with Soft Sunlight -->
      <rect x="750" y="80" width="380" height="340" rx="12" fill="#3D4F44" fill-opacity="0.35" stroke="#F59E0B" stroke-opacity="0.3" stroke-width="2"/>
      <line x1="940" y1="80" x2="940" y2="420" stroke="#F59E0B" stroke-opacity="0.25" stroke-width="3"/>
      <line x1="750" y1="250" x2="1130" y2="250" stroke="#F59E0B" stroke-opacity="0.25" stroke-width="3"/>

      <!-- German Language Whiteboard on Left -->
      <rect x="80" y="90" width="560" height="310" rx="14" fill="#F8FAFC" fill-opacity="0.96" stroke="#94A3B8" stroke-width="4"/>
      <rect x="95" y="105" width="530" height="34" rx="6" fill="#1E382B"/>
      <text x="115" y="128" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#FEF3C7" letter-spacing="1">HSA SILIGURI LANGUAGE LAB · COHORT B1</text>
      
      <!-- Whiteboard Lesson Content -->
      <text x="115" y="175" font-family="'Courier New', monospace" font-size="20" font-weight="bold" fill="#0F172A">Thema: Vorstellungsgespräch &amp; Pflegealltag</text>
      <text x="115" y="212" font-family="sans-serif" font-size="16" fill="#334155">1. &quot;Guten Tag! Ich freue mich auf das Gespräch.&quot; (Klarheit)</text>
      <text x="115" y="245" font-family="sans-serif" font-size="16" fill="#334155">2. Patientendokumentation &amp; Übergabe (Präzision)</text>
      <text x="115" y="278" font-family="sans-serif" font-size="16" fill="#334155">3. Dativ vs. Akkusativ in der Klinik</text>
      
      <!-- Badge on Whiteboard -->
      <rect x="115" y="315" width="220" height="36" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
      <text x="130" y="338" font-family="sans-serif" font-size="13" font-weight="bold" fill="#92400E">STRICTLY CAPPED AT 10 DESKS</text>

      <rect x="355" y="315" width="240" height="36" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
      <text x="370" y="338" font-family="sans-serif" font-size="13" font-weight="bold" fill="#065F46">GOETHE &amp; TELC ACCREDITED</text>

      <!-- Seminar Teak Wood Table -->
      <ellipse cx="600" cy="650" rx="550" ry="190" fill="url(#deskGrad)" stroke="#854D0E" stroke-opacity="0.4" stroke-width="3"/>

      <!-- Students and Faculty Avatars seated around table -->
      <!-- Center: Ramesh Adhikari (Educator) -->
      <g transform="translate(530, 370)">
        <circle cx="70" cy="50" r="42" fill="#E2E8F0" stroke="#F59E0B" stroke-width="3"/>
        <!-- Academic Mentor Silhouette -->
        <circle cx="70" cy="42" r="24" fill="#D97706"/>
        <path d="M 38 90 Q 70 65 102 90 Z" fill="#1E382B"/>
        <rect x="15" y="85" width="110" height="26" rx="6" fill="#F8FAFC" stroke="#CBD5E1"/>
        <text x="70" y="102" font-family="sans-serif" font-size="11" font-weight="bold" fill="#1E293B" text-anchor="middle">Ramesh Sir (Dean)</text>
      </g>

      <!-- Left Student 1 (Nursing Aspirant) -->
      <g transform="translate(240, 440)">
        <circle cx="60" cy="50" r="38" fill="#E2E8F0" stroke="#10B981" stroke-width="2.5"/>
        <circle cx="60" cy="42" r="20" fill="#047857"/>
        <path d="M 30 85 Q 60 62 90 85 Z" fill="#065F46"/>
        <rect x="10" y="80" width="100" height="24" rx="6" fill="#FFFFFF"/>
        <text x="60" y="96" font-family="sans-serif" font-size="10" font-weight="bold" fill="#065F46" text-anchor="middle">Priyanka · B2</text>
      </g>

      <!-- Left Student 2 -->
      <g transform="translate(100, 520)">
        <circle cx="60" cy="50" r="38" fill="#E2E8F0" stroke="#3B82F6" stroke-width="2.5"/>
        <circle cx="60" cy="42" r="20" fill="#2563EB"/>
        <path d="M 30 85 Q 60 62 90 85 Z" fill="#1E40AF"/>
        <rect x="5" y="80" width="110" height="24" rx="6" fill="#FFFFFF"/>
        <text x="60" y="96" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1E40AF" text-anchor="middle">Pranab · Ausbildung</text>
      </g>

      <!-- Right Student 3 (Andrea Native Specialist) -->
      <g transform="translate(780, 420)">
        <circle cx="60" cy="50" r="38" fill="#E2E8F0" stroke="#F59E0B" stroke-width="2.5"/>
        <circle cx="60" cy="42" r="20" fill="#B45309"/>
        <path d="M 30 85 Q 60 62 90 85 Z" fill="#78350F"/>
        <rect x="10" y="80" width="100" height="24" rx="6" fill="#FFFFFF"/>
        <text x="60" y="96" font-family="sans-serif" font-size="10" font-weight="bold" fill="#92400E" text-anchor="middle">Andrea · Austria</text>
      </g>

      <!-- Right Student 4 (Sikkim Student) -->
      <g transform="translate(930, 510)">
        <circle cx="60" cy="50" r="38" fill="#E2E8F0" stroke="#8B5CF6" stroke-width="2.5"/>
        <circle cx="60" cy="42" r="20" fill="#7C3AED"/>
        <path d="M 30 85 Q 60 62 90 85 Z" fill="#5B21B6"/>
        <rect x="10" y="80" width="100" height="24" rx="6" fill="#FFFFFF"/>
        <text x="60" y="96" font-family="sans-serif" font-size="10" font-weight="bold" fill="#5B21B6" text-anchor="middle">Diki · Salzburg</text>
      </g>

      <!-- Teak Table Details: Books, Teacups, Notes -->
      <g transform="translate(480, 570)">
        <!-- Darjeeling Tea Pot & Mugs -->
        <ellipse cx="120" cy="40" rx="35" ry="18" fill="#78350F"/>
        <circle cx="120" cy="30" r="16" fill="#D97706"/>
        <rect x="170" y="32" width="22" height="18" rx="4" fill="#FEF3C7" stroke="#B45309"/>
        <rect x="60" y="32" width="22" height="18" rx="4" fill="#FEF3C7" stroke="#B45309"/>

        <!-- German Dictionaries & Notebooks -->
        <rect x="230" y="25" width="80" height="50" rx="4" fill="#1E382B" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="270" y="55" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#FEF3C7" text-anchor="middle">DUDEN</text>

        <rect x="-80" y="25" width="85" height="50" rx="4" fill="#991B1B" stroke="#FEF3C7" stroke-width="1.5"/>
        <text x="-37" y="55" font-family="Georgia, serif" font-size="10" font-weight="bold" fill="#FFFFFF" text-anchor="middle">GOETHE B2</text>
      </g>

      <!-- Authentic Lower Plaque Banner -->
      <rect x="180" y="710" width="840" height="60" rx="14" fill="#0F172A" fill-opacity="0.9" stroke="#F59E0B" stroke-width="2"/>
      <text x="600" y="738" font-family="Georgia, serif" font-size="18" font-weight="bold" fill="#FEF3C7" text-anchor="middle">
        Himalayan Synergy Academia · Siliguri Academic Centre
      </text>
      <text x="600" y="758" font-family="sans-serif" font-size="12" fill="#CBD5E1" text-anchor="middle">
        Intimate Seminar Practice · No Massive 40-Student Lectures · Genuine Mentorship for Families
      </text>
    </svg>
  `;
  await renderSvgToJpg('hero-classroom.jpg', heroClassroomSvg, 1200, 800);

  // 2. MENTOR RAMESH ADHIKARI (Dean, 37+ Yrs Teaching German)
  const rameshSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
      <defs>
        <linearGradient id="rameshBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1B382B"/>
          <stop offset="60%" stop-color="#13261D"/>
          <stop offset="100%" stop-color="#0A1610"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#rameshBg)"/>
      <circle cx="300" cy="300" r="270" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="6,4"/>

      <!-- Warm Academic Library Background -->
      <g opacity="0.3">
        <rect x="80" y="70" width="440" height="150" fill="#2E4A3B"/>
        <line x1="80" y1="120" x2="520" y2="120" stroke="#F59E0B" stroke-width="2"/>
        <line x1="80" y1="170" x2="520" y2="170" stroke="#F59E0B" stroke-width="2"/>
      </g>

      <!-- Portrait Silhouette with Warm Professional Detailing -->
      <g transform="translate(150, 110)">
        <!-- Head / Hair -->
        <ellipse cx="150" cy="150" rx="90" ry="110" fill="#E6D3BE"/>
        <path d="M 60 120 Q 150 40 240 120 Q 230 70 150 65 Q 70 70 60 120 Z" fill="#E2E8F0"/>
        <!-- Glasses -->
        <rect x="95" y="130" width="45" height="30" rx="6" fill="none" stroke="#78350F" stroke-width="4"/>
        <rect x="160" y="130" width="45" height="30" rx="6" fill="none" stroke="#78350F" stroke-width="4"/>
        <line x1="140" y1="142" x2="160" y2="142" stroke="#78350F" stroke-width="4"/>
        <!-- Friendly Smile & Eyes -->
        <circle cx="117" cy="145" r="4" fill="#292524"/>
        <circle cx="182" cy="145" r="4" fill="#292524"/>
        <path d="M 125 185 Q 150 205 175 185" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
        <!-- Tweed Jacket & Collared Shirt -->
        <path d="M 60 250 L 240 250 L 270 360 L 30 360 Z" fill="#4B382A"/>
        <polygon points="120,250 180,250 150,300" fill="#FEF3C7"/>
        <polygon points="140,270 160,270 150,330" fill="#991B1B"/>
      </g>

      <!-- Name Card / Plaque -->
      <rect x="50" y="470" width="500" height="95" rx="12" fill="#0F172A" stroke="#F59E0B" stroke-width="2"/>
      <text x="300" y="508" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FEF3C7" text-anchor="middle">Ramesh Adhikari</text>
      <text x="300" y="532" font-family="sans-serif" font-size="13" font-weight="bold" fill="#D97706" text-anchor="middle">Lead German Faculty &amp; Academic Dean</text>
      <text x="300" y="552" font-family="sans-serif" font-size="11" fill="#94A3B8" text-anchor="middle">37+ Years Teaching German · Mentored Over 2,400 Students</text>
    </svg>
  `;
  await renderSvgToJpg('team-ramesh.jpg', rameshSvg, 600, 600);

  // 3. MENTOR ANDREA NEUSSL (Native Austrian Speaker)
  const andreaSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
      <defs>
        <linearGradient id="andreaBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3D291D"/>
          <stop offset="50%" stop-color="#281A12"/>
          <stop offset="100%" stop-color="#140D09"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#andreaBg)"/>
      <circle cx="300" cy="300" r="270" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="6,4"/>

      <!-- Austrian Alpine Motif / Studio Glow -->
      <circle cx="300" cy="220" r="150" fill="#FEF3C7" fill-opacity="0.12"/>

      <!-- Portrait Silhouette -->
      <g transform="translate(150, 110)">
        <!-- Hair -->
        <ellipse cx="150" cy="140" rx="95" ry="115" fill="#B45309"/>
        <!-- Face -->
        <ellipse cx="150" cy="155" rx="75" ry="95" fill="#FCE7D0"/>
        <path d="M 60 120 Q 150 70 240 120 Q 210 50 150 50 Q 90 50 60 120 Z" fill="#92400E"/>
        <!-- Friendly Expression -->
        <circle cx="125" cy="145" r="4.5" fill="#1E293B"/>
        <circle cx="175" cy="145" r="4.5" fill="#1E293B"/>
        <path d="M 120 185 Q 150 215 180 185" fill="none" stroke="#991B1B" stroke-width="3.5" stroke-linecap="round"/>
        <!-- Professional Healthcare / Linen Blouse -->
        <path d="M 70 250 L 230 250 L 260 360 L 40 360 Z" fill="#047857"/>
        <polygon points="120,250 180,250 150,290" fill="#F8FAFC"/>
      </g>

      <!-- Austrian Flag Seal -->
      <g transform="translate(480, 50)">
        <circle cx="30" cy="30" r="24" fill="#FFFFFF" stroke="#D97706" stroke-width="2"/>
        <rect x="12" y="16" width="36" height="8" fill="#EF4444"/>
        <rect x="12" y="24" width="36" height="8" fill="#FFFFFF"/>
        <rect x="12" y="32" width="36" height="8" fill="#EF4444"/>
      </g>

      <!-- Name Card / Plaque -->
      <rect x="50" y="470" width="500" height="95" rx="12" fill="#0F172A" stroke="#10B981" stroke-width="2"/>
      <text x="300" y="508" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FEF3C7" text-anchor="middle">Andrea Neussl</text>
      <text x="300" y="532" font-family="sans-serif" font-size="13" font-weight="bold" fill="#34D399" text-anchor="middle">Native Austrian Educator · Healthcare Specialist</text>
      <text x="300" y="552" font-family="sans-serif" font-size="11" fill="#94A3B8" text-anchor="middle">Direct Cultural Readiness &amp; Clinical Pflegedeutsch Training</text>
    </svg>
  `;
  await renderSvgToJpg('team-andrea.jpg', andreaSvg, 600, 600);

  // 4. MENTOR DUSHYANT THAPA (Soft Skills & Workplace Adaptation)
  const dushyantSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
      <defs>
        <linearGradient id="dushyantBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#14243B"/>
          <stop offset="60%" stop-color="#0E1726"/>
          <stop offset="100%" stop-color="#070C14"/>
        </linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#dushyantBg)"/>
      <circle cx="300" cy="300" r="270" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="6,4"/>

      <!-- Portrait Silhouette -->
      <g transform="translate(150, 110)">
        <ellipse cx="150" cy="150" rx="85" ry="105" fill="#D9C3B0"/>
        <path d="M 65 110 Q 150 40 235 110 Q 230 65 150 60 Q 70 65 65 110 Z" fill="#1E293B"/>
        <circle cx="120" cy="145" r="4.5" fill="#0F172A"/>
        <circle cx="180" cy="145" r="4.5" fill="#0F172A"/>
        <path d="M 125 185 Q 150 205 175 185" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
        <path d="M 65 245 L 235 245 L 265 360 L 35 360 Z" fill="#1E3A8A"/>
        <polygon points="120,245 180,245 150,300" fill="#FFFFFF"/>
        <polygon points="142,265 158,265 150,330" fill="#D97706"/>
      </g>

      <!-- Name Card / Plaque -->
      <rect x="50" y="470" width="500" height="95" rx="12" fill="#0F172A" stroke="#38BDF8" stroke-width="2"/>
      <text x="300" y="508" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FEF3C7" text-anchor="middle">Dushyant Thapa</text>
      <text x="300" y="532" font-family="sans-serif" font-size="13" font-weight="bold" fill="#38BDF8" text-anchor="middle">Institutional Relations &amp; Soft Skills Mentor</text>
      <text x="300" y="552" font-family="sans-serif" font-size="11" fill="#94A3B8" text-anchor="middle">Workplace Etiquette · Interview Polish · Parent Liaison</text>
    </svg>
  `;
  await renderSvgToJpg('team-dushyant.jpg', dushyantSvg, 600, 600);

  // 5. PARENT & FAMILY COUNSELING SESSION (High trust, family consultation at Siliguri)
  const parentCounselingSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 650" width="1000" height="650">
      <defs>
        <linearGradient id="counselBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#261B14"/>
          <stop offset="60%" stop-color="#192820"/>
          <stop offset="100%" stop-color="#0E1712"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="650" fill="url(#counselBg)"/>

      <!-- Warm Lamp Glow -->
      <circle cx="500" cy="180" r="280" fill="#FEF3C7" fill-opacity="0.14"/>

      <!-- Office Frame with Academic Affiliations on Wall -->
      <rect x="80" y="50" width="220" height="130" rx="8" fill="#F8FAFC" fill-opacity="0.9" stroke="#D97706" stroke-width="3"/>
      <text x="190" y="85" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1E382B" text-anchor="middle">INDO-GERMAN CHAMBER</text>
      <text x="190" y="105" font-family="sans-serif" font-size="11" fill="#475569" text-anchor="middle">Member ID 143835</text>
      <text x="190" y="135" font-family="sans-serif" font-size="10" font-weight="bold" fill="#047857" text-anchor="middle">VERIFIED ACADEMIC INSTITUTION</text>

      <rect x="700" y="50" width="220" height="130" rx="8" fill="#F8FAFC" fill-opacity="0.9" stroke="#10B981" stroke-width="3"/>
      <text x="810" y="85" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1E382B" text-anchor="middle">ZERO PLACEMENT COMMISSIONS</text>
      <text x="810" y="108" font-family="sans-serif" font-size="11" fill="#475569" text-anchor="middle">Ethical Education Policy</text>
      <text x="810" y="135" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1E40AF" text-anchor="middle">100% PARENT TRANSPARENCY</text>

      <!-- Consultation Table -->
      <ellipse cx="500" cy="520" rx="440" ry="140" fill="#3D291D" stroke="#92400E" stroke-width="3"/>

      <!-- Family on Left (Father, Mother, Student) -->
      <g transform="translate(180, 260)">
        <!-- Father -->
        <circle cx="50" cy="50" r="34" fill="#D9C3B0"/>
        <path d="M 20 85 Q 50 65 80 85 Z" fill="#334155"/>
        <text x="50" y="110" font-family="sans-serif" font-size="11" font-weight="bold" fill="#CBD5E1" text-anchor="middle">Parent (Father)</text>
      </g>

      <g transform="translate(290, 280)">
        <!-- Mother -->
        <circle cx="50" cy="50" r="32" fill="#E2C9B5"/>
        <path d="M 22 85 Q 50 65 78 85 Z" fill="#991B1B"/>
        <text x="50" y="110" font-family="sans-serif" font-size="11" font-weight="bold" fill="#CBD5E1" text-anchor="middle">Parent (Mother)</text>
      </g>

      <g transform="translate(400, 310)">
        <!-- Student Daughter/Son -->
        <circle cx="50" cy="50" r="30" fill="#EAD5C3"/>
        <path d="M 25 82 Q 50 64 75 82 Z" fill="#047857"/>
        <text x="50" y="105" font-family="sans-serif" font-size="11" font-weight="bold" fill="#34D399" text-anchor="middle">Student (12th / Nurse)</text>
      </g>

      <!-- Counselor on Right (Warmly Explaining Document) -->
      <g transform="translate(680, 280)">
        <circle cx="60" cy="50" r="36" fill="#D9C3B0" stroke="#F59E0B" stroke-width="3"/>
        <path d="M 26 88 Q 60 65 94 88 Z" fill="#1E382B"/>
        <text x="60" y="112" font-family="sans-serif" font-size="12" font-weight="bold" fill="#FEF3C7" text-anchor="middle">Academic Counselor</text>
      </g>

      <!-- Documents on Table -->
      <rect x="420" y="470" width="160" height="90" rx="4" fill="#FFFFFF" stroke="#94A3B8"/>
      <line x1="435" y1="490" x2="565" y2="490" stroke="#1E293B" stroke-width="2"/>
      <line x1="435" y1="505" x2="540" y2="505" stroke="#64748B" stroke-width="1.5"/>
      <line x1="435" y1="520" x2="550" y2="520" stroke="#64748B" stroke-width="1.5"/>
      <text x="500" y="545" font-family="sans-serif" font-size="9" font-weight="bold" fill="#D97706" text-anchor="middle">STIPEND &amp; VISA ROADMAP</text>

      <!-- Bottom Banner -->
      <rect x="100" y="575" width="800" height="55" rx="10" fill="#0F172A" stroke="#D97706" stroke-width="1.5"/>
      <text x="500" y="600" font-family="Georgia, serif" font-size="17" font-weight="bold" fill="#FEF3C7" text-anchor="middle">
        Family-First Academic Guidance at Golden Enclave, Dagapur, Siliguri
      </text>
      <text x="500" y="618" font-family="sans-serif" font-size="12" fill="#CBD5E1" text-anchor="middle">
        Parents are encouraged to attend every meeting · Direct answers to every safety &amp; financial question
      </text>
    </svg>
  `;
  await renderSvgToJpg('parent-counseling.jpg', parentCounselingSvg, 1000, 650);

  // 6. STUDENT STORIES (student-01, student-02, student-03, student-04, student-05, student-06)
  const students = [
    {
      slot: 'student-01.jpg',
      name: 'Priyanka Sharma',
      origin: 'Siliguri, West Bengal',
      dest: 'Hamburg, Germany',
      badge: 'BSc Nursing · Registered Nurse (Urkunde)',
      stipend: '€3,150 / mo',
      color: '#047857',
    },
    {
      slot: 'student-02.jpg',
      name: 'Pranab Das',
      origin: 'Siliguri, West Bengal',
      dest: 'Stuttgart, Germany',
      badge: 'Mechatronics Dual Ausbildung',
      stipend: '€1,180 / mo stipend',
      color: '#2563EB',
    },
    {
      slot: 'student-03.jpg',
      name: 'Rekha Karki',
      origin: 'Pokhara & Kathmandu',
      dest: 'Munich, Germany',
      badge: 'GNM Healthcare Adaptation Track',
      stipend: '€2,950 / mo',
      color: '#059669',
    },
    {
      slot: 'student-04.jpg',
      name: 'Aniket Roy',
      origin: 'Jalpaiguri, West Bengal',
      dest: 'TU Darmstadt, Germany',
      badge: 'Studienkolleg T-Kurs · Zero Tuition',
      stipend: 'Public University Track',
      color: '#7C3AED',
    },
    {
      slot: 'student-05.jpg',
      name: 'Bishal Thapa',
      origin: 'Kathmandu, Nepal',
      dest: 'Nagoya, Japan',
      badge: 'Japan SSW (Nursing Care / Kaigo)',
      stipend: '¥225,000 / mo',
      color: '#DC2626',
    },
    {
      slot: 'student-06.jpg',
      name: 'Diki Bhutia',
      origin: 'Gangtok, Sikkim',
      dest: 'Salzburg, Austria',
      badge: 'Hospitality Dual Track · Salzburg Resort',
      stipend: '€1,250 / mo + accommodation',
      color: '#B45309',
    },
  ];

  for (const st of students) {
    const studentSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
        <defs>
          <linearGradient id="stBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1E293B"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#stBg)"/>
        <circle cx="300" cy="240" r="170" fill="${st.color}" fill-opacity="0.15"/>

        <!-- Student Portrait Iconography -->
        <g transform="translate(180, 80)">
          <circle cx="120" cy="120" r="75" fill="#E2C9B5" stroke="${st.color}" stroke-width="4"/>
          <circle cx="100" cy="115" r="4.5" fill="#0F172A"/>
          <circle cx="140" cy="115" r="4.5" fill="#0F172A"/>
          <path d="M 105 145 Q 120 162 135 145" fill="none" stroke="#78350F" stroke-width="3" stroke-linecap="round"/>
          <path d="M 50 195 L 190 195 L 220 280 L 20 280 Z" fill="${st.color}"/>
        </g>

        <!-- Flag / Destination Pill -->
        <rect x="60" y="380" width="480" height="42" rx="8" fill="#FFFFFF" fill-opacity="0.95"/>
        <text x="300" y="407" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0F172A" text-anchor="middle">
          📍 ${st.dest} · Now Active
        </text>

        <!-- Information Card -->
        <rect x="40" y="440" width="520" height="135" rx="14" fill="#0F172A" stroke="${st.color}" stroke-width="2"/>
        <text x="300" y="475" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FEF3C7" text-anchor="middle">${escapeXml(st.name)}</text>
        <text x="300" y="500" font-family="sans-serif" font-size="12" fill="#94A3B8" text-anchor="middle">From ${escapeXml(st.origin)}</text>
        <text x="300" y="525" font-family="sans-serif" font-size="13" font-weight="bold" fill="#38BDF8" text-anchor="middle">${escapeXml(st.badge)}</text>
        <text x="300" y="552" font-family="'Courier New', monospace" font-size="13" font-weight="bold" fill="#F59E0B" text-anchor="middle">${escapeXml(st.stipend)}</text>
      </svg>
    `;
    await renderSvgToJpg(st.slot, studentSvg, 600, 600);
  }

  // 7. DESTINATIONS (Germany, Austria, Japan, Israel)
  const destinations = [
    {
      slot: 'destination-germany.jpg',
      title: 'Germany Dual Pathways',
      sub: 'Ausbildung Stipends €950–€1,450/mo & Tuition-Free Public Universities',
      flag: '🇩🇪 GERMANY · SECTION 16a AUFENTHG',
      color: '#1E382B',
    },
    {
      slot: 'destination-austria.jpg',
      title: 'Austria Alpine Healthcare',
      sub: 'Top Quality of Life, Subsidized Housing & Native Faculty Mentorship',
      flag: '🇦🇹 AUSTRIA · HOSPITAL NETWORKS',
      color: '#991B1B',
    },
    {
      slot: 'destination-japan.jpg',
      title: 'Japan SSW Program (特定技能)',
      sub: '5-Year Renewable Career Visas in Healthcare & Hospitality',
      flag: '🇯🇵 JAPAN · JLPT N4 / PROMETRIC',
      color: '#B91C1C',
    },
    {
      slot: 'destination-hebrew.jpg',
      title: 'Israel Bilateral Caregiving',
      sub: 'Government-to-Government (G-to-G) Framework with NSDC & PIBA',
      flag: '🇮🇱 ISRAEL · BILATERAL FRAMEWORK',
      color: '#1D4ED8',
    },
  ];

  for (const d of destinations) {
    const destSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
        <defs>
          <linearGradient id="destBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${d.color}"/>
            <stop offset="100%" stop-color="#0A101D"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#destBg)"/>
        <circle cx="400" cy="250" r="220" fill="#FFFFFF" fill-opacity="0.08"/>

        <!-- Architectural / Landmark Silhouette -->
        <g opacity="0.35" transform="translate(100, 180)">
          <rect x="50" y="40" width="80" height="150" fill="#FFFFFF"/>
          <polygon points="50,40 90,0 130,40" fill="#FFFFFF"/>
          <rect x="180" y="60" width="100" height="130" fill="#FFFFFF"/>
          <rect x="330" y="30" width="90" height="160" fill="#FFFFFF"/>
          <polygon points="330,30 375,-10 420,30" fill="#FFFFFF"/>
          <rect x="470" y="70" width="80" height="120" fill="#FFFFFF"/>
        </g>

        <!-- Flag Badge -->
        <rect x="100" y="80" width="600" height="42" rx="8" fill="#0F172A" fill-opacity="0.85" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="400" y="107" font-family="'Courier New', monospace" font-size="13" font-weight="bold" fill="#FEF3C7" text-anchor="middle" letter-spacing="1">
          ${escapeXml(d.flag)}
        </text>

        <!-- Title & Subtitle -->
        <rect x="60" y="320" width="680" height="140" rx="14" fill="#0F172A" fill-opacity="0.95" stroke="#CBD5E1" stroke-width="1.5"/>
        <text x="400" y="365" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#FEF3C7" text-anchor="middle">${escapeXml(d.title)}</text>
        <text x="400" y="405" font-family="sans-serif" font-size="14" fill="#E2E8F0" text-anchor="middle">${escapeXml(d.sub)}</text>
        <text x="400" y="435" font-family="sans-serif" font-size="11" font-weight="bold" fill="#38BDF8" text-anchor="middle">
          Official Language &amp; Licensure Training at Himalayan Synergy Academia
        </text>
      </svg>
    `;
    await renderSvgToJpg(d.slot, destSvg, 800, 500);
  }

  // 8. ADDITIONAL TEAM MEMBERS
  const extraTeam = [
    { slot: 'team-rabindra.jpg', name: 'Rabindra Basukala', role: 'Program Director & European Pathway Advisor', sub: '15+ Years International Academic Exchange', color: '#1E382B' },
    { slot: 'team-uddhav.jpg', name: 'Uddhav Sharma', role: 'German Instructor & Student Mentor', sub: 'Germany Returnee · Living Experience in EU', color: '#047857' },
    { slot: 'team-anirban.jpg', name: 'Anirban Sengupta', role: 'German Language Faculty (C1 CEFR)', sub: '10+ Years Corporate German Pedagogy', color: '#1E40AF' },
  ];

  for (const m of extraTeam) {
    const mSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
        <rect width="600" height="600" fill="#0F172A"/>
        <circle cx="300" cy="300" r="270" fill="none" stroke="${m.color}" stroke-width="2"/>
        <circle cx="300" cy="220" r="130" fill="${m.color}" fill-opacity="0.18"/>
        <g transform="translate(180, 100)">
          <circle cx="120" cy="110" r="70" fill="#D9C3B0"/>
          <path d="M 50 180 Q 120 120 190 180 Z" fill="${m.color}"/>
        </g>
        <rect x="50" y="460" width="500" height="100" rx="14" fill="#1E293B" stroke="${m.color}" stroke-width="2"/>
        <text x="300" y="500" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FEF3C7" text-anchor="middle">${escapeXml(m.name)}</text>
        <text x="300" y="525" font-family="sans-serif" font-size="13" font-weight="bold" fill="#38BDF8" text-anchor="middle">${escapeXml(m.role)}</text>
        <text x="300" y="546" font-family="sans-serif" font-size="11" fill="#94A3B8" text-anchor="middle">${escapeXml(m.sub)}</text>
      </svg>
    `;
    await renderSvgToJpg(m.slot, mSvg, 600, 600);
  }

  // 9. ADDITIONAL STUDENTS & ALUMNI TILES
  const extraStudents = [
    { slot: 'student-07.jpg', name: 'Subash Tamang', dest: 'Leipzig, Germany · BPT Physiotherapy', color: '#047857' },
    { slot: 'student-08.jpg', name: 'Pooja Chhetri', dest: 'Berlin, Germany · IT Ausbildung', color: '#2563EB' },
    { slot: 'student-09.jpg', name: 'Anupama Tamang', dest: 'Munich, Germany · Nursing Trainee', color: '#059669' },
    { slot: 'anupama.jpg', name: 'Anupama Tamang', dest: 'Munich, Germany · Nursing Ausbildung', color: '#059669' },
    { slot: 'student-10.jpg', name: 'Sangita Subba', dest: 'Tokyo, Japan · Food Service SSW', color: '#DC2626' },
    { slot: 'student-11.jpg', name: 'Tenzing Norbu', dest: 'Vienna, Austria · Culinary Track', color: '#B45309' },
    { slot: 'hero-tile-1.jpg', name: 'Aashika (Munich)', dest: 'Munich, Germany · Nursing €1,300/mo', color: '#059669' },
    { slot: 'hero-tile-2.jpg', name: 'Tenzing (Vienna)', dest: 'Vienna, Austria · Hospitality', color: '#B45309' },
    { slot: 'hero-tile-3.jpg', name: 'Pranab (Stuttgart)', dest: 'Stuttgart, Germany · Mechatronics', color: '#2563EB' },
  ];

  for (const s of extraStudents) {
    const sSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
        <rect width="600" height="600" fill="#0F172A"/>
        <circle cx="300" cy="220" r="140" fill="${s.color}" fill-opacity="0.2"/>
        <g transform="translate(180, 90)">
          <circle cx="120" cy="110" r="70" fill="#E2C9B5" stroke="${s.color}" stroke-width="3"/>
          <path d="M 50 180 Q 120 120 190 180 Z" fill="${s.color}"/>
        </g>
        <rect x="40" y="440" width="520" height="120" rx="14" fill="#1E293B" stroke="${s.color}" stroke-width="2"/>
        <text x="300" y="480" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#FEF3C7" text-anchor="middle">${escapeXml(s.name)}</text>
        <text x="300" y="515" font-family="sans-serif" font-size="13" font-weight="bold" fill="#38BDF8" text-anchor="middle">${escapeXml(s.dest)}</text>
        <text x="300" y="540" font-family="sans-serif" font-size="11" fill="#94A3B8" text-anchor="middle">HSA Siliguri Alumni · Verified Pathway</text>
      </svg>
    `;
    await renderSvgToJpg(s.slot, sSvg, 600, 600);
  }

  // 10. JOURNEY & HEALTHCARE HERO
  const journeySlots = [
    { slot: 'healthcare-hero.jpg', title: 'Healthcare Nursing & Doctors in Germany', tag: 'Anerkennung & Defizitbescheid Guidance' },
    { slot: 'event-seminar-1.jpg', title: 'Live Interactive Language Seminar at Siliguri', tag: 'Max 10 Students per Room' },
    { slot: 'journey-01.jpg', title: 'Stage 1: Diagnostic Assessment', tag: 'Free Academic Evaluation' },
    { slot: 'journey-02.jpg', title: 'Stage 2: Language Immersion (A1–B2)', tag: 'Phonetics & Native Speaking' },
    { slot: 'journey-03.jpg', title: 'Stage 3: CEFR Official Certification', tag: 'Goethe & telc Exam Prep' },
    { slot: 'journey-04.jpg', title: 'Stage 4: Resume & Mock Interviews', tag: 'Direct Employer Connection' },
    { slot: 'journey-05.jpg', title: 'Stage 5: Visa Filing & Pre-Departure', tag: 'Section 16a & Healthcare Visa' },
    { slot: 'journey-06.jpg', title: 'Arrival & Pastoral Support Overseas', tag: 'Welcomed in Europe & Japan' },
    { slot: 'journey-07.jpg', title: 'Long-Term Career Flourishing', tag: 'Permanent Residency & Licensure' },
  ];

  for (const j of journeySlots) {
    const jSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
        <defs>
          <linearGradient id="jGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1E382B"/>
            <stop offset="100%" stop-color="#0F172A"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#jGrad)"/>
        <circle cx="400" cy="220" r="160" fill="#F59E0B" fill-opacity="0.1"/>
        <rect x="60" y="100" width="680" height="300" rx="16" fill="#0F172A" fill-opacity="0.9" stroke="#D97706" stroke-width="2"/>
        <text x="400" y="210" font-family="'Courier New', monospace" font-size="14" font-weight="bold" fill="#38BDF8" text-anchor="middle" letter-spacing="1">HIMALAYAN SYNERGY ACADEMIA</text>
        <text x="400" y="255" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#FEF3C7" text-anchor="middle">${escapeXml(j.title)}</text>
        <text x="400" y="295" font-family="sans-serif" font-size="14" fill="#CBD5E1" text-anchor="middle">${escapeXml(j.tag)}</text>
        <rect x="250" y="325" width="300" height="36" rx="8" fill="#1E382B" stroke="#10B981" stroke-width="1.5"/>
        <text x="400" y="348" font-family="sans-serif" font-size="12" font-weight="bold" fill="#34D399" text-anchor="middle">Siliguri · Dagapur Academic Centre</text>
      </svg>
    `;
    await renderSvgToJpg(j.slot, jSvg, 800, 500);
  }

  console.log('All rich media images generated successfully!');
}

main().catch(console.error);
