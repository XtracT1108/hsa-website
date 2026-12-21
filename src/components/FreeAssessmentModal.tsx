import React, { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ArrowLeft, MessageSquare, Sparkles, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config';

interface FreeAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTrack?: string;
}

export const FreeAssessmentModal: React.FC<FreeAssessmentModalProps> = ({
  isOpen,
  onClose,
  initialTrack,
}) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    currentStatus: 'Class XII Student',
    targetCountry: initialTrack || 'Germany (Ausbildung / Vocational)',
    languageExperience: 'Complete Beginner (Never studied)',
    preferredBatch: 'Evening Batch (07:00 PM)',
    learningMode: 'In-person Siliguri Centre',
    consent: true,
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.checked }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Post to formEndpoint as required by specification
      await fetch(SITE_CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source: 'Free Assessment Modal',
          timestamp: new Date().toISOString(),
        }),
      }).catch(() => {
        // Fallback gracefully as formEndpoint is a placeholder
      });
    } catch {
      // Ignore network errors for mock endpoint
    }

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const resetAndClose = () => {
    setIsSuccess(false);
    setStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="bg-[#122143] text-white p-5 sm:p-6 relative shrink-0">
          <button
            onClick={resetAndClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-300 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>1-on-1 Academic Counseling</span>
          </div>

          <h2 className="font-serif-title text-xl sm:text-2xl font-bold text-white">
            Book Free Aptitude Assessment
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            No agents. No false promises. Speak directly with our faculty in Siliguri or Kathmandu.
          </p>

          {/* Progress Indicator */}
          {!isSuccess && (
            <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/15">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1 flex items-center gap-2">
                  <div
                    className={`h-1.5 flex-1 rounded-full transition-colors ${
                      step >= s ? 'bg-amber-400' : 'bg-white/20'
                    }`}
                  />
                  <span className={`text-[10px] font-mono ${step >= s ? 'text-amber-300 font-bold' : 'text-slate-400'}`}>
                    0{s}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-7 overflow-y-auto flex-1">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif-title text-2xl font-bold text-slate-900">
                Assessment Request Confirmed!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{formData.fullName}</strong>. Our senior counselor will review your profile for <strong>{formData.targetCountry}</strong> and contact you on WhatsApp at <strong>{formData.phone}</strong> within 24 business hours.
              </p>

              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-left text-xs text-amber-950 space-y-2 mt-4">
                <div className="font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  What happens next?
                </div>
                <p>1. We will verify your educational background and suggest the realistic European/Japanese pathway.</p>
                <p>2. You will be scheduled for a 20-minute video or in-person consultation with faculty.</p>
                <p>3. Zero obligation. No placement fees ever.</p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={`https://wa.me/917076071010?text=Hi%20HSA%2C%20I%20just%20submitted%20the%20assessment%20form%20for%20${encodeURIComponent(formData.fullName)}%20(${encodeURIComponent(formData.targetCountry)})`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#25D366] text-white rounded-xl text-sm font-semibold hover:bg-[#20ba59] transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp Now
                </a>
                <button
                  onClick={resetAndClose}
                  className="px-5 py-3 border border-slate-300 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Back to Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Step 1: Personal & Education */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Step 1 of 3: Your Background
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Priyanshu Roy"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1">
                        Current Status *
                      </label>
                      <select
                        name="currentStatus"
                        value={formData.currentStatus}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                      >
                        <option value="Class X Student">Class X Student</option>
                        <option value="Class XII Student">Class XII Student</option>
                        <option value="Class XII Passed (Gap Year)">Class XII Passed</option>
                        <option value="GNM Nursing">GNM Nursing</option>
                        <option value="BSc Nursing">BSc Nursing</option>
                        <option value="BPT / MPT (Physiotherapy)">BPT / MPT Physiotherapy</option>
                        <option value="College Graduate (BA/BSc/BCom/BTech)">College Graduate</option>
                        <option value="Parent Inquiring for Child">Parent Inquiring for Child</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-800 mb-1">
                        City / Hometown *
                      </label>
                      <input
                        type="text"
                        name="city"
                        required
                        placeholder="e.g. Siliguri, Darjeeling, Kathmandu"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      disabled={!formData.fullName || !formData.city}
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#122143] text-white rounded-xl text-sm font-semibold hover:bg-[#1c3260] transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Pathway & Language */}
              {step === 2 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Step 2 of 3: Target Country & Pathway
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      Which pathway do you want to explore? *
                    </label>
                    <select
                      name="targetCountry"
                      value={formData.targetCountry}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                    >
                      <option value="Germany (Ausbildung / Paid Vocational)">Germany: Ausbildung (Dual Vocational with Stipend)</option>
                      <option value="Germany (Healthcare / Nursing Recognition)">Germany: Nursing / Healthcare Recognition</option>
                      <option value="Germany (Studienkolleg / Direct University)">Germany: Studienkolleg (Tuition-free University)</option>
                      <option value="Austria (Healthcare & Vocational)">Austria: Healthcare & Dual Training</option>
                      <option value="Japan (SSW / Specified Skilled Worker)">Japan: SSW Skilled Worker (Caregiving & Hospitality)</option>
                      <option value="Israel (Hebrew Language & Caregiver Prep)">Israel: Hebrew Language & Caregiver Prep (G-to-G)</option>
                      <option value="German Language Mastery Only (A1-B2)">German Language Learning Only (A1 to C1)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      Current Language Proficiency in German or Japanese *
                    </label>
                    <select
                      name="languageExperience"
                      value={formData.languageExperience}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                    >
                      <option value="Complete Beginner (Never studied)">Complete Beginner (Zero knowledge)</option>
                      <option value="Basic (Know few words / Duolingo)">Basic (Self-study / Duolingo app)</option>
                      <option value="Completed A1 Level">Completed A1 Level</option>
                      <option value="Completed A2 Level">Completed A2 Level</option>
                      <option value="Completed B1 Level">Completed B1 Level or above</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      Preferred Learning Mode *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <label className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                        <input
                          type="radio"
                          name="learningMode"
                          value="In-person Siliguri Centre"
                          checked={formData.learningMode === 'In-person Siliguri Centre'}
                          onChange={handleChange}
                        />
                        <span>In-person Siliguri Headquarters (WB)</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 border border-slate-200 rounded-lg cursor-pointer hover:bg-slate-50">
                        <input
                          type="radio"
                          name="learningMode"
                          value="HSA Live Online Platform"
                          checked={formData.learningMode === 'HSA Live Online Platform'}
                          onChange={handleChange}
                        />
                        <span>HSA Live Online Platform (Interactive)</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-slate-600 hover:text-slate-900 text-sm font-medium"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#122143] text-white rounded-xl text-sm font-semibold hover:bg-[#1c3260] transition-colors"
                    >
                      <span>Next: Contact Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Contact & Verification */}
              {step === 3 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Step 3 of 3: Counseling Contact
                  </h4>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      We will share the course roadmap and consultation time directly on WhatsApp.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-800 mb-1">
                      Preferred Consultation Time
                    </label>
                    <select
                      name="preferredBatch"
                      value={formData.preferredBatch}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-900"
                    >
                      <option value="Morning (10:00 AM – 12:00 PM)">Morning (10:00 AM – 12:00 PM IST)</option>
                      <option value="Afternoon (02:00 PM – 04:00 PM)">Afternoon (02:00 PM – 04:00 PM IST)</option>
                      <option value="Evening (05:00 PM – 07:00 PM)">Evening (05:00 PM – 07:00 PM IST)</option>
                    </select>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                    <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleCheckbox}
                        required
                        className="mt-0.5 rounded text-indigo-900 focus:ring-indigo-900"
                      />
                      <span>
                        I understand that <strong>HSA is an academic training academy, not a recruitment agency</strong>. I agree to receive transparent pathway guidance and batch updates on WhatsApp.
                      </span>
                    </label>
                  </div>

                  <div className="pt-3 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-slate-600 hover:text-slate-900 text-sm font-medium"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.phone || !formData.consent}
                      className="inline-flex items-center gap-2 px-7 py-3 bg-[#e8871e] hover:bg-[#c96e11] text-white rounded-xl text-sm font-bold shadow-md transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit & Request Consultation</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
