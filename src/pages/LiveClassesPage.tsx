import React from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import { HSALiveShowcase } from '../components/HSALiveShowcase';
import { LiveClassesProgrammesSection } from '../components/GermanProgrammesSection';
import { HofstedeChart } from '../components/HofstedeChart';
import {
  Sparkles,
  Clock,
  ShieldCheck,
  BookOpen,
  MessageSquare,
  Lightbulb,
  Globe2,
} from 'lucide-react';

interface LiveClassesPageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const LiveClassesPage: React.FC<LiveClassesPageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  const levels = [
    {
      level: 'A1',
      title: 'Beginner Breakthrough',
      hours: '80 – 100 Hours',
      timeline: '6 – 8 Weeks',
      focus: 'Pronunciation, basic greetings, shopping, introducing family, simple present tense, numbers and daily routines.',
      exam: 'Goethe-Zertifikat A1 / telc Deutsch A1',
      badge: 'Foundation',
    },
    {
      level: 'A2',
      title: 'Elementary Fluency',
      hours: '100 – 120 Hours',
      timeline: '8 – 10 Weeks',
      focus: 'Past tense (Perfekt), subordinate clauses (weil, dass), expressing preferences, giving directions, workplace basics.',
      exam: 'Goethe-Zertifikat A2 / telc Deutsch A2',
      badge: 'Conversational',
    },
    {
      level: 'B1',
      title: 'Intermediate Autonomy',
      hours: '140 – 160 Hours',
      timeline: '10 – 12 Weeks',
      focus: 'Complex opinions, arguing viewpoints, job interviews, letter writing. Essential foundation leading to mandatory B2 level.',
      exam: 'Goethe-Zertifikat B1 / telc Deutsch B1',
      badge: 'Intermediate Milestone',
    },
    {
      level: 'B2',
      title: 'Professional Integration',
      hours: '160 – 180 Hours',
      timeline: '12 – 14 Weeks',
      focus: 'Mandatory requirement for German Ausbildung and healthcare licensure. Pflegedeutsch, shop-floor dialogue, and direct ward/workplace readiness.',
      exam: 'Goethe-Zertifikat B2 / telc Deutsch B2 Pflege',
      badge: 'Mandatory for Ausbildung',
    },
    {
      level: 'C1',
      title: 'Autonomous Fluency',
      hours: '180 – 200 Hours',
      timeline: '14 – 16 Weeks',
      focus: 'Medical doctors (Fachsprachprüfung), academic university research, nuanced idiomatic German.',
      exam: 'Goethe-Zertifikat C1 / telc Deutsch C1 Hochschule',
      badge: 'Physicians & Tech',
    },
  ];

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Live German & Japanese Classes (Max 10) | HSA Siliguri"
        description="Interactive live language classes from Siliguri and online — capped at 10 learners per batch with daily speaking drills and our upcoming affordable LMS."
        path="/live-classes"
        ogImage="/images/og-german-siliguri.jpg"
        ogImageAlt="Live language classes in small cohorts of 10 at HSA Siliguri"
        faqs={CONTENT.faqs.liveClasses}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                Max 10 Learners Per Batch · Live &amp; Affordable LMS
              </p>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Live classes where you{' '}
                <span className="text-[#2563EB]">
                  actually get to speak.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed max-w-2xl">
                No giant 50-person Zoom lectures where you stay on mute. Our squads are capped at 10 so you talk, laugh, make mistakes, and master real communication skills every single class.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <a
                  href="#/openings"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md flex items-center justify-center gap-2 text-center"
                >
                  <Sparkles className="w-4 h-4 text-[#FBBF24] shrink-0" />
                  <span>View Current Openings</span>
                </a>

                {onOpenBrochure && (
                  <button
                    onClick={onOpenBrochure}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-blue-900 shrink-0" />
                    <span>Download Curriculum & Schedules</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Capped at 10</span>
                  <span className="text-slate-500">Maximum Batch Size</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Andrea Neussl</span>
                  <span className="text-slate-500">Native German Faculty</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">AI Lab</span>
                  <span className="text-slate-500">Daily Phoneme Feedback</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <ImageSlot
                  slot="live-class"
                  alt="HSA live interactive cohort session on screen with small group"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="p-4 bg-slate-950 text-white text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Goethe-Institut & telc Exam Curriculum</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">Siliguri & Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE THREE PEDAGOGICAL PILLARS OF OUR CLASSROOM */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
              Teaching Methodology
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-900 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">Active Speaking Time (60%)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Every student speaks in pair drills, role plays and inputs from the instructor.
              </p>
            </Card>

            <Card className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">Culture Modules from Day One</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Punctuality is professional identity. We teach workplace norms alongside accusative and dative cases.
              </p>
            </Card>

            <Card className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">AI-Assisted Continuous Practice</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Use our AI voice simulator as your personal trainer. Also track and monitor your progress.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 2B. CAPACITY BUILDING LIVE CLASSES & HOFSTEDE CULTURAL DIAGRAM */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-y border-[#0F172A]/10" id="capacity-building">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Beyond Language · Live Capacity Building Classes
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A] leading-tight">
              Language opens doors. Capacity building helps you thrive.
            </h2>
            <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed">
              Alongside German and Japanese classes, we run dedicated live capacity building sessions so you arrive ready for real global workplaces.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-3xl p-6 border border-[#0F172A]/10 space-y-3 editorial-card">
              <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">Communication Skills</h3>
              <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed">
                Speak up confidently in team meetings, patient handovers, and interviews.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#0F172A]/10 space-y-3 editorial-card">
              <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] text-[#B45309] flex items-center justify-center">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">Articulate Your Thoughts</h3>
              <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed">
                Organize ideas clearly, answer thoughtfully, and express opinions with structure.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#0F172A]/10 space-y-3 editorial-card">
              <div className="w-11 h-11 rounded-2xl bg-[#F0FDFA] text-[#0F766E] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">Value of Punctuality</h3>
              <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed">
                Respect deadlines, shift timings, and promises — trust abroad starts with being on time.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#0F172A]/10 space-y-3 editorial-card">
              <div className="w-11 h-11 rounded-2xl bg-[#ECFDF5] text-[#0F766E] flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">Culture &amp; Adaptation</h3>
              <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed">
                Navigate direct feedback, personal space, and workplace norms in Germany &amp; Japan.
              </p>
            </div>
          </div>

          {/* Interactive Hofstede Diagram */}
          <HofstedeChart />
        </div>
      </section>

      {/* 3. STRUCTURED PATHWAYS (GERMAN LANGUAGE PROGRAMMES) */}
      <LiveClassesProgrammesSection
        onOpenAssessment={onOpenAssessment}
        onOpenBrochure={onOpenBrochure}
      />

      {/* 4. HSA LIVE ECOSYSTEM: LAPTOP & PHONE MOCKUP WITH ANNOTATIONS & LIGHT COMPARISON TABLE */}
      <HSALiveShowcase
        onOpenAssessment={onOpenAssessment}
        onBookDemo={onOpenAssessment}
      />

      {/* 5. CEFR LEVELS A1 TO C1 EXPLAINED (GOETHE STYLE) */}
      <section className="py-16 sm:py-20 bg-white border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Standardized Curriculum
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              European Language Framework (CEFR) Levels
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Clear learning targets aligned with Goethe-Institut, telc, and ÖSD examinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {levels.map((lvl) => (
              <div
                key={lvl.level}
                className="p-6 rounded-2xl bg-amber-50/20 border border-slate-200 hover:border-indigo-400 transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-serif font-bold text-indigo-950">{lvl.level}</span>
                    <span className="text-[10px] font-bold bg-indigo-50 text-indigo-900 px-2 py-0.5 rounded-full font-mono">
                      {lvl.badge}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{lvl.title}</h4>
                  <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-600" />
                      {lvl.hours}
                    </span>
                    <span>&bull;</span>
                    <span>{lvl.timeline}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{lvl.focus}</p>
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  <strong>Certification:</strong> {lvl.exam}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
