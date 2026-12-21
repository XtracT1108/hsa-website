import React, { useState } from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import {
  Video,
  Sparkles,
  BarChart3,
  PlayCircle,
  Users,
  CheckCircle2,
  XCircle,
  Volume2,
  Mic,
  Monitor,
  Smartphone,
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  Award,
} from 'lucide-react';

interface HSALiveShowcaseProps {
  onOpenAssessment?: () => void;
  onBookDemo?: () => void;
  showComparison?: boolean;
}

export const HSALiveShowcase: React.FC<HSALiveShowcaseProps> = ({
  onOpenAssessment,
  onBookDemo,
  showComparison = true,
}) => {
  const [activeCallout, setActiveCallout] = useState<number | null>(null);

  const callouts = [
    {
      id: 1,
      tag: '01. Live Interactive Class',
      title: 'Capped at 10 Students',
      desc: 'Small cohorts with daily live face-to-face coaching. You speak every single session, with zero passive muted webinars.',
      badgeColor: 'bg-indigo-950 text-indigo-200 border-indigo-700',
      icon: Users,
    },
    {
      id: 2,
      tag: '02. AI Speaking Feedback',
      title: '24/7 Phoneme Evaluation',
      desc: 'Practice speaking between classes with instant acoustic cadence analysis, German vowel correction (ö, ä, ü), and pitch feedback.',
      badgeColor: 'bg-amber-950 text-amber-200 border-amber-700',
      icon: Mic,
    },
    {
      id: 3,
      tag: '03. Progress Tracking',
      title: 'Granular CEFR Dashboard',
      desc: 'Actionable analytics tracking your vocabulary retention (1,400+ words), grammatical accuracy, and mock Goethe test readiness.',
      badgeColor: 'bg-emerald-950 text-emerald-200 border-emerald-700',
      icon: BarChart3,
    },
    {
      id: 4,
      tag: '04. HD Lecture Vault',
      title: 'Permanent Revisions & Notes',
      desc: 'Never miss a concept due to hospital shift work or college exams. Timestamped class recordings and vocabulary flashcards available on phone & web.',
      badgeColor: 'bg-sky-950 text-sky-200 border-sky-700',
      icon: PlayCircle,
    },
  ];

  return (
    <>
      <section className="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden border-y border-white/10">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/30 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>The HSA Live Learning Ecosystem</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Live classes with a real teacher,{' '}
            <span className="text-amber-400 italic font-normal block sm:inline">
              supported by AI and LMS platform.
            </span>
          </h2>

          <div className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            <p className="font-medium text-white">
              HSA Live pairs daily small-batch coaching with our AI language lab on LMS platform.
            </p>
          </div>
        </div>

        {/* 1. VISUAL MOCKUP: LAPTOP & PHONE DISPLAY WITH ANNOTATED CALLOUTS */}
        <div className="relative max-w-5xl mx-auto mb-20 sm:mb-28">
          {/* Laptop Device Frame */}
          <div className="relative mx-auto max-w-4xl bg-slate-900 rounded-t-3xl border-t-4 border-x-4 border-slate-700 shadow-2xl p-2.5 sm:p-4">
            {/* Screen Bezel Header */}
            <div className="flex items-center justify-between px-3 py-1.5 bg-slate-950 rounded-t-xl border-b border-white/5 text-[11px] text-slate-400 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <div className="px-3 py-0.5 rounded-md bg-slate-900 text-slate-300 font-mono text-[10px] flex items-center gap-1.5 border border-white/5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>lms.hsacademia.in/live-classroom/batch-b1-04</span>
              </div>
              <div className="text-[10px] text-amber-400 font-medium">HSA Live Portal v2.4</div>
            </div>

            {/* Laptop Screen Inner Content (Mock LMS Dashboard) */}
            <div className="bg-slate-950 rounded-b-xl p-3 sm:p-5 border border-white/5 grid grid-cols-12 gap-3 sm:gap-4 min-h-[340px] sm:min-h-[440px]">
              {/* Left Mini Sidebar */}
              <div className="col-span-3 sm:col-span-3 bg-slate-900/80 rounded-xl p-2.5 border border-white/5 flex flex-col justify-between hidden sm:flex">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                    <div className="w-7 h-7 rounded-lg bg-indigo-900 text-amber-400 font-bold flex items-center justify-center text-xs">
                      H
                    </div>
                    <div className="text-[11px] font-bold text-white leading-none">
                      HSA Academy
                      <span className="block text-[9px] font-normal text-slate-400 mt-0.5">Student LMS</span>
                    </div>
                  </div>

                  <div className="space-y-1 text-[11px]">
                    <div className="px-2 py-1.5 rounded-lg bg-indigo-900/50 text-white font-semibold flex items-center gap-2 border border-indigo-500/30">
                      <Video className="w-3.5 h-3.5 text-amber-400" />
                      <span>Live Room</span>
                    </div>
                    <div className="px-2 py-1.5 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                      <Mic className="w-3.5 h-3.5" />
                      <span>AI Speech Lab</span>
                    </div>
                    <div className="px-2 py-1.5 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                      <BarChart3 className="w-3.5 h-3.5" />
                      <span>My Progress</span>
                    </div>
                    <div className="px-2 py-1.5 rounded-lg text-slate-400 hover:text-white flex items-center gap-2">
                      <PlayCircle className="w-3.5 h-3.5" />
                      <span>Recordings</span>
                    </div>
                  </div>
                </div>

                <div className="p-2 rounded-lg bg-slate-950/80 border border-white/5 text-[10px]">
                  <span className="text-slate-400 block">Enrolled Track:</span>
                  <span className="text-amber-300 font-bold">Goethe B1 Intensive</span>
                </div>
              </div>

              {/* Main LMS Dashboard Content Area */}
              <div className="col-span-12 sm:col-span-9 space-y-3">
                {/* 1. Live Class Video Grid (Target of Callout 1) */}
                <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-indigo-500/30 p-3">
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live Cohort B1-04 · Hospital Ward Dialogue (Pflege)
                    </span>
                    <span className="bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded text-[10px] border border-indigo-800">
                      8 / 10 Students Present
                    </span>
                  </div>

                  {/* Simulated Video Feeds */}
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                    {/* Instructor Feed */}
                    <div className="col-span-2 relative rounded-lg overflow-hidden bg-slate-800 aspect-video border border-amber-500/40 flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent z-10" />
                      <div className="text-center z-20">
                        <span className="text-[11px] font-bold text-white block">Andrea Neussl</span>
                        <span className="text-[9px] text-amber-300">Native German Healthcare Faculty</span>
                      </div>
                      <span className="absolute top-1.5 left-1.5 z-20 text-[9px] bg-rose-600 text-white px-1.5 py-0.5 rounded font-mono uppercase">
                        Faculty
                      </span>
                    </div>

                    {/* Student 1 */}
                    <div className="relative rounded-lg overflow-hidden bg-slate-800 aspect-video flex items-center justify-center border border-white/5">
                      <span className="text-[10px] text-slate-300">Deepshikha (Siliguri)</span>
                      <span className="absolute bottom-1 right-1 text-[8px] bg-slate-950/80 px-1 text-emerald-400">
                        Speaking
                      </span>
                    </div>

                    {/* Student 2 */}
                    <div className="relative rounded-lg overflow-hidden bg-slate-800 aspect-video flex items-center justify-center border border-white/5">
                      <span className="text-[10px] text-slate-300">Rohan (Hyderabad)</span>
                    </div>
                  </div>
                </div>

                {/* 2. Middle Row: AI Speech Lab + Progress Metrics (Target of Callout 2 & 3) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {/* AI Speech Lab Box */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-amber-500/30 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-amber-300 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        AI Speaking & Phoneme Lab
                      </span>
                      <span className="text-emerald-400 font-mono text-[10px] font-bold">94% Score</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-950 border border-white/5 text-[10px] space-y-1">
                      <div className="text-slate-300 italic">&ldquo;Guten Tag, wie geht es Ihnen heute?&rdquo;</div>
                      <div className="flex items-center justify-between text-[9px] text-slate-400 pt-0.5">
                        <span>Cadence: <strong>Fluent B1</strong></span>
                        <span className="text-emerald-400">Uvular /r/ &uml; Perfect</span>
                      </div>
                    </div>
                  </div>

                  {/* Progress & CEFR Mastery Tracker */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/30 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-emerald-300 flex items-center gap-1">
                        <BarChart3 className="w-3.5 h-3.5 text-emerald-400" />
                        CEFR Milestone Tracking
                      </span>
                      <span className="text-slate-400 font-mono text-[10px]">Level B1</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] text-slate-300">
                        <span>Vocabulary Retention (1,420 words)</span>
                        <span className="font-bold text-emerald-400">82%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full w-[82%]" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Bottom Row: High-Def Lecture Vault (Target of Callout 4) */}
                <div className="p-2.5 sm:p-3 rounded-xl bg-slate-900 border border-sky-500/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-sky-950 text-sky-400 border border-sky-800">
                      <PlayCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold text-white text-[11px] block">
                        Recent Session 42: Akkusativ vs Dativ in Clinical Reports
                      </span>
                      <span className="text-[10px] text-slate-400">
                        Recorded yesterday · 1h 24m · Includes downloadable PDF vocabulary sheet
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-sky-400 hover:text-sky-300 cursor-pointer">
                    Watch Recording &rarr;
                  </span>
                </div>
              </div>
            </div>

            {/* Laptop Base Stand */}
            <div className="h-3 sm:h-4 bg-slate-800 rounded-b-xl mx-auto w-[65%] shadow-xl border-t border-slate-700" />
          </div>

          {/* OVERLAPPING PHONE MOCKUP (Overlapping the bottom-right corner) */}
          <div className="absolute -bottom-6 right-1 sm:-bottom-10 sm:right-6 lg:-right-4 w-36 sm:w-56 bg-slate-900 rounded-3xl border-3 sm:border-4 border-slate-700 shadow-2xl p-1.5 sm:p-2 z-20 transition-transform duration-300 hover:scale-105">
            {/* Phone Screen */}
            <div className="bg-slate-950 rounded-2xl p-2.5 sm:p-3 border border-white/10 space-y-2 text-white">
              {/* Dynamic Island / Notch */}
              <div className="w-10 sm:w-14 h-2.5 sm:h-3 bg-black rounded-full mx-auto mb-1" />

              <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-slate-400">
                <span className="font-bold text-amber-400">HSA Mobile LMS</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {/* Mobile AI Practice Card */}
              <div className="p-1.5 sm:p-2 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                <div className="flex items-center justify-between text-[8px] sm:text-[9px]">
                  <span className="font-semibold text-slate-200">Speaking Drill</span>
                  <span className="text-emerald-400 font-bold">95%</span>
                </div>
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-xs">
                  <Mic className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
                <span className="text-[7px] sm:text-[8px] text-slate-400 block text-center">Tap to speak</span>
              </div>

              {/* Mobile Progress Bar */}
              <div className="p-1.5 sm:p-2 rounded-xl bg-slate-900 border border-white/5 space-y-1 text-[8px] sm:text-[9px]">
                <div className="flex justify-between text-slate-300">
                  <span>Goethe B1</span>
                  <span className="text-amber-400 font-bold">78%</span>
                </div>
                <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 w-[78%]" />
                </div>
              </div>
            </div>
          </div>

          {/* 4 ANNOTATED CALLOUT BADGES HIGHLIGHTING THE ARCHITECTURE */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-12 sm:mt-16">
            {callouts.map((call) => {
              const IconComp = call.icon;
              return (
                <div
                  key={call.id}
                  className={`p-4 rounded-2xl bg-slate-900/90 border transition-all duration-200 hover:-translate-y-1 ${
                    activeCallout === call.id
                      ? 'border-amber-400 shadow-lg shadow-amber-400/10'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                  onMouseEnter={() => setActiveCallout(call.id)}
                  onMouseLeave={() => setActiveCallout(null)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-lg bg-slate-800 text-amber-400 border border-white/10">
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-amber-400">
                      {call.tag}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{call.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{call.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>

      {/* 2. THE COMPARISON TABLE (STANDARD VS HSA) - LIGHT BACKGROUND COLOR */}
      {showComparison && (
        <section className="py-16 sm:py-24 bg-amber-50/40 text-slate-900 border-y border-amber-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 px-3 py-1 rounded-full shadow-xs">
                Standard vs HSA
              </span>
              <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-slate-950">
                <span className="relative inline-block px-4 py-1.5 bg-gradient-to-r from-amber-200 via-amber-300 to-amber-200 text-amber-950 rounded-xl border border-amber-400 shadow-sm">
                  {CONTENT.hsaLive.comparison.title}
                </span>
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 font-medium">
                {CONTENT.hsaLive.comparison.subtitle}
              </p>
            </div>

            <div className="sm:hidden text-[11px] text-amber-900 text-center mb-2.5 flex items-center justify-center gap-1.5 font-medium">
              <span>&larr; Swipe table horizontally to compare &rarr;</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-slate-200 bg-white shadow-xl">
              <table className="w-full text-sm sm:text-base text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-950 text-white uppercase text-xs tracking-wider">
                    <th className="p-4 sm:p-5 w-1/4 font-bold">Category</th>
                    <th className="p-4 sm:p-5 w-3/8 text-slate-300 font-semibold">Typical Online Classes</th>
                    <th className="p-4 sm:p-5 w-3/8 text-amber-300 font-bold bg-emerald-950 border-l border-emerald-600">
                      HSA Live Cohort (Max 10)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CONTENT.hsaLive.comparison.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-amber-50/40 transition-colors">
                      <td className="p-4 sm:p-5 font-bold text-slate-900 text-sm sm:text-base align-middle bg-slate-50/50">
                        {row.feature}
                      </td>
                      <td className="p-4 sm:p-5 text-slate-600 text-xs sm:text-sm leading-relaxed align-middle">
                        <div className="flex items-start gap-2.5">
                          <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-500 shrink-0 mt-0.5" />
                          <span>{row.typical}</span>
                        </div>
                      </td>
                      <td className="p-4 sm:p-5 text-slate-900 text-xs sm:text-sm leading-relaxed bg-emerald-50/60 border-l border-emerald-200 align-middle">
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="font-semibold text-slate-950">{row.hsaLive}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
