import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2, Sparkles, Send, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface BrochureModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrack?: string;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({
  isOpen,
  onClose,
  initialTrack = 'Ausbildung & Vocational Germany',
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(initialTrack);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleDownloadDirect = () => {
    // Generate simulated prospectus file download
    const dummyContent = `Himalayan Synergy Academia (HSA) - Official Information Prospectus\n\nTrack: ${track}\nStandards: We follow German RAL standards.\nIGCC Membership: Verified (Member ID: 143835)\nNSDC Skill India TC364522\n\nThank you for downloading the official career pathway guide.\nSiliguri Headquarters: ${SITE_CONFIG.offices.siliguri.addressLine1}\nKathmandu Advisory Centre: ${SITE_CONFIG.offices.kathmandu.addressLine1}\nWhatsApp Helpdesk: ${SITE_CONFIG.whatsappDisplay}\nWebsite: https://${SITE_CONFIG.domain}`;
    const blob = new Blob([dummyContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HSA-Prospectus-2025-${track.replace(/[^a-zA-Z0-9]/g, '-')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-indigo-950 text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>2025 Curriculum & Pathway Guide</span>
          </div>
          <h3 className="text-xl font-serif font-bold text-white">
            Download the HSA Official Prospectus
          </h3>
          <p className="text-xs text-slate-300 mt-1">
            Detailed breakdown of curriculum, B2 CEFR exam timeline, embassy requirements, and stipend data.
          </p>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priyanshu Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    WhatsApp Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Select Specific Pathway Guide *
                </label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                >
                  <option value="Ausbildung & Vocational Germany">Germany Ausbildung (Vocational Dual Training)</option>
                  <option value="Healthcare Nursing & Doctors (Germany/Austria)">Healthcare (GNM / BSc Nursing / MBBS / BPT)</option>
                  <option value="Studienkolleg & Public University Germany">Studienkolleg & German Public Universities</option>
                  <option value="Japan SSW Specified Skilled Worker">Japan SSW (Nursing Care & Hospitality)</option>
                  <option value="Korea Language & Career Track">Korea TOPIK & Career Track</option>
                  <option value="Complete Academic Master Brochure">Complete HSA Academy Master Prospectus</option>
                </select>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-indigo-900 hover:bg-indigo-950 active:scale-98 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  {loading ? (
                    <span>Preparing download...</span>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-amber-400" />
                      <span>Download Prospectus Instantly (PDF)</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-slate-500 text-center">
                We respect your privacy. No spam. You will also receive a copy directly via WhatsApp.
              </p>
            </form>
          ) : (
            <div className="text-center py-4 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-serif font-bold text-slate-900">
                Your Prospectus is Ready, {name}!
              </h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                We have also messaged the PDF link to <strong>{phone}</strong>. Click below to download your copy immediately.
              </p>

              <div className="pt-2 space-y-3">
                <button
                  onClick={handleDownloadDirect}
                  className="w-full py-3 px-4 rounded-xl text-sm font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Document Now</span>
                </button>

                <a
                  href={`https://wa.me/917076071010?text=Hi%20HSA%2C%20I%20am%20${encodeURIComponent(
                    name
                  )}%20and%20I%20just%20downloaded%20the%20${encodeURIComponent(
                    track
                  )}%20prospectus.%20Can%20I%20speak%20to%20a%20mentor%3F`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors flex items-center justify-center gap-2 border border-emerald-200"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Discuss Requirements on WhatsApp</span>
                </a>
              </div>

              <button
                onClick={onClose}
                className="text-xs text-slate-400 hover:text-slate-600 underline mt-4"
              >
                Close Window
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
