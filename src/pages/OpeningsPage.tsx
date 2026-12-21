import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONFIG } from '../config';
import {
  MapPin,
  HeartPulse,
  Wrench,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Clock,
  Briefcase,
} from 'lucide-react';

interface OpeningsPageProps {
  onOpenAssessment?: () => void;
}

interface OpeningItem {
  id: string;
  title: string;
  sector: 'Healthcare' | 'Engineering' | 'Teachers';
  country: 'Germany' | 'Japan';
  location: string;
  languageRequired: string;
  eligibility: string;
  terms: string;
  status: string;
}

const CURRENT_OPENINGS: OpeningItem[] = [
  {
    id: 'ger-nurses',
    title: 'Registered Nurses (GNM / BSc Nursing)',
    sector: 'Healthcare',
    country: 'Germany',
    location: 'Multiple Hospital Trusts · Germany',
    languageRequired: 'German B2 (12–15 mo Language Lab track)',
    eligibility: 'GNM / BSc / Post-Basic Nursing · Freshers & experienced',
    terms: 'We follow German RAL standards.',
    status: 'Open for Next Cohort',
  },
  {
    id: 'ger-physio',
    title: 'Physiotherapists (BPT / MPT)',
    sector: 'Healthcare',
    country: 'Germany',
    location: 'Rehab Clinics & Hospitals · Germany',
    languageRequired: 'German B2 (12–15 mo Language Lab track)',
    eligibility: 'BPT / MPT degree with clinical internship',
    terms: 'Employer-Pays · Full Anerkennung & contract guidance',
    status: 'Open for Next Cohort',
  },
  {
    id: 'ger-caregiver',
    title: 'Care Givers (Nursing Ausbildung)',
    sector: 'Healthcare',
    country: 'Germany',
    location: 'Care Homes & Clinics · Germany',
    languageRequired: 'German B2',
    eligibility: '12th Pass (any stream) · Age 18–30 preferred',
    terms: 'Paid dual training (€1,100–€1,350/mo stipend) · Zero tuition',
    status: 'Accepting Applications',
  },
  {
    id: 'jpn-kaigo',
    title: 'Care Givers (Japan SSW — Kaigo)',
    sector: 'Healthcare',
    country: 'Japan',
    location: 'Care Facilities · Japan (with Furusawa Academy)',
    languageRequired: 'JLPT N4 / JFT-Basic + Care Skills Test',
    eligibility: '12th Pass or Nursing background · North Bengal & Sikkim',
    terms: 'Equal pay parity & legal SSW visa protection',
    status: 'Open for Next Batch',
  },
  {
    id: 'ger-electrical',
    title: 'Electrical Technicians (Ausbildung)',
    sector: 'Engineering',
    country: 'Germany',
    location: 'Industrial & Energy Firms · Germany',
    languageRequired: 'German B2',
    eligibility: '12th Pass / ITI / Diploma in Electrical',
    terms: 'Paid 3-year dual training · €950–€1,250/mo stipend',
    status: 'Accepting Applications',
  },
  {
    id: 'ger-mechanical',
    title: 'Mechanical Technicians (Ausbildung)',
    sector: 'Engineering',
    country: 'Germany',
    location: 'Manufacturing & Mechatronics · Germany',
    languageRequired: 'German B2',
    eligibility: '12th Pass / ITI / Diploma in Mechanical',
    terms: 'Paid 3-year dual training · Zero tuition fee',
    status: 'Accepting Applications',
  },
  {
    id: 'ger-civil',
    title: 'Civil & Construction Technicians (Ausbildung)',
    sector: 'Engineering',
    country: 'Germany',
    location: 'Construction & Infrastructure · Germany',
    languageRequired: 'German B2',
    eligibility: '12th Pass / ITI / Diploma in Civil Engineering',
    terms: 'Paid dual vocational contract · Direct employer selection',
    status: 'Upcoming Intake',
  },
  {
    id: 'ger-teachers',
    title: 'Early Childhood Educators (Erzieher Track)',
    sector: 'Teachers',
    country: 'Germany',
    location: 'Partner Kindergartens (Adlerschule) · Germany',
    languageRequired: 'German B2',
    eligibility: '12th Pass / Graduate in Education, Humanities or Child Care',
    terms: 'Structured dual educator pathway in Germany',
    status: 'Accepting Applications',
  },
];

export const OpeningsPage: React.FC<OpeningsPageProps> = ({ onOpenAssessment }) => {
  const [sectorFilter, setSectorFilter] = useState<'All' | 'Healthcare' | 'Engineering' | 'Teachers'>('All');
  const [countryFilter, setCountryFilter] = useState<'All' | 'Germany' | 'Japan'>('All');
  const [selectedOpening, setSelectedOpening] = useState<OpeningItem | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filtered = CURRENT_OPENINGS.filter((item) => {
    const matchSector = sectorFilter === 'All' || item.sector === sectorFilter;
    const matchCountry = countryFilter === 'All' || item.country === countryFilter;
    return matchSector && matchCountry;
  });

  const sectorIcon = (sector: OpeningItem['sector']) => {
    if (sector === 'Healthcare') return HeartPulse;
    if (sector === 'Engineering') return Wrench;
    return BookOpen;
  };

  const sectorStyle = (sector: OpeningItem['sector']) => {
    if (sector === 'Healthcare') return 'bg-[#ECFDF5] text-[#0F766E]';
    if (sector === 'Engineering') return 'bg-[#EFF6FF] text-[#2563EB]';
    return 'bg-[#F0FDFA] text-[#0F766E]';
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Current Openings | Healthcare, Engineering & Teachers – HSA"
        description="Explore active global mobility openings available with Himalayan Synergy Academia in Germany and Japan. We follow German RAL standards."
        path="/openings"
        ogImage="/images/og-german-siliguri.jpg"
        ogImageAlt="Current career openings with Himalayan Synergy Academia"
      />

      {/* 1. HERO */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
            Live Opportunities · Updated for Current Intakes
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-[1.08] max-w-3xl">
            Current openings available with us.
          </h1>
          <p className="text-sm sm:text-base text-[#0F172A]/75 max-w-2xl leading-relaxed">
            Real, verified global pathways across Healthcare, Engineering Technicians, and Teachers. Zero candidate placement fees for German nursing under RAL standards.
          </p>

          {/* Filters */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5 p-1 bg-white rounded-2xl border border-[#0F172A]/10">
              {(['All', 'Healthcare', 'Engineering', 'Teachers'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSectorFilter(s)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    sectorFilter === s
                      ? 'bg-[#0F172A] text-white'
                      : 'text-[#0F172A]/70 hover:bg-[#F8FAFC]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 bg-white rounded-2xl border border-[#0F172A]/10">
              {(['All', 'Germany', 'Japan'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCountryFilter(c)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    countryFilter === c
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#0F172A]/70 hover:bg-[#F8FAFC]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. OPENINGS GRID */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((opening) => {
              const Icon = sectorIcon(opening.sector);
              return (
                <div
                  key={opening.id}
                  className="editorial-card bg-white rounded-3xl p-6 sm:p-7 border border-[#0F172A]/10 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${sectorStyle(opening.sector)}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[11px] font-bold text-[#0F172A]/55">
                            {opening.sector} · {opening.country}
                          </span>
                          <h2 className="text-lg sm:text-xl font-display font-bold text-[#0F172A] leading-snug">
                            {opening.title}
                          </h2>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-[#0F766E] whitespace-nowrap shrink-0">
                        {opening.status}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm text-[#0F172A]/75">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{opening.location}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Clock className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                        <span><strong>Language:</strong> {opening.languageRequired}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Briefcase className="w-4 h-4 text-[#0F172A]/50 shrink-0 mt-0.5" />
                        <span><strong>Eligibility:</strong> {opening.eligibility}</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{opening.terms}</span>
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedOpening(opening);
                        setSubmitted(false);
                      }}
                      className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <span>Apply / Inquire</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={`https://wa.me/917076071010?text=${encodeURIComponent(`Hi HSA, I am interested in the opening: ${opening.title} (${opening.country}).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#0F766E] hover:underline flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Ask on WhatsApp</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-14 bg-white rounded-3xl border border-[#0F172A]/10">
              <p className="text-sm text-[#0F172A]/70">No openings match that filter right now.</p>
              <button
                type="button"
                onClick={() => {
                  setSectorFilter('All');
                  setCountryFilter('All');
                }}
                className="mt-3 text-xs font-bold text-[#2563EB] underline cursor-pointer"
              >
                Show all openings
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. QUICK APPLY MODAL */}
      {selectedOpening && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Quick Application</p>
                <h3 className="text-xl font-display font-bold text-[#0F172A]">
                  {selectedOpening.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOpening(null)}
                className="text-xs font-bold text-[#0F172A]/50 hover:text-[#0F172A] cursor-pointer"
              >
                Close
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0D9488] mx-auto" />
                <p className="font-display font-bold text-lg text-[#0F172A]">Interest received!</p>
                <p className="text-xs text-[#0F172A]/70">
                  Our Siliguri team will reach out shortly with eligibility details and next batch dates.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedOpening(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <input
                  required
                  type="text"
                  placeholder="Your full name *"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp number *"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <input
                  type="text"
                  placeholder="Qualification (e.g. GNM, BSc, BPT, ITI, 12th)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <input
                  type="text"
                  placeholder="City / State (e.g. Siliguri, Gangtok, Guwahati)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm cursor-pointer"
                >
                  Submit Application
                </button>
                <p className="text-[11px] text-[#0F172A]/55 text-center">
                  Or call us directly at {SITE_CONFIG.primaryPhoneDisplay}
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
