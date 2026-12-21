import React, { useState } from 'react';
import {
  Calculator,
  Volume2,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  TrendingUp,
  Award,
  Globe2,
  Clock,
  Euro,
  RefreshCw,
} from 'lucide-react';

/**
 * 1. German Ausbildung Stipend & Savings Calculator
 */
export const StipendCalculator: React.FC = () => {
  const [sector, setSector] = useState<'nursing' | 'it' | 'hotel' | 'craft'>('nursing');
  const [cityTier, setCityTier] = useState<'medium' | 'large' | 'small'>('medium');

  const sectorData = {
    nursing: {
      name: 'General Healthcare Nursing (Pflegefachmann/-frau)',
      y1: 1250,
      y2: 1350,
      y3: 1450,
      note: 'Highest regulated stipends in Germany. Often includes subsidized hospital staff accommodation.',
    },
    it: {
      name: 'IT Systems & Software Development (Fachinformatiker)',
      y1: 1050,
      y2: 1180,
      y3: 1300,
      note: 'High demand in industrial hubs like Stuttgart, Munich, Leipzig.',
    },
    hotel: {
      name: 'Hospitality & Culinary Arts (Hotelfachmann)',
      y1: 980,
      y2: 1100,
      y3: 1220,
      note: 'Free or subsidized meals during shifts, seasonal bonuses.',
    },
    craft: {
      name: 'Electrical & Mechatronics (Mechatroniker)',
      y1: 1080,
      y2: 1190,
      y3: 1320,
      note: 'Strong German union collective bargaining agreements (Tarifvertrag).',
    },
  };

  const current = sectorData[sector];

  const cityDeductions = {
    small: { rent: 350, food: 220, insurance: 110, transport: 49 },
    medium: { rent: 450, food: 250, insurance: 110, transport: 49 },
    large: { rent: 620, food: 280, insurance: 110, transport: 49 },
  };

  const expenses = cityDeductions[cityTier];
  const totalLiving = expenses.rent + expenses.food + expenses.insurance + expenses.transport;
  const netMonthlyYear1 = current.y1 - 180; // approximate social security deduction
  const monthlySavingsYear1 = Math.max(0, netMonthlyYear1 - totalLiving);

  return (
    <div className="bg-white rounded-2xl border border-amber-900/10 shadow-md p-6 sm:p-8">
      <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-amber-700 mb-2">
        <Calculator className="w-4 h-4" />
        <span>Official German Tariff Calculator</span>
      </div>
      <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
        Estimate Your Ausbildung Monthly Income & Living Expenses
      </h3>
      <p className="text-sm text-slate-600 mt-1">
        In Germany's dual vocational system, the training employer pays you a monthly salary from day one. You pay zero tuition.
      </p>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Select Ausbildung Field
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'nursing', label: 'Nursing & Care' },
              { id: 'it', label: 'IT & Software' },
              { id: 'hotel', label: 'Hospitality' },
              { id: 'craft', label: 'Mechatronics' },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSector(s.id as any)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-all ${
                  sector === s.id
                    ? 'border-indigo-900 bg-indigo-950 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
            Living City Category
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'small', label: 'Small Town', hint: 'Chemnitz, Jena' },
              { id: 'medium', label: 'Mid City', hint: 'Dresden, Leipzig' },
              { id: 'large', label: 'Metro', hint: 'Berlin, Frankfurt' },
            ].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCityTier(c.id as any)}
                className={`p-2 text-xs font-medium rounded-lg border text-left transition-all ${
                  cityTier === c.id
                    ? 'border-amber-600 bg-amber-50 text-amber-950 ring-1 ring-amber-500'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
                }`}
              >
                <div className="font-semibold">{c.label}</div>
                <div className="text-[10px] text-slate-500 truncate">{c.hint}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results grid */}
      <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Year 1 Monthly Stipend</span>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">€{current.y1}</div>
          <span className="text-xs text-slate-500">~₹{(current.y1 * 92).toLocaleString()} / mo</span>
        </div>

        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Year 2 Monthly Stipend</span>
          <div className="text-2xl font-bold font-mono text-indigo-900 mt-1">€{current.y2}</div>
          <span className="text-xs text-slate-500">~₹{(current.y2 * 92).toLocaleString()} / mo</span>
        </div>

        <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-200">
          <span className="text-[11px] font-semibold text-emerald-800 uppercase tracking-wider">Year 3 Monthly Stipend</span>
          <div className="text-2xl font-bold font-mono text-emerald-900 mt-1">€{current.y3}</div>
          <span className="text-xs text-emerald-700">~₹{(current.y3 * 92).toLocaleString()} / mo</span>
        </div>
      </div>

      {/* Living cost breakdown note */}
      <div className="mt-4 p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div>
          <span className="font-semibold text-amber-950">Estimated monthly living expense in this tier: </span>
          <span className="font-mono font-bold text-slate-900">~€{totalLiving}/month</span>
          <span className="text-slate-600"> (incl. room rent €{expenses.rent}, food €{expenses.food}, Deutschland-Ticket transport €49)</span>
        </div>
        <div className="text-emerald-800 font-bold bg-white px-3 py-1 rounded-full border border-emerald-300 shrink-0">
          Estimated Net Savings: ~€{monthlySavingsYear1}/mo
        </div>
      </div>
      <p className="text-[11px] text-slate-400 mt-2">
        * Based on current German collective wage tariffs (Tarifvertrag) under Section 16a of the German Residence Act. Net amounts vary with individual tax bracket.
      </p>
    </div>
  );
};

/**
 * 2. Goethe & telc Level Finder Interactive Tool
 */
export const LevelFinderQuiz: React.FC<{ onComplete: (level: string) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      q: 'Have you studied German before?',
      options: [
        { text: 'Never. Complete beginner, starting fresh from the alphabet.', pts: 0 },
        { text: 'A few phrases or self-study on apps like Duolingo.', pts: 1 },
        { text: 'Completed formal A1 or A2 courses at an institute.', pts: 2 },
        { text: 'Passed B1 exam and need B2 for hospital/nursing registration.', pts: 3 },
      ],
    },
    {
      q: 'Can you introduce yourself and ask for simple directions in German?',
      options: [
        { text: 'No, not yet.', pts: 0 },
        { text: 'I know words like "Guten Tag", "Danke", and numbers 1-20.', pts: 1 },
        { text: 'Yes, I can order food, buy tickets, and talk about my daily routine.', pts: 2 },
        { text: 'Yes, I can easily engage in spontaneous conversations about work and hobbies.', pts: 3 },
      ],
    },
    {
      q: 'What is your timeline for reaching Europe or Japan?',
      options: [
        { text: 'I have 12 to 18 months (I am in 11th/12th or starting college).', pts: 0 },
        { text: 'Within 9 to 12 months (e.g., Autumn intake in Germany).', pts: 1 },
        { text: 'As fast as possible (intensive 4 to 6 months fast-track).', pts: 2 },
      ],
    },
  ];

  const handleSelect = (pts: number) => {
    const nextScore = score + pts;
    setScore(nextScore);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      let recommendedLevel = 'A1 Beginner Cohort';
      if (nextScore >= 6) recommendedLevel = 'B2 Professional Integration Cohort';
      else if (nextScore >= 4) recommendedLevel = 'B1 Intermediate Intensive';
      else if (nextScore >= 2) recommendedLevel = 'A2 Pre-Intermediate';
      onComplete(recommendedLevel);
    }
  };

  const handleReset = () => {
    setStep(0);
    setScore(0);
  };

  return (
    <div className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-6 sm:p-7">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-900">
          <HelpCircle className="w-4 h-4 text-amber-500" />
          <span>Interactive Diagnostic</span>
        </div>
        <span className="text-xs text-slate-500 font-mono">
          Step {step + 1} of {questions.length}
        </span>
      </div>

      <h4 className="text-lg font-serif font-bold text-slate-900 mb-4">
        {questions[step].q}
      </h4>

      <div className="space-y-2.5">
        {questions[step].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt.pts)}
            className="w-full text-left p-3.5 rounded-xl border border-slate-200 hover:border-indigo-600 hover:bg-indigo-50/50 transition-all text-sm text-slate-800 font-medium flex items-center justify-between group cursor-pointer"
          >
            <span>{opt.text}</span>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-900 group-hover:translate-x-0.5 transition-all" />
          </button>
        ))}
      </div>

      {step > 0 && (
        <button
          onClick={handleReset}
          className="mt-4 text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Restart diagnostic</span>
        </button>
      )}
    </div>
  );
};
