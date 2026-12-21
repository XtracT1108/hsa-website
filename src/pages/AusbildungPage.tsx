import React from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { StipendCalculator } from '../components/InteractiveTools';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import { AusbildungGermanSection } from '../components/GermanProgrammesSection';
import {
  GraduationCap,
  Euro,
  CheckCircle2,
  Calendar,
  Sparkles,
  FileText,
  ShieldCheck,
  Building2,
  ArrowRight,
  HelpCircle,
  Clock,
  Play,
  Award,
} from 'lucide-react';

interface AusbildungPageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const AusbildungPage: React.FC<AusbildungPageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Ausbildung Germany | Engineering Technicians & Healthcare – HSA Siliguri"
        description="Earn €950–€1,450/month while training in Germany in Electrical, Mechanical, Civil Engineering & Healthcare. Zero tuition fees, Employer-Pays ethics."
        path="/ausbildung"
        ogImage="/images/og-ausbildung-germany.jpg"
        ogImageAlt="Dual vocational Ausbildung training in Germany for engineering technicians and healthcare"
        faqs={CONTENT.faqs.ausbildung}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="absolute -top-16 left-1/3 w-80 h-80 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                Zero Tuition Fees · Paid Monthly Stipend from Day 1
              </p>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Work, study &amp; get paid.{' '}
                <span className="text-[#2563EB]">
                  Welcome to Ausbildung.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed max-w-2xl">
                Built for ambitious <strong>Engineering Technicians (Electrical, Mechanical, Civil)</strong> and <strong>Healthcare</strong> learners from North Bengal, Sikkim &amp; North East India. Split your week between real workshops and German vocational school — earning €950 to €1,450/month with zero college debt.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={onOpenAssessment}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-indigo-900 hover:bg-indigo-950 shadow-md cursor-pointer flex items-center justify-center gap-2 text-center"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Check My Ausbildung Eligibility</span>
                </button>

                {onOpenBrochure && (
                  <button
                    onClick={onOpenBrochure}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-amber-800 shrink-0" />
                    <span>Download 2025 Ausbildung Guide</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-bold text-slate-900 text-sm">€959 / mo</span>
                  <span className="text-slate-500">Min. Net Salary (Sec 16a)</span>
                </div>
                <div>
                  <span className="block font-bold text-rose-600 text-sm">B2 Mandatory</span>
                  <span className="text-slate-500">Not B1 · B2 Required</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">3 Years</span>
                  <span className="text-slate-500">Recognized EU Degree</span>
                </div>
              </div>

              {/* B2 Mandatory Alert Banner */}
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-950 text-xs flex items-start gap-2.5">
                <span className="font-bold text-rose-700 bg-rose-200/80 px-2 py-0.5 rounded text-[10px] uppercase font-mono tracking-wider shrink-0 mt-0.5">
                  Policy Update
                </span>
                <p className="leading-relaxed">
                  <strong>B2 German is mandatory for Ausbildung:</strong> German vocational training employers and embassy visa desks require certified <strong>B2 Goethe/telc</strong> credentials. B1 alone is not accepted for Ausbildung contracts.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <ImageSlot
                  slot="ausbildung"
                  alt="Student during dual vocational training in Germany"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="p-4 bg-slate-950 text-white text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>German Residence Act § 16a Compliant</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">IGCC Network</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW DUAL VOCATIONAL TRAINING WORKS */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
              System Mechanics
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Why Ausbildung is the smart choice over expensive university debt
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              In countries like the UK, USA, or Australia, international students spend ₹25L–₹40L on tuition fees. In Germany's dual system, you earn from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">Practical Apprenticeship (60%)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                You work 3 to 4 days each week inside a certified German hospital, software house, hotel, or engineering plant under certified German Meister mentors.
              </p>
            </Card>

            <Card className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-900 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">Academic Theory (40%)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                You spend 1 to 2 days per week (or block weeks) at a state Berufsschule studying anatomy, software engineering, business economics, or German labour laws.
              </p>
            </Card>

            <Card className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-lg font-serif font-bold text-slate-950">Permanent Employment & EU PR</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Over 90% of dual trainees are hired directly by their training employer upon graduation. Under new German immigration laws, you can apply for Permanent Residency in just 2 years.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. POPULAR AUSBILDUNG SECTORS */}
      <section className="py-16 sm:py-20 bg-white border-y border-amber-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Sectors in Demand
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              Where can you specialize?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Germany faces a critical shortage of young skilled professionals. These sectors offer guaranteed training vacancies and high collective tariff wages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'General Healthcare Nursing',
                german: 'Pflegefachmann / -frau',
                stipend: '€1,250 – €1,450 / month',
                req: 'Class 12th (Any stream) + B2 German',
                desc: 'Universal EU nursing qualification allowing practice across hospitals, ICU, elderly care, and pediatrics.',
              },
              {
                title: 'IT Systems Integration',
                german: 'Fachinformatiker',
                stipend: '€1,050 – €1,300 / month',
                req: 'Class 12th (Math/Science preferred) + B2',
                desc: 'Network architecture, cloud administration, enterprise software development, and cyber security.',
              },
              {
                title: 'Hospitality Management',
                german: 'Hotelfachmann / -frau',
                stipend: '€980 – €1,200 / month',
                req: 'Class 12th + B2 German (Mandatory)',
                desc: 'Front desk, food & beverage operations, event curation, and high-end hotel administration.',
              },
              {
                title: 'Mechatronics & Electrical',
                german: 'Mechatroniker',
                stipend: '€1,080 – €1,320 / month',
                req: 'Class 12th (Physics/Math) + B2 German',
                desc: 'Industrial automation, robotics, automotive assembly, and renewable energy systems.',
              },
            ].map((sec) => (
              <div
                key={sec.title}
                className="p-6 rounded-2xl bg-amber-50/20 border border-slate-200 hover:border-indigo-400 transition-all space-y-3"
              >
                <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider font-mono">
                  {sec.german}
                </span>
                <h4 className="text-lg font-serif font-bold text-slate-950">{sec.title}</h4>
                <div className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md inline-block">
                  {sec.stipend}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{sec.desc}</p>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500">
                  <strong>Eligibility:</strong> {sec.req}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GERMAN LANGUAGE PATHWAYS FOR AUSBILDUNG */}
      <AusbildungGermanSection
        onOpenAssessment={onOpenAssessment}
        onOpenBrochure={onOpenBrochure}
      />

      {/* 5. TARIFF CALCULATOR */}
      <section className="py-16 sm:py-20 bg-amber-50/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <StipendCalculator />
        </div>
      </section>

      {/* 5. FAQS ACCORDION */}
      <section className="py-16 sm:py-20 bg-white border-t border-amber-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
              Common Questions
            </span>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">
              Frequently asked questions about Germany Ausbildung
            </h2>
          </div>

          <div className="space-y-4">
            {CONTENT.faqs.ausbildung.map((faq, i) => (
              <details
                key={i}
                className="group p-5 rounded-2xl bg-amber-50/20 border border-slate-200 open:bg-white open:border-indigo-200 transition-all"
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

      {/* 6. CTA */}
      <CTASection
        title="Ready to apply for an Ausbildung contract in Germany?"
        subtitle="We will assess your 10th/12th marks, recommend the right sector, and draft a timeline for your German A1 to B2 language certification."
        onPrimaryClick={onOpenAssessment}
      />
    </div>
  );
};
