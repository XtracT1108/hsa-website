import React, { useState } from 'react';
import { SITE_CONFIG } from '../config';
import { CONTENT } from '../content';
import { CTASection } from '../components/CTASection';
import { SEOHead } from '../components/SEOHead';
import { Card } from '../components/Card';
import { ImageSlot } from '../components/ImageSlot';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Building2,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface ContactPageProps {
  onOpenAssessment: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenAssessment }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    program: 'German Dual Ausbildung',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A]">
      <SEOHead
        title="Contact HSA | Siliguri Headquarters & Kathmandu Centre"
        description="Connect with Himalayan Synergy Academia in Siliguri or Kathmandu. Call +91 70760 71010 or WhatsApp for honest career and language guidance."
        path="/contact"
        ogImage="/images/og-german-siliguri.jpg"
        ogImageAlt="HSA Siliguri Headquarters and Kathmandu Pathway Centre"
        faqs={CONTENT.faqs.general}
      />

      {/* 1. HERO */}
      <section className="relative overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-[#0F172A]/10 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#2563EB]">
              Say Hello · Siliguri HQ &amp; Kathmandu Centre
            </p>
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#0F172A] tracking-tight leading-[1.08]">
              Come chat.{' '}
              <span className="text-[#2563EB]">
                Bring your questions.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-[#0F172A]/75 leading-relaxed">
              Based in <strong>Siliguri</strong>, with our advisory centre in <strong>Kathmandu</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. LOCATIONS GRID */}
      <section className="py-16 sm:py-20 bg-amber-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Darjeeling Location Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#0F172A]/10 shadow-[0_2px_0_rgba(24,22,46,0.06)] space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2563EB]">
                  <Building2 className="w-4 h-4 text-[#2563EB]" />
                  <span>India Headquarters</span>
                </div>
                <span className="text-[11px] font-mono text-[#0E7A4E] font-semibold">
                  Open Mon – Sat
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-display font-bold text-[#0F172A]">
                  {SITE_CONFIG.offices.siliguri.name}
                </h3>
                <p className="text-xs text-[#0F172A]/60 mt-1">Capacity Building, Language Lab &amp; Pathway Counseling</p>
              </div>

              {/* Facility Visual */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-[#0F172A]/10 bg-[#FFFBEB]">
                <ImageSlot
                  slot="centre-siliguri"
                  alt="HSA Siliguri Headquarters & Learning Space"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs text-[#0F172A]/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0F172A]">Headquarters:</strong>
                    <span>{SITE_CONFIG.offices.siliguri.addressLine1} · {SITE_CONFIG.offices.siliguri.city}, {SITE_CONFIG.offices.siliguri.state}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-[#0F172A]/50 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0F172A]">Regional Reach:</strong>
                    <span>{SITE_CONFIG.offices.siliguri.cityOffice}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Office Timings:</strong>
                    <span>{SITE_CONFIG.offices.siliguri.hours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Direct Phone Desk:</strong>
                    <span className="font-mono">{SITE_CONFIG.primaryPhoneDisplay} / {SITE_CONFIG.siliguriOfficePhone}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.offices.siliguri.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-900 transition-colors flex items-center gap-1.5 border border-emerald-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Siliguri Desk</span>
                </a>
              </div>
            </div>

            {/* Kathmandu Location Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-900/10 shadow-md space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-900">
                  <Building2 className="w-4 h-4 text-amber-600" />
                  <span>Nepal Pathway Centre</span>
                </div>
                <span className="text-[11px] font-mono bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                  Open Sun – Fri
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-serif font-bold text-slate-950">
                  {SITE_CONFIG.offices.kathmandu.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">Advisory, Verification & Student Support</p>
              </div>

              {/* Facility Visual */}
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] border border-slate-200 bg-slate-100 shadow-inner group">
                <ImageSlot
                  slot="centre-kathmandu"
                  alt="Kathmandu Admissions & Cultural Orientation Centre"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Kathmandu Office:</strong>
                    <span>{SITE_CONFIG.offices.kathmandu.addressLine1}, Kathmandu {SITE_CONFIG.offices.kathmandu.pin}, Nepal</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Office Timings:</strong>
                    <span>{SITE_CONFIG.offices.kathmandu.hours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Contact / WhatsApp:</strong>
                    <span className="font-mono">{SITE_CONFIG.primaryPhoneDisplay}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Direct Email:</strong>
                    <span>{SITE_CONFIG.email}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.offices.kathmandu.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors flex items-center gap-1.5"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps Directions</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-900 transition-colors flex items-center gap-1.5 border border-emerald-200"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  <span>WhatsApp Kathmandu Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CONTACT FORM */}
      <section className="py-16 sm:py-20 bg-white border-y border-amber-900/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 bg-indigo-50 px-3 py-1 rounded-full">
              Send a Message
            </span>
            <h2 className="mt-3 text-3xl font-serif font-bold text-slate-950">
              How can we help your family today?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Submit your inquiry and our academic desk will reply within 4 working hours.
            </p>
          </div>

          <div className="bg-amber-50/30 rounded-3xl p-6 sm:p-10 border border-slate-200">
            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 uppercase mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sonam Bhutia"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 uppercase mb-1">
                      WhatsApp Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 uppercase mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 uppercase mb-1">
                      Your Current City / Town
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Siliguri / Gangtok / Kathmandu / Darjeeling"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 uppercase mb-1">
                    Pathway of Interest *
                  </label>
                  <select
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  >
                    <option value="German Dual Ausbildung">Germany Dual Ausbildung (Vocational & Monthly Stipend)</option>
                    <option value="Healthcare Nursing & Doctors">Healthcare (GNM, BSc Nursing, BPT, MBBS Licensure)</option>
                    <option value="Studienkolleg German Public Universities">Studienkolleg & Public Universities (Zero Tuition)</option>
                    <option value="Japan SSW Program">Japan SSW Specified Skilled Worker</option>
                    <option value="Live German Classes">Live German Classes (A1 to C1)</option>
                    <option value="Institutional Partnership">Institutional / School Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 uppercase mb-1">
                    Your Message / Specific Question
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your background, year of passing, or when you plan to visit our centre..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-xs bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-950 hover:bg-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span>Send Message to Academic Desk</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-8 space-y-3">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-serif font-bold text-slate-950">
                  Message Received, {formData.name}!
                </h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  We have forwarded your note to our counselors. We will reach out to you at <strong>{formData.phone}</strong> shortly.
                </p>
                <div className="pt-2">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Need an immediate answer? Open WhatsApp directly</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <CTASection
        title="We train you for the world. Let’s talk."
        subtitle="Call +91 70760 71010 or visit our Language Lab for an in-person diagnostic."
        onPrimaryClick={onOpenAssessment}
      />
    </div>
  );
};
