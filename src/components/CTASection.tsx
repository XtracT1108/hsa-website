import React from 'react';
import { SITE_CONFIG } from '../config';
import { useRouter } from '../router';
import {
  Sparkles,
  MessageCircle,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Phone,
} from 'lucide-react';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryActionLabel?: string;
  onPrimaryClick?: () => void;
  showSecondaryBooking?: boolean;
  showWhatsApp?: boolean;
  showButtons?: boolean;
}

export const CTASection: React.FC<CTASectionProps> = ({
  title = 'Your overseas journey begins with a 15-minute conversation.',
  subtitle = 'No agency pitch. No inflated promises. Speak directly with a language mentor and get an honest roadmap based on your education, age, and German language timeline.',
  primaryActionLabel = 'View Current Openings',
  onPrimaryClick,
  showSecondaryBooking = true,
  showWhatsApp = true,
  showButtons = true,
}) => {
  const { navigate } = useRouter();

  return (
    <section className="relative overflow-hidden bg-[#0F172A] text-[#F8FAFC] py-16 sm:py-20 border-t border-white/10">
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-80 h-80 bg-[#2563EB]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-y-1/2 w-80 h-80 bg-[#2563EB]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs sm:text-sm font-semibold text-[#FBBF24] mb-3">
          Based in Siliguri · North Bengal · Sikkim · North East India · Nepal
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-tight max-w-3xl mx-auto">
          {title}
        </h2>

        <p className="mt-5 text-base sm:text-lg text-[#F8FAFC]/80 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>

        {showButtons && (onPrimaryClick || showWhatsApp) && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={() => navigate('/openings')}
              className="w-full sm:w-auto min-h-[50px] px-7 sm:px-8 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-[#0F172A] bg-[#FBBF24] hover:bg-[#F59E0B] active:scale-98 transition-all shadow-lg shadow-[#FBBF24]/20 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>{primaryActionLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            {showWhatsApp && (
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[50px] px-6 sm:px-7 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 active:scale-98 transition-all flex items-center justify-center gap-2 text-center"
              >
                <MessageCircle className="w-5 h-5 text-[#2AD18C] shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
            )}
          </div>
        )}

        {showSecondaryBooking && (
          <div className="mt-5">
            <button
              onClick={() => navigate('/live-classes')}
              className="inline-flex items-center gap-1.5 text-xs text-[#F8FAFC]/70 hover:text-[#FBBF24] underline underline-offset-4 transition-colors cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-[#FBBF24]" />
              <span>Want to see our vibe first? Join a free 30-min live demo class</span>
            </button>
          </div>
        )}

        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-5 text-left">
          <div>
            <p className="text-sm font-semibold text-white">Small Squads</p>
            <p className="text-xs text-[#F8FAFC]/65 mt-0.5">Max 10 learners per batch</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Global Partners</p>
            <p className="text-xs text-[#F8FAFC]/65 mt-0.5">Germany · Japan (Furusawa)</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">German RAL</p>
            <p className="text-xs text-[#F8FAFC]/65 mt-0.5">We follow German RAL standards</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-white">Siliguri Base</p>
            <p className="text-xs text-[#F8FAFC]/65 mt-0.5">Serving NB, Sikkim, NE &amp; Nepal</p>
          </div>
        </div>
      </div>
    </section>
  );
};
