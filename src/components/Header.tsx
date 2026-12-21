import React, { useState, useEffect } from 'react';
import { useRouter, Link } from '../router';
import { SITE_CONFIG } from '../config';
import { BrandLogo } from './BrandLogo';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ChevronDown,
  Camera,
  ArrowRight,
} from 'lucide-react';

interface HeaderProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
  onOpenPhotoManager?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBrochure, onOpenPhotoManager }) => {
  const { currentPath } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [currentPath]);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-black/8 transition-shadow duration-200 ${
        scrolled ? 'shadow-sm' : ''
      }`}
    >
      {/* Ultra-clean minimal top utility strip */}
      <div className="bg-[#0F172A] text-white/90 text-[11px] py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-[#FBBF24]">Based in Siliguri</span>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-white/80">We follow German RAL standards</span>
          </div>

          <div className="flex items-center gap-3.5 ml-auto">
            <div className="flex items-center gap-2 text-white/80">
              <Phone className="w-3 h-3 text-[#60A5FA]" />
              <a href="tel:+917076071010" className="hover:text-[#FBBF24] transition-colors">
                +91 7076071010
              </a>
              <span className="hidden sm:inline text-white/25" aria-hidden="true">·</span>
              <a href="tel:+9779841380598" className="hidden sm:inline hover:text-[#FBBF24] transition-colors">
                Nepal: +977 984-1380598
              </a>
            </div>

            {onOpenBrochure && (
              <button
                onClick={onOpenBrochure}
                className="hidden sm:inline text-white/85 hover:text-[#FBBF24] underline underline-offset-2 decoration-white/30 cursor-pointer"
              >
                Prospectus
              </button>
            )}

            {onOpenPhotoManager && (
              <button
                onClick={onOpenPhotoManager}
                className="inline-flex items-center gap-1 text-[#FBBF24] hover:text-white font-semibold cursor-pointer"
                title="Update website photos"
              >
                <Camera className="w-3 h-3" />
                <span>Photos</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          <Link href="/" className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]">
            <BrandLogo className="h-10 w-auto" showTagline={true} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {/* Programs Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('programs')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  currentPath.startsWith('/ausbildung') ||
                  currentPath.startsWith('/studienkolleg') ||
                  currentPath.startsWith('/healthcare') ||
                  currentPath.startsWith('/japan') ||
                  currentPath.startsWith('/hebrew')
                    ? 'text-[#2563EB] bg-[#EFF6FF] font-semibold'
                    : 'text-slate-700 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                <span>Programs</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'programs' ? 'rotate-180' : ''}`} />
              </button>

              {openDropdown === 'programs' && (
                <div className="absolute top-full left-0 w-76 bg-white rounded-2xl shadow-xl border border-slate-200 py-2.5 mt-1 z-50">
                  <Link href="/healthcare" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#0F172A]">Healthcare</span>
                      <span className="text-[11px] font-semibold text-[#0D9488]">German RAL</span>
                    </div>
                    <span className="text-xs text-slate-500">Nurses, Physiotherapists &amp; Care Givers</span>
                  </Link>
                  <Link href="/ausbildung" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#0F172A]">Germany Ausbildung</span>
                      <span className="text-[11px] font-mono text-[#2563EB]">€950+/mo</span>
                    </div>
                    <span className="text-xs text-slate-500">Electrical, Mechanical, Civil &amp; more</span>
                  </Link>
                  <Link href="/studienkolleg" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#0F172A]">Study in Germany</span>
                      <span className="text-[11px] font-semibold text-[#2563EB]">€0 Tuition</span>
                    </div>
                    <span className="text-xs text-slate-500">Studienkolleg &amp; public universities</span>
                  </Link>
                  <Link href="/japan" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#0F172A]">Japan SSW</span>
                      <span className="text-[11px] font-semibold text-[#0D9488]">Furusawa</span>
                    </div>
                    <span className="text-xs text-slate-500">Japanese language &amp; SSW readiness</span>
                  </Link>
                  <Link href="/hebrew" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <span className="text-sm font-semibold text-[#0F172A] block">Hebrew (Israel)</span>
                    <span className="text-xs text-slate-500">Spoken Ulpan &amp; caregiver prep</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/live-classes"
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                currentPath === '/live-classes'
                  ? 'text-[#2563EB] bg-[#EFF6FF] font-semibold'
                  : 'text-slate-700 hover:text-[#0F172A] hover:bg-slate-50'
              }`}
            >
              Live Classes
            </Link>

            {/* About Dropdown (Synergy & Partners directly below About) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/about"
                className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  currentPath === '/about' || currentPath === '/synergy' || currentPath === '/partners'
                    ? 'text-[#2563EB] bg-[#EFF6FF] font-semibold'
                    : 'text-slate-700 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                <span>About</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
              </Link>

              {openDropdown === 'about' && (
                <div className="absolute top-full left-0 w-60 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 mt-1 z-50">
                  <Link href="/about" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <span className="text-sm font-semibold text-[#0F172A] block">About HSA</span>
                    <span className="text-xs text-slate-500">Story, team &amp; standards</span>
                  </Link>
                  <Link href="/synergy" className="block px-4 py-2.5 hover:bg-slate-50 transition-colors">
                    <span className="text-sm font-semibold text-[#0F172A] block">Synergy</span>
                    <span className="text-xs text-slate-500">School exchange &amp; employers</span>
                  </Link>
                  <Link href="/partners" className="block px-4 py-2.5 hover:bg-[#F8FAFC] transition-colors">
                    <span className="text-sm font-semibold text-[#0F172A] block">Partners</span>
                    <span className="text-xs text-[#0F172A]/55">ICA, Furusawa, Adlerschule &amp; more</span>
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className={`px-3.5 py-2 text-sm font-medium rounded-full transition-colors ${
                currentPath === '/contact'
                  ? 'text-[#2563EB] bg-[#EFF6FF] font-semibold'
                  : 'text-[#0F172A]/80 hover:text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/admission"
              className="text-sm font-medium text-[#0F172A]/80 hover:text-[#0F172A] px-3 py-2 rounded-full hover:bg-[#F8FAFC] transition-colors"
            >
              Admissions
            </Link>
            <Link
              href="/openings"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#2563EB] transition-colors"
            >
              <span>Openings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/openings"
              className="min-h-[40px] inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#0F172A] hover:bg-[#2563EB] transition-colors"
            >
              Openings
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[42px] min-w-[42px] p-2 rounded-full text-[#0F172A] hover:bg-[#F8FAFC] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-black/8 bg-white px-5 pt-4 pb-8 space-y-4 shadow-xl max-h-[85vh] overflow-y-auto">
          <div className="space-y-1">
            <p className="px-2 pb-1 text-[11px] font-semibold text-[#0F172A]/45 uppercase tracking-wider">Programs</p>
            <Link href="/healthcare" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Healthcare (Nurses, Physios &amp; Care)</Link>
            <Link href="/ausbildung" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Germany Ausbildung</Link>
            <Link href="/studienkolleg" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Study in Germany (€0 Tuition)</Link>
            <Link href="/japan" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Japan SSW (Furusawa Partner)</Link>
            <Link href="/hebrew" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Hebrew Classes</Link>
          </div>

          <div className="border-t border-black/8 pt-3 space-y-1">
            <Link href="/live-classes" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Live Classes &amp; Capacity Building</Link>
            <Link href="/about" className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] hover:bg-[#F8FAFC]">About</Link>
            <Link href="/synergy" className="block pl-7 pr-3 py-2 rounded-xl text-sm text-[#0F172A]/80 hover:bg-[#F8FAFC]">Synergy</Link>
            <Link href="/partners" className="block pl-7 pr-3 py-2 rounded-xl text-sm text-[#0F172A]/80 hover:bg-[#F8FAFC]">Partners</Link>
            <Link href="/admission" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Admissions</Link>
            <Link href="/contact" className="block px-3 py-2.5 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-[#F8FAFC]">Contact</Link>
          </div>

          <div className="border-t border-black/8 pt-4 space-y-2.5">
            <Link
              href="/openings"
              className="w-full py-3 rounded-full text-sm font-semibold text-white bg-[#2563EB] flex items-center justify-center gap-2"
            >
              <span>View Current Openings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-full text-sm font-medium text-[#0F766E] bg-[#ECFDF5] flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
