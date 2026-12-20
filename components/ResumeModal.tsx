'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Download, ShieldCheck, FileText, Share2, Check, X, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { PERSONAL_INFO } from '@/data/cvData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    previousActiveElementRef.current = document.activeElement as HTMLElement;
    // Fill the space of the hidden scrollbar, so the page behind doesn't jump sideways
    const scrollbarWidth = `${window.innerWidth - document.documentElement.clientWidth}px`;
    document.body.style.paddingRight = scrollbarWidth;
    document.documentElement.style.setProperty('--hidden-scrollbar', scrollbarWidth);
    document.body.style.overflow = 'hidden';

    setTimeout(() => closeButtonRef.current?.focus(), 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      document.documentElement.style.removeProperty('--hidden-scrollbar');
      window.removeEventListener('keydown', handleKeyDown);

      if (previousActiveElementRef.current) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  const handleShareCV = async () => {
    const cvShareUrl = typeof window !== 'undefined'
      ? `${window.location.origin}/?view=cv#cv`
      : 'https://alejorostata.com/?view=cv#cv';
    
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${PERSONAL_INFO.name} — ${t('cvModal.title')}`,
          url: cvShareUrl,
        });
        return;
      } catch (err) {
        // Fallback to copy link
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(cvShareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-2.5 sm:p-6 bg-[#15171a]/80"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-4xl h-[90vh] max-h-[850px] bg-ground border border-line rounded-md overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header Bar */}
        <div className="flex items-center justify-between p-3.5 sm:p-5 border-b border-line bg-tint shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="p-2 rounded-sm bg-tint border border-line text-ink shrink-0">
              <FileText className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="truncate">
              <h2 id="resume-modal-title" className="text-sm sm:text-base font-medium text-ink truncate">
                {t('cvModal.title')} — {PERSONAL_INFO.name}
              </h2>
              <p className="text-[11px] sm:text-xs text-soft flex items-center gap-1 mt-0.5 truncate">
                <ShieldCheck className="w-3.5 h-3.5 text-ink shrink-0" aria-hidden="true" />
                <span className="truncate">{t('cvModal.verifiedPdf')}</span>
              </p>
            </div>
          </div>

          {/* Top Right Close Button */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            type="button"
            className="w-9 h-9 rounded-sm text-soft hover:text-ink hover:bg-ground transition-colors flex items-center justify-center shrink-0 cursor-pointer"
            aria-label={t('cvModal.closeBtn')}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body: PDF Container & Mobile Notification Banner */}
        <div className="flex-1 min-h-0 bg-tint p-2.5 sm:p-4 flex flex-col space-y-2.5 overflow-hidden">
          
          {/* Mobile PDF Notice Banner */}
          <div className="sm:hidden p-2.5 rounded-sm bg-tint border border-line text-[11px] font-medium text-ink text-center shrink-0">
            {t('cvModal.mobileNotice')}
          </div>

          {/* Embedded PDF iframe */}
          <div className="flex-1 min-h-0 rounded-sm overflow-hidden border border-line bg-ground">
            <iframe
              src="/alejo_rostata_cv.pdf#toolbar=1&navpanes=0&view=FitH"
              title={`${t('cvModal.title')} — ${PERSONAL_INFO.name} (PDF)`}
              className="w-full h-full border-0"
            />
          </div>
        </div>

        {/* Modal Action Footer Bar */}
        <div className="p-3.5 sm:p-4 border-t border-line bg-tint shrink-0">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
            
            {/* Left Secondary Actions */}
            <div className="relative flex flex-wrap items-center gap-2">
              <span role="status" className="sr-only">{copiedShare ? t('cvModal.copyLinkSuccess') : ''}</span>
              <button
                onClick={handleShareCV}
                type="button"
                className="flex-1 sm:flex-initial h-10 px-3.5 rounded-sm bg-ground border border-edge text-ink hover:border-ink font-medium text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {copiedShare ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-ink" aria-hidden="true" />
                    <span className="text-ink">{t('cvModal.copyLinkSuccess')}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5 text-ink" aria-hidden="true" />
                    <span>{t('cvModal.shareBtn')}</span>
                  </>
                )}
              </button>

              <a
                href="/alejo_rostata_cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial h-10 px-3.5 rounded-sm bg-ground border border-edge text-ink hover:border-ink font-medium text-xs flex items-center justify-center gap-1.5 transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5 text-ink" aria-hidden="true" />
                <span>{t('cvModal.openNewTab')}</span>
              </a>
            </div>

            {/* Right Primary Download CTA */}
            <div className="flex items-center gap-2">
              <a
                href="/alejo_rostata_cv.pdf"
                download="CV (Software Engineer) - Alejo Rostata.pdf"
                className="w-full sm:w-auto h-10 px-5 rounded-sm bg-ink hover:opacity-90 text-ground font-medium text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t('cvModal.downloadBtn')}</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
