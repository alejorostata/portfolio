'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PERSONAL_INFO } from '@/data/cvData';
import { Check, Send, ExternalLink, Loader2, Paperclip, X, FileText, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import dynamic from 'next/dynamic';
import { SectionHeading } from './SectionHeading';

const EditorPlaceholder = () => {
  const { t } = useLanguage();
  return (
    <div className="relative flex-1 flex items-center justify-center">
      {/* Only the box pulses; fading the text would make it too faint to read */}
      <div className="absolute inset-0 rounded-sm border border-line bg-tint" />
      <span className="relative text-soft text-sm">{t('contact.editorLoading')}</span>
    </div>
  );
};

const RichTextEditor = dynamic(
  () => import('./RichTextEditor').then((mod) => mod.RichTextEditor),
  {
    ssr: false,
    loading: () => <EditorPlaceholder />,
  }
);

interface ContactRowProps {
  label: string;
  note?: string;
  value: React.ReactNode;
  copyLabel?: string;
  copiedMessage?: string;
  copied?: boolean;
  onCopy?: () => void;
}

/**
 * One way to get in touch. After copying, the message takes the label's place. Both share one grid cell and the
 * message is always there (hidden until copied), so the row keeps room for the longer one: nothing moves, and a long
 * translation wraps instead of running into the Copy button.
 */
const ContactRow: React.FC<ContactRowProps> = ({ label, note, value, copyLabel, copiedMessage, copied = false, onCopy }) => {
  const { t } = useLanguage();

  return (
    <div className="relative flex items-center justify-between gap-4 py-4 border-t border-line">
      {onCopy && <span role="status" className="sr-only">{copied ? copiedMessage : ''}</span>}
      <div className="min-w-0">
        <div className="grid text-sm text-soft">
          <p className={`[grid-area:1/1] flex flex-wrap gap-x-3 ${copied ? 'opacity-0' : ''}`}>
            <span>{label}</span>{''}
            {note && <span className="text-ink">{note}</span>}
          </p>
          {copiedMessage && (
            <p aria-hidden="true" className={`[grid-area:1/1] font-medium text-ink ${copied ? '' : 'invisible'}`}>{copiedMessage}</p>
          )}
        </div>
        <p className="mt-0.5 font-display text-[1.375rem] tracking-[-0.01em] leading-snug wrap-anywhere">{value}</p>
      </div>
      {onCopy && (
        <button type="button" onClick={onCopy} aria-label={copyLabel} className="link shrink-0 py-2">
          {t('contact.copy')}
        </button>
      )}
    </div>
  );
};

const LinkedInIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const GitHubIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const ALLOWED_EXTS = ['.pdf', '.docx', '.doc', '.png', '.jpg', '.jpeg', '.txt'];
// Vercel rejects requests over 4.5 MB, and files grow by a third when encoded for sending
const MAX_TOTAL_BYTES = 3 * 1024 * 1024;
const MAX_REQUEST_BYTES = 4.4 * 1024 * 1024;
const MAX_FILES_COUNT = 5;

interface AttachmentItem {
  id: string;
  name: string;
  sizeBytes: number;
  sizeMB: string;
  content: string;
}

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedWhatsApp, setCopiedWhatsApp] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);
  const [attachmentError, setAttachmentError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [messageMissing, setMessageMissing] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [isEditorVisible, setIsEditorVisible] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // A fast scroll can deliver "not visible" and "visible" together, so check them all
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsEditorVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    if (editorRef.current) {
      observer.observe(editorRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // The form is replaced by the success message, so move focus there for keyboard and screen reader users
  useEffect(() => {
    if (isSubmitted) successRef.current?.focus();
  }, [isSubmitted]);

  // The browser's own messages follow the browser's language, not the one picked on this site
  const translateFieldError = (e: React.FormEvent<HTMLInputElement>) => {
    const field = e.currentTarget;
    field.setCustomValidity(t(field.validity.valueMissing ? 'contact.fieldRequired' : 'contact.emailInvalid'));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyWhatsApp = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.whatsappPhone);
    setCopiedWhatsApp(true);
    setTimeout(() => setCopiedWhatsApp(false), 2500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAttachmentError('');
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (attachments.length + files.length > MAX_FILES_COUNT) {
      setAttachmentError(t('contact.attachmentTooMany').replace('{count}', String(MAX_FILES_COUNT)));
      e.target.value = '';
      return;
    }

    const newItems: AttachmentItem[] = [];
    let currentTotalBytes = attachments.reduce((sum, item) => sum + item.sizeBytes, 0);

    for (const file of files) {
      const ext = '.' + file.name.split('.').pop()?.toLowerCase();
      if (!ALLOWED_EXTS.includes(ext)) {
        setAttachmentError(t('contact.attachmentUnsupported').replace('{name}', () => file.name));
        e.target.value = '';
        return;
      }

      currentTotalBytes += file.size;
      if (currentTotalBytes > MAX_TOTAL_BYTES) {
        setAttachmentError(t('contact.attachmentTooLarge'));
        e.target.value = '';
        return;
      }
    }

    // Read files as Base64
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setAttachments((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
            name: file.name,
            sizeBytes: file.size,
            sizeMB: (file.size / (1024 * 1024)).toFixed(2),
            content: base64,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    e.target.value = '';
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
    setAttachmentError('');
    requestAnimationFrame(() => fileInputRef.current?.focus());
  };

  const plainMessage = formData.message.replace(/<[^>]*>/g, '').trim();
  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    formData.subject || `Portfolio Contact from ${formData.name}`
  )}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${plainMessage}`)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAttachmentError('');
    setSendFailed(false);

    const hasMessage = plainMessage !== '' || formData.message.includes('<img');
    setMessageMissing(!hasMessage);
    if (!hasMessage) {
      document.getElementById('contact-message')?.focus();
      return;
    }

    const requestBody = JSON.stringify({ ...formData, attachments });
    if (new Blob([requestBody]).size > MAX_REQUEST_BYTES) {
      setAttachmentError(t('contact.messageTooLarge'));
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: requestBody,
      });

      if (!res.ok) {
        throw new Error('Direct send unavailable');
      }

      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setAttachments([]);
    } catch {
      // Keep what the visitor wrote so they can retry or send it from their own email app
      setSendFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="shell pt-20 sm:pt-28">
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-y-12 lg:gap-x-16">

          {/* Left Column: Direct Info & Quick Copy */}
          <div>
            <SectionHeading title={t('contact.title')} subtitle={t('contact.subtitle')} />

            <div className="mt-8 sm:mt-10">
            <ContactRow
              label={t('contact.emailLabel')}
              value={<>{PERSONAL_INFO.email.split('@')[0]}@<wbr />{PERSONAL_INFO.email.split('@')[1]}</>}
              copyLabel={t('contact.copyEmail')}
              copiedMessage={t('contact.copiedClipboard')}
              copied={copiedEmail}
              onCopy={handleCopyEmail}
            />
            <ContactRow
              label={t('contact.mobileLabel')}
              note={t('contact.viberActive')}
              value={PERSONAL_INFO.whatsappPhone}
              copyLabel={t('contact.copyViber')}
              copiedMessage={t('contact.copiedViber')}
              copied={copiedWhatsApp}
              onCopy={handleCopyWhatsApp}
            />
            <ContactRow label={t('contact.locationLabel')} value={t('contact.locationValue')} />

            {/* Social Links */}
            <div className="flex flex-wrap gap-x-8 py-3 border-y border-line">
              {[
                { name: 'LinkedIn', href: PERSONAL_INFO.linkedin, Icon: LinkedInIcon },
                { name: 'GitHub', href: PERSONAL_INFO.github, Icon: GitHubIcon },
              ].map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2 py-2">
                  <Icon className="w-4 h-4" />
                  <span>{name}</span>
                </a>
              ))}
            </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div>
            <div className="space-y-6">
              <h3 className="name lg:pt-3">
                {t('contact.formTitle')}
              </h3>

              {isSubmitted ? (
                <div ref={successRef} tabIndex={-1} role="status" className="p-6 rounded-md border border-line text-center space-y-3 duration-300">
                  <div className="w-12 h-12 rounded-full bg-tint text-ink mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-base sm:text-lg font-medium text-ink">{t('contact.successMessage')}</h4>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="button"
                  >
                    {t('contact.sendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-[0.9375rem] font-medium text-ink">
                        {t('contact.nameField')} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        required
                        onInvalid={translateFieldError}
                        onInput={(e) => e.currentTarget.setCustomValidity('')}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t('contact.namePlaceholder')}
                        className="w-full px-3.5 py-2.5 rounded-md bg-ground border border-edge text-ink text-base focus:border-ink focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-[0.9375rem] font-medium text-ink">
                        {t('contact.emailField')} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        required
                        onInvalid={translateFieldError}
                        onInput={(e) => e.currentTarget.setCustomValidity('')}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t('contact.emailPlaceholder')}
                        className="w-full px-3.5 py-2.5 rounded-md bg-ground border border-edge text-ink text-base focus:border-ink focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-[0.9375rem] font-medium text-ink">
                      {t('contact.subjectField')}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder={t('contact.subjectPlaceholder')}
                      className="w-full px-3.5 py-2.5 rounded-md bg-ground border border-edge text-ink text-base focus:border-ink focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Rich Text Editor Message Field */}
                  <div className="space-y-1.5" ref={editorRef}>
                    <div id="contact-message-label" className="text-[0.9375rem] font-medium text-ink">
                      {t('contact.messageField')} <span aria-hidden="true">*</span>
                    </div>
                    {/* The minimum heights match the loaded editor, so the form doesn't move when it arrives */}
                    <div className="flex flex-col min-h-[219px] min-[33.875rem]:min-h-[187px] lg:min-h-[219px] min-[64.5rem]:min-h-[187px]">
                      {isEditorVisible ? (
                        <RichTextEditor
                          id="contact-message"
                          labelledBy="contact-message-label"
                          errorId={messageMissing ? 'contact-message-error' : undefined}
                          content={formData.message}
                          onChange={(html) => {
                            setMessageMissing(false);
                            setFormData((prev) => ({ ...prev, message: html }));
                          }}
                          placeholder={t('contact.messagePlaceholder')}
                        />
                      ) : (
                        <EditorPlaceholder />
                      )}
                    </div>
                    {messageMissing && (
                      <p id="contact-message-error" role="alert" className="flex items-center gap-1.5 text-sm text-rose-700 dark:text-rose-300 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t('contact.fieldRequired')}</span>
                      </p>
                    )}
                  </div>

                  {/* File Attachments Zone (Up to 5 files, 3 MB total max) */}
                  <div className="space-y-2 pt-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                      <div className="text-[0.9375rem] font-medium text-ink flex items-start sm:items-center gap-1.5">
                        <Paperclip className="w-3.5 h-3.5 text-soft shrink-0 mt-0.5 sm:mt-0" />
                        <span>{t('contact.attachmentLabel')}</span>
                      </div>
                      <span id="contact-file-limit" className="text-sm text-soft shrink-0 self-start sm:self-auto">
                        {t('contact.attachmentMax')}
                      </span>
                    </div>

                    {/* Multi-file List */}
                    {attachments.length > 0 && (
                      <div className="space-y-2">
                        {attachments.map((item) => (
                          <div key={item.id} className="flex items-center justify-between p-2.5 rounded-sm bg-tint border border-line text-xs">
                            <div className="flex items-center gap-2.5 overflow-hidden">
                              <FileText className="w-4 h-4 text-soft shrink-0" />
                              <span className="font-medium text-ink truncate">{item.name}</span>
                              <span className="text-soft tabular-nums shrink-0">({item.sizeMB} MB)</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeAttachment(item.id)}
                              className="p-1 rounded-sm hover:bg-tint text-soft hover:text-rose-700 dark:hover:text-rose-300 transition-colors cursor-pointer"
                              aria-label={`${t('contact.attachmentRemove')}: ${item.name}`}
                              title={t('contact.attachmentRemove')}
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {attachments.length < MAX_FILES_COUNT && (
                      <label htmlFor="contact-file-input" className="relative has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink flex flex-col items-center justify-center p-3.5 rounded-md border border-dashed border-edge hover:border-ink bg-ground cursor-pointer transition-all group">
                        <input
                          ref={fileInputRef}
                          id="contact-file-input"
                          aria-describedby="contact-file-limit"
                          type="file"
                          multiple
                          accept=".pdf,.docx,.doc,.png,.jpg,.jpeg,.txt"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        <div className="flex items-center gap-2 text-sm text-soft group-hover:text-ink">
                          <Paperclip className="w-4 h-4 text-soft group-hover:text-ink transition-colors" />
                          <span>{t('contact.attachmentPlaceholder')}</span>
                        </div>
                      </label>
                    )}

                    {attachmentError && (
                      <div role="alert" className="flex items-center gap-1.5 text-sm text-rose-700 dark:text-rose-300 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{attachmentError}</span>
                      </div>
                    )}
                  </div>

                  {sendFailed && (
                    <div role="alert" className="p-4 rounded-sm bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 space-y-2 text-sm">
                      <p className="flex items-start gap-2 font-medium text-rose-700 dark:text-rose-300">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{t('contact.sendFailed')}</span>
                      </p>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 font-medium text-ink underline break-all"
                      >
                        <span>{t('contact.sendEmailTo')} {PERSONAL_INFO.email}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="button w-full"
                  >
                    {isSubmitting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>{t(isSubmitting ? 'contact.sending' : 'contact.btnSend')}</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
