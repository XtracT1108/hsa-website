import React from 'react';
import { X, ShieldCheck, CheckCircle2, Building2 } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    org: string;
    detail?: string;
    details?: string;
    meaning?: string;
    verificationStatus?: string;
  } | null;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  if (!isOpen || !data) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden transform transition-all my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#122143] text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-300 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 rounded-xl border border-amber-400/30">
              <ShieldCheck className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                Official Credential Verification
              </p>
              <h2 className="text-lg font-serif-title font-bold text-white leading-tight">
                {data.org}
              </h2>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="p-4 bg-amber-50/60 border border-amber-200/60 rounded-xl">
            <p className="text-xs font-mono font-bold text-amber-900 uppercase">
              Registration & Identification
            </p>
            <p className="text-base font-bold text-slate-900 mt-1">
              {data.detail || data.details || data.verificationStatus}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Context & Scope of Recognition
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {data.meaning || data.verificationStatus || 'Official affiliation and recognized accreditation.'}
            </p>
          </div>

          <div className="space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-600">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Registered entity under <strong>{SITE_CONFIG.legalEntity}</strong> (India).</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Academic language preparation compliant with European Common European Framework (CEFR A1–C1).</span>
            </div>
            <div className="flex items-start gap-2">
              <Building2 className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />
              <span>Physical inspection available at our Siliguri Headquarters (West Bengal).</span>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
