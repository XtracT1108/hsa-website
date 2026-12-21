import React, { useState } from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import { ImageSlot } from '../components/ImageSlot';
import {
  GraduationCap,
  Sparkles,
  Calendar,
  CheckCircle2,
  Euro,
  CreditCard,
  ShieldCheck,
  ArrowRight,
  Send,
  HelpCircle,
} from 'lucide-react';

interface AdmissionPageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const AdmissionPage: React.FC<AdmissionPageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [targetProgram, setTargetProgram] = useState('Ausbildung Dual Vocational');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Admissions & Batch Schedules | Siliguri & Online – HSA"
        description="Upcoming German, Japanese (Furusawa partner), and Hebrew language cohorts from Siliguri and online. Transparent fees and zero placement commissions."
        path="/admission"
        ogImage="/images/og-german-siliguri.jpg"
        ogImageAlt="Admissions and batch schedules at HSA Siliguri"
        faqs={CONTENT.faqs.general}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-[#129963]">
                Transparent Admissions · Employer-Pays Ethics
              </p>
              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Clear fees. Honest plans.{' '}
                <span className="text-[#2563EB]">
                  Zero hidden surprises.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed">
                Every rupee goes directly into small-batch language mastery, study packs, and real mentoring. No broker commissions, no sneaky add-ons.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden bg-white p-2 border border-[#0F172A]/10 shadow-lg aspect-[4/3]">
                <ImageSlot
                  slot="parent-counseling"
                  alt="Transparent Admissions Counseling Desk at HSA"
                  className="w-full h-full object-cover rounded-2xl"
                />
                <div className="absolute inset-x-2 bottom-2 p-3 rounded-b-2xl bg-gradient-to-t from-[#0F172A]/85 to-transparent text-white text-[11px] font-medium flex items-center justify-between pointer-events-none">
                  <span>Admissions Consultation Desk</span>
                  <span className="text-[#FBBF24] font-semibold">Siliguri &amp; Kathmandu</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ADMISSION 4-STEP ROADMAP */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
              Clear Process
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              The 4-Step Admission Journey
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Free Profile Evaluation',
                desc: '15-minute diagnostic session with our academic counselor. We check your education eligibility, target country timeline, and language aptitude.',
              },
              {
                step: '02',
                title: 'Batch & Schedule Match',
                desc: 'Select your preferred morning, afternoon, or evening cohort. All batches are strictly capped at 10 students to ensure personal attention.',
              },
              {
                step: '03',
                title: 'Enrollment & Welcome Kit',
                desc: 'Transparent invoice with flexible installments. Immediate access to our LMS dashboard, textbook pack, and AI pronunciation lab.',
              },
              {
                step: '04',
                title: 'Language & Career Readiness',
                desc: 'Daily interactive classes, continuous tests, mock interviews with Andrea Neussl, and credential verification dossier support.',
              },
            ].map((st) => (
              <Card key={st.step} className="p-6 bg-white space-y-3">
                <span className="text-2xl font-serif font-bold text-indigo-900">{st.step}</span>
                <h3 className="text-lg font-serif font-bold text-slate-950">{st.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRANSPARENT FEE POLICY */}
      <section className="py-16 sm:py-20 bg-white border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
                Financial Integrity
              </span>
              <h2 className="text-3xl font-serif font-bold text-slate-950">
                What is included in your course fee?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Unlike agencies that lure you with cheap tuition and later slap on ₹3,00,000 for &ldquo;visa processing&rdquo; or &ldquo;file charges&rdquo;, HSA includes everything in your academic enrollment:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3.5 rounded-xl bg-amber-50/40 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Interactive live classes capped at 10 students</span>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/40 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Native Austrian & C1/C2 Indian faculty access</span>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/40 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Comprehensive Goethe & telc mock exams</span>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/40 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>AI voice pronunciation & grammar feedback</span>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/40 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>German CV & motivation letter formulation</span>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50/40 border border-slate-200 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Zero commission or post-placement cuts</span>
                </div>
              </div>
            </div>

            {/* Quick Enrollment Card */}
            <div className="lg:col-span-5 bg-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-serif font-bold text-white mb-1">
                Reserve Your Seat in Next Batch
              </h3>
              <p className="text-xs text-slate-300 mb-4">
                Enter your details to receive full fee schedule and batch timings via WhatsApp.
              </p>

              {!formSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Diki Sherpa"
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold uppercase mb-1">
                      Target Pathway *
                    </label>
                    <select
                      value={targetProgram}
                      onChange={(e) => setTargetProgram(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white focus:ring-2 focus:ring-amber-400 focus:outline-none"
                    >
                      <option value="Ausbildung Dual Vocational">Germany Ausbildung Dual Training</option>
                      <option value="Healthcare Nursing & Doctors">Healthcare Licensure (GNM / BSc / Doctors)</option>
                      <option value="Studienkolleg University">Studienkolleg German Public Universities</option>
                      <option value="Japan SSW Program">Japan SSW Specified Skilled Worker</option>
                      <option value="Korea Language TOPIK">Korea Language Track</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center gap-2 cursor-pointer mt-3"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Get Detailed Fee Breakdown</span>
                  </button>
                </form>
              ) : (
                <div className="text-center py-6 space-y-3">
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-serif font-bold text-white">
                    Thank you, {name}!
                  </h4>
                  <p className="text-xs text-slate-300">
                    Our admissions advisor will send the complete fee structure and upcoming batch calendar to <strong>{phone}</strong>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <CTASection
        title="Have questions about batch dates or installment plans?"
        subtitle="Speak directly with our Siliguri or Kathmandu admissions desk."
        onPrimaryClick={onOpenAssessment}
      />
    </div>
  );
};
