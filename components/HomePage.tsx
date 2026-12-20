'use client';

import React, { useState, useEffect } from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LanguageProvider } from '@/context/LanguageContext';
import { SkipLink } from '@/components/SkipLink';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { Footer } from '@/components/Footer';
import dynamic from 'next/dynamic';
import { Locale } from '@/types/i18n';

const DynamicExperienceSection = dynamic(() => import('@/components/ExperienceSection').then(m => m.ExperienceSection));
const DynamicSkillsSection = dynamic(() => import('@/components/SkillsSection').then(m => m.SkillsSection));
const DynamicProjectsSection = dynamic(() => import('@/components/ProjectsSection').then(m => m.ProjectsSection));
const DynamicSiteSection = dynamic(() => import('@/components/SiteSection').then(m => m.SiteSection));
const DynamicEducationLeadershipSection = dynamic(() => import('@/components/EducationLeadershipSection').then(m => m.EducationLeadershipSection));
const DynamicContactSection = dynamic(() => import('@/components/ContactSection').then(m => m.ContactSection));
const DynamicResumeModal = dynamic(() => import('@/components/ResumeModal').then(m => m.ResumeModal), { ssr: false });

export const HomePage: React.FC<{ locale: Locale }> = ({ locale }) => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    const checkHash = () => {
      if (typeof window !== 'undefined') {
        const hash = window.location.hash;
        const search = window.location.search;
        if (hash === '#cv' || search.includes('view=cv') || search.includes('modal=cv')) {
          setIsResumeModalOpen(true);
        }
      }
    };

    // Check on mount
    checkHash();

    // Listen to hash changes (for anchor link clicks)
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  return (
    <LanguageProvider initialLocale={locale}>
      <ThemeProvider>
        <div className="min-h-screen flex flex-col relative">
          <SkipLink />

          {/* Sticky Header Navigation */}
          <Header />

          {/* Main Content Area */}
          <main id="main-content" className="flex-grow" tabIndex={-1}>
            <HeroSection />
            <DynamicExperienceSection />
            <DynamicSkillsSection />
            <DynamicProjectsSection />
            <DynamicSiteSection />
            <DynamicEducationLeadershipSection />
            <DynamicContactSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* CV Modal */}
          <DynamicResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => {
              setIsResumeModalOpen(false);
              // Clean up URL hash if closing modal
              if (typeof window !== 'undefined' && window.location.hash === '#cv') {
                window.history.replaceState(null, '', window.location.pathname);
              }
            }}
          />
        </div>
      </ThemeProvider>
    </LanguageProvider>
  );
};
