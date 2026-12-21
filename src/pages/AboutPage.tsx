import React from 'react';
import { CONTENT } from '../content';
import { SITE_CONFIG } from '../config';
import { ImageSlot } from '../components/ImageSlot';
import { TrustBadges } from '../components/TrustBadges';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import {
  ShieldCheck,
  CheckCircle2,
  Laptop,
  Megaphone,
  ArrowRight,
} from 'lucide-react';

interface AboutPageProps {
  onOpenAssessment: () => void;
  onVerifyAffiliation: (item: any) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenAssessment,
  onVerifyAffiliation,
}) => {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="About HSA | Siliguri · School LMS & Global Mentors"
        description="Based in Siliguri. Global capacity building, school-level language programs, German school student exchange, verified IGCC membership, and German RAL standards."
        path="/about"
        ogImage="/images/og-about-faculty.jpg"
        ogImageAlt="Himalayan Synergy Academia faculty and mission in Siliguri"
        faqs={CONTENT.faqs.general}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-12 pb-14 lg:pt-16 lg:pb-20 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="absolute -top-20 right-10 w-80 h-80 bg-[#2563EB]/12 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              About Us · Based in Siliguri
            </p>

            <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-[1.08]">
              Honest mentors for a generation going global.
            </h1>

            <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed">
              We prepare youth from <strong>North Bengal, Sikkim, North East India, and Nepal</strong> for global careers in <strong>Healthcare</strong>, <strong>Engineering Technicians</strong>, and <strong>Teachers</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. OUTREACH & SCHOOL LMS */}
      <section className="py-14 sm:py-20 bg-white border-b border-[#0F172A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Community Impact
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
              Protecting &amp; preparing our youth early.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-7 rounded-3xl bg-[#F0FDFA] border border-[#2563EB]/20 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center">
                <Megaphone className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-display font-bold text-[#0F172A]">
                Skill Mapping &amp; Scam-Free Awareness
              </h3>
              <p className="text-sm text-[#0F172A]/80 leading-relaxed">
                We work with <strong>government bodies and NGOs</strong> to run grassroots skill mapping and overseas placement awareness drives — so candidates and families are <strong>never fleeced</strong>.
              </p>
            </div>

            <div className="p-7 rounded-3xl bg-[#EFF6FF] border border-[#2563EB]/20 space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#2563EB] text-white flex items-center justify-center">
                <Laptop className="w-5 h-5" />
              </div>
              <h3 className="text-2xl font-display font-bold text-[#0F172A]">
                School Languages &amp; Affordable LMS
              </h3>
              <p className="text-sm text-[#0F172A]/80 leading-relaxed">
                We are introducing language and skilling programs from school level and building our own <strong>affordable LMS</strong> so every student can learn anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OPPORTUNITY & VISION */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#0F172A]/10 space-y-3">
            <span className="font-mono text-xs font-bold text-[#2563EB]">01. The Opportunity</span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
              Bridging the global talent gap
            </h3>
            <p className="text-sm text-[#0F172A]/80 leading-relaxed">
              India and Nepal have young talent while AI reshapes old jobs. Meanwhile, <strong>Germany, Japan, and South Korea</strong> face aging populations and urgently need skilled people.
            </p>
          </div>

          <div className="p-7 sm:p-9 rounded-3xl bg-[#2563EB] text-white space-y-3">
            <span className="font-mono text-xs font-bold text-[#FBBF24]">02. The Vision</span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
              Direct campus hiring from Germany &amp; Japan
            </h3>
            <ul className="space-y-1.5 text-sm text-white/90">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                <span><strong>Hard Skills:</strong> Nursing, Electrical, Mechanical, Civil &amp; allied trades.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                <span><strong>Soft Skills:</strong> Languages, communication &amp; confidence.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FBBF24] shrink-0 mt-0.5" />
                <span><strong>Global Certification:</strong> Recognized overseas credentials.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE ARE VS NOT */}
      <section className="py-14 bg-white border-y border-[#0F172A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-3xl bg-[#ECFDF5] border border-[#0D9488]/25 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
              <CheckCircle2 className="w-4 h-4" />
              <span>What HSA Is</span>
            </div>
            <ul className="space-y-2 text-sm text-[#0F172A]/80">
              <li>• Small-batch language &amp; skills academy (max 10)</li>
              <li>• IGCC Member (#143835) &amp; Furusawa NB/Sikkim partner</li>
              <li>• Grassroots awareness drives with govt &amp; NGOs</li>
            </ul>
          </div>

          <div className="p-7 rounded-3xl bg-[#F0FDFA] border border-[#2563EB]/20 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F766E]">
              <ShieldCheck className="w-4 h-4" />
              <span>What HSA Is Not</span>
            </div>
            <ul className="space-y-2 text-sm text-[#0F172A]/80">
              <li>• Not a broker charging candidate placement fees</li>
              <li>• Not a shortcut or fake certificate shop</li>
              <li>• No hidden contracts or false visa guarantees</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. TEAM */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-1">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Leadership &amp; Mentors
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#0F172A]">
              The humans behind HSA
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTENT.team.map((member) => (
              <Card key={member.name} className="flex flex-col justify-between bg-white">
                <div>
                  <div className="rounded-2xl overflow-hidden mb-3.5 bg-[#EFF6FF] aspect-square">
                    <ImageSlot
                      slot={member.slot}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h4 className="text-lg font-display font-bold text-[#0F172A]">{member.name}</h4>
                  <p className="text-xs font-semibold text-[#2563EB] mt-0.5">{member.role}</p>
                  <p className="text-[11px] font-mono text-[#B45309] mt-0.5">{member.experience}</p>
                  <p className="text-xs text-[#0F172A]/70 mt-2.5 leading-relaxed">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. IGCC & STANDARDS */}
      <section className="py-14 bg-white border-y border-[#0F172A]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="p-7 sm:p-9 rounded-3xl bg-[#FFFBEB] border border-[#FBBF24]/40">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-bold text-[#B45309]">Bilateral Chamber</p>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#0F172A]">
                  Indo-German Chamber of Commerce (IGCC / AHK)
                </h3>
                <p className="text-sm text-[#0F172A]/75">
                  Verified IGCC member (ID: <strong>143835</strong>), keeping our training aligned with German standards.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full max-w-xs rounded-2xl overflow-hidden border-2 border-dashed border-[#FBBF24] bg-white p-2">
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-white">
                    <ImageSlot
                      slot="igcc-certificate"
                      alt="Indo-German Chamber of Commerce Membership Certificate"
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <TrustBadges variant="cards" onVerifyClick={onVerifyAffiliation} />
        </div>
      </section>

      {/* 7. ETHICAL CHARTER */}
      <section className="py-14 sm:py-20 bg-[#0F172A] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#FBBF24]">Standards &amp; Ethics</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              German RAL Standards &amp; Verified IGCC
            </h2>
            <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
              We follow German RAL standards, and our IGCC membership is verified (ID: 143835).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <strong className="text-[#FBBF24] block font-display text-base">German RAL Standards</strong>
              <p className="text-[#F8FAFC]/75 text-xs mt-1">We follow German RAL standards across our healthcare pathways.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <strong className="text-[#34D399] block font-display text-base">Zero Document Retention</strong>
              <p className="text-[#F8FAFC]/75 text-xs mt-1">Passports and degrees stay with you always.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#/synergy"
              className="px-5 py-2.5 rounded-2xl font-bold text-sm text-[#0F172A] bg-[#FBBF24] hover:bg-[#FFD057] transition-colors inline-flex items-center gap-2"
            >
              <span>Synergy</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#/partners"
              className="px-5 py-2.5 rounded-2xl font-bold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors inline-flex items-center gap-2"
            >
              <span>Our Partners</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#/openings"
              className="px-5 py-2.5 rounded-2xl font-bold text-sm text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors inline-flex items-center gap-2"
            >
              <span>View Openings</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
