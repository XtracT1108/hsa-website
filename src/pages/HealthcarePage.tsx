import React, { useState } from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import { HealthcareGermanSection } from '../components/GermanProgrammesSection';
import {
  HeartPulse,
  Award,
  Stethoscope,
  Sparkles,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Building2,
  ArrowRight,
  Globe2,
  Euro,
  HelpCircle,
} from 'lucide-react';

interface HealthcarePageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
}

export const HealthcarePage: React.FC<HealthcarePageProps> = ({
  onOpenAssessment,
  onOpenBrochure,
}) => {
  const [selectedRole, setSelectedRole] = useState<'bsc' | 'gnm' | 'physio' | 'doctor'>('bsc');

  const roleDetails = {
    bsc: {
      title: 'BSc Nursing (4 Years)',
      target: 'Germany & Austria',
      startingSalary: '€3,100 – €3,800 / month (Gross)',
      recognition: 'Direct adaptation course (Anpassungslehrgang) or Knowledge Test (Kenntnisprüfung)',
      notes: 'High recognition speed. In most German federal states (Bundesländer), clinical hours closely match German curriculum.',
    },
    gnm: {
      title: 'General Nursing & Midwifery (GNM 3 Years)',
      target: 'Germany (Nursing Care Specialist)',
      startingSalary: '€2,850 – €3,400 / month (Gross)',
      recognition: 'Defizitbescheid issued identifying clinical deficit hours to be completed during paid hospital work.',
      notes: 'HSA assists in pairing with hospital networks that sponsor your clinical adaptation modules.',
    },
    physio: {
      title: 'BPT / MPT (Physiotherapy)',
      target: 'Germany Rehabilitation Clinics',
      startingSalary: '€2,700 – €3,300 / month',
      recognition: 'State government verification with B2 general language certification.',
      notes: 'Tremendous shortage in orthopedic centers, sports rehab clinics, and elderly recovery facilities.',
    },
    doctor: {
      title: 'MBBS / BDS (Medical Doctors & Dentists)',
      target: 'Germany Assistant Physician (Assistenzarzt)',
      startingSalary: '€5,200 – €6,500 / month',
      recognition: 'Medical Language Exam (Fachsprachprüfung C1) + Medical Knowledge Exam (Kenntnisprüfung) for Approbation.',
      notes: 'Specialist medical residency training (Facharzt) in Germany is salaried and tuition-free.',
    },
  };

  const currentRoleData = roleDetails[selectedRole];

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Healthcare Pathways: Nurses, Physiotherapists & Care Givers | RAL Standards – HSA"
        description="Healthcare pathways for Nurses, Physiotherapists, and Care Givers from North Bengal, Sikkim, North East India & Nepal. We follow German RAL standards."
        path="/healthcare"
        ogImage="/images/og-nursing-physio-germany.jpg"
        ogImageAlt="Nurses, Physiotherapists and Care Givers training at HSA Siliguri"
        faqs={CONTENT.faqs.healthcare}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="absolute -top-16 right-10 w-80 h-80 bg-[#129963]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#0E7A4E]">
                Healthcare Sector · Nurses, Physiotherapists &amp; Care Givers
              </p>

              <h1 className="text-4xl sm:text-5xl font-display font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Care for the world.{' '}
                <span className="text-[#129963]">
                  Get paid fairly for it.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed max-w-2xl">
                We prepare <strong>Nurses, Physiotherapists, and Care Givers</strong> from North Bengal, Sikkim, North East India, and Nepal for Germany, Austria, and Japan. We follow <strong>German RAL standards</strong>, and our IGCC membership is verified.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <button
                  onClick={onOpenAssessment}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-900 hover:bg-emerald-950 shadow-md cursor-pointer flex items-center justify-center gap-2 text-center"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Evaluate My Nursing License</span>
                </button>

                {onOpenBrochure && (
                  <button
                    onClick={onOpenBrochure}
                    className="w-full sm:w-auto min-h-[48px] px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors flex items-center justify-center gap-2 text-center cursor-pointer"
                  >
                    <Stethoscope className="w-4 h-4 text-emerald-800 shrink-0" />
                    <span>Download Healthcare Pathway Dossier</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-bold text-slate-900 text-sm">€3,200+ / mo</span>
                  <span className="text-slate-500">Starting Staff Nurse Salary</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">B2 Level</span>
                  <span className="text-slate-500">Medical German + Dialogues</span>
                </div>
                <div>
                  <span className="block font-bold text-slate-900 text-sm">Andrea Neussl</span>
                  <span className="text-slate-500">Native Austrian Healthcare Faculty</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                <ImageSlot
                  slot="andrea"
                  alt="Andrea Neussl, native Austrian healthcare faculty at HSA"
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="p-4 bg-slate-950 text-white text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400" />
                    <span>Fair Recruitment Standard · Zero Agency Fees</span>
                  </div>
                  <span className="text-slate-400 font-mono text-[11px]">IGCC Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE CREDENTIAL CHECKER */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Eligibility Diagnostic
            </span>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">
              Select your healthcare qualification
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Each clinical qualification has a specific recognition roadmap under German state health ministries (Landesprüfungsamt).
            </p>
          </div>

          {/* Role selector tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
            {[
              { id: 'bsc', label: 'BSc Nursing' },
              { id: 'gnm', label: 'GNM Diploma' },
              { id: 'physio', label: 'BPT / MPT Physiotherapy' },
              { id: 'doctor', label: 'MBBS / BDS' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedRole(tab.id as any)}
                className={`py-3 px-4 rounded-xl text-xs font-bold text-center transition-all cursor-pointer ${
                  selectedRole === tab.id
                    ? 'bg-emerald-900 text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-emerald-50 border border-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-emerald-900/10 shadow-lg space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Target Pathway</span>
                <h3 className="text-2xl font-serif font-bold text-slate-900">{currentRoleData.title}</h3>
              </div>
              <div className="text-right">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">European Remuneration</span>
                <div className="text-lg font-bold font-mono text-emerald-900">{currentRoleData.startingSalary}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="font-bold text-slate-900 block text-xs">Licensing Mechanism:</span>
                <p className="leading-relaxed">{currentRoleData.recognition}</p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200 space-y-1">
                <span className="font-bold text-amber-900 block text-xs">HSA Academic Strategy:</span>
                <p className="leading-relaxed">{currentRoleData.notes}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-500">
                Destination: <strong>{currentRoleData.target}</strong> · Hospital trusts in Bavaria, Baden-Württemberg, North Rhine-Westphalia & Vienna.
              </span>
              <button
                onClick={onOpenAssessment}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-900 hover:bg-emerald-950 text-white font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <span>Request Case Review for {currentRoleData.title}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VERTICAL STEP JOURNEY: LESSON TO WARD */}
      <section className="py-16 sm:py-24 bg-white border-y border-amber-900/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
              Structured Timeline
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-slate-950">
              The 5-Stage Healthcare Pathway
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              A transparent, border-to-border journey for nurses and allied health professionals. No broker traps, no hidden placement fees.
            </p>
          </div>

          {/* Vertical Stepper Container */}
          <div className="relative pl-6 sm:pl-10 space-y-12 sm:space-y-14 before:absolute before:left-3 sm:before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-emerald-700 before:via-indigo-600 before:to-amber-500">
            {/* Step 1: Language */}
            <div className="relative group">
              {/* Stepper Node Icon */}
              <div className="absolute -left-6 sm:-left-10 top-0.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-emerald-700 text-white font-bold flex items-center justify-center text-xs sm:text-sm ring-4 ring-white shadow-md">
                01
              </div>

              <div className="bg-amber-50/25 border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-emerald-400 transition-all shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 inline-block">
                    Stage 1 · Months 1 – 6
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Siliguri Language Lab or HSA Live
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-950">
                  Language: A1–B2 General + Specialized Pflegedeutsch
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  General German through B2 level, coupled with specialized clinical language modules: clinical handovers (<em>Übergabe</em>), patient charting, medication terminology, and bedside dialogue led by <strong>Andrea Neussl (Native German Healthcare Specialist)</strong>.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Goethe-Zertifikat or telc B2 exam alignment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Mock doctor-nurse emergency ward drills</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Interview */}
            <div className="relative group">
              <div className="absolute -left-6 sm:-left-10 top-0.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-indigo-900 text-white font-bold flex items-center justify-center text-xs sm:text-sm ring-4 ring-white shadow-md">
                02
              </div>

              <div className="bg-amber-50/25 border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-indigo-400 transition-all shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200 inline-block">
                    Stage 2 · Months 7 – 8
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Direct Video Conferences
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-950">
                  Interview: Direct Selection with German Hospital Trusts
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  You interview directly with accredited German hospital directors, university clinics, and non-profit healthcare trusts (Diakonie, Caritas, Asklepios). Receive a formal adaptation employment contract before leaving India.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Salaried adaptation contract (€2,300–€2,600/mo)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Hospital subsidizes on-site accommodation</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Recognition Guidance */}
            <div className="relative group">
              <div className="absolute -left-6 sm:-left-10 top-0.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-amber-600 text-white font-bold flex items-center justify-center text-xs sm:text-sm ring-4 ring-white shadow-md">
                03
              </div>

              <div className="bg-amber-50/25 border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-amber-400 transition-all shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 inline-block">
                    Stage 3 · Months 8 – 10
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    State Health Authority (LPA)
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-950">
                  Recognition Guidance: Defizitbescheid & Equivalency Dossier
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  German state governments evaluate your Indian or Nepalese nursing syllabus against European directives. HSA assists in structuring certified translations, credit hours, and clinical logbooks to minimize adaptation requirements.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Detailed course-hour equivalency analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Apostille and certified German translations</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: Visa Guidance via Licensed Partners */}
            <div className="relative group">
              <div className="absolute -left-6 sm:-left-10 top-0.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center text-xs sm:text-sm ring-4 ring-white shadow-md">
                04
              </div>

              <div className="bg-amber-50/25 border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-teal-400 transition-all shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-900 bg-teal-50 px-2.5 py-1 rounded-md border border-teal-200 inline-block">
                    Stage 4 · Months 10 – 12
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Embassy Checklist & Fast-Track §81a
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-950">
                  Visa Guidance via Licensed Partners: AufenthG §16d / §18b
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  All visa processing is coordinated strictly through licensed legal sending partners in full compliance with German immigration law and the Ministry of External Affairs. Zero illegal broker charges or arbitrary file fees.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Embassy interview simulation in Siliguri</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Fast-track immigration procedure (§81a AufenthG)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 5: Relocation and Settling In */}
            <div className="relative group">
              <div className="absolute -left-6 sm:-left-10 top-0.5 w-6 h-6 sm:w-10 sm:h-10 rounded-full bg-slate-950 text-white font-bold flex items-center justify-center text-xs sm:text-sm ring-4 ring-white shadow-md">
                05
              </div>

              <div className="bg-amber-50/25 border border-slate-200 rounded-2xl p-6 sm:p-7 hover:border-slate-900 transition-all shadow-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-300 inline-block">
                    Stage 5 · Onward in Germany & Austria
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 font-mono">
                    Permanent Urkunde
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-950">
                  Relocation and Settling In: Full Licensure & Permanent Wage Parity
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                  Arrival welcome at Frankfurt or Munich airport, city registration (<em>Anmeldung</em>), opening German bank accounts, and completing paid clinical adaptation shifts. Upon passing the adaptation check, you receive your permanent state nursing license (<em>Urkunde</em>) and full registered salary (€3,200–€3,900/month).
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Pastoral care and HSA alumni network in Germany</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Permanent residency eligibility after 3 years</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HEALTHCARE GERMAN PROGRAMME PATHWAY (POST-B1 & PROFESSIONAL FLEX) */}
      <HealthcareGermanSection
        onOpenAssessment={onOpenAssessment}
        onOpenBrochure={onOpenBrochure}
      />

      {/* 5. COMPLIANCE & FAIR RECRUITMENT BOX */}
      <section className="py-12 bg-amber-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-950 text-white border-2 border-amber-400/40 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                    Statutory Ethical Mandate
                  </span>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-white">
                    Compliance with WHO Global Code of Practice on Healthcare Recruitment
                  </h3>
                </div>
              </div>
              <span className="text-[11px] font-mono bg-emerald-950 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/40 shrink-0">
                Zero Placement Fee Guarantee
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Himalayan Synergy Academia operates strictly as an academic language institute and career pathway academy. In accordance with the <strong>WHO Global Code of Practice on the International Recruitment of Health Personnel</strong> and German <em>Fair Recruitment Healthcare</em> standards:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                <strong className="text-white block">Employer-Pays Mandate:</strong>
                <span>All recruitment, visa facilitation, adaptation coordination, and flight costs are sponsored by the German employer. Nurses never pay placement commissions.</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                <strong className="text-white block">No Document Retention:</strong>
                <span>Your nursing degree certificates, transcripts, and passport remain 100% in your physical custody. HSA never withholds original papers.</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                <strong className="text-white block">Wage & Benefit Parity:</strong>
                <span>All nursing candidates receive contracts under German collective wage agreements (TVöD-P / AVR) with identical night, weekend, and holiday bonuses as German peers.</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-white/5 space-y-1">
                <strong className="text-white block">Transparency & Grievance Desk:</strong>
                <span>Escalation channels exist in Siliguri and Frankfurt for immediate dispute resolution during the initial 12 months overseas.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. ANDREA NEUSSL SPOTLIGHT */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4">
              <div className="rounded-2xl overflow-hidden bg-slate-800">
                <ImageSlot
                  slot="andrea"
                  alt="Andrea Neussl, native Austrian healthcare mentor"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Faculty Focus · Clinical Integration
              </span>
              <h3 className="text-3xl font-serif font-bold text-white">
                Meet Andrea Neussl: Native Austrian Speaker & Healthcare Specialist
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                &ldquo;European hospitals do not just test if you passed a generic multiple-choice exam. They evaluate whether you understand patient dignity, how you communicate with elderly patients suffering dementia, and how accurately you hand over vital signs to the doctor on call.&rdquo;
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Austrian & German clinical colloquialisms</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Simulated patient handover drills</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Emergency ward triage vocabulary</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Cultural sensitivity and bedside manner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQS */}
      <section className="py-16 sm:py-20 bg-white border-t border-amber-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
              Healthcare Queries
            </span>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">
              Healthcare Licensing & Relocation FAQs
            </h2>
          </div>

          <div className="space-y-4">
            {CONTENT.faqs.healthcare.map((faq, i) => (
              <details
                key={i}
                className="group p-5 rounded-2xl bg-amber-50/20 border border-slate-200 transition-all"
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
        title="Begin your German or Austrian healthcare career"
        subtitle="Bring your nursing degree marksheets for a free clinical dossier audit. We evaluate your credits and map your path to full EU licensure."
        onPrimaryClick={onOpenAssessment}
      />
    </div>
  );
};
