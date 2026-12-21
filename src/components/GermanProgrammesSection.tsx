import React, { useState } from 'react';
import {
  GERMAN_PROGRAMMES,
  HEALTHCARE_PATHWAY_AFTER_B1,
  PROGRAMME_COMPARISON_ROWS,
  IMPORTANT_COURSE_INFO,
} from '../data/germanProgrammes';
import {
  Clock,
  Users,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
} from 'lucide-react';

interface ProgrammesProps {
  onOpenAssessment?: () => void;
  onOpenBrochure?: () => void;
}

/**
 * 1. COMPREHENSIVE SECTION FOR LIVE CLASSES & HOMEPAGE
 */
export const LiveClassesProgrammesSection: React.FC<ProgrammesProps> = ({
  onOpenAssessment,
}) => {
  const [activeTab, setActiveTab] = useState<string>('flagship');
  const activeProg = GERMAN_PROGRAMMES[activeTab] || GERMAN_PROGRAMMES.flagship;

  const tabs = [
    {
      id: 'flagship',
      label: 'Language Lab',
      time: '12 mos',
      target: 'A1–B2',
      activeClass: 'bg-[#FBBF24] text-[#0F172A] shadow-[0_3px_0_#D99B00]',
    },
    {
      id: 'foundationPlus',
      label: 'Foundation Plus',
      time: '~10 mos',
      target: 'A1–B1',
      activeClass: 'bg-[#2563EB] text-white shadow-[0_3px_0_#1E40AF]',
    },
    {
      id: 'professionalFlex',
      label: 'Professional Flex',
      time: '~10 mos',
      target: 'A1–B1',
      activeClass: 'bg-[#0D9488] text-white shadow-[0_3px_0_#007A57]',
    },
  ];

  const themeStyles: Record<string, {
    container: string;
    border: string;
    badgeClass: string;
    timelineCard: string;
    totalTimeBox: string;
    buttonClass: string;
  }> = {
    flagship: {
      container: 'bg-[#FFFBEB]',
      border: 'border-2 border-[#FBBF24]',
      badgeClass: 'bg-[#0F172A] text-[#FBBF24]',
      timelineCard: 'bg-white border-[#FBBF24]/50',
      totalTimeBox: 'bg-[#0F172A] text-[#FBBF24]',
      buttonClass: 'bg-[#0F172A] hover:bg-[#232D4D] text-white',
    },
    foundationPlus: {
      container: 'bg-[#EFF6FF]',
      border: 'border-2 border-[#2563EB]/40',
      badgeClass: 'bg-[#2563EB] text-white',
      timelineCard: 'bg-white border-[#2563EB]/25',
      totalTimeBox: 'bg-[#0F172A] text-white',
      buttonClass: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white',
    },
    professionalFlex: {
      container: 'bg-[#ECFDF5]',
      border: 'border-2 border-[#0D9488]/40',
      badgeClass: 'bg-[#0F766E] text-white',
      timelineCard: 'bg-white border-[#0D9488]/25',
      totalTimeBox: 'bg-[#0F172A] text-[#5EEAD4]',
      buttonClass: 'bg-[#0F766E] hover:bg-[#006F4F] text-white',
    },
  };

  const currentTheme = themeStyles[activeProg.id] || themeStyles.flagship;

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-[#0F172A]/10" id="programmes">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
            Pick Your Track
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
            German Language Programmes
          </h2>
          <p className="text-sm text-[#0F172A]/65">
            Max 10 learners per batch. Real speaking from day one.
          </p>
        </div>

        {/* 3-Programme Tab Switcher */}
        <div className="space-y-6">
          <div className="flex flex-wrap justify-center gap-2.5 p-2 bg-[#F8FAFC] rounded-2xl max-w-2xl mx-auto border border-[#0F172A]/10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex-1 text-center min-w-[140px] flex flex-col items-center justify-center gap-0.5 ${
                  activeTab === tab.id
                    ? tab.activeClass
                    : 'text-[#0F172A]/75 hover:text-[#0F172A] hover:bg-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] opacity-80 font-mono font-normal">
                  {tab.time} · {tab.target}
                </span>
              </button>
            ))}
          </div>

          {/* Active Programme Card */}
          <div className={`rounded-3xl p-6 sm:p-9 space-y-7 transition-all ${currentTheme.container} ${currentTheme.border}`}>
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#0F172A]/10">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span className={`px-2.5 py-1 rounded-lg ${currentTheme.badgeClass}`}>
                    {activeProg.badge}
                  </span>
                  <span className="text-[#0F172A]/65">
                    {activeProg.mode}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                  {activeProg.name}
                </h3>

                <p className="text-sm text-[#0F172A]/80 max-w-2xl leading-relaxed">
                  {activeProg.targetAudience}
                </p>
              </div>

              <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                <div className={`px-4 py-3 rounded-2xl text-left sm:text-right ${currentTheme.totalTimeBox}`}>
                  <span className="text-[10px] uppercase font-mono tracking-wider block opacity-75">
                    Duration
                  </span>
                  <span className="text-base font-bold block font-mono">
                    {activeProg.totalDuration}
                  </span>
                </div>

                {onOpenAssessment && (
                  <button
                    onClick={onOpenAssessment}
                    className={`w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap ${currentTheme.buttonClass}`}
                  >
                    Ask About This Track &rarr;
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-start">
              {/* Left Column */}
              <div className="md:col-span-7 space-y-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2.5 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#2563EB]" />
                    Who it&apos;s for
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#0F172A]/85">
                    {activeProg.audienceBullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-white/90 border border-[#0F172A]/10 space-y-1.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#2563EB]" />
                    Schedule
                  </h4>
                  <p className="text-sm text-[#0F172A] font-semibold">
                    {activeProg.schedule}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2.5 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                    What&apos;s included
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#0F172A]/85">
                    {activeProg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 p-2.5 bg-white/90 rounded-xl border border-[#0F172A]/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {activeProg.highlightNote && (
                  <div className="p-3.5 rounded-xl bg-[#F0FDFA] border border-[#2563EB]/30 text-xs sm:text-sm text-[#9A2810] font-medium flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{activeProg.highlightNote}</span>
                  </div>
                )}

                {activeProg.aiNote && (
                  <p className="text-xs text-[#0F172A]/65 italic">
                    {activeProg.aiNote}
                  </p>
                )}
              </div>

              {/* Right Column: Timeline */}
              <div className={`md:col-span-5 rounded-2xl p-5 border space-y-3 ${currentTheme.timelineCard}`}>
                <h4 className="text-sm font-display font-bold text-[#0F172A]">
                  Level-by-Level Timeline
                </h4>

                <div className="divide-y divide-[#0F172A]/10 text-sm">
                  {activeProg.timelines.map((tl) => (
                    <div key={tl.module} className="py-2.5 flex items-center justify-between">
                      <span className="font-bold text-[#0F172A] flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-[#0F172A] text-white text-xs font-mono font-bold flex items-center justify-center">
                          {tl.module}
                        </span>
                        <span>Level {tl.module}</span>
                      </span>
                      <span className="font-semibold text-[#0F172A]/80 font-mono text-xs">
                        {tl.duration}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-[#0F172A] text-white text-xs flex items-center justify-between font-mono">
                  <span>Total:</span>
                  <span className="text-[#FBBF24] font-bold">{activeProg.totalDuration}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="pt-4 space-y-5">
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A] text-center">
            Quick Comparison
          </h3>

          <div className="overflow-x-auto rounded-2xl border border-[#0F172A]/10 bg-white">
            <table className="w-full text-xs sm:text-sm text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="bg-[#0F172A] text-white text-xs uppercase tracking-wider">
                  <th className="p-3.5 sm:p-4">Feature</th>
                  <th className="p-3.5 sm:p-4 text-[#FBBF24]">Language Lab</th>
                  <th className="p-3.5 sm:p-4">Foundation Plus</th>
                  <th className="p-3.5 sm:p-4">Prof. Flex</th>
                  <th className="p-3.5 sm:p-4">Healthcare B2</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0F172A]/10">
                {PROGRAMME_COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-[#F8FAFC]/70 transition-colors">
                    <td className="p-3.5 sm:p-4 font-semibold text-[#0F172A]">
                      {row.feature}
                    </td>
                    <td className="p-3.5 sm:p-4 font-semibold text-[#0F172A] bg-[#FFFBEB]/60">
                      {row.flagship}
                    </td>
                    <td className="p-3.5 sm:p-4 text-[#0F172A]/80">{row.foundationPlus}</td>
                    <td className="p-3.5 sm:p-4 text-[#0F172A]/80">{row.profFlex}</td>
                    <td className="p-3.5 sm:p-4 text-[#0F766E] font-semibold">{row.healthcare}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Short Info Callout */}
        <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#0F172A]/10 space-y-3">
          <div className="flex items-center gap-2 text-[#0F172A] font-display font-bold text-base">
            <AlertCircle className="w-4 h-4 text-[#2563EB]" />
            <span>Good to know</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#0F172A]/75">
            {IMPORTANT_COURSE_INFO.map((info, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                <span>{info}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * 2. HEALTHCARE PAGE SPECIFIC SECTION
 */
export const HealthcareGermanSection: React.FC<ProgrammesProps> = ({
  onOpenAssessment,
}) => {
  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#0F172A]/10" id="healthcare-language-pathway">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#0F766E]">
            Clinical Language Track
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
            {HEALTHCARE_PATHWAY_AFTER_B1.title}
          </h2>
          <p className="text-sm text-[#0F172A]/70">
            {HEALTHCARE_PATHWAY_AFTER_B1.target}
          </p>
        </div>

        {/* 3 Stages Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HEALTHCARE_PATHWAY_AFTER_B1.stages.map((stg, idx) => (
            <div
              key={stg.stage}
              className="bg-[#F8FAFC] rounded-2xl p-6 border border-[#0F172A]/10 space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="w-8 h-8 rounded-lg bg-[#0F766E] text-white font-bold flex items-center justify-center">
                  0{idx + 1}
                </span>
                <span className="font-semibold text-[#0F766E]">{stg.duration}</span>
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">
                {stg.title}
              </h3>
              <ul className="text-xs sm:text-sm text-[#0F172A]/75 space-y-1.5">
                {stg.focus.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Formats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFBEB] rounded-2xl p-6 border-2 border-[#FBBF24] space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#0F172A]">Recommended for Nurses &amp; Physios</span>
              <span className="font-mono text-[#0F172A]/70">12 mos · A1–B2</span>
            </div>
            <h4 className="text-xl font-display font-bold text-[#0F172A]">
              HSA Language Lab (Siliguri)
            </h4>
            <p className="text-sm text-[#0F172A]/75">
              3 hours daily, 5 days/week in person. Time-bound path to B2 within 12–15 months with clinical roleplays and daily feedback.
            </p>
            {onOpenAssessment && (
              <button
                onClick={onOpenAssessment}
                className="text-xs font-bold text-[#0F172A] underline underline-offset-4 cursor-pointer"
              >
                Ask about Language Lab &rarr;
              </button>
            )}
          </div>

          <div className="bg-[#ECFDF5] rounded-2xl p-6 border border-[#0D9488]/30 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#0F766E]">For Other Working Professionals</span>
              <span className="font-mono text-[#0F172A]/70">~10 mos · A1–B1</span>
            </div>
            <h4 className="text-xl font-display font-bold text-[#0F172A]">
              Professional Flex Programme
            </h4>
            <p className="text-sm text-[#0F172A]/75">
              Built for professionals learning German for career growth and exploring Germany. <strong>Not advisable for nurses and physiotherapists</strong>, who need a time-bound 12–15 month program.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * 3. AUSBILDUNG PAGE SPECIFIC SECTION
 */
export const AusbildungGermanSection: React.FC<ProgrammesProps> = ({
  onOpenAssessment,
}) => {
  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#0F172A]/10" id="ausbildung-language-tracks">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
            Language Requirement
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
            German Pathways for Ausbildung
          </h2>
        </div>

        <div className="p-5 rounded-2xl bg-[#F0FDFA] border border-[#2563EB]/30 flex items-start gap-3.5">
          <AlertTriangle className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
          <p className="text-sm text-[#0F172A]/85">
            <strong>B2 German is mandatory for Ausbildung contracts</strong> — B1 is only an intermediate milestone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFBEB] rounded-2xl p-6 border-2 border-[#FBBF24] space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-[#0F172A]">In-Person · 12 Months (A1–B2)</p>
              <h3 className="text-xl font-display font-bold text-[#0F172A]">
                HSA Language Lab Programme
              </h3>
              <p className="text-sm text-[#0F172A]/75">
                3 hours daily, 5 days/week in Siliguri. Fastest route to B2 for technical &amp; healthcare Ausbildung.
              </p>
            </div>
            {onOpenAssessment && (
              <button
                onClick={onOpenAssessment}
                className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white text-xs sm:text-sm font-bold hover:bg-[#232D4D] cursor-pointer"
              >
                Apply for Language Lab &rarr;
              </button>
            )}
          </div>

          <div className="bg-[#EFF6FF] rounded-2xl p-6 border border-[#2563EB]/30 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-[#2563EB]">Live Online · ~10 Months (A1–B1)</p>
              <h3 className="text-xl font-display font-bold text-[#0F172A]">
                Foundation Plus Programme
              </h3>
              <p className="text-sm text-[#0F172A]/75">
                Steady live batches with LMS+ AI practice to build strong fundamentals up to B1 before B2 progression.
              </p>
            </div>
            {onOpenAssessment && (
              <button
                onClick={onOpenAssessment}
                className="w-full py-2.5 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-bold hover:bg-[#1D4ED8] cursor-pointer"
              >
                Apply for Foundation Plus &rarr;
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * 4. STUDIENKOLLEG & PUBLIC UNIVERSITIES SPECIFIC SECTION
 */
export const UniversityGermanSection: React.FC<ProgrammesProps> = ({
  onOpenAssessment,
}) => {
  return (
    <section className="py-14 sm:py-20 bg-white border-y border-[#0F172A]/10" id="university-language-tracks">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
            University Track
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
            German for Studienkolleg &amp; Public Universities
          </h2>
          <p className="text-sm text-[#0F172A]/70">
            Reach verified B1 or B2 German for tuition-free German public universities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFBEB] rounded-2xl p-6 border-2 border-[#FBBF24] space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-[#0F172A]">In-Person · 12 Months (A1–B2)</p>
              <h3 className="text-xl font-display font-bold text-[#0F172A]">
                HSA Language Lab Programme
              </h3>
              <p className="text-sm text-[#0F172A]/75">
                Daily 3-hour classroom immersion in Siliguri to hit B2 quickly for university deadlines.
              </p>
            </div>
            {onOpenAssessment && (
              <button
                onClick={onOpenAssessment}
                className="w-full py-2.5 rounded-xl bg-[#0F172A] text-white text-xs sm:text-sm font-bold hover:bg-[#232D4D] cursor-pointer"
              >
                Apply for Language Lab &rarr;
              </button>
            )}
          </div>

          <div className="bg-[#EFF6FF] rounded-2xl p-6 border border-[#2563EB]/30 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="text-xs font-mono font-bold text-[#2563EB]">Live Online · ~10 Months (A1–B1)</p>
              <h3 className="text-xl font-display font-bold text-[#0F172A]">
                Foundation Plus Programme
              </h3>
              <p className="text-sm text-[#0F172A]/75">
                Live classes plus LMS+ AI practice designed for students balancing school or college.
              </p>
            </div>
            {onOpenAssessment && (
              <button
                onClick={onOpenAssessment}
                className="w-full py-2.5 rounded-xl bg-[#2563EB] text-white text-xs sm:text-sm font-bold hover:bg-[#1D4ED8] cursor-pointer"
              >
                Apply for Foundation Plus &rarr;
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
