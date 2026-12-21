import React, { useState } from 'react';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import {
  School,
  GraduationCap,
  Stethoscope,
  CheckCircle2,
  Building2,
  Globe2,
  Send,
  X,
} from 'lucide-react';

interface SynergyPageProps {
  onOpenAssessment?: () => void;
}

type ModalType = 'school' | 'college' | 'nursing_bpt' | 'german_employer' | 'japanese_employer' | null;

export const SynergyPage: React.FC<SynergyPageProps> = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [submitted, setSubmitted] = useState(false);

  const openModal = (type: ModalType) => {
    setSubmitted(false);
    setActiveModal(type);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Synergy | Institutional & Employer Collaborations – HSA"
        description="Collaborate with Himalayan Synergy Academia across schools, colleges, nursing institutes, and global employers in Germany and Japan."
        path="/synergy"
        ogImage="/images/og-partnerships.jpg"
        ogImageAlt="Institutional and employer collaborations with HSA"
      />

      {/* 1. CLEAN HEADER (without removed text or 3-step triangle) */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
            Institutional Collaboration
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-[1.08]">
            Synergy with schools, colleges &amp; global employers.
          </h1>
          <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed">
            Practical Language Labs, honest career counselling, and culturally prepared cohorts.
          </p>
        </div>
      </section>

      {/* 2. THREE INSTITUTIONAL BOXES */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#0F172A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Schools */}
            <Card className="p-6 flex flex-col justify-between gap-6 bg-[#F8FAFC]/70 border border-[#0F172A]/10">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#EFF6FF] text-[#2563EB] flex items-center justify-center">
                  <School className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-[#2563EB]">For Schools</p>
                <h2 className="text-xl font-display font-bold text-[#0F172A]">
                  Career Guidance &amp; Clubs
                </h2>
                <p className="text-xs sm:text-sm text-[#0F172A]/75">
                  Early career counselling for Class 7–8 and German / Japanese clubs for Class 10–12.
                </p>
                <ul className="text-xs text-[#0F172A]/80 space-y-1.5 pt-2 border-t border-[#0F172A]/10">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Free career counselling sessions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Language Lab or hybrid batches</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openModal('school')}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#2563EB] bg-white hover:bg-[#EFF6FF] border border-[#2563EB]/30 cursor-pointer"
              >
                Inquire as School
              </button>
            </Card>

            {/* Colleges */}
            <Card className="p-6 flex flex-col justify-between gap-6 bg-[#F8FAFC]/70 border border-[#0F172A]/10">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#FFFBEB] text-[#B45309] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-[#B45309]">For Colleges</p>
                <h2 className="text-xl font-display font-bold text-[#0F172A]">
                  Campus Language Hubs
                </h2>
                <p className="text-xs sm:text-sm text-[#0F172A]/75">
                  Semester-integrated German &amp; Japanese modules for undergraduate, engineering, and diploma students.
                </p>
                <ul className="text-xs text-[#0F172A]/80 space-y-1.5 pt-2 border-t border-[#0F172A]/10">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Profile mapping &amp; awareness</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Direct employer linkages</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openModal('college')}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0F172A] bg-white hover:bg-[#FFFBEB] border border-[#FBBF24]/60 cursor-pointer"
              >
                Inquire as College
              </button>
            </Card>

            {/* Nursing & Physio */}
            <Card className="p-6 flex flex-col justify-between gap-6 bg-[#F8FAFC]/70 border border-[#0F172A]/10">
              <div className="space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#ECFDF5] text-[#0F766E] flex items-center justify-center">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <p className="text-xs font-bold text-[#0F766E]">Nursing &amp; Physiotherapy</p>
                <h2 className="text-xl font-display font-bold text-[#0F172A]">
                  Clinical Finishing Track
                </h2>
                <p className="text-xs sm:text-sm text-[#0F172A]/75">
                  Final-year GNM, BSc Nursing, and BPT cohorts prepared with B1/B2 clinical German.
                </p>
                <ul className="text-xs text-[#0F172A]/80 space-y-1.5 pt-2 border-t border-[#0F172A]/10">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>RAL ethical standard alignment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                    <span>Zero agency fee deductions</span>
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => openModal('nursing_bpt')}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0F766E] bg-white hover:bg-[#ECFDF5] border border-[#0D9488]/30 cursor-pointer"
              >
                Inquire as Nursing / BPT Dean
              </button>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. FOR GERMAN & JAPANESE EMPLOYERS */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">Global Employers</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
              Pre-integrated, culturally trained talent
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* German Employer */}
            <div className="rounded-3xl p-7 sm:p-8 bg-[#0F172A] text-white flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#FBBF24]">
                  <Building2 className="w-4 h-4" />
                  <span>Deutschland · Kliniken &amp; Träger</span>
                </div>
                <h3 className="text-2xl font-display font-bold">
                  Für deutsche Arbeitgeber &amp; Kliniken
                </h3>
                <p className="text-sm text-[#F8FAFC]/80 leading-relaxed">
                  Qualifizierte Pflegefachkräfte, Physiotherapeuten und Auszubildende mit B1/B2-Kommunikation und kultureller Vorbereitung. Faire Anwerbung nach RAL- und Employer-Pays-Standards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModal('german_employer')}
                className="w-full py-3 rounded-xl font-bold text-sm text-[#0F172A] bg-[#FBBF24] hover:bg-[#FFD057] cursor-pointer"
              >
                Inquire as German Employer
              </button>
            </div>

            {/* Japanese Employer */}
            <div className="rounded-3xl p-7 sm:p-8 bg-[#1E2C66] text-white flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#5EEAD4]">
                  <Globe2 className="w-4 h-4" />
                  <span>日本 · 特定技能（SSW）受入れ機関</span>
                </div>
                <h3 className="text-2xl font-display font-bold">
                  日本の受入れ企業・監理団体様へ
                </h3>
                <p className="text-sm text-[#F8FAFC]/80 leading-relaxed">
                  JLPT N4/N3および日本の職場マナー・時間規律を習得した即戦力人材を現地育成します（Furusawa Language Academy連携）。
                </p>
              </div>
              <button
                type="button"
                onClick={() => openModal('japanese_employer')}
                className="w-full py-3 rounded-xl font-bold text-sm text-[#0F172A] bg-[#5EEAD4] hover:bg-[#7CF2DF] cursor-pointer"
              >
                Inquire as Japanese Employer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Inquiry Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0F172A]/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">Collaboration Inquiry</p>
                <h3 className="text-xl font-display font-bold text-[#0F172A]">Start a conversation</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1.5 rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#0D9488] mx-auto" />
                <p className="font-display font-bold text-lg">Thank you!</p>
                <p className="text-xs text-[#0F172A]/70">Our Siliguri team will contact you shortly.</p>
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <input required type="text" placeholder="Institution / Company name *" className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15" />
                <input required type="text" placeholder="Your name & role *" className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15" />
                <input required type="email" placeholder="Work email *" className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15" />
                <input type="tel" placeholder="Phone / WhatsApp" className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15" />
                <textarea rows={3} placeholder="Tell us about your cohort or hiring needs" className="w-full px-3.5 py-2.5 rounded-xl border border-[#0F172A]/15" />
                <button type="submit" className="w-full py-3 rounded-xl bg-[#2563EB] text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer">
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
