/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { RouterProvider, useRouter } from './router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FreeAssessmentModal } from './components/FreeAssessmentModal';
import { BrochureModal } from './components/BrochureModal';
import { VerificationModal } from './components/VerificationModal';
import { PhotoManagerModal } from './components/PhotoManagerModal';
import { SITE_CONFIG } from './config';
import { MessageCircle, Camera } from 'lucide-react';

// Pages
import { HomePage } from './pages/HomePage';
import { AusbildungPage } from './pages/AusbildungPage';
import { StudienkollegPage } from './pages/StudienkollegPage';
import { HealthcarePage } from './pages/HealthcarePage';
import { JapanPage } from './pages/JapanPage';
import { HebrewPage } from './pages/HebrewPage';
import { LiveClassesPage } from './pages/LiveClassesPage';
import { PartnersPage } from './pages/PartnersPage';
import { AboutPage } from './pages/AboutPage';
import { AdmissionPage } from './pages/AdmissionPage';
import { ContactPage } from './pages/ContactPage';
import { SynergyPage } from './pages/SynergyPage';
import { OpeningsPage } from './pages/OpeningsPage';

const AppContent: React.FC = () => {
  const { currentPath } = useRouter();

  // Modals state
  const [assessmentOpen, setAssessmentOpen] = useState(false);
  const [brochureOpen, setBrochureOpen] = useState(false);
  const [photoManagerOpen, setPhotoManagerOpen] = useState(false);
  const [verificationData, setVerificationData] = useState<{
    org: string;
    details: string;
    verificationStatus?: string;
  } | null>(null);

  const handleOpenAssessment = () => setAssessmentOpen(true);
  const handleOpenBrochure = () => setBrochureOpen(true);
  const handleOpenPhotoManager = () => setPhotoManagerOpen(true);
  const handleVerifyAffiliation = (item: { org: string; details: string; verificationStatus?: string }) => {
    setVerificationData(item);
  };

  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/ausbildung':
        return (
          <AusbildungPage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/studienkolleg':
        return (
          <StudienkollegPage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/healthcare':
        return (
          <HealthcarePage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/japan':
        return (
          <JapanPage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/hebrew':
      case '/korea':
        return (
          <HebrewPage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/live-classes':
        return (
          <LiveClassesPage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/synergy':
        return <SynergyPage onOpenAssessment={handleOpenAssessment} />;
      case '/partners':
        return <PartnersPage onOpenAssessment={handleOpenAssessment} />;
      case '/openings':
        return <OpeningsPage onOpenAssessment={handleOpenAssessment} />;
      case '/about':
        return (
          <AboutPage
            onOpenAssessment={handleOpenAssessment}
            onVerifyAffiliation={handleVerifyAffiliation}
          />
        );
      case '/admission':
        return (
          <AdmissionPage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
          />
        );
      case '/contact':
        return <ContactPage onOpenAssessment={handleOpenAssessment} />;
      case '/':
      default:
        return (
          <HomePage
            onOpenAssessment={handleOpenAssessment}
            onOpenBrochure={handleOpenBrochure}
            onVerifyAffiliation={handleVerifyAffiliation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] font-sans selection:bg-[#FBBF24] selection:text-[#0F172A]">
      {/* Header */}
      <Header
        onOpenAssessment={handleOpenAssessment}
        onOpenBrochure={handleOpenBrochure}
        onOpenPhotoManager={handleOpenPhotoManager}
      />

      {/* Main Page Area */}
      <main className="flex-1 pb-10 sm:pb-0">{renderCurrentPage()}</main>

      {/* Footer */}
      <Footer
        onOpenAssessment={handleOpenAssessment}
        onOpenBrochure={handleOpenBrochure}
        onOpenPhotoManager={handleOpenPhotoManager}
      />

      {/* Floating Bottom Left Action: Update Website Photos */}
      <button
        onClick={handleOpenPhotoManager}
        aria-label="Update website photos live"
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 min-h-[44px] px-3.5 py-2.5 rounded-full bg-slate-950/90 hover:bg-slate-900 text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-white/20 backdrop-blur-md cursor-pointer text-xs font-semibold group"
        title="Open Website Photo Studio to update classroom and alumni photos"
      >
        <Camera className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform shrink-0" />
        <span className="hidden xs:inline">Update Photos</span>
      </button>

      {/* Floating WhatsApp Action for Quick Help on Mobile & Desktop */}
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Direct WhatsApp counseling chat"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 min-h-[48px] min-w-[48px] p-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center group"
      >
        <MessageCircle className="w-6 h-6 fill-white/20" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 text-xs font-semibold pl-0 group-hover:pl-2">
          Chat with Mentor
        </span>
      </a>

      {/* Modals */}
      <FreeAssessmentModal
        isOpen={assessmentOpen}
        onClose={() => setAssessmentOpen(false)}
      />

      <BrochureModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      />

      <PhotoManagerModal
        isOpen={photoManagerOpen}
        onClose={() => setPhotoManagerOpen(false)}
        initialPage={
          currentPath === '/ausbildung'
            ? 'Germany Ausbildung'
            : currentPath === '/studienkolleg'
            ? 'Studienkolleg'
            : currentPath === '/healthcare'
            ? 'Healthcare Professionals'
            : currentPath === '/japan'
            ? 'Japan SSW'
            : currentPath === '/hebrew'
            ? 'Hebrew Classes'
            : currentPath === '/live-classes'
            ? 'Live Classes'
            : currentPath === '/synergy'
            ? 'Institutional Synergy'
            : currentPath === '/partners'
            ? 'Institutional Partners'
            : currentPath === '/openings'
            ? 'Current Openings'
            : currentPath === '/about'
            ? 'About HSA'
            : currentPath === '/admission'
            ? 'Admissions'
            : currentPath === '/contact'
            ? 'Physical Centres'
            : 'Home Page'
        }
      />

      <VerificationModal
        isOpen={Boolean(verificationData)}
        onClose={() => setVerificationData(null)}
        data={verificationData || { org: '', details: '' }}
      />
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}
