import React, { useState } from 'react';
import { Globe2, AlertCircle, Lightbulb } from 'lucide-react';

interface HofstedeDimension {
  key: string;
  label: string;
  short: string;
  india: number;
  germany: number;
  japan: number;
  whyStruggle: string;
  tip: string;
}

const DIMENSIONS: HofstedeDimension[] = [
  {
    key: 'pdi',
    label: 'Power Distance',
    short: 'Hierarchy',
    india: 77,
    germany: 35,
    japan: 54,
    whyStruggle:
      'In India, students are used to waiting for instructions from seniors. In Germany, bosses expect you to speak up, question politely, and work independently. In Japan, hierarchy is subtle and expressed through polite language (Keigo).',
    tip: 'Practice asking clarifying questions respectfully and owning your tasks without waiting to be told twice.',
  },
  {
    key: 'idv',
    label: 'Individualism',
    short: 'Me vs. We',
    india: 48,
    germany: 67,
    japan: 46,
    whyStruggle:
      'Moving from close-knit Indian families to Germany can feel lonely at first — people value privacy and directness over constant group check-ins. In Japan, harmony inside the team matters deeply.',
    tip: 'Build routines early, respect personal boundaries, and stay connected with local peer groups.',
  },
  {
    key: 'mas',
    label: 'Achievement Drive',
    short: 'Competition',
    india: 56,
    germany: 66,
    japan: 95,
    whyStruggle:
      'Japan places an exceptionally high value on perfection, pride in craft, and attention to detail. Students used to "jugaad" or last-minute fixes can get stressed by strict quality standards.',
    tip: 'Slow down, double-check details, and take pride in doing small things accurately every time.',
  },
  {
    key: 'uai',
    label: 'Uncertainty Avoidance',
    short: 'Rules & Timing',
    india: 40,
    germany: 65,
    japan: 92,
    whyStruggle:
      'This is the #1 culture shock! India thrives on flexibility ("adjust kar lenge"). Germany and Japan run on strict punctuality, written rules, and advance planning — arriving 5 minutes late is seen as disrespectful.',
    tip: 'Treat 5–10 minutes early as "on time." Follow schedules, checklists, and written processes.',
  },
  {
    key: 'lto',
    label: 'Long-Term Orientation',
    short: 'Long View',
    india: 51,
    germany: 83,
    japan: 88,
    whyStruggle:
      'German and Japanese employers invest in long-term mastery rather than quick shortcuts. Students looking for instant results can lose patience during language and training stages.',
    tip: 'Think in 3–5 year career growth, not just your first paycheck.',
  },
  {
    key: 'ivr',
    label: 'Indulgence',
    short: 'Expression',
    india: 26,
    germany: 40,
    japan: 42,
    whyStruggle:
      'In Germany, work hours are super focused, while weekends and personal rest are fiercely protected. Understanding when to be serious and how to communicate openly prevents burnout.',
    tip: 'Keep clear boundaries between focused work time and proper rest.',
  },
];

export const HofstedeChart: React.FC = () => {
  const [selectedKey, setSelectedKey] = useState<string>('uai');
  const active = DIMENSIONS.find((d) => d.key === selectedKey) || DIMENSIONS[3];

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#0F172A]/10 shadow-[0_3px_0_rgba(18,24,43,0.06)] space-y-8">
      {/* Header & Legend */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0F172A]/10 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
            <Globe2 className="w-4 h-4" />
            <span>Hofstede Cultural Dimensions (0–100 Scale)</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
            India vs. Germany vs. Japan
          </h3>
          <p className="text-xs sm:text-sm text-[#0F172A]/70">
            Click any dimension to see why students struggle when moving abroad — and how we prepare you.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold shrink-0">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#2563EB]" />
            <span>India</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#2563EB]" />
            <span>Germany</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#0D9488]" />
            <span>Japan</span>
          </span>
        </div>
      </div>

      {/* Interactive Grouped Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          {DIMENSIONS.map((dim) => {
            const isActive = dim.key === selectedKey;
            return (
              <button
                key={dim.key}
                type="button"
                onClick={() => setSelectedKey(dim.key)}
                className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F8FAFC] border-[#2563EB] shadow-sm'
                    : 'bg-white border-[#0F172A]/10 hover:border-[#2563EB]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-sm font-display font-bold text-[#0F172A]">
                    {dim.label}
                  </span>
                  <span className="text-[11px] font-mono text-[#0F172A]/55">
                    {dim.short}
                  </span>
                </div>

                <div className="space-y-1.5">
                  {/* India */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-medium w-14 text-[#0F172A]/70 shrink-0">India</span>
                    <div className="flex-1 h-2.5 bg-[#0F172A]/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                        style={{ width: `${dim.india}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#2563EB] w-7 text-right">
                      {dim.india}
                    </span>
                  </div>

                  {/* Germany */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-medium w-14 text-[#0F172A]/70 shrink-0">Germany</span>
                    <div className="flex-1 h-2.5 bg-[#0F172A]/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#2563EB] rounded-full transition-all duration-500"
                        style={{ width: `${dim.germany}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#2563EB] w-7 text-right">
                      {dim.germany}
                    </span>
                  </div>

                  {/* Japan */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-medium w-14 text-[#0F172A]/70 shrink-0">Japan</span>
                    <div className="flex-1 h-2.5 bg-[#0F172A]/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0D9488] rounded-full transition-all duration-500"
                        style={{ width: `${dim.japan}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono font-bold text-[#0D9488] w-7 text-right">
                      {dim.japan}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Dimension Explanation Panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <div className="p-6 sm:p-7 rounded-3xl bg-[#0F172A] text-white space-y-5">
            <div className="space-y-1">
              <p className="text-xs font-mono font-semibold text-[#FBBF24]">
                Selected Dimension · {active.short}
              </p>
              <h4 className="text-2xl font-display font-bold text-white">
                {active.label}
              </h4>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="p-3 rounded-2xl bg-white/10">
                <span className="block text-[10px] text-white/65">India</span>
                <span className="font-mono text-xl font-bold text-[#FF8A70]">{active.india}</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/10">
                <span className="block text-[10px] text-white/65">Germany</span>
                <span className="font-mono text-xl font-bold text-[#8BA3FF]">{active.germany}</span>
              </div>
              <div className="p-3 rounded-2xl bg-white/10">
                <span className="block text-[10px] text-white/65">Japan</span>
                <span className="font-mono text-xl font-bold text-[#5EEAD4]">{active.japan}</span>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FF8A70]">
                <AlertCircle className="w-4 h-4" />
                <span>Why students struggle</span>
              </div>
              <p className="text-sm text-[#F8FAFC]/85 leading-relaxed">
                {active.whyStruggle}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FBBF24]">
                <Lightbulb className="w-4 h-4" />
                <span>How HSA trains you</span>
              </div>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                {active.tip}
              </p>
            </div>
          </div>

          <p className="text-[11px] text-[#0F172A]/50 leading-relaxed px-1">
            Benchmark scores based on Hofstede Insights national culture dimensions (classic 0–100 index).
          </p>
        </div>
      </div>
    </div>
  );
};
