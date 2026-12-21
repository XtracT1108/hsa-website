import React, { useState } from 'react';
import { Link } from '../router';
import {
  GraduationCap,
  HeartPulse,
  Briefcase,
  Globe2,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Award,
  Building2,
  Sparkles,
  MapPin,
  TrendingUp,
  FileCheck,
  Plane,
  Coins,
  Layers,
  BookOpen,
  Info,
} from 'lucide-react';

interface EuropeanGatewayProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const EuropeanGatewaySection: React.FC<EuropeanGatewayProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  const [activePillar, setActivePillar] = useState<'ausbildung' | 'university' | 'healthcare' | 'living'>('ausbildung');
  const [selectedState, setSelectedState] = useState<string>('hessen');

  // German Federal States & Destination Hubs Data
  const destinations = [
    {
      id: 'hessen',
      state: 'Hessen',
      country: 'Germany 🇩🇪',
      capital: 'Wiesbaden · Frankfurt am Main · Gießen',
      flag: '🇩🇪',
      focus: 'Engineering, Banking & Logistics',
      highlight: 'THM (Technische Hochschule Mittelhessen) Partner Campus',
      avgStipend: '€1,050 – €1,400 / mo',
      description:
        'Home to Frankfurt am Main—the financial heart of the European Union—and Gießen, where HSA scholars pursue the Bilingual Engineering Track at THM. Excellent rail transit and high industrial density.',
      topSectors: ['Automotive & Aviation (Lufthansa Technik)', 'Bilingual Engineering at THM', 'Logistics Hub Frankfurt Airport', 'Healthcare & Clinical Trusts'],
    },
    {
      id: 'bayern',
      state: 'Bayern (Bavaria)',
      country: 'Germany 🇩🇪',
      capital: 'München · Nürnberg · Augsburg · Regensburg',
      flag: '🇩🇪',
      focus: 'High-Tech, Healthcare & Precision Engineering',
      highlight: 'Europe’s Strongest Economy & Top University Hospitals',
      avgStipend: '€1,100 – €1,450 / mo',
      description:
        'Germany’s economic powerhouse. Home to world-renowned university clinics (LMU & TU Munich), BMW, Siemens, and high-paying hospital trusts. Strong alpine culture, pristine safety, and unmatched career growth.',
      topSectors: ['Pflegefachmann / Healthcare Licensure', 'Automotive & Precision Mechatronics', 'TU Munich & LMU Academic Pathways', 'Gastronomy & Tourism in Alpine regions'],
    },
    {
      id: 'bw',
      state: 'Baden-Württemberg',
      country: 'Germany 🇩🇪',
      capital: 'Stuttgart · Heidelberg · Karlsruhe · Freiburg',
      flag: '🇩🇪',
      focus: 'Innovation Capital & Automotive Heart',
      highlight: 'Birthplace of Mercedes-Benz, Porsche, Bosch & SAP',
      avgStipend: '€1,080 – €1,420 / mo',
      description:
        'The innovation capital of Europe with the highest concentration of R&D investments in the EU. World-leading dual education partnerships where trainees learn inside advanced manufacturing plants.',
      topSectors: ['Dual Mechanical & Electrical Ausbildung', 'University of Heidelberg Clinical Systems', 'Green Energy & Environmental Tech', 'IT & Enterprise Systems (SAP ecosystem)'],
    },
    {
      id: 'nrw',
      state: 'Nordrhein-Westfalen (NRW)',
      country: 'Germany 🇩🇪',
      capital: 'Düsseldorf · Köln · Dortmund · Münster',
      flag: '🇩🇪',
      focus: 'Healthcare Networks & Industrial Mittelstand',
      highlight: '18 Million Residents with Massive Healthcare Demand',
      avgStipend: '€1,020 – €1,380 / mo',
      description:
        'Germany’s most populous state with Europe’s densest hospital and clinic infrastructure. Unmatched demand for international nursing professionals and healthcare practitioners with high collective wage tariffs.',
      topSectors: ['Klinikum & Hospital Nurse Licensure', 'Chemical & Industrial Engineering', 'RWTH Aachen Technology Hub', 'Public Transit & University Cities'],
    },
    {
      id: 'berlin',
      state: 'Berlin & Brandenburg',
      country: 'Germany 🇩🇪',
      capital: 'Berlin (Federal Capital) · Potsdam',
      flag: '🇩🇪',
      focus: 'Capital Tech, Startups & Early Childhood Education',
      highlight: 'Adlerschule Early Childhood Educator Partnership',
      avgStipend: '€1,000 – €1,350 / mo',
      description:
        'Germany’s vibrant capital region. Renowned for international culture, groundbreaking startups, and dedicated pathways for early childhood educators (Erzieher) through Adlerschule apprenticeships.',
      topSectors: ['Adlerschule Early Childhood Education', 'Tech Startups & Digital Careers', 'Charité Universitätsmedizin Berlin', 'International Creative Arts & Media'],
    },
    {
      id: 'austria',
      state: 'Republik Österreich (Austria)',
      country: 'Austria 🇦🇹',
      capital: 'Wien (Vienna) · Graz · Salzburg · Innsbruck',
      flag: '🇦🇹',
      focus: 'Hospitality, Healthcare & Alpine Engineering',
      highlight: 'Vienna: Ranked #1 Most Livable City in the World',
      avgStipend: '€1,100 – €1,500 / mo (14 monthly salaries)',
      description:
        'Part of the German-speaking DACH economic zone. Austrian labor law uniquely grants 14 monthly salaries per year (Urlaubsgeld & Weihnachtsgeld). The Red-White-Red Card (Rot-Weiß-Rot-Karte) provides seamless permanent residency.',
      topSectors: ['Austrian Red-White-Red Card Healthcare', 'Luxury Alpine Hospitality & Culinary', 'Vienna State Hospital Trusts (KAV)', 'Central European Transit & Quality of Life'],
    },
  ];

  const currentDest = destinations.find((d) => d.id === selectedState) || destinations[0];

  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-b from-white via-slate-50 to-[#f0f6fc] border-y border-slate-200 overflow-hidden">
      {/* European & German Tricolor Ribbon */}
      <div className="absolute top-0 inset-x-0 h-1.5 flex">
        <div className="flex-1 bg-slate-950" title="Schwarz (Deutschland)" />
        <div className="flex-1 bg-red-600" title="Rot" />
        <div className="flex-1 bg-amber-400" title="Gold" />
        <div className="flex-1 bg-[#003399]" title="Europäische Union Blau" />
      </div>

      {/* Decorative Subtle European Star Circle Watermark (Council of Europe / EU Motif) */}
      <div className="absolute top-12 right-6 lg:right-20 w-80 h-80 opacity-[0.03] pointer-events-none text-blue-900">
        <svg viewBox="0 0 100 100" fill="currentColor">
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const cx = 50 + 38 * Math.sin(angle);
            const cy = 50 - 38 * Math.cos(angle);
            return (
              <polygon
                key={i}
                points={`${cx},${cy - 4} ${cx + 1.2},${cy - 1.2} ${cx + 4},${cy - 1.2} ${cx + 1.8},${cy + 0.6} ${cx + 2.5},${cy + 3.4} ${cx},${cy + 1.8} ${cx - 2.5},${cy + 3.4} ${cx - 1.8},${cy + 0.6} ${cx - 4},${cy - 1.2} ${cx - 1.2},${cy - 1.2}`}
              />
            );
          })}
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#003399]/10 border border-[#003399]/20 text-[#003399] text-xs font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1 text-sm">
              <span>🇩🇪</span>
              <span>🇦🇹</span>
              <span>🇪🇺</span>
            </span>
            <span>Europäischer Bildungsweg · Official European Gateway</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-950 tracking-tight leading-tight">
            The German &amp; European Standard of Education
          </h2>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Germany and the European Union do not view education as a commercial transaction. 
            Under the German social market economy, public universities are <strong>tuition-free</strong> and dual vocational training comes with a <strong>guaranteed monthly salary</strong> from your very first month.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900 text-white text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>AHK / IGCC Mitglied #143835</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-900 text-white text-xs font-semibold">
              <FileCheck className="w-3.5 h-3.5 text-sky-300" />
              <span>GER / CEFR A1–C1 Curriculum</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-900 text-white text-xs font-semibold">
              <Coins className="w-3.5 h-3.5 text-emerald-300" />
              <span>Zero Placement Fee Guarantee</span>
            </span>
          </div>
        </div>

        {/* 1. THE 4 PILLARS OF EUROPEAN MOBILITY (INTERACTIVE TABS) */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden mb-16">
          {/* Tab Selector */}
          <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-200 bg-slate-50/80">
            <button
              onClick={() => setActivePillar('ausbildung')}
              className={`p-4 text-left transition-all flex flex-col justify-between border-r border-slate-200 cursor-pointer ${
                activePillar === 'ausbildung'
                  ? 'bg-white border-b-2 border-b-amber-500 shadow-xs'
                  : 'hover:bg-slate-100/80 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold uppercase text-amber-700">Track 01</span>
                <span className="text-sm">🇩🇪</span>
              </div>
              <p className="font-serif font-bold text-slate-900 text-sm sm:text-base leading-snug">
                Duale Ausbildung
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Dual Vocational Training</p>
            </button>

            <button
              onClick={() => setActivePillar('university')}
              className={`p-4 text-left transition-all flex flex-col justify-between border-r border-slate-200 cursor-pointer ${
                activePillar === 'university'
                  ? 'bg-white border-b-2 border-b-blue-600 shadow-xs'
                  : 'hover:bg-slate-100/80 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold uppercase text-blue-700">Track 02</span>
                <span className="text-sm">🎓</span>
              </div>
              <p className="font-serif font-bold text-slate-900 text-sm sm:text-base leading-snug">
                Studienkolleg &amp; Uni
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Zero-Tuition Public Degrees</p>
            </button>

            <button
              onClick={() => setActivePillar('healthcare')}
              className={`p-4 text-left transition-all flex flex-col justify-between border-r border-slate-200 cursor-pointer ${
                activePillar === 'healthcare'
                  ? 'bg-white border-b-2 border-b-emerald-600 shadow-xs'
                  : 'hover:bg-slate-100/80 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold uppercase text-emerald-700">Track 03</span>
                <span className="text-sm">🏥</span>
              </div>
              <p className="font-serif font-bold text-slate-900 text-sm sm:text-base leading-snug">
                Pflegedeutsch &amp; License
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Hospital Licensure (Anerkennung)</p>
            </button>

            <button
              onClick={() => setActivePillar('living')}
              className={`p-4 text-left transition-all flex flex-col justify-between cursor-pointer ${
                activePillar === 'living'
                  ? 'bg-white border-b-2 border-b-indigo-600 shadow-xs'
                  : 'hover:bg-slate-100/80 text-slate-600'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-mono font-bold uppercase text-indigo-700">Track 04</span>
                <span className="text-sm">🇪🇺</span>
              </div>
              <p className="font-serif font-bold text-slate-900 text-sm sm:text-base leading-snug">
                Schengen &amp; Living
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">Social Security &amp; EU Mobility</p>
            </button>
          </div>

          {/* Tab Content Panel */}
          <div className="p-6 sm:p-8 lg:p-10">
            {activePillar === 'ausbildung' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-200">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-100 text-amber-950 text-xs font-semibold">
                    <span>Berufsausbildung im Dualen System</span>
                    <span>·</span>
                    <span>Recognized Worldwide</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-950">
                    Earn €950 – €1,450 Monthly While You Train in Germany
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    The <em>Duales System</em> is the crown jewel of German industry. You divide your week between high-tech practical training at an accredited enterprise (3 days) and state vocational college (<em>Berufsschule</em>, 2 days). 
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    You do not take student loans or pay tuition. Your German employer covers all educational fees, provides monthly pocket stipends deposited directly into your bank account, and funds your health insurance.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Coins className="w-4 h-4 text-amber-600" />
                        <span>Monthly Ausbildungsvergütung</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Year 1: €950–€1,150 · Year 2: €1,100–€1,300 · Year 3: €1,250–€1,450.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        <span>Statutory Social Security</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Full health, dental, hospital, and pension coverage (<em>Sozialversicherung</em>) active from Day 1.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/ausbildung"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
                    >
                      <span>Explore Ausbildung Tracks</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={onOpenAssessment}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <span>Check B1 Entry Eligibility</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200/80 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    Popular Dual Ausbildung Specializations
                  </h4>
                  <ul className="space-y-3 text-xs sm:text-sm">
                    <li className="p-3 bg-white/90 rounded-xl border border-amber-100 shadow-2xs">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>Pflegefachmann / General Nursing</span>
                        <span className="text-emerald-700 font-mono">€1,200 – €1,450/mo</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Hospital and pediatric clinical rotations across Bayern &amp; Hessen.</p>
                    </li>
                    <li className="p-3 bg-white/90 rounded-xl border border-amber-100 shadow-2xs">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>Mechatronik &amp; Automotive Tech</span>
                        <span className="text-emerald-700 font-mono">€1,050 – €1,300/mo</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Precision tooling and robotic assembly in Baden-Württemberg.</p>
                    </li>
                    <li className="p-3 bg-white/90 rounded-xl border border-amber-100 shadow-2xs">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>Hotelfachmann / Gastronomy</span>
                        <span className="text-emerald-700 font-mono">€950 – €1,200/mo</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Leading 4-star and 5-star hotel chains across Germany &amp; Austria.</p>
                    </li>
                    <li className="p-3 bg-white/90 rounded-xl border border-amber-100 shadow-2xs">
                      <div className="flex items-center justify-between font-bold text-slate-900">
                        <span>Erzieher / Early Childhood Educator</span>
                        <span className="text-emerald-700 font-mono">€1,100 – €1,350/mo</span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">Adlerschule partnership in Berlin &amp; Brandenburg kindergartens.</p>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activePillar === 'university' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-200">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-100 text-blue-950 text-xs font-semibold">
                    <span>Staatliche Hochschulen · Kostenfreies Studium</span>
                    <span>·</span>
                    <span>Ranked Top 100 Globally</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-950">
                    Zero Tuition Fees Across 15 German Federal States
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Unlike the US, UK, or Australia where international students incur ₹80 Lakh to ₹1.5 Crore in tuition debt, public German universities are funded by the state. International students pay exactly <strong>€0 tuition</strong> in virtually every federal state.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    You only pay a nominal semester contribution (<em>Semesterbeitrag</em>, ~€250–€350) which includes unlimited public transport across your entire federal state (<em>Semesterticket</em>).
                  </p>

                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
                    <p className="text-xs font-bold text-blue-950 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-blue-700" />
                      <span>THM (Technische Hochschule Mittelhessen) Bilingual Engineering Track</span>
                    </p>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Graduates from 12th standard can enter THM’s bilingual engineering pathway in Gießen, Hessen. Studies begin in English with concurrent German coaching, graduating with a prestigious European Bachelor of Engineering degree.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/studienkolleg"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
                    >
                      <span>Studienkolleg Preparation</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={onOpenAssessment}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <span>Assess University Eligibility</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200/80 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-blue-950">
                    Why German University Degrees Stand Apart
                  </h4>
                  <ul className="space-y-3 text-xs sm:text-sm">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">Zero Debt Burden:</strong> Save over ₹60–₹80 Lakhs compared to UK/US university fees.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">18-Month Job Search Visa:</strong> Stay after graduation under § 20 AufenthG to secure permanent employment.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">EU Blue Card Pathway:</strong> Fast-track to permanent residency in as little as 21 months with B1 German.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-slate-900">Working Student (Werkstudent):</strong> Legally work 20 hrs/week at top tech/engineering firms paying €14–€22/hr.
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activePillar === 'healthcare' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-200">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-100 text-emerald-950 text-xs font-semibold">
                    <span>Berufliche Anerkennung &amp; Pflegedeutsch</span>
                    <span>·</span>
                    <span>State Licensure</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-950">
                    Direct Nursing &amp; Medical Licensure Across Germany &amp; Austria
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    Qualified nurses (GNM, Post-Basic, BSc Nursing) and physiotherapists (BPT) from India and Nepal do not need to repeat their nursing degrees in Germany. Through the <em>Anerkennung</em> (Defizitbescheid adaptation) process, your degree is legally recognized.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    With B2 Pflegedeutsch clinical German trained at HSA, you receive a direct employment contract with municipal hospital trusts paying starting salaries of <strong>€2,850 to €3,600/month gross</strong> plus night and weekend allowances.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <HeartPulse className="w-4 h-4 text-emerald-600" />
                        <span>ICA (Inside Cultural Academy)</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Ethical, fee-free hospital integration with direct interviews organized before relocation.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <FileCheck className="w-4 h-4 text-emerald-600" />
                        <span>Defizitbescheid Verification</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        End-to-end curriculum mapping with German State Health Authorities (<em>Landesprüfungsamt</em>).
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <Link
                      href="/healthcare"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
                    >
                      <span>Healthcare Licensure Roadmap</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={onOpenAssessment}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                    >
                      <span>Document Pre-Check</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200/80 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-950">
                    Clinical Salary &amp; Benefits (TVöD-P Tariff)
                  </h4>
                  <div className="p-4 bg-white/90 rounded-xl border border-emerald-100 shadow-2xs space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Adaptation Period (Anerkennungsphase):</span>
                      <span className="font-bold text-slate-900">€2,400 – €2,700/mo</span>
                    </div>
                    <div className="flex items-center justify-between text-sm font-bold text-slate-900 border-t border-slate-100 pt-2">
                      <span>Registered Nurse (Pflegefachkraft):</span>
                      <span className="text-emerald-700 font-mono">€2,850 – €3,600/mo</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 border-t border-slate-100 pt-2">
                      <span>Weekend &amp; Night Shift Bonuses:</span>
                      <span className="font-bold text-emerald-800">+ €300 – €600/mo tax-free</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    German hospital trusts operate under legally binding collective wage tariffs (<em>Tarifvertrag für den öffentlichen Dienst</em>). Wage discrimination is illegal; Indian and Nepalese nurses receive the exact same salary and benefits as native German colleagues.
                  </p>
                </div>
              </div>
            )}

            {activePillar === 'living' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in fade-in duration-200">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-100 text-indigo-950 text-xs font-semibold">
                    <span>Schengen-Raum &amp; Lebensqualität</span>
                    <span>·</span>
                    <span>27 European Nations</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-950">
                    Unrestricted Freedom Across 27 European Schengen Nations
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    A residence permit in Germany or Austria grants complete visa-free mobility across the entire Schengen Zone—from France, Switzerland, and Italy to Scandinavia and the Netherlands.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    European labor legislation guarantees a minimum of <strong>30 days paid annual vacation</strong>, free public education for your future children, comprehensive worker protection laws, and clean, safe, walkable cities with high public transit standards.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Plane className="w-4 h-4 text-indigo-600" />
                        <span>Schengen Travel Freedom</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Travel anywhere in Western and Central Europe on weekends without internal border controls.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-indigo-600" />
                        <span>Permanent Residency (PR)</span>
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        Qualify for <em>Niederlassungserlaubnis</em> in just 21–24 months with B1 German and steady tax contributions.
                      </p>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      onClick={onOpenAssessment}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-900 hover:bg-indigo-950 text-white font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer"
                    >
                      <span>Check Your European Pathway</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    {onOpenBrochure && (
                      <button
                        onClick={onOpenBrochure}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm transition-all cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Download Germany Prospectus</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border border-indigo-200/80 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-950">
                    European Quality of Life Benchmark
                  </h4>
                  <ul className="space-y-3 text-xs sm:text-sm">
                    <li className="p-3 bg-white/90 rounded-xl border border-indigo-100 shadow-2xs">
                      <strong className="text-slate-900 block">30 Days Paid Vacation:</strong>
                      <span className="text-slate-600 text-xs">Standard under German law; additional public holidays paid in full.</span>
                    </li>
                    <li className="p-3 bg-white/90 rounded-xl border border-indigo-100 shadow-2xs">
                      <strong className="text-slate-900 block">Universal Health Insurance:</strong>
                      <span className="text-slate-600 text-xs">Zero medical bills for doctor consultations, hospital stays, and surgery.</span>
                    </li>
                    <li className="p-3 bg-white/90 rounded-xl border border-indigo-100 shadow-2xs">
                      <strong className="text-slate-900 block">Family Reunification (Familienzusammenführung):</strong>
                      <span className="text-slate-600 text-xs">Bring your spouse and children to Germany with work and school rights.</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 2. INTERACTIVE DESTINATION EXPLORER: GERMAN FEDERAL STATES & AUSTRIA */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl p-6 sm:p-8 lg:p-10 mb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-900 mb-2">
                <MapPin className="w-4 h-4 text-red-600" />
                <span>Bundesländer &amp; European Hubs</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-slate-950">
                Where Do Himalayan Scholars Study and Work?
              </h3>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                Select a German Federal State or European region below to explore industrial specializations, local stipends, and active HSA alumni hubs.
              </p>
            </div>
            <div className="text-xs text-slate-500 font-mono bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              Active Regional Hubs: 6
            </div>
          </div>

          {/* State Selector Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            {destinations.map((d) => (
              <button
                key={d.id}
                onClick={() => setSelectedState(d.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer ${
                  selectedState === d.id
                    ? 'bg-slate-950 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80 border border-slate-200/70'
                }`}
              >
                <span>{d.flag}</span>
                <span>{d.state}</span>
              </button>
            ))}
          </div>

          {/* Active State Detailed Display Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-50 via-white to-blue-50/30 border border-slate-200 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-2xl">{currentDest.flag}</span>
                  <h4 className="text-2xl font-serif font-bold text-slate-950">
                    {currentDest.state}
                  </h4>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900">
                    {currentDest.focus}
                  </span>
                </div>

                <div className="text-xs font-mono text-slate-500">
                  Key Cities: <strong className="text-slate-800">{currentDest.capital}</strong>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {currentDest.description}
                </p>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-950 text-xs space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>HSA Academic Connection:</span>
                  </div>
                  <p>{currentDest.highlight}</p>
                </div>

                <div className="pt-2">
                  <p className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Primary Employment &amp; Dual Study Sectors:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {currentDest.topSectors.map((sector, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{sector}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-medium text-slate-500">Average Trainee Stipend</span>
                  <span className="text-sm font-bold text-emerald-700 font-mono">{currentDest.avgStipend}</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-medium text-slate-500">Public University Tuition</span>
                  <span className="text-xs font-bold text-slate-900 bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded">€0 / Free</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-medium text-slate-500">Required German Level</span>
                  <span className="text-xs font-bold text-blue-900 font-mono">B1 (Ausbildung) / B2 (Hospital)</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <span className="text-xs font-medium text-slate-500">Health Coverage</span>
                  <span className="text-xs font-bold text-slate-800">100% Employer Funded</span>
                </div>

                <button
                  onClick={onOpenAssessment}
                  className="w-full mt-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-white bg-slate-950 hover:bg-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>Inquire for {currentDest.state} Cohorts</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3. THE COMMON EUROPEAN FRAMEWORK (GER: GEMEINSAMER EUROPÄISCHER REFERENZRAHMEN) */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 relative z-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <span>GER Stufen · European Language Standards</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                Official CEFR / GER Language Progression Ladder
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                Every cohort at HSA adheres to the Council of Europe&apos;s Common European Framework of Reference for Languages. Small batches capped at 10 students guarantee vocal fluency.
              </p>
            </div>
            <div className="text-xs text-slate-300 font-mono">
              Exam Benchmarks: Goethe-Zertifikat · telc Deutsch · ÖSD
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {/* Level A1 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif font-bold text-amber-400">A1</span>
                  <span className="text-[10px] font-mono text-slate-400">~2.5 Months</span>
                </div>
                <h5 className="text-xs font-bold text-white mt-1">Anfänger (Beginner)</h5>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Basic phonetics, greetings, family, shopping, numbers, and basic survival German.
                </p>
              </div>
              <div className="text-[10px] font-semibold text-amber-300 bg-amber-400/10 px-2 py-1 rounded">
                Pronunciation Foundation
              </div>
            </div>

            {/* Level A2 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif font-bold text-sky-400">A2</span>
                  <span className="text-[10px] font-mono text-slate-400">~2.5 Months</span>
                </div>
                <h5 className="text-xs font-bold text-white mt-1">Grundlagen (Elementary)</h5>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Past tense (Perfekt), directions, routine workplace conversations, public transport.
                </p>
              </div>
              <div className="text-[10px] font-semibold text-sky-300 bg-sky-400/10 px-2 py-1 rounded">
                Social Integration
              </div>
            </div>

            {/* Level B1 - The Gateway */}
            <div className="p-4 rounded-2xl bg-amber-500/15 border-2 border-amber-400/50 flex flex-col justify-between space-y-3 shadow-lg">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif font-bold text-amber-300">B1</span>
                  <span className="text-[10px] font-mono text-amber-200">~3–4 Months</span>
                </div>
                <h5 className="text-xs font-bold text-white mt-1">Selbstständig (Gateway)</h5>
                <p className="text-[11px] text-amber-100 mt-1 leading-relaxed">
                  The official visa threshold! Essential for Dual Ausbildung contracts, Visa interviews &amp; Opportunity Card.
                </p>
              </div>
              <div className="text-[10px] font-bold text-slate-950 bg-amber-400 px-2 py-1 rounded text-center">
                ★ German Visa Gateway
              </div>
            </div>

            {/* Level B2 - Healthcare & Corporate */}
            <div className="p-4 rounded-2xl bg-emerald-500/15 border-2 border-emerald-400/50 flex flex-col justify-between space-y-3 shadow-lg">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif font-bold text-emerald-300">B2</span>
                  <span className="text-[10px] font-mono text-emerald-200">~3–4 Months</span>
                </div>
                <h5 className="text-xs font-bold text-white mt-1">Fachsprache (Clinical)</h5>
                <p className="text-[11px] text-emerald-100 mt-1 leading-relaxed">
                  Required for hospital licensure (Pflegedeutsch), doctor consultations, nursing handover &amp; corporate jobs.
                </p>
              </div>
              <div className="text-[10px] font-bold text-slate-950 bg-emerald-400 px-2 py-1 rounded text-center">
                ★ Hospital Licensure
              </div>
            </div>

            {/* Level C1 */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-serif font-bold text-indigo-400">C1</span>
                  <span className="text-[10px] font-mono text-slate-400">~4 Months</span>
                </div>
                <h5 className="text-xs font-bold text-white mt-1">Fachkundig (Academic)</h5>
                <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                  Direct admission to German public universities without preparatory Studienkolleg. Advanced scientific discourse.
                </p>
              </div>
              <div className="text-[10px] font-semibold text-indigo-300 bg-indigo-400/10 px-2 py-1 rounded">
                University Direct Entry
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
