import React from 'react';
import { ShieldCheck, ExternalLink, Award } from 'lucide-react';

interface TrustBadgesProps {
  variant?: 'compact' | 'full' | 'cards';
  onVerifyClick?: (item: { org: string; detail: string; meaning: string }) => void;
  className?: string;
}

export const TrustBadges: React.FC<TrustBadgesProps> = ({
  variant = 'compact',
  onVerifyClick,
  className = '',
}) => {
  const items = [
    {
      code: 'German RAL Standards',
      org: 'German RAL Standards',
      badge: 'We follow German RAL standards.',
      desc: 'We follow German RAL standards for ethical international pathways.',
      detail: 'German RAL Standards',
      verified: false,
    },
    {
      code: 'IGCC / AHK',
      org: 'Indo-German Chamber of Commerce (IGCC)',
      badge: 'IGCC membership is verified.',
      desc: 'Registered member of the Indo-German Chamber of Commerce (Member #143835).',
      detail: 'Member #143835 · Verified',
      verified: true,
    },
  ];

  if (variant === 'cards') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 ${className}`}>
        {items.map((item) => (
          <div
            key={item.code}
            className="p-7 bg-white border border-slate-200 rounded-2xl editorial-card flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                <span className="font-mono font-semibold text-slate-500">{item.code}</span>
                {item.verified && (
                  <span className="flex items-center gap-1 font-semibold text-[#0D9488]">
                    <ShieldCheck className="w-4 h-4" />
                    Verified
                  </span>
                )}
              </div>
              <h3 className="text-lg font-display font-semibold text-[#0F172A] leading-snug">
                {item.org}
              </h3>
              <p className="text-sm font-medium text-[#2563EB] mt-1.5">{item.badge}</p>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
            </div>

            {item.verified && (
              <button
                onClick={() => onVerifyClick?.({ org: item.org, detail: item.detail, meaning: item.desc })}
                className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors cursor-pointer text-left"
              >
                <span>View membership details</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-4 px-4 sm:px-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Award className="w-4 h-4 text-[#2563EB]" />
          <span>Backed by real standards:</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#0F172A]">
          <span className="font-medium">We follow German RAL standards.</span>
        </div>

        <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>

        <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-[#0F172A]">
          <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
          <span className="font-medium">IGCC membership is verified.</span>
          <button
            onClick={() => onVerifyClick?.({
              org: items[1].org,
              detail: items[1].detail,
              meaning: items[1].desc,
            })}
            className="ml-1 text-xs font-semibold text-[#2563EB] underline underline-offset-2 hover:text-[#1D4ED8] cursor-pointer"
          >
            Member #143835
          </button>
        </div>
      </div>
    </div>
  );
};
