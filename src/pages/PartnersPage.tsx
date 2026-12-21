import React from 'react';
import { SEOHead } from '../components/SEOHead';
import { ImageSlot } from '../components/ImageSlot';
import { Link } from '../router';
import {
  Globe2,
  School,
  GraduationCap,
  ShieldCheck,
  ExternalLink,
  Languages,
  ArrowRight,
  Briefcase,
} from 'lucide-react';

interface PartnersPageProps {
  onOpenAssessment?: () => void;
}

export const PartnersPage: React.FC<PartnersPageProps> = () => {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Partners | ICA (Inside Cultural Academy), Furusawa & Global Network – HSA"
        description="Meet Himalayan Synergy Academia's trusted partners including ICA (Inside Cultural Academy), Furusawa Language Academy, Adlerschule, THM, IGCC, and Worldnet HR Services."
        path="/partners"
        ogImage="/images/og-partnerships.jpg"
        ogImageAlt="Trusted partners of Himalayan Synergy Academia"
      />

      {/* 1. CLEAN HERO */}
      <section className="pt-12 pb-12 sm:pt-16 sm:pb-16 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-3">
          <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
            Trusted Network
          </p>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-[1.08]">
            Our Partners
          </h1>
          <p className="text-sm sm:text-base text-[#0F172A]/75 leading-relaxed">
            Academic institutions, cultural academies, and ethical recruitment partners across Germany, Japan, and India.
          </p>
        </div>
      </section>

      {/* 2. PARTNERS GRID */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#0F172A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* ICA (Inside Cultural Academy) - Replaced Talentsure */}
          <div className="editorial-card p-6 rounded-3xl bg-[#EFF6FF] border border-[#2563EB]/25 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#2563EB]">
                  Cultural &amp; Career Integration
                </span>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mt-0.5">
                  ICA (Inside Cultural Academy)
                </h2>
              </div>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Strategic partner supporting cultural orientation, healthcare &amp; technical candidates preparing to thrive inside German workplaces.
              </p>
            </div>
            <p className="text-xs font-semibold text-[#2563EB] pt-3 border-t border-[#2563EB]/15">
              Cultural Readiness &amp; Employer Alignment
            </p>
          </div>

          {/* Furusawa Language Academy */}
          <div className="editorial-card p-6 rounded-3xl bg-[#F0FDFA] border border-[#2563EB]/25 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center">
                <Languages className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#0F766E]">
                  Japan · 2,500+ Students Trained
                </span>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mt-0.5">
                  Furusawa Language Academy
                </h2>
              </div>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Official partner for <strong>North Bengal &amp; Sikkim</strong> delivering Japanese language training and SSW career preparation.
              </p>
            </div>
            <Link
              href="/japan"
              className="text-xs font-bold text-[#0F766E] pt-3 border-t border-[#2563EB]/15 inline-flex items-center gap-1 hover:underline"
            >
              <span>Explore Japan SSW</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Adlerschule */}
          <div className="editorial-card p-6 rounded-3xl bg-[#FFFBEB] border border-[#FBBF24]/50 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#B45309] text-white flex items-center justify-center">
                <School className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#B45309]">
                  Early Childhood Education
                </span>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mt-0.5">
                  Adlerschule
                </h2>
              </div>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Pathway partner for Early Childhood Educators (<em>Erzieher</em>) pursuing dual training and teaching careers in Germany.
              </p>
            </div>
            <a
              href="https://www.adlerschule.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#B45309] pt-3 border-t border-[#FBBF24]/30 inline-flex items-center gap-1 hover:underline"
            >
              <span>adlerschule.de</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* THM */}
          <div className="editorial-card p-6 rounded-3xl bg-[#F8FAFC] border border-[#0F172A]/15 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-[#FBBF24]" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#0F172A]/65">
                  Higher Education · Hesse, Germany
                </span>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mt-0.5">
                  THM (Technische Hochschule Mittelhessen)
                </h2>
              </div>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Academic collaboration for bilingual engineering bachelor pathways in Germany.
              </p>
            </div>
            <a
              href="https://www.thm.de/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#2563EB] pt-3 border-t border-[#0F172A]/10 inline-flex items-center gap-1 hover:underline"
            >
              <span>thm.de</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Worldnet HR Services */}
          <div className="editorial-card p-6 rounded-3xl bg-[#ECFDF5] border border-[#0D9488]/25 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0F766E] text-white flex items-center justify-center">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-[#0F766E]">
                  Licensed Recruitment · RA ID 6480965
                </span>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mt-0.5">
                  Worldnet HR Services Pvt. Ltd.
                </h2>
              </div>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Licensed overseas recruitment wing. We follow German RAL standards.
              </p>
            </div>
            <p className="text-xs font-semibold text-[#0F766E] pt-3 border-t border-[#0D9488]/15">
              Zero Candidate Fee · RAL Compliant
            </p>
          </div>

          {/* IGCC */}
          <div className="editorial-card p-6 rounded-3xl bg-[#FFFBEB] border-2 border-[#FBBF24] flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#0F172A] text-[#FBBF24] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-mono font-bold text-[#B45309]">
                  Member ID: 143835
                </span>
                <h2 className="text-xl font-display font-bold text-[#0F172A] mt-0.5">
                  Indo-German Chamber of Commerce (IGCC)
                </h2>
              </div>
              <p className="text-sm text-[#0F172A]/75 leading-relaxed">
                Verified member of AHK Indien, backing ethical Indo-German mobility and training standards.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#FBBF24]/60 bg-white p-1.5">
              <div className="aspect-[4/3] rounded-xl overflow-hidden">
                <ImageSlot
                  slot="igcc-certificate"
                  alt="Indo-German Chamber of Commerce Membership Certificate"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Link */}
      <section className="py-12 text-center">
        <Link
          href="/openings"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-sm"
        >
          <span>View Current Openings</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};
