import React from 'react';
import { useRouter, Link } from '../router';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { TrustBadges } from '../components/TrustBadges';
import { StipendCalculator } from '../components/InteractiveTools';
import { HSALiveShowcase } from '../components/HSALiveShowcase';
import { LiveClassesProgrammesSection } from '../components/GermanProgrammesSection';
import { SEOHead } from '../components/SEOHead';
import {
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Globe2,
  TrendingUp,
  Award,
  CheckCircle2,
  Users,
  Sparkles,
  Languages,
  Compass,
  GraduationCap,
} from 'lucide-react';

interface HomePageProps {
  onOpenAssessment: () => void;
  onOpenBrochure?: () => void;
  onVerifyAffiliation: (item: any) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenAssessment,
  onVerifyAffiliation,
}) => {
  const { navigate } = useRouter();

  const careerPaths = [
    {
      title: 'Healthcare',
      subtitle: 'Nurses · Physiotherapists · Care Givers',
      description:
        'Build a respected career in modern hospitals across Germany & Japan. We follow German RAL standards.',
      image: '/images/ef-germany.jpg',
      imageAlt: 'Smiling Indian nurse working with a European colleague in a bright modern German hospital',
      accent: 'text-[#0D9488]',
      cta: 'Explore Healthcare',
      href: '/healthcare',
    },
    {
      title: 'Engineering Technicians',
      subtitle: 'Electrical · Mechanical · Civil',
      description:
        'Pair your hands-on technical skills with spoken German or Japanese so global industries compete to hire you.',
      image: '/images/ef-engineering.jpg',
      imageAlt: 'Indian engineering technician collaborating with a European mentor in a bright German workshop',
      accent: 'text-[#2563EB]',
      cta: 'Explore Ausbildung',
      href: '/ausbildung',
    },
    {
      title: 'Teachers',
      subtitle: 'Educators · Early Childhood · Mentors',
      description:
        'Develop language fluency, global classroom confidence, and cultural adaptability for international teaching roles.',
      image: '/images/ef-teaching.jpg',
      imageAlt: 'Joyful South Asian teacher smiling with young students in a bright European preschool',
      accent: 'text-[#0F172A]',
      cta: 'See Teaching Paths',
      href: '/partners',
    },
  ];

  const stats = [
    { value: 'Max 10', label: 'Students per live batch', color: 'text-[#2563EB]' },
    { value: '3', label: 'High-demand global sectors', color: 'text-[#0D9488]' },
    { value: '100%', label: 'Verified IGCC membership', color: 'text-[#0F172A]' },
    { value: '2,500+', label: 'Trained via Furusawa partner', color: 'text-[#2563EB]' },
  ];

  const whyGlobal = [
    {
      icon: Globe2,
      color: 'bg-[#2563EB] text-white',
      title: 'Build a global career',
      desc: 'Step into safe, modern workplaces across Germany, Japan, and South Korea.',
    },
    {
      icon: Award,
      color: 'bg-[#0D9488] text-white',
      title: 'Upgrade to world standards',
      desc: 'Languages, human care, and hands-on skills stay AI-proof and in high demand.',
    },
    {
      icon: TrendingUp,
      color: 'bg-[#F59E0B] text-[#0F172A]',
      title: 'Grow your earning potential',
      desc: 'Fair international pay and long-term career mobility for your whole family.',
    },
  ];

  const exchangeHighlights = [
    'Experience German school life firsthand through partner school exchanges',
    'Practice spoken German naturally with peers your own age',
    'Build global friendships, independence, and early cross-cultural confidence',
  ];

  return (
    <div className="bg-white text-[#0F172A]">
      <SEOHead
        title="Himalayan Synergy Academia | Siliguri · Global Skills & Languages"
        description="Based in Siliguri. Live language training, German school student exchange, capacity building, and global careers in Healthcare, Engineering, and Teaching."
        path="/"
        ogImage="/images/ef-hero.jpg"
        ogImageAlt="Students preparing for global careers at Himalayan Synergy Academia"
        faqs={CONTENT.faqs.general}
      />

      {/* 1. FULL-BLEED MODERN HERO */}
      <section className="relative overflow-hidden bg-[#0F172A] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/ef-hero.jpg"
            alt="Students from North Bengal, Sikkim, and North East India collaborating together in a bright language class"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/60 to-[#0F172A]/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#FBBF24]">
              Based in Siliguri · North Bengal, Sikkim, North East &amp; Nepal
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-display font-extrabold tracking-tight leading-[1.06] text-white">
              Big talent lives in our region.{' '}
              <span className="text-[#60A5FA]">Go global and explore.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Learn German or Japanese in lively small-batch classes, join our German school exchange, and step into international careers with confidence.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/openings"
                className="w-full sm:w-auto min-h-[52px] px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Explore Openings</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <a
                href="#exchange"
                className="w-full sm:w-auto min-h-[52px] px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-slate-100 transition-all shadow-lg flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Student Exchange</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPACT STANDARDS BAR */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TrustBadges variant="compact" onVerifyClick={onVerifyAffiliation} />
        </div>
      </section>

      {/* 3. SPECIAL STUDENT EXCHANGE PROGRAM WITH SCHOOLS OF GERMANY */}
      <section id="exchange" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] rounded-3xl overflow-hidden bg-slate-200 shadow-lg">
                <img
                  src="/images/german-exchange.jpg"
                  alt="Indian and German high school students smiling together during a school exchange in Germany"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-[#0D9488] flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>Special Program · Germany</span>
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#0F172A] leading-tight">
                  Student Exchange Program with Schools of Germany
                </h2>
                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  Give the next generation a real head start. Our special exchange program connects students from our region directly with partner schools in Germany — turning language learning into real-world adventure.
                </p>
              </div>

              <ul className="space-y-3">
                {exchangeHighlights.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={onOpenAssessment}
                  className="px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enquire for Your School</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <Link
                  href="/synergy"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-100 border border-slate-200 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore Synergy</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHOOSE YOUR INTERNATIONAL CAREER */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                Three Focus Sectors
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#0F172A] leading-tight">
                Pick the career that excites you
              </h2>
            </div>
            <Link
              href="/openings"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors shrink-0 whitespace-nowrap"
            >
              <span>See all live openings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {careerPaths.map((path) => (
              <Link
                key={path.title}
                href={path.href}
                className="group editorial-card rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={path.image}
                      alt={path.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className={`text-xs font-semibold ${path.accent}`}>{path.subtitle}</p>
                    <h3 className="text-xl font-display font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {path.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {path.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center gap-2 text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  <span>{path.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHERE WILL YOUR SKILLS TAKE YOU? + OPPORTUNITY & VISION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0D9488]">
              Germany · Japan · South Korea
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#0F172A] leading-tight">
              Where will your skills take you?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Japan Photo Feature */}
            <div className="lg:col-span-6 editorial-card rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src="/images/ef-japan.jpg"
                  alt="Smiling South Asian young adults walking along a sunny tree-lined street in Tokyo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#2563EB]">Japan · Furusawa Language Academy</p>
                  <h3 className="text-2xl font-display font-bold text-[#0F172A]">
                    Live &amp; work in Japan
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Official partner for <strong>North Bengal &amp; Sikkim</strong> with Furusawa Language Academy — over <strong>2,500+ students trained</strong> for Japanese Language &amp; SSW pathways.
                  </p>
                </div>
                <Link
                  href="/japan"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>Explore Japan SSW</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Opportunity + Vision Stack */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex-1 rounded-2xl bg-white border border-slate-200 p-7 sm:p-8 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <span className="font-mono text-xs font-semibold text-[#0D9488]">01. The Opportunity</span>
                  <h3 className="text-2xl font-display font-bold text-[#0F172A]">
                    Two worlds. One bridge.
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    India and Nepal have bright youth while AI transforms old careers. Meanwhile, <strong>Germany, Japan, and South Korea</strong> urgently need skilled people. We bridge that gap with language mastery, technical skills, and real experience.
                  </p>
                </div>
                <Link
                  href="/ausbildung"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
                >
                  <span>Explore Germany Ausbildung</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="flex-1 rounded-2xl bg-[#0F172A] text-white p-7 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <span className="font-mono text-xs font-semibold text-[#FBBF24]">02. The Vision</span>
                  <h3 className="text-2xl font-display font-bold text-white">
                    Direct global hiring from our campus
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-200">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                      <span><strong>Hard Skills:</strong> Nursing, Electrical, Mechanical, Civil &amp; trades.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                      <span><strong>Soft Skills:</strong> Languages &amp; cross-cultural confidence.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                      <span><strong>Certification:</strong> Globally recognized credentials.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Clean 4-column Stats Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 border border-slate-200 text-center space-y-1"
              >
                <p className={`text-3xl sm:text-4xl font-display font-bold tabular-nums ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LIVE CLASSES + CAPACITY BUILDING */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
                Live Classes · Language + Life Skills
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#0F172A] leading-tight">
                Skills that make you stand out anywhere.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-lg">
                A degree opens the door — communication wins the job. Our small live batches pair foreign languages with practical <strong>Capacity Building</strong> so you thrive from day one abroad.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-[#EFF6FF] space-y-1.5">
                  <Languages className="w-5 h-5 text-[#2563EB]" />
                  <h3 className="font-display font-bold text-base text-[#0F172A]">Spoken Confidence</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Real German &amp; Japanese conversations in small batches.</p>
                </div>
                <div className="p-5 rounded-2xl bg-[#ECFDF5] space-y-1.5">
                  <Sparkles className="w-5 h-5 text-[#0D9488]" />
                  <h3 className="font-display font-bold text-base text-[#0F172A]">Cultural Readiness</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">Articulation, punctuality &amp; Hofstede adaptation training.</p>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/live-classes"
                  className="px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#2563EB] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Explore Live Classes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#0D9488]" />
                  <span>WhatsApp a Mentor</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#0F172A] text-white p-8 sm:p-10 space-y-6">
                <div className="flex items-center gap-2 text-[#FBBF24] text-xs font-semibold">
                  <Compass className="w-4 h-4" />
                  <span>Why this generation is thinking global</span>
                </div>
                <div className="space-y-5">
                  {whyGlobal.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-4">
                        <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center shrink-0`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-lg text-white">
                            {item.title}
                          </h3>
                          <p className="text-sm text-slate-300 mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOR PARENTS & FAMILIES */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-white p-2 border border-slate-200 shadow-sm">
                <ImageSlot
                  slot="parent-counseling"
                  alt="Parents and student speaking with HSA mentors"
                  className="w-full h-[300px] sm:h-[340px] object-cover rounded-xl"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-[#0D9488]">
                  For Parents &amp; Families
                </p>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
                  Clarity and trust at every step.
                </h2>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                  We follow German RAL standards, and our IGCC membership is verified — giving families real facts, clear timelines, and honest guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                  <ShieldCheck className="w-5 h-5 text-[#0D9488]" />
                  <h4 className="font-display font-bold text-[#0F172A] text-sm">German RAL</h4>
                  <p className="text-xs text-slate-500">We follow German RAL standards.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                  <Award className="w-5 h-5 text-[#2563EB]" />
                  <h4 className="font-display font-bold text-[#0F172A] text-sm">IGCC Verified</h4>
                  <p className="text-xs text-slate-500">Verified Member #143835.</p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-1">
                  <Users className="w-5 h-5 text-[#0F172A]" />
                  <h4 className="font-display font-bold text-[#0F172A] text-sm">Small Batches</h4>
                  <p className="text-xs text-slate-500">Personal speaking &amp; feedback.</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  onClick={onOpenAssessment}
                  className="px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Book a Parent Chat</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={`tel:${SITE_CONFIG.primaryPhone}`}
                  className="px-6 py-3.5 rounded-full text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-100 border border-slate-200 transition-colors flex items-center justify-center whitespace-nowrap shrink-0"
                >
                  Call Siliguri: {SITE_CONFIG.primaryPhoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STIPEND CALCULATOR */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-1.5">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Do the Math
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
              See what you can earn in Germany
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <StipendCalculator />
          </div>
        </div>
      </section>

      {/* 9. HSA LIVE & LMS PREVIEW */}
      <HSALiveShowcase
        onOpenAssessment={onOpenAssessment}
        onBookDemo={() => navigate('/live-classes')}
        showComparison={false}
      />

      {/* 10. LANGUAGE PROGRAMMES */}
      <div id="programmes">
        <LiveClassesProgrammesSection
          onOpenAssessment={onOpenAssessment}
          onOpenBrochure={() => navigate('/live-classes')}
        />
      </div>

      {/* 11. REAL MENTORS */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-1.5">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Real Mentors
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
              Meet your educators
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTENT.team.slice(0, 3).map((member) => (
              <div
                key={member.name}
                className="editorial-card p-6 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-3"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#EFF6FF] border border-slate-200">
                    <ImageSlot slot={member.slot} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-lg font-display font-bold text-[#0F172A]">{member.name}</h4>
                    <p className="text-xs font-semibold text-[#2563EB]">{member.role}</p>
                    <p className="text-[11px] font-mono text-slate-500 mt-0.5">{member.experience}</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-2.5 border-t border-slate-100">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] underline underline-offset-4 transition-colors"
            >
              <span>Read our story &amp; school LMS mission</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
