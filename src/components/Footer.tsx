import React from 'react';
import { Link } from '../router';
import { SITE_CONFIG } from '../config';
import { CONTENT } from '../content';
import { BrandLogo } from './BrandLogo';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
  Heart,
  Award,
  BookOpen,
  Camera,
} from 'lucide-react';

interface FooterProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
  onOpenPhotoManager?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAssessment, onOpenBrochure, onOpenPhotoManager }) => {
  return (
    <footer className="bg-[#0F172A] text-[#F8FAFC]/80 border-t border-white/10">
      {/* 1. ETHICAL RECRUITMENT COMMITMENT BANNER */}
      <div className="bg-[#020617] border-b border-white/10 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2.5 rounded-full bg-[#FBBF24]/15 text-[#FBBF24] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#FBBF24]">
                Ethical Standards · Verified Membership
              </p>
              <p className="text-xs sm:text-sm text-white/80 mt-0.5 max-w-3xl">
                {CONTENT.brand.antiAgencyNotice} We follow German RAL standards, and our IGCC membership is verified.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenAssessment}
              className="text-xs font-bold px-5 py-2.5 rounded-full bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Chat With Us Free
            </button>
            {onOpenBrochure && (
              <button
                onClick={onOpenBrochure}
                className="text-xs font-semibold px-4 py-2.5 rounded-full border border-white/25 text-white hover:border-white/50 transition-colors cursor-pointer"
              >
                Prospectus
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-28 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Col 1 & 2: Brand, Purpose & Credibility */}
          <div className="lg:col-span-2 space-y-5">
            <BrandLogo variant="light" className="h-12 w-auto" showTagline={true} />

            {/* Trust Seals Box */}
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2.5 max-w-md">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FBBF24]">
                <Award className="w-4 h-4" />
                <span>Standards &amp; Partnerships</span>
              </div>
              <ul className="text-xs text-[#F8FAFC]/80 space-y-1.5">
                <li className="flex items-center justify-between gap-2">
                  <span>Recruitment Standards:</span>
                  <strong className="text-[#34D399] font-semibold">German RAL Standards</strong>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>IGCC Membership (Verified):</span>
                  <strong className="text-white font-mono">#143835</strong>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>Furusawa Language Academy:</span>
                  <strong className="text-[#60A5FA] font-semibold">NB &amp; Sikkim Partner</strong>
                </li>
                <li className="flex items-center justify-between gap-2">
                  <span>NSDC Skill India / WB Govt:</span>
                  <strong className="text-white font-mono">TC364522</strong>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="pt-2">
              <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Connect with our community</p>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:text-white hover:bg-indigo-900 transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={SITE_CONFIG.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:text-white hover:bg-indigo-900 transition-colors"
                >
                  YouTube
                </a>
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:text-white hover:bg-indigo-900 transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:text-white hover:bg-indigo-900 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Col 3: Career Pathways */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Pathways & Programs
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/ausbildung" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Germany Dual Ausbildung
                </Link>
              </li>
              <li>
                <Link href="/healthcare" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Healthcare License (GNM / BSc)
                </Link>
              </li>
              <li>
                <Link href="/studienkolleg" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Studienkolleg (German Univ.)
                </Link>
              </li>
              <li>
                <Link href="/japan" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Japan SSW Specified Worker
                </Link>
              </li>
              <li>
                <Link href="/hebrew" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Hebrew Classes (Israel)
                </Link>
              </li>
              <li>
                <Link href="/live-classes" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Live German Batches (Max 10)
                </Link>
              </li>
              <li>
                <Link href="/admission" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Course Fees & Batches
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Students & Partners */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Academy & Insights
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-amber-300 transition-colors">
                  About &amp; Faculty
                </Link>
              </li>
              <li>
                <Link href="/synergy" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Synergy (Schools &amp; Employers)
                </Link>
              </li>
              <li>
                <Link href="/partners" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Our Partners
                </Link>
              </li>
              <li>
                <Link href="/openings" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Current Openings
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-amber-300 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Centres & Direct Contacts */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">
              Our Physical Centres
            </h4>
            
            {/* Siliguri */}
            <div className="text-xs space-y-1 bg-white/5 p-3.5 rounded-xl border border-white/10">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FBBF24]" />
                <span>Siliguri Headquarters (WB)</span>
              </div>
              <p className="text-[#F8FAFC]/75 leading-relaxed">
                Siliguri, West Bengal
              </p>
              <p className="text-[#F8FAFC]/55">
                Serving North Bengal, Sikkim &amp; North East India
              </p>
              <div className="pt-1 text-[#F8FAFC]/85 flex items-center gap-1 font-mono">
                <Phone className="w-3 h-3 text-[#2563EB]" />
                <span>{SITE_CONFIG.primaryPhoneDisplay}</span>
              </div>
            </div>

            {/* Kathmandu */}
            <div className="text-xs space-y-1 bg-slate-900/60 p-3 rounded-lg border border-slate-800/80">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Kathmandu Centre (Nepal)</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                {SITE_CONFIG.offices.kathmandu.addressLine1}, Kathmandu
              </p>
              <p className="text-slate-500">Sun – Fri: 9:30 AM – 6:00 PM</p>
              <div className="pt-1 text-slate-300 flex items-center gap-1 font-mono">
                <Phone className="w-3 h-3 text-slate-400" />
                <span>+977 984-1380598</span>
              </div>
            </div>

            {/* WhatsApp direct pill */}
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 border border-emerald-500/30 text-xs font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp Helpdesk</span>
            </a>
          </div>
        </div>

        {/* 3. BOTTOM LEGAL BAR */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {CONTENT.footer.copyrightYear} {SITE_CONFIG.legalEntity} · All rights reserved.
            Domain: <span className="text-slate-400 font-mono">hsacademia.in</span>
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>Serving Darjeeling, North Bengal, Sikkim, North East India &amp; Nepal</span>
            <span>·</span>
            <Link href="/about" className="hover:text-slate-300 transition-colors">Philosophy</Link>
            <span>·</span>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Grievance & Support</Link>
            <span>·</span>
            <Link href="/admission" className="hover:text-slate-300 transition-colors">Fee Structure</Link>
            {onOpenPhotoManager && (
              <>
                <span>·</span>
                <button
                  onClick={onOpenPhotoManager}
                  className="inline-flex items-center gap-1.5 text-amber-400 hover:text-amber-300 transition-colors cursor-pointer font-medium"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Update Website Photos</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
