import React from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import { UniversityGermanSection } from '../components/GermanProgrammesSection';
import {
  GraduationCap,
  BookOpen,
  Sparkles,
  CheckCircle2,
  Building,
  School,
  FileCheck,
  ArrowRight,
  ShieldCheck,
  Award,
} from 'lucide-react';

interface StudienkollegPageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const StudienkollegPage: React.FC<StudienkollegPageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Studienkolleg Germany & Public University Admissions | Zero Tuition – HSA"
        description="Bridge from 12th standard to tuition-free German public universities. T-Kurs, M-Kurs, W-Kurs prep, APS support, and B2 German classes from Darjeeling."
        path="/studienkolleg"
        ogImage="/images/og-studienkolleg-germany.jpg"
        ogImageAlt="Studienkolleg Germany and public university academic pathway"
        faqs={CONTENT.faqs.studienkolleg}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                German Public Higher Education · Zero Tuition Fees
              </p>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Studienkolleg:{' '}
                <span className="text-[#2563EB]">
                  Your debt-free bridge to German universities.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed max-w-2xl">
                Skip the massive student loans. Because German high school runs 13 years, students finishing 12th grade take a one-year foundation year (Studienkolleg) and step straight into top public universities with <strong>free tuition</strong>.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={onOpenAssessment}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-indigo-900 hover:bg-indigo-950 shadow-md cursor-pointer flex items-center justify-center gap-2 text-center"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Evaluate My University Eligibility</span>
                </button>

                {onOpenBrochure && (
                  <button
                    onClick={onOpenBrochure}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-amber-800 shrink-0" />
                    <span>Download Studienkolleg Guide</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-bold text-slate-900 text-sm">€0 Tuition</span>
                  <span className="text-slate-500">Public German Universities</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">B1 / B2</span>
                  <span className="text-slate-500">Entry Exam Requirement</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">FSP Exam</span>
                  <span className="text-slate-500">Universal University Key</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <ImageSlot
                  slot="studienkolleg"
                  alt="Students on university campus in Germany"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="p-4 bg-slate-950 text-white text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>APS Verification & Uni-Assist Guidance</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">Goethe / telc</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE 4 SPECIALIZED FOUNDATION TRACKS */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Course Tracks (Kursarten)
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Choose your Studienkolleg specialization
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Each track prepares you for specific university degrees and concludes with the standardized Feststellungsprüfung (FSP).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                code: 'T-Kurs',
                title: 'Technical & Engineering',
                subjects: 'Mathematics, Physics, Chemistry, Informatics, German',
                degrees: 'Mechanical, Computer Science, Automotive, Aerospace, Civil Engineering (TU9 universities like RWTH Aachen, TU Munich).',
                badge: 'Most Popular',
              },
              {
                code: 'M-Kurs',
                title: 'Medical & Life Sciences',
                subjects: 'Biology, Chemistry, Physics, Mathematics, German',
                degrees: 'Human Medicine, Dentistry, Veterinary, Pharmacy, Biotechnology, Biochemistry.',
                badge: 'High Competition',
              },
              {
                code: 'W-Kurs',
                title: 'Business & Economics',
                subjects: 'Economics, Business Studies, Mathematics, English, German',
                degrees: 'BWL (Business Administration), VWL (Economics), International Finance, Supply Chain, Data Analytics.',
                badge: 'Executive Track',
              },
              {
                code: 'G-Kurs',
                title: 'Humanities & Social Sciences',
                subjects: 'History, Literature, Social Studies, Philosophy, German',
                degrees: 'International Relations, Psychology, Law, Media, Sociology, Languages.',
                badge: 'Liberal Arts',
              },
            ].map((kurs) => (
              <Card key={kurs.code} className="space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-serif font-bold text-indigo-950">{kurs.code}</span>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                      {kurs.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{kurs.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    <strong>Core Subjects:</strong> {kurs.subjects}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {kurs.degrees}
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 text-[11px] text-indigo-900 font-semibold flex items-center justify-between">
                  <span>Target: FSP State Exam</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. APS CERTIFICATE & EMBASSY PROCESS */}
      <section className="py-16 sm:py-20 bg-white border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
                Crucial Bureaucracy
              </span>
              <h2 className="text-3xl font-serif font-bold text-slate-950">
                Demystifying the APS Certificate & Uni-Assist
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Since November 2022, every student applying from India to Germany must obtain an APS (Akademische Prüfstelle) certificate from the German Embassy before visa submission.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Document verification of your 10th and 12th board marks directly with the examination council.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>HSA assists in compiling the exact dossier to avoid months of delay at the New Delhi verification office.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Preparation for Aufnahmetest (the entrance exam conducted by public Studienkollegs).</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 bg-slate-950 text-white rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-serif font-bold text-white">Cost Comparison: UK/USA vs Germany</h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex justify-between items-center">
                  <span>Tuition fee at typical UK / US university (4 yrs):</span>
                  <span className="font-mono text-rose-400 font-bold">₹80L – ₹1.2 Crore</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex justify-between items-center">
                  <span>Tuition fee at public German university:</span>
                  <span className="font-mono text-emerald-400 font-bold">€0 (100% Free)</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-white/10 flex justify-between items-center">
                  <span>Semester administrative ticket (incl. local train pass):</span>
                  <span className="font-mono text-amber-300 font-bold">~€250 – €350 / sem</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 italic">
                * Students require a Blocked Account (Sperrkonto) for their living expenses (~€992/month), which they withdraw for their own food and rent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GERMAN LANGUAGE TRACKS FOR STUDIENKOLLEG & UNIVERSITIES */}
      <UniversityGermanSection
        onOpenAssessment={onOpenAssessment}
        onOpenBrochure={onOpenBrochure}
      />

      {/* 5. FAQS */}
      <section className="py-16 sm:py-20 bg-amber-50/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
              University Queries
            </span>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">
              Studienkolleg & University FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {CONTENT.faqs.studienkolleg.map((faq, i) => (
              <details
                key={i}
                className="group p-5 rounded-2xl bg-white border border-slate-200 transition-all"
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
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CTASection
        title="Start preparing for German public university admissions"
        subtitle="Speak to our university academic counselors in Siliguri or Kathmandu. We evaluate your Class 10/12 marksheets and chart your B1/B2 path."
        onPrimaryClick={onOpenAssessment}
      />
    </div>
  );
};
