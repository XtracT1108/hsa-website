import React, { useState } from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import {
  Globe2,
  Sparkles,
  CheckCircle2,
  BookOpen,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Building,
  HeartPulse,
  Languages,
  Award,
  Users,
  Volume2,
  HelpCircle,
  Clock,
  Check,
} from 'lucide-react';

interface HebrewPageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const HebrewPage: React.FC<HebrewPageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  const [selectedPhrase, setSelectedPhrase] = useState(0);

  const samplePhrases = [
    {
      hebrew: 'שלום, קוראים לי אניטה',
      transliteration: 'Shalom, korim li Anita.',
      english: 'Hello, my name is Anita.',
      context: 'Self-Introduction & Greetings',
    },
    {
      hebrew: 'בוקר טוב, איך את מרגישה היום?',
      transliteration: 'Boker tov, eikh at margisha hayom?',
      english: 'Good morning, how are you feeling today?',
      context: 'Elderly Care & Patient Check-in',
    },
    {
      hebrew: 'בבקשה קחי את התרופה עם מים',
      transliteration: 'Bevakasha k’khi et ha-trufa im mayim.',
      english: 'Please take the medication with water.',
      context: 'Daily Medical Support & Caregiving',
    },
    {
      hebrew: 'תודה רבה, שיהיה לך יום נעים',
      transliteration: 'Toda raba, she-yihye lakh yom na’im.',
      english: 'Thank you very much, have a pleasant day.',
      context: 'Polite Conversational Sign-off',
    },
  ];

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Hebrew Language Classes | Spoken Hebrew & Caregiver Prep – HSA Siliguri"
        description="Learn spoken Hebrew (Ulpan method) and caregiving communication with HSA Siliguri for global mobility and bilateral G-to-G pathways."
        path="/hebrew"
        ogImage="/images/og-hebrew-classes.jpg"
        ogImageAlt="Hebrew language classes at HSA Siliguri"
        faqs={CONTENT.faqs.hebrew}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                Israel G-to-G Career &amp; Language Pathway
              </p>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Spoken Hebrew for{' '}
                <span className="text-[#2563EB]">
                  global caregiving careers.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed max-w-2xl">
                Master the Alef-Bet and real Ulpan conversation for official Government-to-Government (G-to-G) drives in Israel (NSDC &amp; PIBA) — taught in small, energetic batches of 10.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={onOpenAssessment}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-sky-950 hover:bg-slate-950 shadow-md cursor-pointer flex items-center justify-center gap-2 text-center transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Join Upcoming Hebrew Cohort</span>
                </button>

                {onOpenBrochure && (
                  <button
                    onClick={onOpenBrochure}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-amber-800 shrink-0" />
                    <span>Download Hebrew Pathway Guide</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Alef-Bet &amp; Ulpan</span>
                  <span className="text-slate-500">Communicative Speech</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">G-to-G Framework</span>
                  <span className="text-slate-500">NSDC &amp; PIBA Regulated</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Max 10</span>
                  <span className="text-slate-500">Interactive Cohort Size</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <ImageSlot
                  slot="hebrew-hero"
                  alt="Students in Siliguri practicing Hebrew alphabet Alef-Bet and conversational Ulpan drills in modern language lab"
                  className="w-full h-80 sm:h-96 object-cover"
                  priority={true}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY LEARN HEBREW IN SILIGURI */}
      <section className="py-16 bg-[#faf8f5] border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-sky-800 tracking-widest uppercase">
              Targeted Language Preparation
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-900 mt-2">
              Why Learn Hebrew with HSA in Siliguri?
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              The Government of India (via NSDC) and the Government of Israel (via PIBA) operate legal, transparent bilateral hiring agreements for caregivers and skilled workers. Conversational Hebrew is the decisive differentiator during interview rounds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 bg-white border border-slate-200/80 shadow-xs rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center text-sky-800 mb-4">
                <Languages className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900 mb-2">
                Ulpan Conversational Method
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rather than memorizing dry grammar, you learn through situational dialogues, audio roleplays, and daily spoken feedback designed to build rapid comfort in everyday Israeli life.
              </p>
            </Card>

            <Card className="p-6 bg-white border border-slate-200/80 shadow-xs rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800 mb-4">
                <HeartPulse className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900 mb-2">
                Specialized Caregiving Vocabulary
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Curriculum tailored for eldercare (Metaplot / Metaplim): terminology for patient assistance, diet, medical symptoms, emergency phrases, and compassionate bedside communication.
              </p>
            </Card>

            <Card className="p-6 bg-white border border-slate-200/80 shadow-xs rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800 mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900 mb-2">
                Ethical Academy · Zero Middlemen
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                HSA is purely an academic training institute. We do not act as agents or charge placement fees. Candidates apply directly through official government portals like NSDC Skill India.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PHRASE SIMULATOR */}
      <section className="py-16 bg-white border-b border-amber-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-sky-800 tracking-widest uppercase">
              HSA Language Lab Interactive Preview
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-2">
              Sample Spoken Hebrew Phrases Taught in Siliguri
            </h2>
            <p className="text-slate-600 mt-2 text-sm">
              Click through authentic spoken phrases from our caregiving and daily communication syllabus.
            </p>
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl border border-sky-900/40">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-8">
              {samplePhrases.map((phrase, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhrase(idx)}
                  className={`p-3 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                    selectedPhrase === idx
                      ? 'bg-sky-600 text-white shadow-md'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span className="block text-[10px] text-sky-300 font-mono mb-1">
                    Phrase 0{idx + 1}
                  </span>
                  <span className="truncate block">{phrase.context}</span>
                </button>
              ))}
            </div>

            <div className="bg-slate-950/80 rounded-2xl p-6 sm:p-8 border border-slate-800 text-center space-y-4">
              <span className="inline-block px-3 py-1 bg-sky-900/60 text-sky-300 rounded-full text-xs font-mono">
                {samplePhrases[selectedPhrase].context}
              </span>

              <div className="text-3xl sm:text-4xl font-serif font-bold text-sky-100 tracking-wide dir-rtl" dir="rtl">
                {samplePhrases[selectedPhrase].hebrew}
              </div>

              <div className="text-sm sm:text-base text-amber-300 font-mono">
                {samplePhrases[selectedPhrase].transliteration}
              </div>

              <div className="text-sm text-slate-300 max-w-md mx-auto">
                "{samplePhrases[selectedPhrase].english}"
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3 border-t border-slate-800 pt-4">
              <span className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-sky-400" />
                Audio phonetics coached daily in 10-student cohorts at Siliguri Language Lab
              </span>
              <button
                onClick={onOpenAssessment}
                className="text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-4 cursor-pointer"
              >
                Book a Free Trial Session →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SYLLABUS & CURRICULUM */}
      <section className="py-16 bg-[#faf8f5] border-b border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold text-sky-800 tracking-widest uppercase">
              Curriculum Overview
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-900 mt-2">
              Structured 4-Stage Hebrew Curriculum
            </h2>
            <p className="text-slate-600 mt-2">
              From absolute zero (learning the letters) to fluent conversational readiness for Israeli caregiving environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md inline-block">
                Stage 1 · Month 1
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Alef-Bet &amp; Reading
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                22 Hebrew consonants, vowels (Nikud), writing direction (right-to-left), and pronunciation drills to read standard medicine labels and room signs.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Print &amp; script recognition</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Phonetic vowel system</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md inline-block">
                Stage 2 · Month 2
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Conversational Ulpan
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Everyday dialogue: introducing yourself, family, numbers, time, weather, navigating cities, and shopping in Israel.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Active pair conversation</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> High-frequency vocabulary</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md inline-block">
                Stage 3 · Month 3
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Caregiving &amp; Eldercare
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Terminology for vital signs, wheelchair transfer, assistance with meals, bathing, medication schedule, and doctor appointments.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Medical &amp; daily care verbs</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Emergency phrase response</li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
              <div className="text-xs font-mono font-bold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md inline-block">
                Stage 4 · Month 4
              </div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                Cultural Coaching &amp; Interview
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Understanding Israeli household customs, Shabbat rules, Kosher dietary guidelines, and mock interviews for G-to-G screenings.
              </p>
              <ul className="text-xs text-slate-500 space-y-1.5 pt-2">
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Cultural orientation &amp; habits</li>
                <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Confidence &amp; speech simulation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQS SECTION */}
      <section className="py-16 bg-white border-b border-amber-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-sky-800 tracking-widest uppercase">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-2">
              Everything You Need to Know About Hebrew Classes in Siliguri
            </h2>
          </div>

          <div className="space-y-4">
            {CONTENT.faqs.hebrew.map((faq, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-[#faf8f5] border border-amber-900/10 space-y-2"
              >
                <h3 className="text-base font-serif font-bold text-slate-900 flex items-start gap-2.5">
                  <HelpCircle className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed pl-7">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STATUTORY DISCLAIMER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p>
            <strong>Official Advisory Notice:</strong> Himalayan Synergy Academia (HSA) is an academic language and vocational training institution. HSA is not a recruitment agency and does not guarantee employment or visas. Israel career opportunities under the bilateral framework are administered exclusively by the National Skill Development Corporation (NSDC) and the Population, Immigration and Border Authority (PIBA) of Israel.
          </p>
        </div>
      </div>

      {/* 7. CTA SECTION */}
      <CTASection
        title="Ready to Learn Hebrew in Siliguri?"
        subtitle="Speak with our language counselors in Siliguri or attend our online interactive demo."
        onPrimaryClick={onOpenAssessment}
        primaryActionLabel="Join Upcoming Hebrew Cohort"
      />
    </div>
  );
};
