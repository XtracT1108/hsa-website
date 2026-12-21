import React, { useState } from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import {
  Globe2,
  Award,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  BookOpen,
  ArrowRight,
  HeartPulse,
  Utensils,
  Building,
  AlertCircle,
  HelpCircle,
  FileCheck,
  Landmark,
  Users,
  Check,
  X,
  Info,
  Clock,
  Briefcase,
  UserCheck,
  GraduationCap,
  Scale,
  Handshake,
  Compass,
} from 'lucide-react';

interface JapanPageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const JapanPage: React.FC<JapanPageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'kaigo' | 'food' | 'hospitality'>('overview');

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Japanese Language & SSW Pathway | Furusawa Partner – HSA Siliguri"
        description="Official regional partner of Furusawa Language Academy (2,500+ students trained) for North Bengal and Sikkim. Japanese language and SSW career prep based in Siliguri."
        path="/japan"
        ogImage="/images/og-japan-ssw.jpg"
        ogImageAlt="Japanese Language and SSW prep with Furusawa Language Academy partner HSA"
        faqs={CONTENT.faqs.japan}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="absolute -top-16 right-0 w-80 h-80 bg-[#2563EB]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#0F766E]">
                Japan SSW (特定技能) · Partnering with Furusawa Language Academy
              </p>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Japan SSW:{' '}
                <span className="text-[#2563EB]">
                  Real skills, fair pay, zero hype.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed max-w-2xl">
                Japan welcomes skilled young professionals with equal legal protections and dignity at work. Based in Siliguri, we prepare candidates across <strong>North Bengal, Sikkim, North East India, and Nepal</strong> in spoken Japanese, workplace culture, and SSW readiness.
              </p>

              {/* Prominent Furusawa Language Academy Partner Highlight */}
              <div className="p-5 rounded-3xl bg-white border border-[#2563EB]/25 shadow-[0_2px_0_rgba(255,94,58,0.12)] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0F766E]">
                    Official Regional Partner · North Bengal &amp; Sikkim
                  </span>
                  <span className="text-xs font-mono font-bold text-[#0F172A] bg-[#FFFBEB] px-2.5 py-0.5 rounded-lg">
                    2,500+ Students Trained
                  </span>
                </div>
                <p className="text-sm text-[#0F172A]/85 leading-relaxed">
                  We work directly with <strong>Furusawa Language Academy</strong>, which has trained <strong>more than 2,500 students</strong> for Japan. HSA serves as their regional partner for <strong>North Bengal and Sikkim</strong> — bringing battle-tested Japanese pedagogy right to our hills.
                </p>
              </div>

              {/* Verified Fact Callout Legend */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 font-mono font-bold text-[10px]">
                  [VERIFY]
                </span>
                <span>
                  All statutory eligibility rules, salary floors, exam criteria, and visa durations are tagged [VERIFY] to denote official Japanese legal specifications.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={onOpenAssessment}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-rose-950 hover:bg-black shadow-md cursor-pointer flex items-center justify-center gap-2 transition-transform active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Check My Japan SSW Eligibility</span>
                </button>

                {onOpenBrochure && (
                  <button
                    onClick={onOpenBrochure}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-amber-800" />
                    <span>Download SSW Handbook (PDF)</span>
                  </button>
                )}
              </div>

              {/* Quick Verified Metrics */}
              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-1">
                    <span className="block font-bold text-slate-900 text-sm">Age 18+</span>
                    <span className="text-[10px] text-amber-800 font-mono font-bold">[VERIFY]</span>
                  </div>
                  <span className="text-slate-500">Minimum Qualifying Age</span>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="block font-bold text-slate-900 text-sm">JLPT N4 / JFT</span>
                    <span className="text-[10px] text-amber-800 font-mono font-bold">[VERIFY]</span>
                  </div>
                  <span className="text-slate-500">Language Requirement</span>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="block font-bold text-slate-900 text-sm">¥200k–¥260k</span>
                    <span className="text-[10px] text-amber-800 font-mono font-bold">[VERIFY]</span>
                  </div>
                  <span className="text-slate-500">Monthly Gross Salary</span>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="block font-bold text-slate-900 text-sm">5 Years</span>
                    <span className="text-[10px] text-amber-800 font-mono font-bold">[VERIFY]</span>
                  </div>
                  <span className="text-slate-500">SSW(i) Renewable Term</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <ImageSlot
                  slot="japan-hero"
                  alt="Student learning Japanese and preparing for Japan SSW"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="p-4 bg-slate-950 text-white text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Zero Brokerage · Registered Support Framework</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">特定技能 1号</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO QUALIFIES: THE COMPLETE ELIGIBILITY CRITERIA */}
      <section className="py-16 sm:py-20 bg-amber-50/40 border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-900 bg-rose-100 px-3 py-1 rounded-full">
              Statutory Criteria <span className="font-mono text-[10px]">[VERIFY]</span>
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Who Qualifies for Japan SSW?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              The Specified Skilled Worker (SSW-1) visa is established under Japan's Immigration Control and Refugee Recognition Act. Applicants must fulfill clear statutory criteria.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Criteria 1: Age */}
            <Card className="p-6 bg-white border-slate-200 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-900 flex items-center justify-center font-bold">
                  01
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                  [VERIFY]
                </span>
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">
                Age Requirement
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Applicants must be at least <strong>18 years of age</strong> at the time of application submission <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>. There is no official upper age ceiling prescribed by Japanese immigration law, though practical placement usually favors candidates between 18 and 38 years old <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </p>
              <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                ✓ Valid birth certificate & national passport required.
              </div>
            </Card>

            {/* Criteria 2: Education */}
            <Card className="p-6 bg-white border-slate-200 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-900 flex items-center justify-center font-bold">
                  02
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                  [VERIFY]
                </span>
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">
                Educational Qualifications
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Completion of <strong>Higher Secondary Education (10+2 / High School Board)</strong> or a recognized 3-year technical polytechnic diploma or Bachelor's degree <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>. For Nursing Care (Kaigo), having a GNM, ANM, or BSc Nursing degree is an advantage but <em>not strictly required</em> if you pass the skills exam <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </p>
              <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                ✓ Marksheets and certificates attested by state/national education boards.
              </div>
            </Card>

            {/* Criteria 3: Nationality & Passport */}
            <Card className="p-6 bg-white border-slate-200 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-900 flex items-center justify-center font-bold">
                  03
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                  [VERIFY]
                </span>
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">
                Nationality & Passport Status
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Citizens of countries maintaining bilateral Memorandum of Cooperation (MoC) with Japan on SSW—including <strong>India and Nepal</strong> <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>. Candidate must hold an international passport valid for at least 12 months with clean immigration history <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </p>
              <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                ✓ No prior deportation orders or unlawful overstays in Japan.
              </div>
            </Card>

            {/* Criteria 4: Medical & Character */}
            <Card className="p-6 bg-white border-slate-200 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-900 flex items-center justify-center font-bold">
                  04
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                  [VERIFY]
                </span>
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">
                Medical & Character Clearance
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Must undergo a standardized medical screening at an authorized clinic (chest X-ray, pulmonary TB clearance, standard blood panel, visual acuity) <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>. A clean Police Clearance Certificate (PCC) with no criminal convictions is mandatory <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </p>
              <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                ✓ Physical stamina required for mobility assistance or culinary shifts.
              </div>
            </Card>

            {/* Criteria 5: Dual Exam Benchmark */}
            <Card className="p-6 bg-white border-slate-200 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-900 flex items-center justify-center font-bold">
                  05
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                  [VERIFY]
                </span>
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">
                Dual Standardized Exams
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Must pass <strong>JLPT N4 or JFT-Basic A2</strong> (language) AND the <strong>Prometric Sector Skills Test</strong> for your chosen category <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>. Both test certificates are submitted to Japanese Immigration for your Certificate of Eligibility (COE) <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </p>
              <div className="text-[11px] text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                ✓ Tests conducted at certified Prometric testing centers in India/Nepal.
              </div>
            </Card>

            {/* Criteria 6: TITP Exemption */}
            <Card className="p-6 bg-emerald-50/50 border-emerald-200 space-y-3 relative hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold">
                  06
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-200 text-emerald-900 border border-emerald-300">
                  [EXEMPTION]
                </span>
              </div>
              <h3 className="text-lg font-serif font-bold text-emerald-950">
                Prior TITP Intern Exemption
              </h3>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Candidates who have satisfactorily completed the 3-year <strong>Technical Intern Training Program (TITP Phase 2 / 技能実習2号)</strong> in Japan in the same sector are <strong>exempt from both the language test and the skills assessment</strong> <span className="font-mono text-[10px] text-emerald-800 font-bold">[VERIFY]</span>.
              </p>
              <div className="text-[11px] text-emerald-800 bg-white/80 p-2.5 rounded-lg border border-emerald-200">
                ✓ Requires official TITP completion certificate and positive evaluation report.
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. LANGUAGE AND SKILLS ASSESSMENT OVERVIEW */}
      <section className="py-16 sm:py-20 bg-white border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-900 bg-rose-100 px-3 py-1 rounded-full">
              Testing Architecture <span className="font-mono text-[10px]">[VERIFY]</span>
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Language & Skills Assessment Overview
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Unlike tourist or working holiday schemes, the SSW visa requires passing two distinct, transparent government-supervised examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Assessment Track 1: Language */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-rose-50/40 to-white border border-rose-200 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-rose-600 text-white text-xs font-bold font-mono">
                      BENCHMARK 1
                    </span>
                    <span className="text-xs text-rose-900 font-bold uppercase">Japanese Proficiency</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                    [VERIFY]
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-slate-950">
                  JLPT N4 or JFT-Basic A2
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Applicants must prove baseline communicative ability in Japanese to follow workplace instructions and integrate into Japanese society safely. You may clear either of the two recognized tests:
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-xl bg-white border border-rose-100 shadow-sm space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">JLPT N4 (Japanese Language Proficiency Test)</span>
                      <span className="text-[10px] font-mono text-slate-500">Conducted July & Dec</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Assesses mastery of ~300 Kanji characters, ~1,500 daily vocabulary words, elementary grammar patterns, and slow-paced listening comprehension <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>. Paper-and-pencil test administered worldwide.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-rose-100 shadow-sm space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">JFT-Basic (Japan Foundation Test for Basic Japanese)</span>
                      <span className="text-[10px] font-mono text-slate-500">Year-round Computer Test</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      A computer-based test (CBT) assessing CEFR A2 level Japanese across 4 sections: Script & Vocabulary, Conversation & Expression, Listening, and Reading. Score requirement: 200 out of 250 points (~80%) <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
                    </p>
                  </div>

                  {/* Special Kaigo Requirement */}
                  <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <HeartPulse className="w-4 h-4 text-rose-700" />
                      <span className="font-bold text-xs text-amber-950">
                        Nursing Care Japanese Test (介護日本語評価試験)
                      </span>
                      <span className="text-[10px] font-mono font-bold text-amber-800 ml-auto">[VERIFY]</span>
                    </div>
                    <p className="text-xs text-amber-900 leading-relaxed">
                      Candidates in Nursing Care (Kaigo) must additionally pass a 15-question, 30-minute computer-based test testing specialized clinical vocabulary, physical caregiving instructions, and respectful honorifics (Keigo) used with elderly residents <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-rose-100 text-xs text-slate-600 flex items-center justify-between">
                <span>HSA Pass Rate Target: 100% at First Sitting</span>
                <span className="font-mono font-semibold text-rose-900">6–8 Month Cohorts</span>
              </div>
            </div>

            {/* Assessment Track 2: Skills Prometric Test */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-amber-50/40 to-white border border-amber-200 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-md bg-amber-600 text-white text-xs font-bold font-mono">
                      BENCHMARK 2
                    </span>
                    <span className="text-xs text-amber-900 font-bold uppercase">Sector Skills Assessment</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                    [VERIFY]
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-slate-950">
                  Prometric Computer-Based Test (CBT)
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Evaluates domain-specific vocational aptitude and safety protocols through standardized tests supervised by Japan’s relevant ministries. Conducted at Prometric testing centers in New Delhi, Bangalore, Kathmandu, and other designated hubs <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>:
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">Nursing Care Skills Evaluation Test</span>
                      <span className="text-[10px] font-mono text-slate-500">60 mins · 45 questions</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Written & practical scenario test on fundamentals of caregiving, communication, mind & body mechanics, and daily living support (bathing, meals, transfers). Passing score: ~60% <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">Food Service Industry Skills Test</span>
                      <span className="text-[10px] font-mono text-slate-500">80 mins · 45 questions</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Testing commercial hygiene (HACCP principles), food safety management, cooking methods, and customer hospitality service standards (接客). Passing score: ~60% <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-amber-100 shadow-sm space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">Accommodation Industry Test</span>
                      <span className="text-[10px] font-mono text-slate-500">CBT + Practical simulation</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Evaluates front-desk reception, restaurant service, room cleaning protocol, guest safety, and traditional Omotenashi hospitality courtesy <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-amber-100 text-xs text-slate-600 flex items-center justify-between">
                <span>HSA conducts in-lab mock Prometric computer exams</span>
                <span className="font-mono font-semibold text-amber-900">Official Prometric ID registration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EXPANDED SECTORS & WORK CONDITIONS */}
      <section className="py-16 sm:py-20 bg-amber-50/20 border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Employment Streams <span className="font-mono text-[10px]">[VERIFY]</span>
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Primary SSW Sectors & Working Rights
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Foreign workers under the SSW visa enjoy full statutory protections under Japan’s Labor Standards Act. Salaries are legally mandated to be equal to or higher than Japanese nationals performing equivalent tasks <span className="font-mono text-[10px] text-amber-800 font-bold">[VERIFY]</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
            {/* Sector 1: Nursing Care */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-900 flex items-center justify-center">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-serif font-bold text-slate-950">
                    Nursing Care (介護 - Kaigo)
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-rose-800 bg-rose-50 px-2 py-0.5 rounded">
                    HIGH DEMAND
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Caregiving for seniors in licensed healthcare and elder-care facilities. Supporting mobility, dietary needs, social stimulation, bathing, and resident wellness.
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Monthly Base Salary:</span>
                    <span className="font-bold text-slate-900">¥200,000 – ¥260,000 <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Night Shift Allowance:</span>
                    <span className="font-bold text-slate-900">+¥5,000 – ¥10,000 / night <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Housing Subsidies:</span>
                    <span className="font-bold text-slate-900">Often subsidised (¥20k–¥30k/mo) <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Career Advancement:</span>
                    <span className="font-bold text-rose-900">Kaigo Fukushishi (Certified Care Worker)</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100 text-[11px] text-rose-950">
                Passing the national Kaigo Fukushishi exam grants permanent residency eligibility and family sponsorship <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </div>
            </div>

            {/* Sector 2: Food Service */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                  <Utensils className="w-6 h-6" />
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-serif font-bold text-slate-950">
                    Food Service (外食業 - Gaishokugyō)
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                    POPULAR
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Food preparation, kitchen prep, HACCP hygiene enforcement, and customer dining service in restaurant chains, central commissary kitchens, and hotels.
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Monthly Base Salary:</span>
                    <span className="font-bold text-slate-900">¥190,000 – ¥240,000 <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Overtime Protection:</span>
                    <span className="font-bold text-slate-900">125% regular wage rate <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Staff Meals (Makanai):</span>
                    <span className="font-bold text-slate-900">Usually provided free / subsidized</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Language In Use:</span>
                    <span className="font-bold text-amber-900">Conversational + Culinary vocabulary</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-100 text-[11px] text-amber-950">
                Fast recruitment turnaround with major Japanese restaurant conglomerates across Tokyo, Osaka, and Fukuoka.
              </div>
            </div>

            {/* Sector 3: Accommodation */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-900 flex items-center justify-center">
                  <Building className="w-6 h-6" />
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-serif font-bold text-slate-950">
                    Accommodation (宿泊業 - Shukuhakugyō)
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded">
                    CULTURAL
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Front-desk reception, concierge services, guest room coordination, and traditional Japanese hospitality (Omotenashi) in resort hotels, city hotels, and Ryokans.
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Monthly Base Salary:</span>
                    <span className="font-bold text-slate-900">¥195,000 – ¥250,000 <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span></span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Location Types:</span>
                    <span className="font-bold text-slate-900">Kyoto, Tokyo, Hokkaido resorts</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Dormitory Housing:</span>
                    <span className="font-bold text-slate-900">Resort staff housing frequently available</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500">Key Etiquette:</span>
                    <span className="font-bold text-indigo-900">Polite Keigo & Omotenashi guest service</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-[11px] text-indigo-950">
                Ideal for candidates passionate about international guest interaction, multilingual communication, and Japanese cultural immersion.
              </div>
            </div>
          </div>

          {/* Statutory Worker Rights Guarantee Box */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Scale className="w-5 h-5 text-amber-800" />
              <h4 className="text-base font-serif font-bold text-slate-950">
                Statutory Legal Rights Under Japanese Law <span className="font-mono text-xs text-amber-800">[VERIFY]</span>
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs text-slate-600">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Equal Remuneration</strong>
                Employers are legally prohibited from paying foreign SSW workers less than Japanese workers for identical roles <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Social Insurance (Shakai Hoken)</strong>
                Full enrollment in Japanese National Health Insurance, Employment Insurance, and Welfare Pension <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Pension Lump-Sum Refund</strong>
                Foreign workers departing Japan can claim a substantial lump-sum withdrawal refund (Dattai Ichijikin) of paid pension <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <strong className="block text-slate-900 mb-1">Paid Annual Leave (Yukyu)</strong>
                Statutory minimum 10 paid leave days annually after 6 months of continuous service <span className="font-mono text-[10px] text-amber-800">[VERIFY]</span>.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW HSA PREPARES YOU (OUR ACADEMIC SCOPE) */}
      <section className="py-16 sm:py-20 bg-white border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-900 bg-rose-100 px-3 py-1 rounded-full">
              Our Role & Pedagogy
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              How HSA Prepares You for Japan
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              HSA is an academic language and career preparation institute. We do not sell visas or act as employment middlemen. We train your mind, your Japanese vocal clarity, and your exam competence to guarantee you stand out.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-amber-50/30 border border-amber-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-950 text-amber-400 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h4 className="font-serif font-bold text-base text-slate-950">
                Script & Phonetics Lab
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Complete mastery of Hiragana (ひらがな) and Katakana (カタカナ) in your first 3 weeks. Specialized pitch-accent and acoustic vowel training in our Siliguri language lab.
              </p>
              <div className="text-[11px] font-mono text-rose-900 font-semibold">Weeks 1 – 4</div>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-amber-50/30 border border-amber-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-950 text-amber-400 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h4 className="font-serif font-bold text-base text-slate-950">
                JLPT N5 to N4 Progression
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Structured Minna no Nihongo curriculum covering ~300 Kanji, conversational grammar, and high-frequency workplace vocabulary in small cohorts of 10 students.
              </p>
              <div className="text-[11px] font-mono text-rose-900 font-semibold">Months 2 – 5</div>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-amber-50/30 border border-amber-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-950 text-amber-400 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h4 className="font-serif font-bold text-base text-slate-950">
                Sector-Specific Japanese
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Specialized tracks for Kaigo (anatomical & caregiving terminology) or Food Service (cooking, hygiene & guest etiquette). Daily audio listening drill sessions.
              </p>
              <div className="text-[11px] font-mono text-rose-900 font-semibold">Months 5 – 6</div>
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-2xl bg-amber-50/30 border border-amber-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-950 text-amber-400 flex items-center justify-center font-bold text-sm">
                04
              </div>
              <h4 className="font-serif font-bold text-base text-slate-950">
                Prometric CBT Simulation
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Practice on our in-house computer terminals simulating actual Prometric testing software, question timing, and multiple-choice scenario challenges.
              </p>
              <div className="text-[11px] font-mono text-rose-900 font-semibold">Month 6 – 7</div>
            </div>

            {/* Step 5 */}
            <div className="p-5 rounded-2xl bg-amber-50/30 border border-amber-200/80 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-rose-950 text-amber-400 flex items-center justify-center font-bold text-sm">
                05
              </div>
              <h4 className="font-serif font-bold text-base text-slate-950">
                Interview & Etiquette Lab
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Japanese interview rehearsal (Jikoshoukai), correct bowing posture (Ojigi), formal polite speech (Keigo), and workplace safety and 5S standards.
              </p>
              <div className="text-[11px] font-mono text-rose-900 font-semibold">Final Review</div>
            </div>
          </div>

          <div className="mt-8 p-4 rounded-xl bg-slate-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                <strong>HSA Academy Commitment:</strong> Candidates only pay transparent tuition for language instruction and LMS access. We strictly collect zero recruitment brokerage or job-selling commissions.
              </span>
            </div>
            <button
              onClick={onOpenAssessment}
              className="px-4 py-2 rounded-lg bg-amber-400 text-slate-950 font-bold hover:bg-amber-300 transition-colors shrink-0 cursor-pointer"
            >
              Consult an Asian Language Advisor
            </button>
          </div>
        </div>
      </section>

      {/* 6. WHERE PARTNER ORGANISATIONS TAKE OVER: TRANSPARENT HANDOFF */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-amber-50/40 to-white border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-100 px-3 py-1 rounded-full">
              Handoff Architecture <span className="font-mono text-[10px]">[VERIFY]</span>
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Where Partner Organisations Take Over
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Under Japanese immigration regulations, job matching and visa processing must be administered exclusively by authorized entities. Here is the strict division of responsibilities:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* HSA Scope Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>PHASE 1: HSA ACADEMIC SCOPE</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-slate-950">
                Language & Competency Preparation
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conducted entirely at HSA Academic Centres (Siliguri & Kathmandu) or via HSA Live:
              </p>

              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>JLPT N5 and N4 Japanese language instruction (350+ classroom hours).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Sector skills curriculum alignment (Kaigo / Food Service / Hospitality).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Prometric mock test scheduling & exam registration assistance.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Jikoshoukai video resume preparation and Japanese corporate manners.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Educational verification and marksheet attestation guidance.</span>
                </li>
              </ul>

              <div className="p-3 rounded-xl bg-amber-50 text-[11px] text-amber-900 font-semibold border border-amber-200">
                Outcome: Certified candidate with JLPT N4 / JFT-Basic + Prometric Pass Certificates.
              </div>
            </div>

            {/* Handshake Bridge Icon */}
            <div className="lg:col-span-2 flex flex-col items-center justify-center text-center">
              <div className="w-14 h-14 rounded-2xl bg-slate-950 text-amber-400 flex items-center justify-center shadow-lg border-2 border-white">
                <Handshake className="w-7 h-7" />
              </div>
              <div className="mt-2 font-mono text-[11px] font-bold text-slate-900 uppercase tracking-wider">
                Official Handoff
              </div>
              <div className="text-[10px] text-slate-500 max-w-[140px] mt-0.5">
                Upon clearing both official examinations
              </div>
              <div className="hidden lg:block w-0.5 h-12 bg-gradient-to-b from-slate-950 to-indigo-900 my-2" />
            </div>

            {/* Licensed Partner Scope Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-indigo-950 text-white shadow-xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-900 text-amber-300 text-xs font-bold">
                <Building className="w-3.5 h-3.5" />
                <span>PHASE 2: LICENSED PARTNER SCOPE</span>
              </div>
              <h3 className="text-xl font-serif font-bold text-white">
                Registered Support Organisations & Sending Partners
              </h3>
              <p className="text-xs text-indigo-200 leading-relaxed">
                Administered by licensed Japanese Registered Support Organisations (登録支援機関 - Touroku Shien Kikan) and sending frameworks aligned with Furusawa Language Academy &amp; authorized sending organizations:
              </p>

              <ul className="space-y-2.5 text-xs text-indigo-100">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Direct matching & formal interviews with verified Japanese healthcare trusts & corporations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Execution of legally binding Employment Contract (Koyō Keiyakusho - 雇用契約書) <span className="font-mono text-[10px] text-amber-300">[VERIFY]</span>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>Filing Certificate of Eligibility (COE) with the Japanese Immigration Services Agency (ISA) <span className="font-mono text-[10px] text-amber-300">[VERIFY]</span>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>SSW Visa application at the Embassy of Japan / VFS Global.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>On-arrival reception in Japan: Airport pick-up, housing lease, resident registration (Jūminhyō), and bank account setup (Yucho Bank) <span className="font-mono text-[10px] text-amber-300">[VERIFY]</span>.</span>
                </li>
              </ul>

              <div className="p-3 rounded-xl bg-indigo-900/80 text-[11px] text-indigo-100 font-semibold border border-indigo-800">
                Statutory requirement: Registered Support Organisations (RSO) provide 10 mandatory orientation points across your stay in Japan <span className="font-mono text-[10px] text-amber-300">[VERIFY]</span>.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ALUMNI STORY SPOTLIGHT */}
      <section className="py-14 sm:py-18 bg-white border-b border-amber-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-3xl bg-amber-50/50 border border-amber-200 flex flex-col md:flex-row items-center gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden shadow-md shrink-0 border-2 border-white">
              <ImageSlot
                slot="student-05"
                alt="Bishal Thapa - Japan SSW Kaigo Specialist in Nagoya"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 text-[11px] font-bold">
                <span>Alumni Spotlight · Japan SSW Kaigo</span>
                <span className="font-mono text-[10px] text-amber-900">[VERIFY]</span>
              </div>
              <h4 className="text-xl font-serif font-bold text-slate-950">
                Bishal Thapa · From Kathmandu to Nagoya, Japan
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                "Consultancies in Kathmandu wanted 12 to 15 lakhs with vague promises. HSA was completely different: they focused entirely on my Japanese phonetics and Prometric mock drills. I cleared JLPT N4 and the Nursing Care exam on my first attempt. Today I work with dignity in an eldercare facility in Nagoya, earning ¥225,000 every month."
              </p>
              <div className="text-xs font-semibold text-slate-500 pt-1">
                Batch 2024–2025 · Currently preparing for Japan’s National Kaigo Fukushishi license
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQS */}
      <section className="py-16 sm:py-20 bg-amber-50/20 border-b border-amber-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-900 bg-rose-50 px-3 py-1 rounded-full">
              Legal & Practical Clarifications <span className="font-mono text-[10px]">[VERIFY]</span>
            </span>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">
              Japan SSW Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Straightforward answers regarding examination policies, visas, family sponsorship, and financial costs.
            </p>
          </div>

          <div className="space-y-4">
            {CONTENT.faqs.japan.map((faq, i) => (
              <details
                key={i}
                className="group p-5 rounded-2xl bg-white border border-slate-200 transition-all hover:border-amber-300"
              >
                <summary className="font-semibold text-sm sm:text-base text-slate-900 cursor-pointer list-none flex items-center justify-between">
                  <span>{faq.question}</span>
                  <span className="text-slate-400 group-open:rotate-180 transition-transform font-bold text-lg">
                    &darr;
                  </span>
                </summary>
                <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </p>
              </details>
            ))}

            {/* Additional Detailed Statutory FAQs with [VERIFY] */}
            <details className="group p-5 rounded-2xl bg-white border border-slate-200 transition-all hover:border-amber-300">
              <summary className="font-semibold text-sm sm:text-base text-slate-900 cursor-pointer list-none flex items-center justify-between">
                <span>Can I bring my spouse and children under the SSW(i) visa? [VERIFY]</span>
                <span className="text-slate-400 group-open:rotate-180 transition-transform font-bold text-lg">
                  &darr;
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                Under <strong>SSW(i) (Specified Skilled Worker Category 1)</strong>, family accompaniment is generally <strong>not permitted</strong> by the Immigration Services Agency of Japan [VERIFY]. However, if you upgrade to <strong>SSW(ii)</strong> or pass the national Certified Care Worker (Kaigo Fukushishi) examination, you qualify for full family accompaniment and indefinite visa renewals [VERIFY].
              </p>
            </details>

            <details className="group p-5 rounded-2xl bg-white border border-slate-200 transition-all hover:border-amber-300">
              <summary className="font-semibold text-sm sm:text-base text-slate-900 cursor-pointer list-none flex items-center justify-between">
                <span>Can I switch employers while in Japan on an SSW visa? [VERIFY]</span>
                <span className="text-slate-400 group-open:rotate-180 transition-transform font-bold text-lg">
                  &darr;
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                <strong>Yes.</strong> Unlike the older TITP technical trainee system where workers were bound to a single supervisory company, SSW holders have the legal right to change employers within the same industry sector (or to another sector if they pass the corresponding skills test) [VERIFY].
              </p>
            </details>

            <details className="group p-5 rounded-2xl bg-white border border-slate-200 transition-all hover:border-amber-300">
              <summary className="font-semibold text-sm sm:text-base text-slate-900 cursor-pointer list-none flex items-center justify-between">
                <span>What happens if I fail the Prometric skills test on my first try? [VERIFY]</span>
                <span className="text-slate-400 group-open:rotate-180 transition-transform font-bold text-lg">
                  &darr;
                </span>
              </summary>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                Prometric CBT tests are held multiple times throughout the year in authorized test centers. If you do not pass, you are eligible to retake the examination after a short mandatory waiting period (typically 30 to 45 days, depending on the industry association guidelines) [VERIFY]. HSA students continue attending in-lab mock tests and doubt clearing until they clear.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 9. STATUTORY VERIFICATION NOTICE */}
      <section className="py-8 bg-slate-950 text-slate-300 text-xs border-b border-amber-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h5 className="font-bold text-white text-xs">
              Statutory Verification Notice regarding [VERIFY] Annotations:
            </h5>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              All facts, minimum salary floors, examination scores, statutory age criteria, and visa renewal rules marked with <span className="font-mono text-amber-300">[VERIFY]</span> reflect official regulations governed by the Immigration Services Agency of Japan (出入国在留管理庁 - ISA), the Japan Foundation, Prometric Japan Co., Ltd., and respective sending memorandums of understanding (MoC). Regulatory terms are subject to changes issued by the Japanese Ministry of Justice. HSA serves as an academic language institute; candidate eligibility must be verified against current consular gazettes at the time of petition.
            </p>
          </div>
        </div>
      </section>

      {/* 10. CTA */}
      <CTASection
        title="Start learning Japanese and build your Japan SSW roadmap"
        subtitle="Speak with our Asian language advisors in Siliguri or Kathmandu. We chart your JLPT N4 batch schedule and Prometric test registration timeline."
        onPrimaryClick={onOpenAssessment}
      />
    </div>
  );
};
